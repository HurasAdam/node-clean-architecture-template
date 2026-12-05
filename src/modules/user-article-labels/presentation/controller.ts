import { CREATED } from "../../../constants/http";
import catchErrors from "../../../utils/catchErrors";
import { UserArticleLabelService } from "../application/service";
import { createUserArticleLabelDto } from "../dto/add";

export class UserArticleLabelController {
  private userArticleLabelService: UserArticleLabelService;

  constructor(userArticleLabelService: UserArticleLabelService) {
    this.userArticleLabelService = userArticleLabelService;
  }

  add = catchErrors(async (req, res) => {
    const payload = createUserArticleLabelDto.parse(req.body);
    const { userId } = req;
    await this.userArticleLabelService.add(userId, payload);

    return res.sendStatus(CREATED);
  });
}
