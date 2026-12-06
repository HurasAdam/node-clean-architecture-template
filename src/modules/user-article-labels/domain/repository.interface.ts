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

  findArticleIdsByLabel: (userId: string, labelId: string) => Promise<string[]>;

  deleteByLabel: (userId: string, labelId: string) => Promise<void>;

  removeUserArticleLabel: (
    userId: string,
    userArticleLabelId: string,
  ) => Promise<boolean>;
}
