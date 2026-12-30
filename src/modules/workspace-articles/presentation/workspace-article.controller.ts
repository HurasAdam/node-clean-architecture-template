import { CREATED, NO_CONTENT, NOT_FOUND, OK } from "../../../constants/http";
import appAssert from "../../../utils/appAssert";
import catchErrors from "../../../utils/catchErrors";
import { WorkspaceArticleService } from "../application/workspace-article.service";
import { findWorkspaceArticlesDto } from "../dto/find-workspace-articles.dto";
import { updateWorkspaceArticleDto } from "../dto/update";
import { WorkspaceArticleMapper } from "../dto/workspace-article-list-item.dto";

export class WorkspaceArticleController {
  private workspaceArticleService: WorkspaceArticleService;

  constructor(workspaceArticleService: WorkspaceArticleService) {
    this.workspaceArticleService = workspaceArticleService;
  }

  add = catchErrors(async (req, res) => {
    const payload = req.body;
    const { userId: currentUserId } = req;
    await this.workspaceArticleService.add(currentUserId, payload);

    return res.sendStatus(CREATED);
  });

  findByWorkspace = catchErrors(async (req, res) => {
    const { workspaceId } = req.params;
    const { userId: currentUserId } = req;
    const filters = findWorkspaceArticlesDto.parse(req.query);
    const serviceResponse = await this.workspaceArticleService.findByWorkspace(
      currentUserId,
      workspaceId,

      filters,
    );
    return res.status(OK).json(serviceResponse);
  });

  findOne = catchErrors(async (req, res) => {
    const { workspaceId, articleId } = req.params;
    const { userId } = req;

    const result = await this.workspaceArticleService.findOne(
      userId,
      workspaceId,
      articleId,
    );

    appAssert(result, NOT_FOUND, "Article not found");
    return res.status(OK).json(WorkspaceArticleMapper.toDetailsDto(result));
  });

  findByFolder = catchErrors(async (req, res) => {
    const { workspaceId, folderId } = req.params;
    const { userId } = req;

    const serviceResponse = await this.workspaceArticleService.findByFolder(
      userId,
      workspaceId,
      folderId,
    );

    return res
      .status(OK)
      .json(WorkspaceArticleMapper.toByFolderDto(serviceResponse));
  });

  updateOne = catchErrors(async (req, res) => {
    const payload = updateWorkspaceArticleDto.parse(req.body);
    const { userId: currentUserId } = req;
    const { workspaceId, articleId } = req.params;

    await this.workspaceArticleService.updateOne(
      currentUserId,
      workspaceId,
      articleId,
      payload,
    );
    return res.sendStatus(NO_CONTENT);
  });
}
