import { CreateUserLabelDto } from "../dto/add";
import { UpdateUserLabelDto } from "../dto/update";
import { UserLabelEntity } from "./entity";

export interface IUserLabelRepository {
  add: (
    userId: string,
    payload: CreateUserLabelDto,
  ) => Promise<UserLabelEntity>;
  findMyLabels: (userId: string) => Promise<unknown>;

  findById: (
    userId: string,
    labelId: string,
  ) => Promise<UserLabelEntity | null>;

  updateOne: (
    userId: string,
    labelId: string,
    payload: UpdateUserLabelDto,
  ) => Promise<UserLabelEntity | null>;
  deleteOne: (
    userId: string,
    labelId: string,
  ) => Promise<UserLabelEntity | null>;
}
