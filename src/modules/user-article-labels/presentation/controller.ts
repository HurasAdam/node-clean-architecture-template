import { OK } from "../../../constants/http";
import catchErrors from "../../../utils/catchErrors";
import { UserArticleLabelService } from "../application/service";
import { createUserArticleLabelDto } from "../dto/add";

export class UserArticleLabelController {
  private userArticleLabelService: UserArticleLabelService;

  constructor(userArticleLabelService: UserArticleLabelService) {
    this.userArticleLabelService = userArticleLabelService;
  }

  setUserArticleLabel = catchErrors(async (req, res) => {
    const payload = createUserArticleLabelDto.parse(req.body);
    const { userId } = req;

    await this.userArticleLabelService.setLabel(userId, payload);

    return res.sendStatus(OK);
  });

  findByArticleId = catchErrors(async (req, res) => {
    const { articleId } = req.params;
    const { userId } = req;
    const serviceResponse = await this.userArticleLabelService.findByArticleId(
      userId,
      articleId,
    );

    return res.status(OK).json(serviceResponse);
  });

  removeUserArticleLabel = catchErrors(async (req, res) => {
    const { userArticleLabelId } = req.params;
    const { userId } = req;

    await this.userArticleLabelService.removeUserArticleLabel(
      userId,
      userArticleLabelId,
    );

    return res.sendStatus(OK);
  });
}
