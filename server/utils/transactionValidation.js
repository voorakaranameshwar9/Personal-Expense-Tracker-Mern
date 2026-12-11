import { TRANSACTION_CATEGORIES, TRANSACTION_TYPES } from "../models/Transaction.js";

const requiredFields = ["title", "amount", "type", "category"];
const allowedFields = new Set([...requiredFields, "date", "notes"]);

export function validateTransactionBody(body) {
  const errors = {};

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { errors: { body: "A transaction object is required" } };
  }

  for (const field of Object.keys(body)) {
    if (!allowedFields.has(field)) {
      errors[field] = "This field is not allowed";
    }
  }

  for (const field of requiredFields) {
    if (body[field] === undefined || body[field] === null || body[field] === "") {
      errors[field] = `${field} is required`;
    }
  }

  if (body.title !== undefined && (typeof body.title !== "string" || !body.title.trim())) {
    errors.title = "Title must be a non-empty string";
  } else if (typeof body.title === "string" && body.title.trim().length > 120) {
    errors.title = "Title must be 120 characters or fewer";
  }

  if (body.amount !== undefined) {
    const isNumericInput =
      typeof body.amount === "number" ||
      (typeof body.amount === "string" && body.amount.trim() !== "");
    const amount = isNumericInput ? Number(body.amount) : Number.NaN;
    if (!Number.isFinite(amount) || amount <= 0) {
      errors.amount = "Amount must be a positive number";
    }
  }

  if (body.type !== undefined && !TRANSACTION_TYPES.includes(body.type)) {
    errors.type = `Type must be one of: ${TRANSACTION_TYPES.join(", ")}`;
  }

  if (body.category !== undefined && !TRANSACTION_CATEGORIES.includes(body.category)) {
    errors.category = `Category must be one of: ${TRANSACTION_CATEGORIES.join(", ")}`;
  }

  if (
    body.date !== undefined &&
    (typeof body.date !== "string" || !body.date || Number.isNaN(Date.parse(body.date)))
  ) {
    errors.date = "Date must be a valid date";
  }

  if (body.notes !== undefined && (typeof body.notes !== "string" || body.notes.length > 500)) {
    errors.notes = "Notes must be a string of 500 characters or fewer";
  }

  return { errors };
}

export function normalizeTransactionBody(body) {
  const normalized = { ...body, title: body.title.trim(), amount: Number(body.amount) };
  if (typeof normalized.notes === "string") {
    normalized.notes = normalized.notes.trim();
  }
  return normalized;
}
