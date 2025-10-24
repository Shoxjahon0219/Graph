import { Resolver, Query, Mutation, Args, Int, ID } from "@nestjs/graphql";
import { PostsService } from "./posts.service";
import { Posts } from "./entities/post.entity";
import { CreatePostInput } from "./dto/create-post.input";
import { UpdatePostInput } from "./dto/update-post.input";
import { UsersResolver } from "../users/users.resolver";

@Resolver(() => Posts)
export class PostsResolver {
  constructor(
    private readonly postsService: PostsService,
    private readonly usersResolver: UsersResolver
  ) {}

  @Mutation(() => Posts)
  async createPost(
    @Args("createPostInput") createPostInput: CreatePostInput,
    @Args("authorId", { type: () => ID }) authorId: number
  ) {
    const author = await this.usersResolver.findOneUser(authorId);
    return this.postsService.createWithAuthor(createPostInput, author!);
  }

  @Query(() => [Posts], { name: "posts" })
  findAllPost() {
    return this.postsService.findAll();
  }

  @Query(() => Posts, { name: "post" })
  findOnePost(@Args("id", { type: () => Int }) id: number) {
    return this.postsService.findOne(+id);
  }

  @Mutation(() => Posts)
  updatePost(
    @Args("updatePostInput") updatePostInput: UpdatePostInput,
    @Args("id", { type: () => ID }) id: number
  ) {
    return this.postsService.update(+id, updatePostInput);
  }

  @Mutation(() => Number)
  removePost(@Args("id", { type: () => Int }) id: number) {
    return this.postsService.remove(+id);
  }
}
