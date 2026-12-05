import { UserArticleLabelService } from "./application/service";
import { IUserArticleLabelRepository } from "./domain/repository.interface";
import { UserArticleLabelController } from "./presentation/controller";

interface deps {
  userArticleLabelRepository: IUserArticleLabelRepository;
}

export function createUserArticleLabelModule(deps: deps) {
  const service = new UserArticleLabelService(deps.userArticleLabelRepository);
  const controller = new UserArticleLabelController(service);

  return {
    controller,
  };
}
