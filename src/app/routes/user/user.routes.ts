import type { Router, Request, Response } from "express";
import { userControllers } from "../../controllers";

export const userRoutes = {
  create: (app: Router) => {
    return app.post("/user", userControllers.create());
  },

  getAllUses: (app: Router) => {
    return app.get("/user", userControllers.getAllUsers());
  },

  getBYId: (app: Router) => {
    return app.get("/user/:id", userControllers.getById());
  },

  removeUser: (app: Router) => {
    return app.delete("/user/:id", userControllers.removeuser());
  },

  updateUser: (app: Router) => {
    return app.put("/user/:id", userControllers.updateUser());
  },
};
