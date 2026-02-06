import express, { Express } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import routes from "./app/routes";
import { errorMiddleware } from "./libs/middlewares/error.middleware";
import { env } from "./libs/config/env";
import { pool } from "./libs/config/database";

export const createApp = (): Express => {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  });

  app.use(limiter);

  app.get("/health", async (_req, res) => {
    try {
      await pool.query("SELECT 1");
      res.status(200).json({ status: "ok", service: "auth-service" });
    } catch (error) {
      res.status(503).json({ status: "unhealthy", service: "auth-service" });
    }
  });

  app.use("/api", routes);
  app.use(errorMiddleware);
  return app;
};

const app = createApp();
app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});
