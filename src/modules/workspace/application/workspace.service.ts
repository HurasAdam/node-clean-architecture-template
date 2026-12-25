import { FORBIDDEN, NOT_FOUND } from "../../../constants/http";
import appAssert from "../../../utils/appAssert";
import { IUserRepository } from "../../users/domain/user.repository.interface";
import { IWorkspaceArticleRepository } from "../../workspace-articles/domain/repository.interface";
import {
  DEFAULT_MEMBER_PERMISSIONS,
  OWNER_PERMISSIONS,
} from "../../workspace-members/domain/permissions";
import { IWorkspaceMemberRepository } from "../../workspace-members/domain/repository.interface";
import { IWorkspaceRepository } from "../domain/repository.interface";
import { AddWorkspaceDto } from "../dto/add";
import { UpdateWorkspaceDto } from "../dto/update";

export class WorkspaceService {
  private workspaceRepository: IWorkspaceRepository;
  private workspaceMemberRepository: IWorkspaceMemberRepository;
  private workspaceArticleRepository: IWorkspaceArticleRepository;
  private userRepository: IUserRepository;

  constructor(
    workspaceRepository: IWorkspaceRepository,
    workspaceMemberRepository: IWorkspaceMemberRepository,
    workspaceArticleRepository: IWorkspaceArticleRepository,
    userRepository: IUserRepository,
  ) {
    this.workspaceRepository = workspaceRepository;
    this.workspaceMemberRepository = workspaceMemberRepository;
    this.workspaceArticleRepository = workspaceArticleRepository;
    this.userRepository = userRepository;
  }

  async add(userId: string, payload: AddWorkspaceDto) {
    const workspace = await this.workspaceRepository.add(userId, payload);

    const members = payload.members.map((memberId) => ({
      workspaceId: workspace.id,
      userId: memberId,
      permissions: DEFAULT_MEMBER_PERMISSIONS,
    }));

    await this.workspaceMemberRepository.addMany([
      {
        workspaceId: workspace.id,
        userId,
        permissions: OWNER_PERMISSIONS,
      },
      ...members,
    ]);

    return workspace;
  }

  async findUserWorkspaceMembership(
    currentUserId: string,
    workspaceId: string,
  ) {
    const member = await this.workspaceMemberRepository.findByUserAndWorkspace(
      currentUserId,
      workspaceId,
    );

    appAssert(member, FORBIDDEN, "You do not have access to this workspace");

    const workspace = await this.workspaceRepository.findOne(workspaceId);

    const isOwner = workspace?.isOwner(currentUserId) ?? false;

    return {
      ...member,
      isOwner,
    };
  }

  async find() {
    const workspaces = await this.workspaceRepository.find();

    const [counts, owners] = await Promise.all([
      this.workspaceArticleRepository.countByWorkspaces(
        workspaces.map((workspace) => workspace.id),
      ),
      this.userRepository.findByIds([
        ...new Set(workspaces.map((workspace) => workspace.owner)),
      ]),
    ]);

    const countsMap = new Map(
      counts.map((item) => [item.workspaceId, item.articlesCount]),
    );

    const ownersMap = new Map(owners.map((owner) => [owner.id, owner]));

    return workspaces.map(({ inviteCode, ...workspace }) => {
      const owner = ownersMap.get(workspace.owner);

      return {
        ...workspace,
        owner: owner ? { name: owner.name, surname: owner.surname } : null,
        articlesCount: countsMap.get(workspace.id) ?? 0,
      };
    });
  }
  async findOne(workspaceId: string, userId: string) {
    const workspace = await this.workspaceRepository.findOne(workspaceId);
    appAssert(workspace, NOT_FOUND, "Workspace not found");
    const isOwner = workspace.isOwner(userId);

    return {
      id: workspace.id,
      name: workspace.name,
      description: workspace.description,
      labelColor: workspace.labelColor,
      emoji: workspace.emoji,
      iconKey: workspace.iconKey,
      ...(isOwner && {
        inviteCode: workspace.inviteCode,
      }),
    };
  }

  async updateOne(
    workspaceId: string,
    userId: string,
    payload: UpdateWorkspaceDto,
  ) {
    const workspace = await this.workspaceRepository.findOne(workspaceId);
    appAssert(workspace, NOT_FOUND, "Workspace not found");

    const currentMember =
      await this.workspaceMemberRepository.findByUserAndWorkspace(
        userId,
        workspaceId,
      );

    appAssert(
      currentMember,
      FORBIDDEN,
      "You do not have access to this workspace",
    );

    const isOwner = workspace.isOwner(userId);
    appAssert(
      isOwner || currentMember?.permissions.editWorkspace,
      FORBIDDEN,
      "You do not have permission to perform this action",
    );
    await this.workspaceRepository.updateOne(workspaceId, payload);
  }
}
