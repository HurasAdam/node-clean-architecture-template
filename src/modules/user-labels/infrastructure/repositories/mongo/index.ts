import { Model } from "mongoose";
import { IUserLabelRepository } from "../../../domain/repository.interface";
import { CreateUserLabelDto } from "../../../dto/add";
import { UserLabelDocument } from "../../models/mongo";

export class UserLabelRepository implements IUserLabelRepository {
  private model;

  constructor(model: Model<UserLabelDocument>) {
    this.model = model;
  }

  async add(userId: string, payload: CreateUserLabelDto) {
    await this.model.create({
      ...payload,
      userId,
    });
  }

  async findMyLabels(userId: string) {
    return await this.model.find({ userId });
  }
}
