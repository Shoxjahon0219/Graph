import { Injectable, NotFoundException } from "@nestjs/common";
import { CreatePostInput } from "./dto/create-post.input";
import { UpdatePostInput } from "./dto/update-post.input";
import { InjectRepository } from "@nestjs/typeorm";
import { Posts } from "./entities/post.entity";
import { Repository } from "typeorm";
import { User } from "../users/entities/user.entity";

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Posts) private readonly postsRepo: Repository<Posts>
  ) {}

  createWithAuthor(createPostInput: CreatePostInput, author: User) {
    const newPost = this.postsRepo.create({ ...createPostInput, author });
    return this.postsRepo.save(newPost);
  }

  create(createPostInput: CreatePostInput) {
    return "This action adds a new post";
  }

  findAll() {
    return this.postsRepo.find({ relations: ["author"] });
  }

  findOne(id: number) {
    return this.postsRepo.findOneBy({ id });
  }

  async update(id: number, updatePostInput: UpdatePostInput) {
    const post = await this.postsRepo.preload({ id, ...updatePostInput });

    if (!post) {
      throw new NotFoundException(`#${id} lik post topilmadi`);
    }
    return this.postsRepo.save(post);
  }

  async remove(id: number) {
    await this.postsRepo.delete(id);
    return id;
  }
}
