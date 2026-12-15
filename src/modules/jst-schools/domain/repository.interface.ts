import { AddJstSchoolDto } from "../dto/add";
import { JstSchoolEntity } from "./entity";

export interface IJstSchoolRepository {
  add: (payload: AddJstSchoolDto) => Promise<JstSchoolEntity>;
  findByProjectId: (projectId: string) => Promise<JstSchoolEntity[]>;
}
