/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { AuthMiddleware } from "../middleware/authGuard";
import { createAdminModule } from "../modules/admin/admin.module";
import { createArticleAuditLogModule } from "../modules/article-audit-log/module";
import { createArticleResponseVariantModule } from "../modules/articleResponseVariants/module";
import { createArticleModule } from "../modules/articles/article.module";
import { createAuthModule } from "../modules/auth/auth.module";
import { createContactRegistryModule } from "../modules/contactRegistry/module";
import { createFaqItemModule } from "../modules/faq-item/module";
import { createFaqModule } from "../modules/faqs/module";
import { createJstProjectModule } from "../modules/jst-projects/module";
import { createJstSchoolModule } from "../modules/jst-schools/module";
import { createProductCategoryModule } from "../modules/product-categories/product-category.module";
import { createProductTopicModule } from "../modules/product-topics/product-topic.module";
import { createProductModule } from "../modules/products/product.module";
import { createRoleModule } from "../modules/roles/role.module";
import { createSessionModule } from "../modules/sessions/session.module";
import { createTagModule } from "../modules/tags/tag.module";
import { createUsefullLinkCategoryModule } from "../modules/useful-link-categories/usefullLinkCategory.module";
import { createUsefullLinkModule } from "../modules/useful-links/usefullLink.module";
import { createUserArticleLabelModule } from "../modules/user-article-labels/module";
import { createUserLabelModule } from "../modules/user-labels/module";
import { createUserModule } from "../modules/users/user.module";
import { createWorkspaceArticleResponseVariantModule } from "../modules/workspace-article-response-variants/module";
import { createWorkspaceArticleModule } from "../modules/workspace-articles/workspace-article.module";
import { createWorkspaceFolderModule } from "../modules/workspace-folders/workspace-folder.module";
import { createWorkspaceMemberModule } from "../modules/workspace-members/workspace-member.module";
import { createWorkspaceModule } from "../modules/workspace/workspace.module";
import { initRepositories } from "./initRepositories";

export function initContainer() {
  const repositories = initRepositories();

  const userModule = createUserModule({
    userRepository: repositories.userRepository,
    roleRepository: repositories.roleRepository,
  });
  const sessionModule = createSessionModule({
    sessionRepository: repositories.sessionRepository,
  });

  const userLabelModule = createUserLabelModule({
    userLabelRepository: repositories.userLabelRepository,
    userArticleLabelRepository: repositories.userArticleLabelRepository,
  });

  const userArticleLabelModule = createUserArticleLabelModule({
    userArticleLabelRepository: repositories.userArticleLabelRepository,
    userLabelRepository: repositories.userLabelRepository,
  });

  const articleModule = createArticleModule({
    articleRepository: repositories.articleRepository,
    articleResponseVariantRepository:
      repositories.articleResponseVariantRepository,
    articleAuditLogRepository: repositories.articleAuditLogRepository,
    productRepository: repositories.productRepository,
    productCategoryRepository: repositories.productCategoryRepository,
    tagRepository: repositories.tagRepository,
    userRepository: repositories.userRepository,
    userLabelRepository: repositories.userLabelRepository,
    userArticleLabelRepository: repositories.userArticleLabelRepository,
  });

  const articleAuditLogModule = createArticleAuditLogModule({
    articleAuditLogRepository: repositories.articleAuditLogRepository,
  });

  const articleResponseVariantModule = createArticleResponseVariantModule({
    articleResponseVariantRepository:
      repositories.articleResponseVariantRepository,
    articleAuditLogRepository: repositories.articleAuditLogRepository,
    userRepository: repositories.userRepository,
  });

  const productModule = createProductModule({
    productRepository: repositories.productRepository,
    productCategoryRepository: repositories.productCategoryRepository,
    productTopicRepository: repositories.productTopicRepository,
  });
  const roleModule = createRoleModule({
    roleRepository: repositories.roleRepository,
  });
  const productCategoryModule = createProductCategoryModule({
    productRepository: repositories.productRepository,
    productCategoryRepository: repositories.productCategoryRepository,
  });

  const contactRegistryModule = createContactRegistryModule({
    contactRegistryRepository: repositories.contactRegistryRepository,
  });

  const productTopicModule = createProductTopicModule({
    productTopicRepository: repositories.productTopicRepository,
    productRepository: repositories.productRepository,
  });

  const usefullLinkModule = createUsefullLinkModule({
    usefullLinkRepository: repositories.usefullLinkRepository,
    usefullLinkCategoryRepository: repositories.usefullLinkCategoryRepository,
    userRepository: repositories.userRepository,
  });

  const usefullLinkCategoryModule = createUsefullLinkCategoryModule({
    usefullLinkCategoryRepository: repositories.usefullLinkCategoryRepository,
  });

  const workspaceModule = createWorkspaceModule({
    workspaceRepository: repositories.workspaceRepository,
    workspaceMemberRepository: repositories.workspaceMemberRepository,
    workspaceArticleRepository: repositories.workspaceArticleRepository,
    userRepository: repositories.userRepository,
  });

  const workspaceMemberModule = createWorkspaceMemberModule({
    workspaceMemberRepository: repositories.workspaceMemberRepository,
    userRepository: repositories.userRepository,
    roleRepository: repositories.roleRepository,
    workspaceRepository: repositories.workspaceRepository,
  });

  const workspaceFolderModule = createWorkspaceFolderModule({
    workspaceRepository: repositories.workspaceRepository,
    workspaceFolderRepository: repositories.workspaceFolderRepository,
    workspaceArticleRepository: repositories.workspaceArticleRepository,
    workspaceMemberRepository: repositories.workspaceMemberRepository,
  });

  const workspaceArticleModule = createWorkspaceArticleModule({
    workspaceArticleRepository: repositories.workspaceArticleRepository,
    workspaceArticleResponseVariantRepository:
      repositories.workspaceArticleResponseVariantRepository,
    workspaceFolderRepository: repositories.workspaceFolderRepository,
    workspaceRepository: repositories.workspaceRepository,
    workspaceMemberRepository: repositories.workspaceMemberRepository,
    userRepository: repositories.userRepository,
  });

  const workspaceArticleResponseVariantModule =
    createWorkspaceArticleResponseVariantModule({
      workspaceArticleResponseVariantRepository:
        repositories.workspaceArticleResponseVariantRepository,
      workspaceArticleRepository: repositories.workspaceArticleRepository,
      workspaceRepository: repositories.workspaceRepository,
      workspaceMemberRepository: repositories.workspaceMemberRepository,
    });

  const faqModule = createFaqModule({
    faqRepository: repositories.faqRepository,
    faqItemRepository: repositories.faqItemRepository,
    userRepository: repositories.userRepository,
  });

  const faqItemModule = createFaqItemModule({
    faqItemRepository: repositories.faqItemRepository,
  });

  const jstProjectModule = createJstProjectModule({
    jstProjectRepository: repositories.jstProjectRepository,
    jstSchoolRepository: repositories.jstSchoolRepository,
  });

  const jstSchoolModule = createJstSchoolModule({
    jstSchoolRepository: repositories.jstSchoolRepository,
  });

  //
  const authModule = createAuthModule({
    userRepository: repositories.userRepository,
    sessionRepository: repositories.sessionRepository,
    roleRepository: repositories.roleRepository,
  });

  const tagModule = createTagModule({
    tagRepository: repositories.tagRepository,
    articleRepository: repositories.articleRepository,
    userRepository: repositories.userRepository,
  });

  const adminModule = createAdminModule({
    userRepository: repositories.userRepository,
    roleRepository: repositories.roleRepository,
  });

  const authMiddleware = new AuthMiddleware(
    repositories.userRepository,
    repositories.sessionRepository,
    repositories.roleRepository,
  );

  return {
    auth: authModule,
    authGuard: authMiddleware,
    admin: adminModule,
    user: userModule,
    session: sessionModule,
    userLabel: userLabelModule,
    userArticleLabel: userArticleLabelModule,
    role: roleModule,
    tag: tagModule,
    article: articleModule,
    articleResponseVariant: articleResponseVariantModule,
    articleAuditLog: articleAuditLogModule,
    product: productModule,
    productCategory: productCategoryModule,
    productTopic: productTopicModule,
    contactRegistry: contactRegistryModule,
    usefullLink: usefullLinkModule,
    usefullLinkCategory: usefullLinkCategoryModule,
    workspace: workspaceModule,
    workspaceMember: workspaceMemberModule,
    workspaceFolder: workspaceFolderModule,
    workspaceArticle: workspaceArticleModule,
    workspaceArticleResponseVariant: workspaceArticleResponseVariantModule,
    faq: faqModule,
    faqItem: faqItemModule,
    jstProject: jstProjectModule,
    jstSchool: jstSchoolModule,
  };
}

export type Container = ReturnType<typeof initContainer>;
