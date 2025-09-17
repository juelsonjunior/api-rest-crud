import * as z from "zod";

export const createUserValidation = z.object({
  nome: z.string().min(3).max(42),
  apelido: z.string().min(4).max(42),
  email: z.email(),
});

export type CreateUserValidation = z.infer<typeof createUserValidation>;
