import { AppError } from "./app-error.js";

function ensurePlainObject(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new AppError(400, "invalidDtoIn", "Request body must be a JSON object.");
  }
}

function rejectUnsupportedKeys(value, allowedKeys) {
  const unsupportedKeys = Object.keys(value).filter((key) => !allowedKeys.includes(key));
  if (unsupportedKeys.length > 0) {
    throw new AppError(400, "unsupportedKeys", "DtoIn contains unsupported keys.", {
      unsupportedKeyList: unsupportedKeys,
    });
  }
}

function requireNonEmptyString(value, fieldName) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new AppError(400, "invalidDtoIn", `${fieldName} must be a non-empty string.`, {
      field: fieldName,
    });
  }
  return value.trim();
}

export function validateCategoryInput(dtoIn) {
  ensurePlainObject(dtoIn);
  rejectUnsupportedKeys(dtoIn, ["name"]);

  return {
    name: requireNonEmptyString(dtoIn.name, "name"),
  };
}

export function validateTaskInput(dtoIn) {
  ensurePlainObject(dtoIn);
  rejectUnsupportedKeys(dtoIn, ["title", "categoryId"]);

  return {
    title: requireNonEmptyString(dtoIn.title, "title"),
    categoryId: requireNonEmptyString(dtoIn.categoryId, "categoryId"),
  };
}
