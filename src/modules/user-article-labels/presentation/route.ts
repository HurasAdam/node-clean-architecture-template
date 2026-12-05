import { Router } from "express";
import { Container } from "../../../app/initContainer";

/**
 * prefix
 * /user-article-labels
 */

export const createUserArticleLabelRoutes = (container: Container) => {
  const router = Router();

  router.post("/", container.userArticleLabel.controller.add);

  return router;
};
