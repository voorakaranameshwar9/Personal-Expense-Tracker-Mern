import { TRANSACTION_CATEGORIES, TRANSACTION_TYPES } from "../models/Transaction.js";

export function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function buildTransactionQuery({ type, category, search, month } = {}) {
  const query = {};

  if (type) {
    if (!TRANSACTION_TYPES.includes(type)) {
      const error = new Error(`Type must be one of: ${TRANSACTION_TYPES.join(", ")}`);
      error.statusCode = 400;
      throw error;
    }
    query.type = type;
  }

  if (category) {
    if (!TRANSACTION_CATEGORIES.includes(category)) {
      const error = new Error(`Category must be one of: ${TRANSACTION_CATEGORIES.join(", ")}`);
      error.statusCode = 400;
      throw error;
    }
    query.category = category;
  }

  if (month) {
    if (typeof month !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
      const error = new Error("Month must use the YYYY-MM format");
      error.statusCode = 400;
      throw error;
    }

    const [year, monthNumber] = month.split("-").map(Number);
    query.date = {
      $gte: new Date(Date.UTC(year, monthNumber - 1, 1)),
      $lt: new Date(Date.UTC(year, monthNumber, 1)),
    };
  }

  if (search !== undefined && typeof search !== "string") {
    const error = new Error("Search must be a string");
    error.statusCode = 400;
    throw error;
  }

  if (search?.trim()) {
    const keyword = new RegExp(escapeRegex(search.trim()), "i");
    query.$or = [{ title: keyword }, { notes: keyword }];
  }

  return query;
}

export function summarizeTransactions(transactions) {
  const summary = transactions.reduce(
    (totals, transaction) => {
      if (transaction.type === "income") {
        totals.totalIncome += transaction.amount;
      } else {
        totals.totalExpenses += transaction.amount;
      }
      return totals;
    },
    { totalIncome: 0, totalExpenses: 0 }
  );

  return {
    ...summary,
    netBalance: summary.totalIncome - summary.totalExpenses,
  };
}
