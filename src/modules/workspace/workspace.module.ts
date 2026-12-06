/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { IUserRepository } from "../users/domain/user.repository.interface";
import { IWorkspaceArticleRepository } from "../workspace-articles/domain/repository.interface";
import { IWorkspaceMemberRepository } from "../workspace-members/domain/repository.interface";
import { WorkspaceService } from "./application/workspace.service";
import { IWorkspaceRepository } from "./domain/repository.interface";
import { WorkspaceController } from "./presentation/workspace.controller";

interface deps {
  workspaceRepository: IWorkspaceRepository;
  workspaceMemberRepository: IWorkspaceMemberRepository;
  workspaceArticleRepository: IWorkspaceArticleRepository;
  userRepository: IUserRepository;
}

export function createWorkspaceModule(deps: deps) {
  const service = new WorkspaceService(
    deps.workspaceRepository,
    deps.workspaceMemberRepository,
    deps.workspaceArticleRepository,
    deps.userRepository,
  );
  const controller = new WorkspaceController(service);

  return {
    controller,
  };
}
