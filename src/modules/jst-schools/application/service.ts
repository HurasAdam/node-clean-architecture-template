import { NOT_FOUND } from "../../../constants/http";
import appAssert from "../../../utils/appAssert";
import { IJstSchoolRepository } from "../domain/repository.interface";
import { AddJstSchoolDto } from "../dto/add";
import { UpdateJstSchoolDto } from "../dto/update";

export class JstSchoolService {
  private jstSchoolRepository: IJstSchoolRepository;

  constructor(jstSchoolRepository: IJstSchoolRepository) {
    this.jstSchoolRepository = jstSchoolRepository;
  }

  async add(payload: AddJstSchoolDto) {
    return await this.jstSchoolRepository.add(payload);
  }

  async updateOne(schoolId: string, payload: UpdateJstSchoolDto) {
    const school = await this.jstSchoolRepository.findOne(schoolId);

    appAssert(school, NOT_FOUND, "JST School not found.");

    return this.jstSchoolRepository.updateOne(schoolId, payload);
  }

  async deleteOne(schoolId: string) {
    const school = await this.jstSchoolRepository.findOne(schoolId);

    appAssert(school, NOT_FOUND, "JST School not found.");

    return this.jstSchoolRepository.deleteOne(schoolId);
  }
}
