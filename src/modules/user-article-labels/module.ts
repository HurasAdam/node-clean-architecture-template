import { IUserLabelRepository } from "../user-labels/domain/repository.interface";
import { UserArticleLabelService } from "./application/service";
import { IUserArticleLabelRepository } from "./domain/repository.interface";
import { UserArticleLabelController } from "./presentation/controller";

interface deps {
  userArticleLabelRepository: IUserArticleLabelRepository;
  userLabelRepository: IUserLabelRepository;
}

export function createUserArticleLabelModule(deps: deps) {
  const service = new UserArticleLabelService(
    deps.userArticleLabelRepository,
    deps.userLabelRepository,
  );
  const controller = new UserArticleLabelController(service);

  return {
    controller,
  };
}
