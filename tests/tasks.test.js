process.env.DB_PATH = ":memory:";

const request = require("supertest");
const app = require("../dist/app").default;
const db = require("../dist/db/database").default;

beforeEach(() => {
  db.prepare("DELETE FROM tasks").run();
});

afterAll(() => {
  db.close();
});

async function createTask() {
  const response = await request(app)
    .post("/tasks")
    .send({
      title: "Learn Docker",
      description: "TaskFlow project",
    });

  expect(response.statusCode).toBe(201);
  return response.body;
}

describe("TaskFlow API", () => {
  test("GET /health returns 200", async () => {
    const res = await request(app).get("/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("POST /tasks creates a task", async () => {
    const task = await createTask();

    expect(task.id).toBeDefined();
    expect(task.title).toBe("Learn Docker");
    expect(task.completed).toBe(false);
  });

  test("GET /tasks returns all tasks", async () => {
    await createTask();

    const res = await request(app).get("/tasks");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  test("GET /tasks/:id returns a task", async () => {
    const task = await createTask();

    const res = await request(app)
      .get(`/tasks/${task.id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(task.id);
  });

  test("PUT /tasks/:id updates a task", async () => {
    const task = await createTask();

    const res = await request(app)
      .put(`/tasks/${task.id}`)
      .send({
        title: "Learn CI/CD",
        description: "Updated task",
        completed: false,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Learn CI/CD");
  });

  test("PATCH /tasks/:id/complete completes a task", async () => {
    const task = await createTask();

    const res = await request(app)
      .patch(`/tasks/${task.id}/complete`);

    expect(res.statusCode).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  test("DELETE /tasks/:id deletes a task", async () => {
    const task = await createTask();

    const res = await request(app)
      .delete(`/tasks/${task.id}`);

    expect(res.statusCode).toBe(200);

    const check = await request(app)
      .get(`/tasks/${task.id}`);

    expect(check.statusCode).toBe(404);
  });

  test("POST /tasks rejects an empty title", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "" });

    expect(res.statusCode).toBe(400);
  });

  test("GET /tasks/:id rejects an invalid ID", async () => {
    const res = await request(app).get("/tasks/abc");

    expect(res.statusCode).toBe(400);
  });

  test("GET /tasks/:id returns 404 for missing task", async () => {
    const res = await request(app).get("/tasks/99999");

    expect(res.statusCode).toBe(404);
  });

  test("PUT /tasks/:id rejects invalid data", async () => {
    const task = await createTask();

    const res = await request(app)
      .put(`/tasks/${task.id}`)
      .send({ title: "" });

    expect(res.statusCode).toBe(400);
  });

  test("POST /tasks rejects malformed JSON", async () => {
    const res = await request(app)
      .post("/tasks")
      .set("Content-Type", "application/json")
      .send("{");

    expect(res.statusCode).toBe(400);
  });

  test("Unknown route returns 404", async () => {
    const res = await request(app).get("/unknown");

    expect(res.statusCode).toBe(404);
  });
});