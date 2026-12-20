import db from "../db/database";
import { Task } from "../types/task";

type TaskRow = Omit<Task, "completed"> & {
  completed: number;
};

function mapTask(row: TaskRow): Task {
  return {
    ...row,
    completed: Boolean(row.completed),
  };
}

export function findAll(): Task[] {
  const rows = db
    .prepare("SELECT * FROM tasks ORDER BY id DESC")
    .all() as TaskRow[];

  return rows.map(mapTask);
}

export function findById(id: number): Task | undefined {
  const row = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(id) as TaskRow | undefined;

  return row ? mapTask(row) : undefined;
}

export function create(
  title: string,
  description: string | null
): Task {
  const result = db
    .prepare(
      "INSERT INTO tasks (title, description) VALUES (?, ?)"
    )
    .run(title, description);

  return findById(Number(result.lastInsertRowid))!;
}