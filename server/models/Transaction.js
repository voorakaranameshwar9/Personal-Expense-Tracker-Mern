import mongoose from "mongoose";

export const TRANSACTION_TYPES = ["income", "expense"];
export const TRANSACTION_CATEGORIES = [
  "Food",
  "Rent",
  "Travel",
  "Bills",
  "Salary",
  "Entertainment",
  "Other",
];

const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [120, "Title must be 120 characters or fewer"],
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [Number.MIN_VALUE, "Amount must be greater than zero"],
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: TRANSACTION_TYPES,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: TRANSACTION_CATEGORIES,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes must be 500 characters or fewer"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);
