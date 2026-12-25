import { AddJstProjectDto } from "../dto/add";
import { UpdateJstProjectDescriptionDto } from "../dto/update-description";
import { UpdateJstProjectNameDto } from "../dto/update-name.dto";
import { UpdateJstProjectServiceUrlDto } from "../dto/update-service-url.dto";
import { JstProjectEntity } from "./entity";
import { findOptions } from "./types";

export interface IJstProjectRepository {
  add: (
    currentUserId: string,
    payload: AddJstProjectDto,
  ) => Promise<JstProjectEntity>;

  find(options?: findOptions): Promise<JstProjectEntity[]>;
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

  updateDescription: (
    projectId: string,
    payload: UpdateJstProjectDescriptionDto,
  ) => Promise<JstProjectEntity | null>;

  updateServiceUrl: (
    projectId: string,
    payload: UpdateJstProjectServiceUrlDto,
  ) => Promise<JstProjectEntity | null>;

  deleteOne: (projectId: string) => Promise<JstProjectEntity | null>;
}
