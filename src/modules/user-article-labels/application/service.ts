import AppErrorCode from "../../../constants/appErrorCode";
import { NOT_FOUND } from "../../../constants/http";
import appAssert from "../../../utils/appAssert";
import { IUserLabelRepository } from "../../user-labels/domain/repository.interface";
import { IUserArticleLabelRepository } from "../domain/repository.interface";
import { CreateUserArticleLabelDto } from "../dto/add";

export class UserArticleLabelService {
  private userArticleLabelRepository: IUserArticleLabelRepository;
  private userLabelRepository: IUserLabelRepository;

  constructor(
    userArticleLabelRepository: IUserArticleLabelRepository,
    userLabelRepository: IUserLabelRepository,
  ) {
    this.userArticleLabelRepository = userArticleLabelRepository;
    this.userLabelRepository = userLabelRepository;
  }

  async setLabel(userId: string, payload: CreateUserArticleLabelDto) {
    const label = await this.userLabelRepository.findById(
      userId,
      payload.labelId,
    );

    appAssert(label, NOT_FOUND, "User label not found", AppErrorCode.NotFound);

    return this.userArticleLabelRepository.setLabel(userId, payload);
  }

  async findByArticleId(userId: string, articleId: string) {
    const userArticleLabel =
      await this.userArticleLabelRepository.findByArticleId(userId, articleId);

    if (!userArticleLabel) {
      return {
        userArticleLabelId: null,
        label: null,
      };
    }

    const label = await this.userLabelRepository.findById(
      userId,
      userArticleLabel.labelId,
    );

    if (!label) {
      return {
        userArticleLabelId: null,
        label: null,
      };
    }

    return {
      userArticleLabelId: userArticleLabel.id,
      label: {
        id: label.id,
        name: label.name,
        color: label.color,
      },
    };
  }

  async removeUserArticleLabel(userId: string, userArticleLabelId: string) {
    const isRemoved =
      await this.userArticleLabelRepository.removeUserArticleLabel(
        userId,
        userArticleLabelId,
      );

    appAssert(
      isRemoved,
      NOT_FOUND,
      "User article label not found",
      AppErrorCode.NotFound,
    );
  }
}
