import { NOT_FOUND } from "../../../constants/http";
import appAssert from "../../../utils/appAssert";
import { IFaqItemRepository } from "../domain/repository.interface";
import { AddFaqItemDto } from "../dto/add";
import { UpdateFaqItemDto } from "../dto/update";

export class FaqItemService {
  private faqItemRepository: IFaqItemRepository;

  constructor(faqItemRepository: IFaqItemRepository) {
    this.faqItemRepository = faqItemRepository;
  }

  async add(currentUserId: string, payload: AddFaqItemDto) {
    return this.faqItemRepository.add(currentUserId, payload);
  }

  async findByFaqIq(faqId: string) {
    return this.faqItemRepository.findByFaqId(faqId);
  }

  async updateOne(faqItemId: string, payload: UpdateFaqItemDto) {
    const existingFaqItem = await this.faqItemRepository.findOneById(faqItemId);

    appAssert(existingFaqItem, NOT_FOUND, "FAQ question not found");

    return this.faqItemRepository.updateOne(faqItemId, payload);
  }

  async deleteOne(faqItemId: string) {
    const existingFaqItem = await this.faqItemRepository.findOneById(faqItemId);

    appAssert(existingFaqItem, NOT_FOUND, "FAQ question not found");

    return this.faqItemRepository.deleteOne(faqItemId);
  }
}
