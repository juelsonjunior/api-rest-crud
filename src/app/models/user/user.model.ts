import { PrismaClientKnownRequestError } from "../../../generated/prisma/runtime/library";
import { IUserOutput, TUserCreateDto } from "../../interface";
import { prisma } from "../../utils/prisma/prisma";

export const userModel = {
  async create(dto: TUserCreateDto): Promise<IUserOutput> {
    try {
      const data = {
        nome: dto.nome,
        apelido: dto.apelido,
        email: dto.email,
      };

      await prisma.user.create({ data });

      return {
        status: 201,
        message: "Usuario criado com sucesso",
      };
    } catch (error) {
      return {
        status: 404,
        message:
          error instanceof PrismaClientKnownRequestError
            ? (error.message = "Ja existe um usuario com esse email")
            : "Erro desconhecido",
      };
    }
  },

  async getAllUsers(): Promise<IUserOutput> {
    try {
      const users = await prisma.user.findMany({});

      return {
        status: 201,
        message: users,
      };
    } catch (error) {
      return {
        status: 404,
        message:
          error instanceof PrismaClientKnownRequestError
            ? error.message
            : "Erro desconhecido",
      };
    }
  },

  async getbyid(id: string): Promise<IUserOutput> {
    try {
      const users = await prisma.user.findUnique({ where: { id } });

      if (!users) return { status: 200, message: "Usuario nao existe" };

      return {
        status: 200,
        message: users,
      };
    } catch (error) {
      return {
        status: 404,
        message:
          error instanceof PrismaClientKnownRequestError
            ? error.message
            : "Erro desconhecido",
      };
    }
  },

  async removeUser(id: string): Promise<IUserOutput> {
    try {
      const user = await prisma.user.delete({ where: { id } });

      if (!user) return { status: 200, message: "Usuario nao existe" };

      return {
        status: 200,
        message: "Usuario deletado com sucesso",
      };
    } catch (error) {
      return {
        status: 404,
        message:
          error instanceof PrismaClientKnownRequestError
            ? error.message
            : "Erro desconhecido",
      };
    }
  },

  async updateUser(id: string, dto: TUserCreateDto): Promise<IUserOutput> {
    try {
      const updateUser = await prisma.user.update({
        where: { id },
        data: { nome: dto.nome, apelido: dto.apelido, email: dto.email },
      });

      if (!updateUser) return { status: 200, message: "Usuario nao existe" };

      return {
        status: 200,
        message: "Usuario Atualizado com sucesso",
      };
    } catch (error) {
      return {
        status: 404,
        message:
          error instanceof PrismaClientKnownRequestError
            ? error.message
            : "Erro desconhecido",
      };
    }
  },
};
