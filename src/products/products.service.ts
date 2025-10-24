import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductInput } from "./dto/create-product.input";
import { UpdateProductInput } from "./dto/update-product.input";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./entities/product.entity";
import { Repository } from "typeorm";

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly productRepo: Repository<Product>
  ) {}

  create(createProductInput: CreateProductInput) {
    return this.productRepo.save(createProductInput);
  }

  findAll() {
    return this.productRepo.find();
  }

  findOne(id: number) {
    return this.productRepo.findOneBy({ id });
  }

  async update(id: number, updateProductInput: UpdateProductInput) {
    const updProd = await this.productRepo.preload(updateProductInput);

    if (!updProd) {
      throw new NotFoundException(`${id} lik product topilmadi`);
    }

    return this.productRepo.save(updProd);
  }

  async remove(id: number) {
    await this.productRepo.delete(id);
    return id;
  }
}
