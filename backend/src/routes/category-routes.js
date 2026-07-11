import { Router } from "express";
import { categoryDao } from "../dao/category-dao.js";
import { taskDao } from "../dao/task-dao.js";
import { AppError } from "../utils/app-error.js";
import { validateCategoryInput } from "../utils/validation.js";

export const categoryRouter = Router();

categoryRouter.get("/", (req, res) => {
  res.json({ itemList: categoryDao.list() });
});

categoryRouter.post("/", (req, res) => {
  const category = validateCategoryInput(req.body);
  const createdCategory = categoryDao.create(category);
  res.status(201).json(createdCategory);
});

categoryRouter.put("/:id", (req, res) => {
  const category = validateCategoryInput(req.body);
  const updatedCategory = categoryDao.update(req.params.id, category);

  if (!updatedCategory) {
    throw new AppError(404, "categoryNotFound", "Category was not found.");
  }

  res.json(updatedCategory);
});

categoryRouter.delete("/:id", (req, res) => {
  const deletedCategory = categoryDao.delete(req.params.id);

  if (!deletedCategory) {
    throw new AppError(404, "categoryNotFound", "Category was not found.");
  }

  const deletedTaskCount = taskDao.deleteByCategoryId(req.params.id);
  res.json({
    id: deletedCategory.id,
    deleted: true,
    deletedTaskCount,
  });
});
