import { Model } from "mongoose";
import { UserLabelEntity } from "../../../domain/entity";
import { IUserLabelRepository } from "../../../domain/repository.interface";
import { CreateUserLabelDto } from "../../../dto/add";
import { UpdateUserLabelDto } from "../../../dto/update";
import { UserLabelDocument } from "../../models/mongo";

export class UserLabelRepository implements IUserLabelRepository {
  private model;

  constructor(model: Model<UserLabelDocument>) {
    this.model = model;
  }

  toDomain(document: UserLabelDocument) {
    return new UserLabelEntity(
      document._id.toString(),
      document.userId.toString(),
      document.name,
      document.color,
      document.createdAt,
      document.updatedAt,
    );
  }

  async add(
    userId: string,
    payload: CreateUserLabelDto,
  ): Promise<UserLabelEntity> {
    const documnet = await this.model.create({
      ...payload,
      userId,
    });

    return this.toDomain(documnet);
  }

  async findMyLabels(userId: string) {
    const docs = await this.model.find({ userId });
    return docs.map((doc) => this.toDomain(doc));
  }

  async findById(userId: string, labelId: string) {
    const document = await this.model.findOne({ _id: labelId, userId }).lean();

    if (!document) return null;

    return this.toDomain(document);
  }

  async updateOne(
    userId: string,
    labelId: string,
    payload: UpdateUserLabelDto,
  ): Promise<UserLabelEntity | null> {
    const document = await this.model.findOneAndUpdate(
      {
        _id: labelId,
        userId,
      },
      {
        $set: payload,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!document) return null;

    return this.toDomain(document);
  }

  async deleteOne(
    userId: string,
    labelId: string,
  ): Promise<UserLabelEntity | null> {
    const document = await this.model.findOneAndDelete({
      _id: labelId,
      userId,
    });

    if (!document) return null;
    return this.toDomain(document);
  }
}
