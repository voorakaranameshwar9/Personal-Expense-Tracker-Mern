import { useEffect, useState } from "react";
import { X } from "lucide-react";

const categories = [
  "Food",
  "Rent",
  "Travel",
  "Bills",
  "Salary",
  "Entertainment",
  "Other",
];

function localDateValue(value) {
  const date = value ? new Date(value) : new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

function initialValues(transaction) {
  if (!transaction) {
    return { title: "", amount: "", type: "expense", category: "Food", date: localDateValue(), notes: "" };
  }
  return {
    title: transaction.title,
    amount: String(transaction.amount),
    type: transaction.type,
    category: transaction.category,
    date: localDateValue(transaction.date),
    notes: transaction.notes || "",
  };
}

export default function TransactionForm({ editing, onSubmit, onCancel, saving, submitError }) {
  const [values, setValues] = useState(() => initialValues(editing));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues(initialValues(editing));
    setErrors({});
  }, [editing]);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!values.title.trim()) nextErrors.title = "Add a short description.";
    if (!Number.isFinite(Number(values.amount)) || Number(values.amount) <= 0) {
      nextErrors.amount = "Enter an amount greater than zero.";
    }
    if (!values.date || Number.isNaN(Date.parse(values.date))) nextErrors.date = "Choose a valid date.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    await onSubmit({
      ...values,
      title: values.title.trim(),
      amount: Number(values.amount),
      notes: values.notes.trim(),
      date: new Date(`${values.date}T12:00:00`).toISOString(),
    });
  }

  return (
    <form className="transaction-form" onSubmit={submit} noValidate>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editing ? "MAKE A CHANGE" : "NEW ENTRY"}</p>
          <h2>{editing ? "Edit transaction" : "Add transaction"}</h2>
        </div>
        {editing && (
          <button type="button" className="icon-button" onClick={onCancel} aria-label="Cancel editing">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="type-switch" role="group" aria-label="Transaction type">
        {["expense", "income"].map((type) => (
          <button
            type="button"
            key={type}
            className={values.type === type ? `type-option selected ${type}` : "type-option"}
            onClick={() => setValues((current) => ({ ...current, type }))}
          >
            {type === "expense" ? "Expense" : "Income"}
          </button>
        ))}
      </div>

      <label className="field">
        <span>Description</span>
        <input
          name="title"
          value={values.title}
          onChange={update}
          placeholder="e.g. Weekly groceries"
          maxLength={120}
          aria-invalid={Boolean(errors.title)}
        />
        {errors.title && <small className="field-error">{errors.title}</small>}
      </label>

      <div className="field-row">
        <label className="field">
          <span>Amount</span>
          <div className="amount-input">
            <span aria-hidden="true">₹</span>
            <input
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={values.amount}
              onChange={update}
              placeholder="0.00"
              aria-invalid={Boolean(errors.amount)}
            />
          </div>
          {errors.amount && <small className="field-error">{errors.amount}</small>}
        </label>
        <label className="field">
          <span>Category</span>
          <select name="category" value={values.category} onChange={update}>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
      </div>

      <label className="field">
        <span>Date</span>
        <input name="date" type="date" value={values.date} onChange={update} aria-invalid={Boolean(errors.date)} />
        {errors.date && <small className="field-error">{errors.date}</small>}
      </label>

      <label className="field">
        <span>Notes <em>Optional</em></span>
        <textarea
          name="notes"
          value={values.notes}
          onChange={update}
          placeholder="Add a little context..."
          rows={3}
          maxLength={500}
        />
      </label>

      {submitError && <p className="form-error" role="alert">{submitError}</p>}
      <button className="button button-primary form-submit" type="submit" disabled={saving}>
        {saving ? "Saving..." : editing ? "Save changes" : "Add transaction"}
      </button>
    </form>
  );
}
