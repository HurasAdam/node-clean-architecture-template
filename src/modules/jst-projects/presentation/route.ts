import { Router } from "express";
import { Container } from "../../../app/initContainer";

/**
 * prefix
 * /jst-projects
 */

export const createJstProjectRoute = (container: Container) => {
  const router = Router();

  router.post("/", container.jstProject.controller.add);
  router.get("/", container.jstProject.controller.find);
  router.get("/public", container.jstProject.controller.findPublic);

  router.get("/:projectId", container.jstProject.controller.findOne);
  router.patch("/:projectId/name", container.jstProject.controller.updateName);
  router.patch(
    "/:projectId/description",
    container.jstProject.controller.updateDescription,
  );

  router.patch(
    "/:projectId/service-url",
    container.jstProject.controller.updateServiceUrl,
  );
  router.patch(
    "/:projectId/toggle-status",
    container.jstProject.controller.toggleStatus,
  );

  router.delete("/:projectId", container.jstProject.controller.deleteOne);

  return router;
};
