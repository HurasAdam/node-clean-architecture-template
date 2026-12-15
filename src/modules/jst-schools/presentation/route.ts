import { Router } from "express";
import { Container } from "../../../app/initContainer";

/**
 * prefix
 * /jst-schools
 */

export const createJstSchoolRoutes = (container: Container) => {
  const router = Router();

  router.post("/", container.jstSchool.controller.add);
  //   router.get("/", container.jstSchool.controller.find);

  return router;
};
