import type { Express } from "express";
import express from "express";
import { middlewares } from "./middlewares";

const port: number = 3000;
const app: Express = express();
middlewares(app)

app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
