import { UserLabelService } from "./application/service";
import { IUserLabelRepository } from "./domain/repository.interface";
import { UserLabelController } from "./presentation/controller";

interface deps {
  userLabelRepository: IUserLabelRepository;
}

export function createUserLabelModule(deps: deps) {
  const service = new UserLabelService(deps.userLabelRepository);
  const controller = new UserLabelController(service);

  return {
    controller,
  };
}
