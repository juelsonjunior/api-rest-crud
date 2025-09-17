import type { Request, Response } from "express";
import { userModel } from "../../models";
import { createUserValidation, CreateUserValidation } from "../../validation";
import { error } from "console";

export const userControllers = {
  create: () => {
    return async (
      req: Request<{}, {}, CreateUserValidation>,
      res: Response
    ) => {
      try {
        const body = req.body;

        createUserValidation
          .parseAsync(body)
          .then(async (data) => {
            const { status, message } = await userModel.create(data);
            res.status(status as number).json(message);
          })
          .catch((err) => {
            res.status(404).json(err);
          });
      } catch (error) {
        res.status(404).json(error);
      }
    };
  },

  getAllUsers: () => {
    return async (req: Request, res: Response) => {
      try {
        const { status, message } = await userModel.getAllUsers();

        res.status(status).json(message);
      } catch (error) {
        res.status(404).json(error);
      }
    };
  },

  getById: () => {
    return async (req: Request, res: Response) => {
      try {
        const id = req.params.id;

        const { status, message } = await userModel.getbyid(id);
        res.status(status).json(message);
      } catch (error) {
        res.status(404).json(error);
      }
    };
  },

  removeuser: () => {
    return async (req: Request, res: Response) => {
      try {
        const id = req.params.id;

        const { status, message } = await userModel.removeUser(id);

        res.status(status).json(message);
      } catch (error) {
        res.status(404).json(error);
      }
    };
  },

  updateUser: () => {
    return async (req: Request, res: Response) => {
      try {
        const id = req.params.id;
        const body = req.body;

        const { status, message } = await userModel.updateUser(id, body);

        res.status(status).json(message);
      } catch (error) {
        res.status(404).json(error);
      }
    };
  },
};
