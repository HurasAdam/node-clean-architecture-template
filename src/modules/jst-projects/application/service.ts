import { CONFLICT, NOT_FOUND } from "../../../constants/http";
import appAssert from "../../../utils/appAssert";
import { IJstSchoolRepository } from "../../jst-schools/domain/repository.interface";
import { IJstProjectRepository } from "../domain/repository.interface";
import { findOptions } from "../domain/types";
import { AddJstProjectDto } from "../dto/add";
import { UpdateJstProjectDescriptionDto } from "../dto/update-description";
import { UpdateJstProjectNameDto } from "../dto/update-name.dto";
import { UpdateJstProjectServiceUrlDto } from "../dto/update-service-url.dto";

export class JstProjectService {
  private jstProjectRepository: IJstProjectRepository;
  private jstSchoolRepository: IJstSchoolRepository;

  constructor(
    jstProjectRepository: IJstProjectRepository,
    jstSchoolRepository: IJstSchoolRepository,
  ) {
    this.jstProjectRepository = jstProjectRepository;
    this.jstSchoolRepository = jstSchoolRepository;
  }

  async add(currentUserId: string, payload: AddJstProjectDto) {
    const projectExists = await this.jstProjectRepository.existsByName(
      payload.name,
    );

    appAssert(
      !projectExists,
      CONFLICT,
      "JST project with this name already exists",
    );

    return this.jstProjectRepository.add(currentUserId, payload);
  }

  async find(options: findOptions = {}) {
    const projects = await this.jstProjectRepository.find(options);

    const projectIds = projects.map((project) => project.id);

    const schoolsCounts =
      await this.jstSchoolRepository.countSchoolsByProjectIds(projectIds);

    const countsMap = new Map(
      schoolsCounts.map((item) => [item.projectId, item.count]),
    );

    return projects.map((project) => ({
      ...project,
      schoolsCount: countsMap.get(project.id) ?? 0,
    }));
  }
  async findOne(projectId: string) {
    const jstProject = await this.jstProjectRepository.findOne(projectId);

    appAssert(jstProject, NOT_FOUND, "JST Project not found.");

    const schools = await this.jstSchoolRepository.findByProjectId(projectId);

    return {
      ...jstProject,
      schools,
    };
  }
  async toggleStatus(projectId: string) {
    const jstProject = await this.jstProjectRepository.findOne(projectId);

    appAssert(jstProject, NOT_FOUND, "JST Project not found.");

    const newStatus = !jstProject.isPublic;

    return this.jstProjectRepository.updateStatus(projectId, newStatus);
  }

  async updateName(projectId: string, payload: UpdateJstProjectNameDto) {
    const existingJstProject =
      await this.jstProjectRepository.findOne(projectId);
    appAssert(existingJstProject, NOT_FOUND, "JST Project Not found");

    const jstProjectWithSameName = await this.jstProjectRepository.findByName(
      payload.name,
    );

    appAssert(
      !jstProjectWithSameName || jstProjectWithSameName.id === projectId,
      CONFLICT,
      "JST Project with this name already exists.",
    );

    return this.jstProjectRepository.updateName(projectId, payload);
  }

  async updateDescription(
    projectId: string,
    payload: UpdateJstProjectDescriptionDto,
  ) {
    const existingJstProject =
      await this.jstProjectRepository.findOne(projectId);
    appAssert(existingJstProject, NOT_FOUND, "JST Project Not found");

    return this.jstProjectRepository.updateDescription(projectId, payload);
  }

  async updateServiceUrl(
    projectId: string,
    payload: UpdateJstProjectServiceUrlDto,
  ) {
    const existingJstProject =
      await this.jstProjectRepository.findOne(projectId);
    appAssert(existingJstProject, NOT_FOUND, "JST Project Not found");
    return this.jstProjectRepository.updateServiceUrl(projectId, payload);
  }

  async deleteOne(projectId: string) {
    const existingJstProject =
      await this.jstProjectRepository.findOne(projectId);

    appAssert(existingJstProject, NOT_FOUND, "JST Project not found.");

    await this.jstSchoolRepository.deleteSchoolsByProjectId(projectId);

    return this.jstProjectRepository.deleteOne(projectId);
  }
}
