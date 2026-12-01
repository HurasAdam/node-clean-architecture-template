import { CONFLICT, NOT_FOUND } from "../../../constants/http";
import appAssert from "../../../utils/appAssert";
import { IFaqItemRepository } from "../../faq-item/domain/repository.interface";
import { IUserRepository } from "../../users/domain/user.repository.interface";
import { IFaqRepository } from "../domain/repository.interface";
import { AddFaqDto } from "../dto/add";
import { FaqListItemDto } from "../dto/find-list";
import { FaqDetailsDto } from "../dto/findOne";
import { UpdateFaqDescriptionDto } from "../dto/update-description.dto";
import { UpdateFaqIconDto } from "../dto/update-icon";
import { UpdateFaqTitleDto } from "../dto/update-title.dto";

export class FaqService {
  private faqRepository: IFaqRepository;
  private faqItemRepository: IFaqItemRepository;
  private userRepository: IUserRepository;

  constructor(
    faqRepository: IFaqRepository,
    faqItemRepository: IFaqItemRepository,
    userRepository: IUserRepository,
  ) {
    this.faqRepository = faqRepository;
    this.faqItemRepository = faqItemRepository;
    this.userRepository = userRepository;
  }

  async add(currentUserId: string, payload: AddFaqDto) {
    const faq = await this.faqRepository.findByTitle(payload.title);
    appAssert(!faq, CONFLICT, "FAQ with this title already exists.");

    await this.faqRepository.add(currentUserId, payload);
  }

  async find(): Promise<FaqListItemDto[]> {
    const faqs = await this.faqRepository.find();

    console.log("FAQS:", faqs);

    if (!faqs.length) return [];

    const faqIds = faqs.map((faq) => faq.id);
    const counts = await this.faqItemRepository.countByFaqIds(faqIds);

    const countsMap = new Map(counts.map(({ faqId, count }) => [faqId, count]));

    return faqs.map((faq) => ({
      ...faq,
      questionsCount: countsMap.get(faq.id) ?? 0,
    }));
  }

  async findOneById(faqId: string): Promise<FaqDetailsDto> {
    const faq = await this.faqRepository.findOneById(faqId);

    appAssert(faq, NOT_FOUND, "FAQ not found.");
    const questions = await this.faqItemRepository.findByFaqId(faq.id);

    const [user, counts] = await Promise.all([
      this.userRepository.findOneById(faq.createdBy),
      this.faqItemRepository.countByFaqIds([faq.id]),
    ]);
    const questionsCount = counts[0]?.count ?? 0;
    appAssert(user, NOT_FOUND, "FAQ creator not found.");

    return {
      id: faq.id,
      title: faq.title,
      description: faq.description,
      status: faq.status,
      iconKey: faq.iconKey,
      questionsCount,
      createdAt: faq.createdAt,
      createdBy: {
        id: user.id,
        name: user.name,
        surname: user.surname,
        email: user.email,
      },
      questions: questions.map((q) => ({
        id: q.id,
        question: q.question,
        answer: q.answer,
      })),
    };
  }

  async updateTitle(faqId: string, payload: UpdateFaqTitleDto) {
    const existingFaq = await this.faqRepository.findOneById(faqId);

    appAssert(existingFaq, NOT_FOUND, "FAQ not found.");

    const faqWithSameTitle = await this.faqRepository.findByTitle(
      payload.title,
    );

    appAssert(
      !faqWithSameTitle || faqWithSameTitle.id === faqId,
      CONFLICT,
      "FAQ with this title already exists.",
    );

    return this.faqRepository.updateTitle(faqId, payload);
  }

  async updateDescription(faqId: string, payload: UpdateFaqDescriptionDto) {
    return await this.faqRepository.updateDescription(faqId, payload);
  }

  async updateIcon(faqId: string, payload: UpdateFaqIconDto) {
    return await this.faqRepository.updateIcon(faqId, payload);
  }

  async toggleStatus(faqId: string) {
    const faq = await this.faqRepository.findOneById(faqId);

    appAssert(faq, NOT_FOUND, "FAQ not found.");

    const newStatus = faq.status === "PUBLIC" ? "UNPUBLIC" : "PUBLIC";

    if (newStatus === "PUBLIC") {
      const counts = await this.faqItemRepository.countByFaqIds([faqId]);
      const questionsCount = counts[0]?.count ?? 0;

      appAssert(
        questionsCount > 0,
        CONFLICT,
        "FAQ must contain at least one question before publication.",
      );
    }

    await this.faqRepository.updateStatus(faqId, newStatus);
  }

  async deleteOne(faqId: string) {
    const faq = await this.faqRepository.findOneById(faqId);

    appAssert(faq, NOT_FOUND, "FAQ not found.");

    await this.faqItemRepository.deleteAllByFaqId(faqId);
    await this.faqRepository.deleteOne(faqId);
  }
}
