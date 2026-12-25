import { Model } from "mongoose";
import { JstProjectEntity } from "../../../domain/entity";
import { IJstProjectRepository } from "../../../domain/repository.interface";
import { findOptions } from "../../../domain/types";
import { AddJstProjectDto } from "../../../dto/add";
import { UpdateJstProjectDescriptionDto } from "../../../dto/update-description";
import { UpdateJstProjectNameDto } from "../../../dto/update-name.dto";
import { UpdateJstProjectServiceUrlDto } from "../../../dto/update-service-url.dto";
import { JstProjectDocument } from "../../models/mongo";

export class JstProjectRepository implements IJstProjectRepository {
  private model;
  constructor(model: Model<JstProjectDocument>) {
    this.model = model;
  }

  toDomain(document: JstProjectDocument) {
    return new JstProjectEntity(
      document._id.toString(),
      document.name,
      document.description,
      document.serviceUrl,
      document.isPublic,
      document.createdAt,
    );
  }

  async add(
    currentUserId: string,
    payload: AddJstProjectDto,
  ): Promise<JstProjectEntity> {
    const doc = await this.model.create({
      ...payload,
      createdBy: currentUserId,
    });
    return this.toDomain(doc);
  }

  async find(options: findOptions = {}): Promise<JstProjectEntity[]> {
    const filter = options.isPublicOnly ? { isPublic: true } : {};

    const docs = await this.model.find(filter);

    return docs.map((doc) => this.toDomain(doc));
  }

  async findOne(projectId: string): Promise<JstProjectEntity | null> {
    const doc = await this.model.findById(projectId);
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async findByName(name: string) {
    const doc = await this.model.findOne({ name });
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async existsByName(name: string): Promise<boolean> {
    return Boolean(await this.model.exists({ name }));
  }

  async updateStatus(
    projectId: string,
    isPublic: boolean,
  ): Promise<JstProjectEntity | null> {
    const doc = await this.model.findByIdAndUpdate(
      projectId,
      { isPublic },
      { new: true },
    );
    return doc ? this.toDomain(doc) : null;
  }

  async updateName(
    projectId: string,
    payload: UpdateJstProjectNameDto,
  ): Promise<JstProjectEntity | null> {
    const doc = await this.model.findByIdAndUpdate(
      projectId,
      {
        $set: {
          name: payload.name,
        },
      },
      { new: true, runValidators: true },
    );

    return doc ? this.toDomain(doc) : null;
  }

  async updateDescription(
    projectId: string,
    payload: UpdateJstProjectDescriptionDto,
  ): Promise<JstProjectEntity | null> {
    const doc = await this.model.findByIdAndUpdate(
      projectId,
      {
        $set: {
          description: payload.description,
        },
      },
      { new: true, runValidators: true },
    );

    return doc ? this.toDomain(doc) : null;
  }

  async updateServiceUrl(
    projectId: string,
    payload: UpdateJstProjectServiceUrlDto,
  ): Promise<JstProjectEntity | null> {
    const doc = await this.model.findByIdAndUpdate(
      projectId,
      {
        $set: {
          serviceUrl: payload.serviceUrl,
        },
      },
      { new: true, runValidators: true },
    );

    return doc ? this.toDomain(doc) : null;
  }

  async deleteOne(projectId: string): Promise<JstProjectEntity | null> {
    const doc = await this.model.findByIdAndDelete(projectId);
    if (!doc) return null;
    return this.toDomain(doc);
  }
}
