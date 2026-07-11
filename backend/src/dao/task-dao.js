import { randomUUID } from "node:crypto";
import path from "node:path";
import { DATA_DIR } from "../config.js";
import { JsonFileDao } from "./json-file-dao.js";

class TaskDao extends JsonFileDao {
  constructor() {
    super(path.join(DATA_DIR, "tasks.json"));
  }

  create(task) {
    const tasks = this.readAll();
    const createdTask = {
      id: randomUUID(),
      title: task.title,
      categoryId: task.categoryId,
    };
    tasks.push(createdTask);
    this.writeAll(tasks);
    return createdTask;
  }

  get(id) {
    return this.readAll().find((task) => task.id === id) ?? null;
  }

  list(filter = {}) {
    const tasks = this.readAll();
    if (!filter.categoryId) return tasks;
    return tasks.filter((task) => task.categoryId === filter.categoryId);
  }

  update(id, task) {
    const tasks = this.readAll();
    const index = tasks.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const updatedTask = {
      ...tasks[index],
      title: task.title,
      categoryId: task.categoryId,
    };
    tasks[index] = updatedTask;
    this.writeAll(tasks);
    return updatedTask;
  }

  delete(id) {
    const tasks = this.readAll();
    const task = tasks.find((item) => item.id === id) ?? null;
    if (!task) return null;

    this.writeAll(tasks.filter((item) => item.id !== id));
    return task;
  }

  deleteByCategoryId(categoryId) {
    const tasks = this.readAll();
    const remainingTasks = tasks.filter((task) => task.categoryId !== categoryId);
    const deletedCount = tasks.length - remainingTasks.length;
    if (deletedCount > 0) this.writeAll(remainingTasks);
    return deletedCount;
  }
}

export const taskDao = new TaskDao();
