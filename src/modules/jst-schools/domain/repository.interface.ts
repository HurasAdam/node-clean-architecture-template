import { AddJstSchoolDto } from "../dto/add";
import { UpdateJstSchoolDto } from "../dto/update";
import { JstSchoolEntity } from "./entity";

export interface IJstSchoolRepository {
  add: (payload: AddJstSchoolDto) => Promise<JstSchoolEntity>;
  findOne: (schoolId: string) => Promise<JstSchoolEntity | null>;
  findByProjectId: (projectId: string) => Promise<JstSchoolEntity[]>;
  countSchoolsByProjectIds: (
    projectIds: string[],
  ) => Promise<{ projectId: string; count: number }[]>;

  updateOne: (
    schoolId: string,
    payload: UpdateJstSchoolDto,
  ) => Promise<JstSchoolEntity | null>;

  deleteOne: (schoolId: string) => Promise<JstSchoolEntity | null>;
  deleteSchoolsByProjectId: (projectId: string) => Promise<void>;
}
