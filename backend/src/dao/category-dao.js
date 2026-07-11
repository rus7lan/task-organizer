import { randomUUID } from "node:crypto";
import path from "node:path";
import { DATA_DIR } from "../config.js";
import { JsonFileDao } from "./json-file-dao.js";

class CategoryDao extends JsonFileDao {
  constructor() {
    super(path.join(DATA_DIR, "categories.json"));
  }

  create(category) {
    const categories = this.readAll();
    const createdCategory = {
      id: randomUUID(),
      name: category.name,
    };
    categories.push(createdCategory);
    this.writeAll(categories);
    return createdCategory;
  }

  get(id) {
    return this.readAll().find((category) => category.id === id) ?? null;
  }

  list() {
    return this.readAll();
  }

  update(id, category) {
    const categories = this.readAll();
    const index = categories.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const updatedCategory = {
      ...categories[index],
      name: category.name,
    };
    categories[index] = updatedCategory;
    this.writeAll(categories);
    return updatedCategory;
  }

  delete(id) {
    const categories = this.readAll();
    const category = categories.find((item) => item.id === id) ?? null;
    if (!category) return null;

    this.writeAll(categories.filter((item) => item.id !== id));
    return category;
  }
}

export const categoryDao = new CategoryDao();
