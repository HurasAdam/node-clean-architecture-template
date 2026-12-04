import { CREATED, OK } from "../../../constants/http";
import catchErrors from "../../../utils/catchErrors";
import { UserLabelService } from "../application/service";
import { createUserLabelDto } from "../dto/add";

export class UserLabelController {
  private userLabelService: UserLabelService;

  constructor(userLabelService: UserLabelService) {
    this.userLabelService = userLabelService;
  }

  add = catchErrors(async (req, res) => {
    const payload = createUserLabelDto.parse(req.body);
    const { userId } = req;

    await this.userLabelService.add(userId, payload);
    return res.sendStatus(CREATED);
  });

  findMyLabels = catchErrors(async (req, res) => {
    const { userId } = req;
    const serviceReponse = await this.userLabelService.findMyLabels(userId);
    return res.status(OK).json(serviceReponse);
  });
}
