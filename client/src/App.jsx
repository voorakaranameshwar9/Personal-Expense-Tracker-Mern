import { useCallback, useEffect, useState } from "react";
import { CalendarDays, CircleHelp, Leaf, Plus, Sparkles } from "lucide-react";
import { getTransactions, removeTransaction, saveTransaction } from "./api/transactions.js";
import FilterBar from "./components/FilterBar.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionList from "./components/TransactionList.jsx";

const emptySummary = { totalIncome: 0, totalExpenses: 0, netBalance: 0 };
const emptyFilters = { type: "", category: "", search: "", month: "" };

function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function formatMonth(month) {
  if (!month) return "All transactions";
  return new Date(`${month}-01T12:00:00`).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(emptySummary);
  const [filters, setFilters] = useState({ ...emptyFilters, month: currentMonth() });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [notice, setNotice] = useState("");
  const [refresh, setRefresh] = useState(0);

  const reload = useCallback(() => setRefresh((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError("");
    getTransactions(filters, { signal: controller.signal })
      .then(({ transactions: items, summary: totals }) => {
        setTransactions(items);
        setSummary(totals);
      })
      .catch((error) => {
        if (error.name !== "AbortError") setLoadError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [filters, refresh]);

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  async function submitTransaction(transaction) {
    setSaving(true);
    setFormError("");
    try {
      await saveTransaction(transaction, editing?._id);
      setEditing(null);
      setNotice(editing ? "Transaction updated." : "Transaction added.");
      reload();
    } catch (error) {
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteTransaction(transaction) {
    if (!window.confirm(`Delete "${transaction.title}"? This can't be undone.`)) return;
    setDeletingId(transaction._id);
    setNotice("");
    try {
      await removeTransaction(transaction._id);
      if (editing?._id === transaction._id) setEditing(null);
      setNotice("Transaction deleted.");
      reload();
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setDeletingId("");
    }
  }

  function beginEdit(transaction) {
    setEditing(transaction);
    setFormError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Ledgerly home">
          <span className="brand-mark"><Leaf size={19} /></span>
          <span>ledgerly<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-right">
          <span className="private-badge"><span /> Your private workspace</span>
          <button className="help-button" title="Track your personal finances in one place" aria-label="About Ledgerly">
            <CircleHelp size={18} />
          </button>
        </div>
      </header>

      <main>
        <section className="welcome-row">
          <div>
            <p className="eyebrow"><Sparkles size={14} /> YOUR MONEY, IN FOCUS</p>
            <h1>A clearer view of <span>your money.</span></h1>
            <p className="welcome-copy">Keep the little things in check, and the big picture will take care of itself.</p>
          </div>
          <div className="month-note"><CalendarDays size={16} /> {formatMonth(filters.month)}</div>
        </section>

        <SummaryCards summary={summary} />

        <div className="workspace">
          <section className="activity-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR ACTIVITY</p>
                <h2>Transactions <span>{transactions.length}</span></h2>
              </div>
              <button
                className="button button-primary compact-add"
                onClick={() => {
                  setEditing(null);
                  setFormError("");
                  document.getElementById("transaction-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                <Plus size={16} /> Add new
              </button>
            </div>
            <FilterBar
              filters={filters}
              onChange={updateFilter}
              onClear={() => setFilters(emptyFilters)}
              hasFilters={Boolean(filters.type || filters.category || filters.search || filters.month)}
            />
            {notice && <p className="notice" role="status">{notice}</p>}
            <TransactionList
              transactions={transactions}
              loading={loading}
              error={loadError}
              onEdit={beginEdit}
              onDelete={deleteTransaction}
              deletingId={deletingId}
              onRetry={reload}
            />
          </section>

          <aside className="form-panel" id="transaction-form">
            <TransactionForm
              editing={editing}
              onSubmit={submitTransaction}
              onCancel={() => {
                setEditing(null);
                setFormError("");
              }}
              saving={saving}
              submitError={formError}
            />
            <div className="tip-card">
              <span className="tip-icon"><Sparkles size={16} /></span>
              <div><strong>A small tip</strong><p>A quick note today can make your spending easier to understand later.</p></div>
            </div>
          </aside>
        </div>
      </main>
      <footer><span>ledgerly.</span> A little more mindful, every day.</footer>
    </div>
  );
}
