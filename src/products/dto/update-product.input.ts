import { InputType, Field, Int, PartialType, Float } from "@nestjs/graphql";

@InputType()
export class UpdateProductInput {
  @Field({ nullable: true })
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Float, { nullable: true })
  price: number;

  @Field(() => Int, { defaultValue: 0, nullable: true })
  stock: number;
}
