import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { Repository } from "typeorm";
import { UserFilterDto } from "./dto/user-filter-dto";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>
  ) {}

  create(createUserDto: CreateUserDto) {
    return this.userRepo.save(createUserDto);
  }

  findAll() {
    return this.userRepo.find({ relations: ["posts"] });
  }

  findOne(id: number) {
    return this.userRepo.findOneBy({ id });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.userRepo.preload({ id, ...updateUserDto });
    if (!user) {
      throw new NotFoundException("Bunday ID lik user yo'q");
    }

    return this.userRepo.save(user);
  }

  async remove(id: number) {
    await this.userRepo.delete({ id });
    return id;
  }

  async findAllFilter(filter: UserFilterDto): Promise<User[]> {
    const query = this.userRepo.createQueryBuilder("user");
    const { search, sort, page, limit } = filter;

    if (search) {
      query.andWhere("user.name iLIKE :search", {
        search: `%${search}%`,
      });
    }

    if (sort !== undefined) {
      query.orderBy("user.name", sort ? "ASC" : "DESC");
    }

    if (page && limit) {
      const skip = (page - 1) * limit;
      query.skip(skip).take(limit);
    }
    console.log(query);
    return query.getMany();
  }
}
