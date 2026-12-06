import { Model } from "mongoose";
import { UserArticleLabelEntity } from "../../../domain/entity";
import { IUserArticleLabelRepository } from "../../../domain/repository.interface";
import { CreateUserArticleLabelDto } from "../../../dto/add";
import { UserArticleLabelDocument } from "../../models/mongo";

export class UserArticleLabelRepository implements IUserArticleLabelRepository {
  private model;

  constructor(model: Model<UserArticleLabelDocument>) {
    this.model = model;
  }

  toDomain(document: UserArticleLabelDocument) {
    return new UserArticleLabelEntity(
      document._id.toString(),
      document.userId.toString(),
      document.articleId.toString(),
      document.labelId.toString(),
    );
  }

  async setLabel(userId: string, payload: CreateUserArticleLabelDto) {
    const document = await this.model.findOneAndUpdate(
      {
        userId,
        articleId: payload.articleId,
      },
      {
        $set: {
          labelId: payload.labelId,
        },
        $setOnInsert: {
          userId,
          articleId: payload.articleId,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      },
    );

    return this.toDomain(document);
  }

  async findByArticleId(userId: string, articleId: string) {
    const document = await this.model.findOne({ userId, articleId });
    if (!document) return null;
    return this.toDomain(document);
  }

  async findArticleIdsByLabel(userId: string, labelId: string) {
    const documents = await this.model
      .find({ userId, labelId })
      .select("articleId")
      .lean();

    return documents.map((document) => document.articleId.toString());
  }

  async deleteByLabel(userId: string, labelId: string) {
    await this.model.deleteMany({
      userId,
      labelId,
    });
  }

  async removeUserArticleLabel(
    userId: string,
    userArticleLabelId: string,
  ): Promise<boolean> {
    const result = await this.model.findOneAndDelete({
      _id: userArticleLabelId,
      userId,
    });

    return result !== null;
  }
}
