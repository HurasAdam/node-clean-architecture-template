import { Router } from "express";
import { Container } from "../../../app/initContainer";

/**
 * prefix
 * /user-article-labels
 */

export const createUserArticleLabelRoutes = (container: Container) => {
  const router = Router();

  router.put("/", container.userArticleLabel.controller.setUserArticleLabel);

  router.get(
    "/:articleId",
    container.userArticleLabel.controller.findByArticleId,
  );

  router.delete(
    "/:userArticleLabelId",
    container.userArticleLabel.controller.removeUserArticleLabel,
  );

  return router;
};
