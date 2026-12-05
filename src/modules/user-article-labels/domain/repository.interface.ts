import { CreateUserArticleLabelDto } from "../dto/add";

export interface IUserArticleLabelRepository {
  add: (userId: string, payload: CreateUserArticleLabelDto) => Promise<void>;
}
