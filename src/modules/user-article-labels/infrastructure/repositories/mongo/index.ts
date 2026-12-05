import { Model } from "mongoose";
import { IUserArticleLabelRepository } from "../../../domain/repository.interface";
import { CreateUserArticleLabelDto } from "../../../dto/add";
import { UserArticleLabelDocument } from "../../models/mongo";

export class UserArticleLabelRepository implements IUserArticleLabelRepository {
  private model;

  constructor(model: Model<UserArticleLabelDocument>) {
    this.model = model;
  }

  async add(userId: string, payload: CreateUserArticleLabelDto) {
    await this.model.create({ ...payload, userId });
  }
}
