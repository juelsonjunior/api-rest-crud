import type { Express } from "express";
import { json } from "express";
import cors from "cors";
import morgan from "morgan";
import { userRoutes } from "../routes/user/user.routes";

export const middlewares = (app: Express) => {
  app.use(json());
  app.use(cors());
  app.use(morgan("dev"));

  userRoutes.create(app.router);
  userRoutes.getAllUses(app.router);
  userRoutes.getBYId(app.router);
  userRoutes.removeUser(app.router);
  userRoutes.updateUser(app.router);
};
