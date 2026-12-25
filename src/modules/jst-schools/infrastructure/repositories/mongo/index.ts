import { Model, Types } from "mongoose";
import { JstSchoolEntity } from "../../../domain/entity";
import { IJstSchoolRepository } from "../../../domain/repository.interface";
import { AddJstSchoolDto } from "../../../dto/add";
import { UpdateJstSchoolDto } from "../../../dto/update";
import { JstSchoolDocument } from "../../models/mongo";

export class JstSchoolRepository implements IJstSchoolRepository {
  private model;

  constructor(model: Model<JstSchoolDocument>) {
    this.model = model;
  }

  toDomain(document: JstSchoolDocument) {
    return new JstSchoolEntity({
      id: document._id.toString(),
      jstProjectId: document.jstProjectId.toString(),
      address: document.address,
      name: document.name,
      email: document.email,
      phone: document.phone,
      libId: document.libId,
      szId: document.szId,
    });
  }

  async add(payload: AddJstSchoolDto): Promise<JstSchoolEntity> {
    const doc = await this.model.create(payload);
    return this.toDomain(doc);
  }

  async findByProjectId(projectId: string): Promise<JstSchoolEntity[]> {
    const docs = await this.model
      .find({ jstProjectId: projectId })
      .sort({ name: 1 });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findOne(schoolId: string): Promise<JstSchoolEntity | null> {
    const doc = await this.model.findById(schoolId);
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async countSchoolsByProjectIds(projectIds: string[]) {
    const result = await this.model.aggregate([
      {
        $match: {
          jstProjectId: {
            $in: projectIds.map((id) => new Types.ObjectId(id)),
          },
        },
      },
      {
        $group: {
          _id: "$jstProjectId",
          count: { $sum: 1 },
        },
      },
    ]);

    return result.map((item) => ({
      projectId: item._id.toString(),
      count: item.count,
    }));
  }

  async updateOne(
    schoolId: string,
    payload: UpdateJstSchoolDto,
  ): Promise<JstSchoolEntity | null> {
    const doc = await this.model.findByIdAndUpdate(schoolId, payload, {
      new: true,
    });
    if (!doc) return null;

    return this.toDomain(doc);
  }

  async deleteOne(schoolId: string): Promise<JstSchoolEntity | null> {
    const doc = await this.model.findByIdAndDelete(schoolId);
    if (!doc) return null;
    return this.toDomain(doc);
  }

  async deleteSchoolsByProjectId(projectId: string): Promise<void> {
    await this.model.deleteMany({ jstProjectId: projectId });
  }
}
