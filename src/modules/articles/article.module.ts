/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { IArticleAuditLogRepository } from "../article-audit-log/domain/repository.interface";
import { IArticleResponseVariantRepository } from "../articleResponseVariants/domain/repository.interface";
import { IProductCategoryRepository } from "../product-categories/domain/product-category.repository.interface";
import { IProductRepository } from "../products/domain/product.repository.interface";
import { ITagRepository } from "../tags/domain/tag.repository.interface";
import { IUserArticleLabelRepository } from "../user-article-labels/domain/repository.interface";
import { IUserLabelRepository } from "../user-labels/domain/repository.interface";
import { IUserRepository } from "../users/domain/user.repository.interface";
import { ArticleService } from "./application/article.service";
import { IArticleRepository } from "./domain/article.repository.interface";
import { ArticleController } from "./presentation/article.controller";

interface deps {
  articleRepository: IArticleRepository;
  articleResponseVariantRepository: IArticleResponseVariantRepository;
  articleAuditLogRepository: IArticleAuditLogRepository;
  productRepository: IProductRepository;
  productCategoryRepository: IProductCategoryRepository;
  tagRepository: ITagRepository;
  userRepository: IUserRepository;
  userLabelRepository: IUserLabelRepository;
  userArticleLabelRepository: IUserArticleLabelRepository;
}

export function createArticleModule(deps: deps) {
  const articleService = new ArticleService(
    deps.articleRepository,
    deps.articleResponseVariantRepository,
    deps.articleAuditLogRepository,
    deps.productRepository,
    deps.productCategoryRepository,
    deps.tagRepository,
    deps.userRepository,
    deps.userLabelRepository,
    deps.userArticleLabelRepository,
  );
  const controller = new ArticleController(articleService);

  return {
    controller,
  };
}
