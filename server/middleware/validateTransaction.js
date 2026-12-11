import {
  normalizeTransactionBody,
  validateTransactionBody,
} from "../utils/transactionValidation.js";

export function validateTransaction(req, res, next) {
  const { errors } = validateTransactionBody(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: "Invalid transaction", errors });
  }

  req.validatedTransaction = normalizeTransactionBody(req.body);
  next();
}
