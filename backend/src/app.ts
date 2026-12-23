import express from "express";
import type { Express, Request, Response, NextFunction } from "express";
import path from "node:path";
import compression from "compression";
import productsRouter from "./features/products/products.routes.js";
import cors from "cors";
import authRouter from "./features/auth/auth.routes.js";

const app: Express = express();

app.use(cors());

app.use(compression());

app.use(express.json());

const frontendPath = path.join(process.cwd(), "../frontend");
app.use(express.static(frontendPath));

app.use("/api/", productsRouter);

app.use("/api/auth", authRouter);

// Fallback 404 para endpoints '/api/*' inexistentes (tem de ficar depois de todos os routers)
app.use("/api", (req: Request, res: Response) => {
  res.status(404).json({ message: "Endpoint não encontrado" });
});

export { app };