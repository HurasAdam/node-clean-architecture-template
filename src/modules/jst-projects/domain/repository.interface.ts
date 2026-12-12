import { AddJstProjectDto } from "../dto/add";
import { UpdateJstProjectNameDto } from "../dto/update-name.dto";
import { JstProjectEntity } from "./entity";

export interface IJstProjectRepository {
  add: (
    currentUserId: string,
    payload: AddJstProjectDto,
  ) => Promise<JstProjectEntity>;
  find: () => Promise<JstProjectEntity[]>;
  findOne: (projectId: string) => Promise<JstProjectEntity | null>;
  findByName: (name: string) => Promise<JstProjectEntity | null>;
  existsByName(name: string): Promise<boolean>;
  updateStatus(
    projectId: string,
    isPublic: boolean,
  ): Promise<JstProjectEntity | null>;

  updateName: (
    projectId: string,
    payload: UpdateJstProjectNameDto,
  ) => Promise<JstProjectEntity | null>;
}
