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
}
