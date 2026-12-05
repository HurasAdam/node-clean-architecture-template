import { NOT_FOUND } from "../../../constants/http";
import appAssert from "../../../utils/appAssert";
import { IUserArticleLabelRepository } from "../../user-article-labels/domain/repository.interface";
import { IUserLabelRepository } from "../domain/repository.interface";
import { CreateUserLabelDto } from "../dto/add";
import { UpdateUserLabelDto } from "../dto/update";

export class UserLabelService {
  private userLabelRepository: IUserLabelRepository;
  private userArticleLabelRepository: IUserArticleLabelRepository;
  constructor(
    userLabelRepository: IUserLabelRepository,
    userArticleLabelRepository: IUserArticleLabelRepository,
  ) {
    this.userLabelRepository = userLabelRepository;
    this.userArticleLabelRepository = userArticleLabelRepository;
  }

  add(userId: string, payload: CreateUserLabelDto) {
    return this.userLabelRepository.add(userId, payload);
  }

  findMyLabels(userId: string) {
    return this.userLabelRepository.findMyLabels(userId);
  }

  updateOne(userId: string, labelId: string, payload: UpdateUserLabelDto) {
    return this.userLabelRepository.updateOne(userId, labelId, payload);
  }

  async deleteOne(userId: string, labelId: string) {
    const deletedLabel = await this.userLabelRepository.deleteOne(
      userId,
      labelId,
    );

    appAssert(deletedLabel, NOT_FOUND, "User label not found");

    await this.userArticleLabelRepository.deleteByLabel(userId, labelId);

    return deletedLabel;
  }
}
