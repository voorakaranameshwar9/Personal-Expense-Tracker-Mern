import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeTransactionBody,
  validateTransactionBody,
} from "../utils/transactionValidation.js";
import {
  buildTransactionQuery,
  summarizeTransactions,
} from "../utils/transactionQuery.js";

const validTransaction = {
  title: "  Groceries ",
  amount: "42.5",
  type: "expense",
  category: "Food",
};

test("accepts valid transaction values and normalizes title and amount", () => {
  assert.deepEqual(validateTransactionBody(validTransaction).errors, {});
  assert.deepEqual(normalizeTransactionBody(validTransaction), {
    ...validTransaction,
    title: "Groceries",
    amount: 42.5,
  });
});

test("rejects missing required fields, non-positive amounts and invalid categories", () => {
  const { errors } = validateTransactionBody({
    title: "",
    amount: 0,
    type: "expense",
    category: "Invalid",
  });
  assert.ok(errors.title);
  assert.ok(errors.amount);
  assert.ok(errors.category);
});

test("rejects values that should not be coerced into amounts or dates", () => {
  for (const amount of [true, ["12"], " "]) {
    assert.ok(validateTransactionBody({ ...validTransaction, amount }).errors.amount);
  }
  assert.ok(validateTransactionBody({ ...validTransaction, date: 123 }).errors.date);
});

test("builds safe type, category, and keyword filters", () => {
  const query = buildTransactionQuery({
    type: "expense",
    category: "Food",
    search: "food.*",
  });
  assert.equal(query.type, "expense");
  assert.equal(query.category, "Food");
  assert.equal(query.$or[0].title.test("food.*"), true);
  assert.equal(query.$or[0].title.test("foodZZ"), false);
  assert.throws(() => buildTransactionQuery({ type: "transfer" }), { statusCode: 400 });
  assert.deepEqual(buildTransactionQuery({ month: "2025-02" }).date, {
    $gte: new Date("2025-02-01T00:00:00.000Z"),
    $lt: new Date("2025-03-01T00:00:00.000Z"),
  });
  assert.throws(() => buildTransactionQuery({ month: "2025-13" }), { statusCode: 400 });
  assert.throws(() => buildTransactionQuery({ search: ["food", "rent"] }), {
    statusCode: 400,
  });
});

test("summarizes income, expenses, and net balance", () => {
  assert.deepEqual(
    summarizeTransactions([
      { type: "income", amount: 100 },
      { type: "expense", amount: 35 },
      { type: "expense", amount: 15 },
    ]),
    { totalIncome: 100, totalExpenses: 50, netBalance: 50 }
  );
});
