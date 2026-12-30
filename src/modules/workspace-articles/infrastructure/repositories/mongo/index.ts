import { Model, Types } from "mongoose";
import { IWorkspaceArticleRepository } from "../../../domain/repository.interface";
import { WorkspaceArticleEntity } from "../../../domain/workspace-folder.entity";
import { FindWorkspaceArticlesDto } from "../../../dto/find-workspace-articles.dto";
import { UpdateWorkspaceArticleDto } from "../../../dto/update";
import { WorkspaceArticleDocument } from "../../models/mongo";

export class WorkspaceArticleRepository implements IWorkspaceArticleRepository {
  private model;

  constructor(model: Model<WorkspaceArticleDocument>) {
    this.model = model;
  }

  toDomain(document: WorkspaceArticleDocument) {
    return new WorkspaceArticleEntity(
      document._id.toString(),
      document.title,
      document.workspaceId.toString(),
      document.folderId.toString(),
      document.label,
      document.createdBy.toString(),
      document.createdAt,
    );
  }

  async add(userId: string, payload: {}): Promise<WorkspaceArticleEntity> {
    const document = await this.model.create({
      ...payload,
      createdBy: userId,
    });

    return this.toDomain(document);
  }

  async findByWorkspace(
    workspaceId: string,
    criteria: FindWorkspaceArticlesDto,
  ): Promise<WorkspaceArticleEntity[]> {
    const { search, folderId, label, sort } = criteria;

    const filter: Record<string, unknown> = { workspaceId };

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (folderId) filter.folderId = folderId;
    if (label) filter.label = label;

    const query = this.model.find(filter);

    switch (sort) {
      case "oldest":
        query.sort({ createdAt: 1 });
        break;
      case "alphabetical":
        query.sort({ title: 1 });
        break;
      default:
        query.sort({ createdAt: -1 });
    }

    const docs = await query;
    return docs.map((doc) => this.toDomain(doc));
  }
  async findOne(
    articleId: string,
    workspaceId: string,
  ): Promise<WorkspaceArticleEntity | null> {
    const doc = await this.model.findOne({
      _id: articleId,
      workspaceId,
    });
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async findById(articleId: string) {
    const doc = await this.model.findById(articleId);
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async findByFolder(
    userId: string,
    workspaceId: string,
    folderId: string,
  ): Promise<WorkspaceArticleEntity[]> {
    const documents = await this.model.find({
      workspaceId,
      folderId,
    });

    return documents.map((doc) => this.toDomain(doc));
  }

  async findOneByTitleAndFolder(
    folderId: string,
    title: string,
  ): Promise<WorkspaceArticleEntity | null> {
    const doc = await this.model.findOne({
      folderId,
      title,
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async findOneByTitleAndFolderExcept(
    folderId: string,
    title: string,
    articleId: string,
  ): Promise<WorkspaceArticleEntity | null> {
    const doc = await this.model.findOne({
      folderId,
      title,
      _id: { $ne: articleId },
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async countByFolder(workspaceId: string, folderId: string): Promise<number> {
    return this.model.countDocuments({
      workspaceId,
      folderId,
    });
  }

  async countByWorkspaces(workspaceIds: string[]) {
    if (workspaceIds.length === 0) return [];

    const results = await this.model.aggregate([
      {
        $match: {
          workspaceId: {
            $in: workspaceIds.map((id) => new Types.ObjectId(id)),
          },
        },
      },
      {
        $group: {
          _id: "$workspaceId",
          articlesCount: { $sum: 1 },
        },
      },
    ]);

    return results.map((result) => ({
      workspaceId: result._id.toString(),
      articlesCount: result.articlesCount,
    }));
  }
  async updateOne(
    articleId: string,
    payload: UpdateWorkspaceArticleDto,
  ): Promise<WorkspaceArticleEntity | null> {
    const doc = await this.model.findByIdAndUpdate(articleId, payload, {
      new: true,
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }
}
