import { IUserArticleLabelRepository } from "../user-article-labels/domain/repository.interface";
import { UserLabelService } from "./application/service";
import { IUserLabelRepository } from "./domain/repository.interface";
import { UserLabelController } from "./presentation/controller";

interface deps {
  userLabelRepository: IUserLabelRepository;
  userArticleLabelRepository: IUserArticleLabelRepository;
}

export function createUserLabelModule(deps: deps) {
  const service = new UserLabelService(
    deps.userLabelRepository,
    deps.userArticleLabelRepository,
  );
  const controller = new UserLabelController(service);

  return {
    controller,
  };
}
