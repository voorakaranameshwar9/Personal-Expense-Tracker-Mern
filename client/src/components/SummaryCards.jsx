import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

const cards = [
  {
    key: "totalIncome",
    label: "Total income",
    icon: ArrowDownLeft,
    tone: "income",
    description: "Money in",
  },
  {
    key: "totalExpenses",
    label: "Total expenses",
    icon: ArrowUpRight,
    tone: "expense",
    description: "Money out",
  },
  {
    key: "netBalance",
    label: "Net balance",
    icon: Wallet,
    tone: "balance",
    description: "Income minus expenses",
  },
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function formatCurrency(amount) {
  return currency.format(amount || 0);
}

export default function SummaryCards({ summary }) {
  return (
    <section className="summary-grid" aria-label="Transaction summary">
      {cards.map(({ key, label, icon: Icon, tone, description }) => (
        <article className={`summary-card summary-card-${tone}`} key={key}>
          <div className="summary-topline">
            <span className="summary-label">{label}</span>
            <span className="summary-icon"><Icon size={18} strokeWidth={2} /></span>
          </div>
          <strong className="summary-amount">{formatCurrency(summary[key])}</strong>
          <span className="summary-caption">{description}</span>
        </article>
      ))}
    </section>
  );
}
