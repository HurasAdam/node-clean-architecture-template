import { IUserLabelRepository } from "../domain/repository.interface";
import { CreateUserLabelDto } from "../dto/add";

export class UserLabelService {
  private userLabelRepository: IUserLabelRepository;
  constructor(userLabelRepository: IUserLabelRepository) {
    this.userLabelRepository = userLabelRepository;
  }

  add(userId: string, payload: CreateUserLabelDto) {
    return this.userLabelRepository.add(userId, payload);
  }

  findMyLabels(userId: string) {
    return this.userLabelRepository.findMyLabels(userId);
  }

  updateOne(userId: string, labelId: string, payload: unknown) {
    return this.userLabelRepository.updateOne(userId, labelId, payload);
  }

  deleteOne(userId: string, labelId: string) {
    return this.userLabelRepository.deleteOne(userId, labelId);
  }
}
