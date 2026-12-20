import { Request, Response } from "express";
import * as repository from "../repositories/task.repository";

export function getTasks(req: Request, res: Response): void {
  res.status(200).json(repository.findAll());
}

export function getTaskById(req: Request, res: Response): void {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid task ID" });
    return;
  }

  const task = repository.findById(id);

  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  res.status(200).json(task);
}

export function createTask(req: Request, res: Response): void {
  const { title, description } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "Title is required" });
    return;
  }

  if (description != null && typeof description !== "string") {
    res.status(400).json({ error: "Invalid description" });
    return;
  }

  const task = repository.create(
    title.trim(),
    description ?? null
  );

  res.status(201).json(task);
}

export function updateTask(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const { title, description, completed } = req.body ?? {};

  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid task ID" });
    return;
  }

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof completed !== "boolean" ||
    (description != null && typeof description !== "string")
  ) {
    res.status(400).json({ error: "Invalid task data" });
    return;
  }

  const task = repository.update(
    id,
    title.trim(),
    description ?? null,
    completed
  );

  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  res.status(200).json(task);
}

export function deleteTask(req: Request, res: Response): void {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid task ID" });
    return;
  }

  if (!repository.remove(id)) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  res.status(200).json({ message: "Task deleted" });
}

export function completeTask(req: Request, res: Response): void {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid task ID" });
    return;
  }

  const task = repository.complete(id);

  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  res.status(200).json(task);
}