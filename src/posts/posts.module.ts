import { Module } from "@nestjs/common";
import { PostsService } from "./posts.service";
import { PostsResolver } from "./posts.resolver";
import { Posts } from "./entities/post.entity";
import { User } from "../users/entities/user.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersService } from "../users/users.service";
import { UsersResolver } from "../users/users.resolver";

@Module({
  imports: [TypeOrmModule.forFeature([User, Posts])],

  providers: [PostsResolver, PostsService, UsersService, UsersResolver],
})
export class PostsModule {}
