import { CREATED, NO_CONTENT, OK } from "../../../constants/http";
import catchErrors from "../../../utils/catchErrors";
import { JstProjectService } from "../application/service";
import { addJstProjectDto } from "../dto/add";
import { updateJstProjectDescriptionDto } from "../dto/update-description";
import { updateJstProjectNameDto } from "../dto/update-name.dto";
import { updateJstProjectServiceUrlDto } from "../dto/update-service-url.dto";

export class JstProjectController {
  private jstProjectService: JstProjectService;

  constructor(jstProjectService: JstProjectService) {
    this.jstProjectService = jstProjectService;
  }

  add = catchErrors(async (req, res) => {
    const payload = addJstProjectDto.parse(req.body);
    const { userId: currentUserId } = req;

    await this.jstProjectService.add(currentUserId, payload);

    return res.sendStatus(CREATED);
  });

  find = catchErrors(async (req, res) => {
    const serviceResponse = await this.jstProjectService.find();
    return res.status(OK).json(serviceResponse);
  });

  findPublic = catchErrors(async (req, res) => {
    console.log(req.user);
    const serviceResponse = await this.jstProjectService.find({
      isPublicOnly: true,
    });

    return res.status(OK).json(serviceResponse);
  });

  findOne = catchErrors(async (req, res) => {
    const { projectId } = req.params;
    const serviceResponse = await this.jstProjectService.findOne(projectId);
    return res.status(OK).json(serviceResponse);
  });

  toggleStatus = catchErrors(async (req, res) => {
    const { projectId } = req.params;
    const serviceResponse =
      await this.jstProjectService.toggleStatus(projectId);
    return res.status(OK).json(serviceResponse);
  });

  updateName = catchErrors(async (req, res) => {
    const { projectId } = req.params;
    const payload = updateJstProjectNameDto.parse(req.body);
    await this.jstProjectService.updateName(projectId, payload);
    return res.sendStatus(NO_CONTENT);
  });

  updateDescription = catchErrors(async (req, res) => {
    const { projectId } = req.params;
    const payload = updateJstProjectDescriptionDto.parse(req.body);
    await this.jstProjectService.updateDescription(projectId, payload);
    return res.sendStatus(NO_CONTENT);
  });

  updateServiceUrl = catchErrors(async (req, res) => {
    const { projectId } = req.params;
    const payload = updateJstProjectServiceUrlDto.parse(req.body);
    await this.jstProjectService.updateServiceUrl(projectId, payload);
    return res.sendStatus(NO_CONTENT);
  });

  deleteOne = catchErrors(async (req, res) => {
    const { projectId } = req.params;

    await this.jstProjectService.deleteOne(projectId);
    return res.sendStatus(NO_CONTENT);
  });
}
