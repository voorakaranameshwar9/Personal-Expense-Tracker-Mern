import { ArrowDownLeft, ArrowUpRight, CreditCard, Pencil, Trash2 } from "lucide-react";
import { formatCurrency } from "./SummaryCards.jsx";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default function TransactionList({ transactions, loading, error, onEdit, onDelete, deletingId, onRetry }) {
  if (loading) {
    return (
      <div className="transaction-state" aria-live="polite">
        <span className="spinner" />
        <p>Loading your transactions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="transaction-state state-error" role="alert">
        <p>{error}</p>
        <button className="button button-secondary" onClick={onRetry}>Try again</button>
      </div>
    );
  }

  if (!transactions.length) {
    return (
      <div className="transaction-state">
        <span className="empty-icon"><CreditCard size={22} /></span>
        <h3>No transactions found</h3>
        <p>Add your first entry or try changing your filters.</p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      {transactions.map((transaction) => {
        const isIncome = transaction.type === "income";
        const Icon = isIncome ? ArrowDownLeft : ArrowUpRight;
        const date = new Date(transaction.date);
        const dateLabel = Number.isNaN(date.getTime()) ? "Date unavailable" : dateFormat.format(date);
        return (
          <article className="transaction-row" key={transaction._id}>
            <span className={`transaction-type-icon ${isIncome ? "income" : "expense"}`}>
              <Icon size={18} />
            </span>
            <div className="transaction-main">
              <strong>{transaction.title}</strong>
              <span>{transaction.category}<i />{dateLabel}</span>
            </div>
            {transaction.notes && <p className="transaction-note">{transaction.notes}</p>}
            <strong className={`transaction-amount ${isIncome ? "income" : "expense"}`}>
              {isIncome ? "+" : "−"}{formatCurrency(transaction.amount)}
            </strong>
            <div className="transaction-actions">
              <button type="button" onClick={() => onEdit(transaction)} aria-label={`Edit ${transaction.title}`}>
                <Pencil size={16} />
              </button>
              <button
                type="button"
                onClick={() => onDelete(transaction)}
                disabled={deletingId === transaction._id}
                aria-label={`Delete ${transaction.title}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
