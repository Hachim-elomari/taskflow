import express from "express";
import taskRoutes from "./routes/task.routes";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/tasks", taskRoutes);

export default app;