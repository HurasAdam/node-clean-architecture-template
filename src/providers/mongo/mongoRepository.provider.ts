/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { ArticleAuditLogModel } from "../../modules/article-audit-log/infrastructure/models/mongo";
import { ArticleAuditLogRepository } from "../../modules/article-audit-log/infrastructure/repositories/mongo";
import { ArticleResponseVariantModel } from "../../modules/articleResponseVariants/infrastructure/models/mongo";
import { ArticleResponseVariantRepository } from "../../modules/articleResponseVariants/infrastructure/repositories/mongo";
import ArticleModel from "../../modules/articles/infrastructure/article.model";
import { ArticleRepository } from "../../modules/articles/infrastructure/mongoose/article.repository";
import { ContactRecordModel } from "../../modules/contactRegistry/infrastructure/models/mongo";
import { ContactRegistryRepository } from "../../modules/contactRegistry/infrastructure/repositories/mongo";
import { FaqItemModel } from "../../modules/faq-item/infrastructure/models/mongo";
import { FaqItemRepository } from "../../modules/faq-item/infrastructure/repositories/mongo";
import FaqModel from "../../modules/faqs/infrastructure/models/mongo";
import { FaqRepository } from "../../modules/faqs/infrastructure/repositories/mongo";
import { JstProjectModel } from "../../modules/jst-projects/infrastructure/models/mongo";
import { JstProjectRepository } from "../../modules/jst-projects/infrastructure/repositories/mongo";
import { JstSchoolModel } from "../../modules/jst-schools/infrastructure/models/mongo";
import { JstSchoolRepository } from "../../modules/jst-schools/infrastructure/repositories/mongo";
import { ProductCategoryRepository } from "../../modules/product-categories/infrastructure/mongoose/product-category.repository";
import ProductCategoryModel from "../../modules/product-categories/infrastructure/product-category.model";
import { ProductTopicRepository } from "../../modules/product-topics/infrastructure/mongoose/product-topic.repository";
import ProductTopicModel from "../../modules/product-topics/infrastructure/product-topic.model";
import { ProductRepository } from "../../modules/products/infrastructure/mongoose/product.repository";
import ProductModel from "../../modules/products/infrastructure/product.model";
import RoleModel from "../../modules/roles/infrastructure/mongoose/role.model";
import { RoleRepository } from "../../modules/roles/infrastructure/mongoose/role.repository";
import { SessionRepository } from "../../modules/sessions/infrastructure/mongoose/session.repository";
import SessionModel from "../../modules/sessions/infrastructure/session.model";
import { TagRepository } from "../../modules/tags/infrastructure/mongoose/tag.repository";
import TagModel from "../../modules/tags/infrastructure/tag.model";
import { UsefulLinkCategoryModel } from "../../modules/useful-link-categories/infrastructure/mongoose/usefullLinkCategory.model";
import { UsefullLinkCategoryRepository } from "../../modules/useful-link-categories/infrastructure/mongoose/usefullLinkCategory.repository";
import UsefullLinkModel from "../../modules/useful-links/infrastructure/mongoose/usefullLink.model";
import { UsefullLinkRepository } from "../../modules/useful-links/infrastructure/mongoose/usefullLink.repository";
import { UserArticleLabelModel } from "../../modules/user-article-labels/infrastructure/models/mongo";
import { UserArticleLabelRepository } from "../../modules/user-article-labels/infrastructure/repositories/mongo";
import { UserLabelModel } from "../../modules/user-labels/infrastructure/models/mongo";
import { UserLabelRepository } from "../../modules/user-labels/infrastructure/repositories/mongo";
import UserModel from "../../modules/users/infrastructure/mongoose/user.model";
import { UserRepository } from "../../modules/users/infrastructure/mongoose/user.repository";
import { WorkspaceArticleResponseVariantModel } from "../../modules/workspace-article-response-variants/infrastructure/models/mongo";
import { WorkspaceArticleResponseVariantRepository } from "../../modules/workspace-article-response-variants/infrastructure/repositories/mongo";
import { WorkspaceArticleModel } from "../../modules/workspace-articles/infrastructure/models/mongo";
import { WorkspaceArticleRepository } from "../../modules/workspace-articles/infrastructure/repositories/mongo";
import { WorkspaceFolderModel } from "../../modules/workspace-folders/infrastructure/models/mongo";
import { workspaceFolderRepository } from "../../modules/workspace-folders/infrastructure/repositories/mongo";
import WorkspaceMemberModel from "../../modules/workspace-members/infrastructure/models/mongo";
import { workspaceMemberRepository } from "../../modules/workspace-members/infrastructure/repositories/mongo";
import WorkspaceModel from "../../modules/workspace/infrastructure/models/mongo";
import { WorkspaceRepository } from "../../modules/workspace/infrastructure/repositories/mongo";
import { IRepositoryProvider } from "../types/  repository-provider.type";

export function createMongoRepositoryProvider(): IRepositoryProvider {
  return {
    userRepository: new UserRepository(UserModel),
    sessionRepository: new SessionRepository(SessionModel),
    roleRepository: new RoleRepository(RoleModel),
    userLabelRepository: new UserLabelRepository(UserLabelModel),
    userArticleLabelRepository: new UserArticleLabelRepository(
      UserArticleLabelModel,
    ),
    articleRepository: new ArticleRepository(ArticleModel),
    articleResponseVariantRepository: new ArticleResponseVariantRepository(
      ArticleResponseVariantModel,
    ),

    articleAuditLogRepository: new ArticleAuditLogRepository(
      ArticleAuditLogModel,
    ),

    productRepository: new ProductRepository(ProductModel),
    productCategoryRepository: new ProductCategoryRepository(
      ProductCategoryModel,
    ),
    productTopicRepository: new ProductTopicRepository(ProductTopicModel),
    contactRegistryRepository: new ContactRegistryRepository(
      ContactRecordModel,
    ),
    tagRepository: new TagRepository(TagModel),
    usefullLinkRepository: new UsefullLinkRepository(UsefullLinkModel),
    usefullLinkCategoryRepository: new UsefullLinkCategoryRepository(
      UsefulLinkCategoryModel,
    ),
    workspaceRepository: new WorkspaceRepository(WorkspaceModel),
    workspaceMemberRepository: new workspaceMemberRepository(
      WorkspaceMemberModel,
    ),

    workspaceFolderRepository: new workspaceFolderRepository(
      WorkspaceFolderModel,
    ),

    workspaceArticleRepository: new WorkspaceArticleRepository(
      WorkspaceArticleModel,
    ),

    workspaceArticleResponseVariantRepository:
      new WorkspaceArticleResponseVariantRepository(
        WorkspaceArticleResponseVariantModel,
      ),

    faqRepository: new FaqRepository(FaqModel),

    faqItemRepository: new FaqItemRepository(FaqItemModel),

    jstProjectRepository: new JstProjectRepository(JstProjectModel),

    jstSchoolRepository: new JstSchoolRepository(JstSchoolModel),
  };
}
