import { CREATED } from "../../../constants/http";
import catchErrors from "../../../utils/catchErrors";
import { JstSchoolService } from "../application/service";
import { addJstSchoolDto } from "../dto/add";

export class JstSchoolController {
  private jstSchoolService: JstSchoolService;

  constructor(jstSchoolService: JstSchoolService) {
    this.jstSchoolService = jstSchoolService;
  }

  add = catchErrors(async (req, res) => {
    const payload = addJstSchoolDto.parse(req.body);

    await this.jstSchoolService.add(payload);

    return res.sendStatus(CREATED);
  });
}
