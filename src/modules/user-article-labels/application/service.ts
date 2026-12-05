import { IUserArticleLabelRepository } from "../domain/repository.interface";
import { CreateUserArticleLabelDto } from "../dto/add";

export class UserArticleLabelService {
  private userArticleLabelRepository: IUserArticleLabelRepository;

  constructor(userArticleLabelRepository: IUserArticleLabelRepository) {
    this.userArticleLabelRepository = userArticleLabelRepository;
  }

  async add(userId: string, payload: CreateUserArticleLabelDto) {
    return this.userArticleLabelRepository.add(userId, payload);
  }
}
