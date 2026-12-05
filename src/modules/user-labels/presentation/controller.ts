import { CREATED, NO_CONTENT, OK } from "../../../constants/http";
import catchErrors from "../../../utils/catchErrors";
import { UserLabelService } from "../application/service";
import { createUserLabelDto } from "../dto/add";
import { updateUserLabelDto } from "../dto/update";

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

  updateOne = catchErrors(async (req, res) => {
    const { labelId } = req.params;
    const { userId } = req;
    const payload = updateUserLabelDto.parse(req.body);
    await this.userLabelService.updateOne(userId, labelId, payload);
    return res.sendStatus(NO_CONTENT);
  });

  deleteOne = catchErrors(async (req, res) => {
    const { labelId } = req.params;
    const { userId } = req;
    const serviceReponse = await this.userLabelService.deleteOne(
      userId,
      labelId,
    );
    return res.sendStatus(NO_CONTENT);
  });
}
