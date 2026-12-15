import { JstSchoolService } from "./application/service";
import { IJstSchoolRepository } from "./domain/repository.interface";
import { JstSchoolController } from "./presentation/controller";

interface deps {
  jstSchoolRepository: IJstSchoolRepository;
}

export function createJstSchoolModule(deps: deps) {
  const service = new JstSchoolService(deps.jstSchoolRepository);
  const controller = new JstSchoolController(service);

  return {
    controller,
  };
}
