import { Router } from "express";
import { Container } from "../../../app/initContainer";

/**
 * prefix
 * /workspaces
 */

export const createUserLabelRoutes = (container: Container) => {
  const router = Router();

  router.get("/", container.userLabel.controller.findMyLabels);
  router.post("/", container.userLabel.controller.add);
  router.patch("/:labelId", container.userLabel.controller.updateOne);
  router.delete("/:labelId", container.userLabel.controller.deleteOne);

  return router;
};
