import { CreateUserArticleLabelDto } from "../dto/add";
import { UserArticleLabelEntity } from "./entity";

export interface IUserArticleLabelRepository {
  setLabel: (
    userId: string,
    payload: CreateUserArticleLabelDto,
  ) => Promise<UserArticleLabelEntity>;

  findByArticleId: (
    userId: string,
    articleId: string,
  ) => Promise<UserArticleLabelEntity | null>;
}
