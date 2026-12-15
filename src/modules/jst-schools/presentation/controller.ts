import { CREATED, NO_CONTENT } from "../../../constants/http";
import catchErrors from "../../../utils/catchErrors";
import { JstSchoolService } from "../application/service";
import { addJstSchoolDto } from "../dto/add";
import { updateJstSchoolDto } from "../dto/update";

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

  updateOne = catchErrors(async (req, res) => {
    const { schoolId } = req.params;
    const payload = updateJstSchoolDto.parse(req.body);

    await this.jstSchoolService.updateOne(schoolId, payload);

    return res.sendStatus(NO_CONTENT);
  });

  deleteOne = catchErrors(async (req, res) => {
    const { schoolId } = req.params;

    await this.jstSchoolService.deleteOne(schoolId);

    return res.sendStatus(NO_CONTENT);
  });
}
