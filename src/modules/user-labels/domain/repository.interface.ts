import { CreateUserLabelDto } from "../dto/add";

export interface IUserLabelRepository {
  add: (userId: string, payload: CreateUserLabelDto) => Promise<void>;
  findMyLabels: (userId: string) => Promise<unknown>;
}
