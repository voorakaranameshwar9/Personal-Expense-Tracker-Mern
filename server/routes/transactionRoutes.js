import { Router } from "express";
import {
  createTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from "../controllers/transactionController.js";
import { validateTransaction } from "../middleware/validateTransaction.js";

const router = Router();

router.get("/", getTransactions);
router.post("/", validateTransaction, createTransaction);
router.put("/:id", validateTransaction, updateTransaction);
router.delete("/:id", deleteTransaction);

export default router;
