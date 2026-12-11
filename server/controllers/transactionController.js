import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { buildTransactionQuery, summarizeTransactions } from "../utils/transactionQuery.js";

export const getTransactions = asyncHandler(async (req, res) => {
  const query = buildTransactionQuery(req.query);
  const transactions = await Transaction.find(query).sort({ date: -1, createdAt: -1 });
  res.status(200).json({ transactions, summary: summarizeTransactions(transactions) });
});

export const createTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.create(req.validatedTransaction);
  res.status(201).json({ transaction });
});

export const updateTransaction = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid transaction id" });
  }
  const transaction = await Transaction.findByIdAndUpdate(
    req.params.id,
    req.validatedTransaction,
    { new: true, runValidators: true }
  );
  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }
  res.status(200).json({ transaction });
});

export const deleteTransaction = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid transaction id" });
  }
  const transaction = await Transaction.findByIdAndDelete(req.params.id);
  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }
  res.status(200).json({ message: "Transaction deleted", transaction });
});
