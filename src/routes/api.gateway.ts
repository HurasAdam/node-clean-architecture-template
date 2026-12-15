/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { Router } from "express";
import { Container } from "../app/initContainer";
import { createAdminRoutes } from "../modules/admin/presentation/admin.route";
import { createArticleAuditLogsRoutes } from "../modules/article-audit-log/presentation/route";
import { createArticleResponseVariantRoutes } from "../modules/articleResponseVariants/presentation/route";
import { createArticleRoutes } from "../modules/articles/presentation/article.route";
import { createAuthRoutes } from "../modules/auth/presentation/auth.route";
import { createContactRegistryRoutes } from "../modules/contactRegistry/presentation/route";
import { createFaqItemRoutes } from "../modules/faq-item/presentation/route";
import { createFaqRoutes } from "../modules/faqs/presentation/routes";
import { createJstProjectRoute } from "../modules/jst-projects/presentation/route";
import { createJstSchoolRoutes } from "../modules/jst-schools/presentation/route";
import { createProductCategoryRoutes } from "../modules/product-categories/presentation/product-category.route";
import { createProductTopicRoutes } from "../modules/product-topics/presentation/product-topic.route";
import { createProductRoutes } from "../modules/products/presentation/product.route";
import { createRoleRoutes } from "../modules/roles/presentation/role.route";
import { createSessionRoutes } from "../modules/sessions/presentation/session.route";
import { createTagRoutes } from "../modules/tags/presentation/tag.route";
import { createUsefullLinkCategoryRoutes } from "../modules/useful-link-categories/presentation/usefullLinkCategory.route";
import { createUsefullLinkRoutes } from "../modules/useful-links/presentation/usefull-link.route";
import { createUserArticleLabelRoutes } from "../modules/user-article-labels/presentation/route";
import { createUserLabelRoutes } from "../modules/user-labels/presentation/route";
import { createUserRoutes } from "../modules/users/presentation/user.route";
import { createWorkspaceArticleResponseVariantRoutes } from "../modules/workspace-article-response-variants/presentation/route";
import { createWorkspaceArticleRoutes } from "../modules/workspace-articles/presentation/workspace-article.route";
import { createWorkspaceFolderRoutes } from "../modules/workspace-folders/presentation/workspace-folder.route";
import { createWorkspaceMemberRoutes } from "../modules/workspace-members/presentation/workspace-member.route";
import { createWorkspaceRoutes } from "../modules/workspace/presentation/workspace.route";

/**
 * Creates and configures the main API router.
 *
 * This is the composition root for all HTTP routes.
 * It wires modules with shared dependencies from the DI container.
 *
 * @param container - Application dependency container
 * @returns Configured Express router
 */

export function createApiRouter(container: Container) {
  const router = Router();

  router.get("/", (req, res) => {
    return res.status(200).json({
      message: " API is Live",
      status: "ok",
      service: "knowledge-base-api",
      version: "1.0.0",
      docs: "Soon",
      timestamp: new Date().toISOString(),
    });
  });

  /**
   * Auth
   */
  router.use("/auth", createAuthRoutes(container));

  /**
   * Sessions
   */
  router.use(
    "/sessions",
    container.authGuard.authenticate,
    createSessionRoutes(container),
  );

  /**
   * Admin
   */
  router.use(
    "/admin",
    container.authGuard.authenticate,
    createAdminRoutes(container),
  );

  /**
   * Users
   */
  router.use(
    "/users",
    container.authGuard.authenticate,
    createUserRoutes(container),
  );

  /**
   * User labels
   */
  router.use(
    "/user-labels",
    container.authGuard.authenticate,
    createUserLabelRoutes(container),
  );

  /**
   * User article labels
   */
  router.use(
    "/user-article-labels",
    container.authGuard.authenticate,
    createUserArticleLabelRoutes(container),
  );

  /**
   * Roles
   */

  router.use(
    "/roles",
    container.authGuard.authenticate,
    createRoleRoutes(container),
  );

  /**
   * Articles
   */

  router.use(
    "/articles",
    container.authGuard.authenticate,
    createArticleRoutes(container),
  );

  /**
   * Article response variants
   */

  router.use(
    "/article-response-variants",
    container.authGuard.authenticate,
    createArticleResponseVariantRoutes(container),
  );

  /**
   * Article audit logs
   */

  router.use(
    "/article-audit-logs",
    container.authGuard.authenticate,
    createArticleAuditLogsRoutes(container),
  );

  /**
   * Faqs
   */

  router.use(
    "/faqs",
    container.authGuard.authenticate,
    createFaqRoutes(container),
  );

  /**
   * Faq Items
   */

  router.use(
    "/faq-items",
    container.authGuard.authenticate,
    createFaqItemRoutes(container),
  );

  /**
   * Tags
   */

  router.use(
    "/tags",
    container.authGuard.authenticate,
    createTagRoutes(container),
  );

  /**
   * Products
   */

  router.use(
    "/products",
    container.authGuard.authenticate,
    createProductRoutes(container),
  );

  /**
   * Product categories
   */

  router.use(
    "/product-categories",
    container.authGuard.authenticate,
    createProductCategoryRoutes(container),
  );

  /**
   * Product topics
   */

  router.use(
    "/product-topics",
    container.authGuard.authenticate,
    createProductTopicRoutes(container),
  );

  /**
   * Contact registry
   */

  router.use(
    "/contact-registry",
    container.authGuard.authenticate,
    createContactRegistryRoutes(container),
  );

  /**
   * Usefull links
   */

  router.use(
    "/usefull-links",
    container.authGuard.authenticate,
    createUsefullLinkRoutes(container),
  );

  /**
   * Usefull link categories
   */

  router.use(
    "/usefull-link-categories",
    container.authGuard.authenticate,
    createUsefullLinkCategoryRoutes(container),
  );

  /**
   * Jst projects
   */

  router.use(
    "/jst-projects",
    container.authGuard.authenticate,
    createJstProjectRoute(container),
  );

  /**
   * Jst schools
   */

  router.use(
    "/jst-schools",
    container.authGuard.authenticate,
    createJstSchoolRoutes(container),
  );

  /**
   * Workspaces
   */

  router.use(
    "/workspaces",
    container.authGuard.authenticate,
    createWorkspaceRoutes(container),
  );

  /**
   * Workspace members
   */

  router.use(
    "/workspace-members",
    container.authGuard.authenticate,
    createWorkspaceMemberRoutes(container),
  );

  /**
   * Workspace folders
   */

  router.use(
    "/workspace-folders",
    container.authGuard.authenticate,
    createWorkspaceFolderRoutes(container),
  );

  /**
   * Workspace articles
   */

  router.use(
    "/workspace-articles",
    container.authGuard.authenticate,
    createWorkspaceArticleRoutes(container),
  );

  /**
   * workspace article response variants
   */

  router.use(
    "/workspace-article-response-variants",
    container.authGuard.authenticate,
    createWorkspaceArticleResponseVariantRoutes(container),
  );

  return router;
}
