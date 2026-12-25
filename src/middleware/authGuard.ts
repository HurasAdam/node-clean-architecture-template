/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { NextFunction, Request, Response } from "express";
import AppErrorCode from "../constants/appErrorCode";
import { UNAUTHORIZED } from "../constants/http";
import { IRoleRepository } from "../modules/roles/domain/role.repository.interface";
import { ISessionRepository } from "../modules/sessions/domain/session.repository.interface";
import { IUserRepository } from "../modules/users/domain/user.repository.interface";
import appAssert from "../utils/appAssert";
import catchErrors from "../utils/catchErrors";
import { verifyToken } from "../utils/jwt";

export class AuthMiddleware {
  private userRepository: IUserRepository;
  private sessionRepository: ISessionRepository;
  private roleRepository: IRoleRepository;
  constructor(
    userRepository: IUserRepository,
    sessionRepository: ISessionRepository,
    roleRepository: IRoleRepository,
  ) {
    this.userRepository = userRepository;
    this.sessionRepository = sessionRepository;
    this.roleRepository = roleRepository;
  }

  authenticate = catchErrors(
    async (req: Request, res: Response, next: NextFunction) => {
      const token = req.cookies.accessToken;
      appAssert(
        token,
        UNAUTHORIZED,
        "Not authorized",
        AppErrorCode.InvalidAccessToken,
      );
      const { payload, error } = verifyToken(token);

      appAssert(
        payload,
        UNAUTHORIZED,
        error === "jwt expired" ? "Token expired" : "Invalid token",
        AppErrorCode.InvalidAccessToken,
      );

      const user = await this.userRepository.findOneById(
        payload.userId.toString(),
      );

      const session = await this.sessionRepository.findOneById(
        payload.sessionId.toString(),
      );

      appAssert(user, UNAUTHORIZED, "User not found");

      const userRole = await this.roleRepository.findOneById(user.role);

      appAssert(session, UNAUTHORIZED, "Session invalidated");

      req.user = { ...user, role: userRole };

      req.userId = payload.userId.toString();
      req.sessionId = payload.sessionId.toString();

      next();
    },
  );

  requirePermissions = (permissions: string[]) =>
    catchErrors(async (req, res, next) => {});
}
