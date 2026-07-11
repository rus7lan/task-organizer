import { Router } from "express";
import { categoryDao } from "../dao/category-dao.js";
import { taskDao } from "../dao/task-dao.js";
import { AppError } from "../utils/app-error.js";
import { validateTaskInput } from "../utils/validation.js";

export const taskRouter = Router();

function ensureCategoryExists(categoryId) {
  if (!categoryDao.get(categoryId)) {
    throw new AppError(404, "categoryNotFound", "Selected category was not found.");
  }
}

taskRouter.get("/", (req, res) => {
  const filter = req.query.categoryId ? { categoryId: req.query.categoryId } : {};
  res.json({ itemList: taskDao.list(filter) });
});

taskRouter.post("/", (req, res) => {
  const task = validateTaskInput(req.body);
  ensureCategoryExists(task.categoryId);

  const createdTask = taskDao.create(task);
  res.status(201).json(createdTask);
});

taskRouter.put("/:id", (req, res) => {
  const task = validateTaskInput(req.body);
  ensureCategoryExists(task.categoryId);

  const updatedTask = taskDao.update(req.params.id, task);
  if (!updatedTask) {
    throw new AppError(404, "taskNotFound", "Task was not found.");
  }

  res.json(updatedTask);
});

taskRouter.delete("/:id", (req, res) => {
  const deletedTask = taskDao.delete(req.params.id);
  if (!deletedTask) {
    throw new AppError(404, "taskNotFound", "Task was not found.");
  }

  res.json({ id: deletedTask.id, deleted: true });
});
