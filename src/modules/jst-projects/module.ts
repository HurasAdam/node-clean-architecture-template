import { IJstSchoolRepository } from "../jst-schools/domain/repository.interface";
import { JstProjectService } from "./application/service";
import { IJstProjectRepository } from "./domain/repository.interface";
import { JstProjectController } from "./presentation/controller";

interface deps {
  jstProjectRepository: IJstProjectRepository;
  jstSchoolRepository: IJstSchoolRepository;
}

export const createJstProjectModule = (deps: deps) => {
  const service = new JstProjectService(
    deps.jstProjectRepository,
    deps.jstSchoolRepository,
  );
  const controller = new JstProjectController(service);

  return {
    controller,
  };
};
