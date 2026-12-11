# Ledgerly — Personal Expense Tracker

A full-stack MERN (MongoDB, Express.js, React, Node.js) personal expense tracking application designed to record income and expenses, compute real-time balances and summaries, and filter transaction history by month, type, category, and search text.

---

## 1. Project Name and Description
**Ledgerly — Personal Expense Tracker** is a web application built with a Node.js/Express REST backend, MongoDB Atlas (`expense-tracker`) persistence, and a Vite + React frontend. It helps users track money in (`Total income`), money out (`Total expenses`), and remaining balance (`Net balance`) formatted in INR (`₹`), manage transactions through full CRUD operations, and narrow down activity using search and filter controls.

---

## 2. Features and Functionality
- **Financial Summary Cards:** Displays live `Total income`, `Total expenses`, and `Net balance` calculations based on stored transactions.
- **Full Transaction CRUD:** Create new income or expense entries, view transaction history, edit existing records inline, and delete entries.
- **Search and Multi-Facet Filtering:** Filter transactions by keyword search, transaction type (`Expense` / `Income`), category (such as `Food`), and month.
- **Persistent Cloud Storage:** Stores records in MongoDB Atlas under the `expense-tracker` database so data persists across page reloads (`F5`).
- **Error and Validation Handling:** Validates inputs and handles API/server error states cleanly.

---

## 3. Technologies Used
- **Frontend:** React, Vite, JavaScript, HTML5, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose / MongoDB driver)
- **Tooling & Environment:** VS Code, PowerShell, Git & GitHub, CodeZero (Code0)

---

## 4. Application Architecture
The project is organized into two main application directories plus configuration and documentation files:

- **Client (`client/` — Vite + React on `http://localhost:5173`):** Renders the dashboard header, summary cards, search/filter bar, transaction list, add/edit form panel, and client-side state updates.
- **Server (`server/` — Node.js + Express on `http://localhost:5000`):** Exposes REST API endpoints for transactions, handles request validation and error responses, and connects to MongoDB Atlas.
- **Database (`MongoDB Atlas` — `expense-tracker`):** Persists transaction documents (`type`, `description`, `amount`, `category`, `date`, and timestamps).

```text
[ React / Vite Client (:5173) ]
          │  HTTP (REST API)
          ▼
[ Express / Node Server (:5000) ]
          │  Mongoose / MongoDB Driver
          ▼
[ MongoDB Atlas (expense-tracker) ]

---

## 7. Screenshots or a Short Demonstration
- **Ledgerly Dashboard & Summary View:** Displays `Total income`, `Total expenses`, and `Net balance` formatted in `₹`, alongside the `Transactions` list, search bar, and type/category filters.
- **Inline Edit & Persistence Flow:** Shows editing a transaction (description, `₹` amount, category, and date) and confirming changes stay in MongoDB Atlas (`expense-tracker`) after reloading (`F5`).

*(Add a short screen-recording link or upload screenshots to a folder in the repo and link them here once added.)*

---

## 8. AI Development Experience — How I Used Code0
I used **Code0 (CodeZero)** inside VS Code as an AI coding and workflow assistant to build MVP features, run project checks, and prepare repository ignore rules and documentation. I reviewed file diffs, handled local environment and port fixes directly in PowerShell and MongoDB Atlas, and tested the live app in the browser against MongoDB Atlas to verify real behavior.

---

## 9. Specific Tasks Where I Used Code0 During Development

1. **MVP Feature Implementation (CRUD, Summaries, and Filters)**
   - **How Code0 helped:** Generated and connected core transaction CRUD routes/UI, income/expense summary calculations, and search, type, category, and month filter logic.
   - **What I independently verified:** Ran the backend (port `5000`) and Vite frontend (`localhost:5173`) in VS Code terminals, tested creating, editing, filtering, and deleting transactions, and pressed `F5` to confirm persistence in MongoDB Atlas (`expense-tracker`).
   - **Final outcome:** Working MVP transaction tracking, summaries, and filtering.

2. **Automated Test & Build Checks**
   - **How Code0 helped:** Ran server tests and client production build steps, highlighting edge cases and command guardrails during verification.
   - **What I independently verified:** Checked the test/build output and ran live CRUD and reload verification against MongoDB Atlas since live database end-to-end testing was skipped in the automated pass.
   - **Final outcome:** Server tests passed (`5/5`) and the client build succeeded alongside verified live app behavior.

3. **Local Environment & Connectivity Troubleshooting**
   - **How Code0 helped:** Provided environment variable examples and configuration guidance during local development.
   - **What I independently verified:** Updated MongoDB Atlas IP Access List entries so the server could connect, cleared port `5000` `EADDRINUSE` conflicts in PowerShell, and verified `.env` and `node_modules` stayed excluded via `.gitignore`.
   - **Final outcome:** Reliable local startup on ports `5000` and `5173` with MongoDB Atlas connectivity and no secrets in Git.

4. **Repository Hygiene & Documentation**
   - **How Code0 helped:** Assisted with project documentation structure and ignore rules for local secrets and build artifacts.
   - **What I independently verified:** Checked `git status` and the public `main` branch on GitHub (`voorakaranameshwar9/Personal-Expense-Tracker-Mern`) to ensure `.env` and `node_modules` were not pushed and `README.md` rendered cleanly.
   - **Final outcome:** Clean public repository ready for Frigga Cloud submission.