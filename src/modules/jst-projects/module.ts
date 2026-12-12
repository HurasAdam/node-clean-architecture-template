import { JstProjectService } from "./application/service";
import { IJstProjectRepository } from "./domain/repository.interface";
import { JstProjectController } from "./presentation/controller";

interface deps {
  jstProjectRepository: IJstProjectRepository;
}

export const createJstProjectModule = (deps: deps) => {
  const service = new JstProjectService(deps.jstProjectRepository);
  const controller = new JstProjectController(service);

  return {
    controller,
  };
};
