import { AddFaqItemDto } from "../dto/add";
import { UpdateFaqItemDto } from "../dto/update";
import { FAqItemEntity } from "./entity";

export interface IFaqItemRepository {
  add(currentUserId: string, payload: AddFaqItemDto): Promise<void>;

  countByFaqIds(faqIds: string[]): Promise<{ faqId: string; count: number }[]>;

  findOneById(faqItemId: string): Promise<FAqItemEntity | null>;

  findByFaqId(faqId: string): Promise<FAqItemEntity[]>;

  updateOne(
    faqItemId: string,
    payload: UpdateFaqItemDto,
  ): Promise<FAqItemEntity | null>;

  deleteOne(faqItemId: string): Promise<FAqItemEntity | null>;

  deleteAllByFaqId(faqId: string): Promise<void>;
}
