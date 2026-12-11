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
