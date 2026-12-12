import { Model, Types } from "mongoose";
import { ArticleResponseVariantEntity } from "../../../domain/entity";
import { IArticleResponseVariantRepository } from "../../../domain/repository.interface";
import { ArticleResponseVariantDocument } from "../../models/mongo";

export class ArticleResponseVariantRepository implements IArticleResponseVariantRepository {
  private model;
  constructor(model: Model<ArticleResponseVariantDocument>) {
    this.model = model;
  }

  toDomain(doc: ArticleResponseVariantDocument) {
    return new ArticleResponseVariantEntity(
      doc._id.toString(),
      doc.articleId.toString(),
      doc.variantName,
      doc.variantContent,
      doc.order,
      doc.createdBy.toString(),
      doc.createdAt,
    );
  }

  async add(
    currentUser: string,

    payload: {
      articleId: string;
      variantName: string;
      variantContent: string;
    },
  ) {
    const lastVariant = await this.model
      .findOne({ articleId: payload.articleId })
      .sort({ order: -1 });

    const order = lastVariant ? lastVariant.order + 1 : 0;

    const doc = await this.model.create({
      articleId: payload.articleId,
      variantName: payload.variantName,
      variantContent: payload.variantContent,
      order,
      createdBy: currentUser,
    });

    return this.toDomain(doc);
  }

  async findOne(variantId: string) {
    const doc = await this.model.findById(variantId);
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async findByArticleId(
    articleId: string,
  ): Promise<ArticleResponseVariantEntity[]> {
    const docs = await this.model.find({ articleId });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findArticleIdsBySearch(search: string): Promise<string[]> {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const articleIds = await this.model.distinct("articleId", {
      $or: [
        { variantName: { $regex: escapedSearch, $options: "i" } },
        { variantContent: { $regex: escapedSearch, $options: "i" } },
      ],
    });

    return articleIds.map((id) => id.toString());
  }

  async findByArticleIdAndVariantName(
    workspaceArticleId: string,
    variantName: string,
    excludeResponseVariantId?: string,
  ) {
    const doc = await this.model.findOne({
      articleId: workspaceArticleId,
      variantName,
      ...(excludeResponseVariantId && {
        _id: { $ne: excludeResponseVariantId },
      }),
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async updateOne(
    variantId: string,
    payload: {
      variantName?: string;
      variantContent?: string;
    },
  ): Promise<ArticleResponseVariantEntity | null> {
    const doc = await this.model.findByIdAndUpdate(variantId, payload, {
      new: true,
      runValidators: true,
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async deleteOne(variantId: string): Promise<void> {
    await this.model.findByIdAndDelete(variantId);
  }

  async countVariantsByArticleIds(
    articleIds: string[],
  ): Promise<{ articleId: string; count: number }[]> {
    if (articleIds.length === 0) return [];

    const result = await this.model.aggregate([
      {
        $match: {
          articleId: {
            $in: articleIds.map((id) => new Types.ObjectId(id)),
          },
        },
      },
      {
        $group: {
          _id: "$articleId",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          articleId: { $toString: "$_id" },
          count: 1,
        },
      },
    ]);

    return result as { articleId: string; count: number }[];
  }
}
