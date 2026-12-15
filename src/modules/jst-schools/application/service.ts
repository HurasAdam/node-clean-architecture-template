import { IJstSchoolRepository } from "../domain/repository.interface";
import { AddJstSchoolDto } from "../dto/add";

export class JstSchoolService {
  private jstSchoolrepository: IJstSchoolRepository;

  constructor(jstSchoolRepository: IJstSchoolRepository) {
    this.jstSchoolrepository = jstSchoolRepository;
  }

  async add(payload: AddJstSchoolDto) {
    return await this.jstSchoolrepository.add(payload);
  }
}
