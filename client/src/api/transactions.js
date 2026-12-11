const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || "Something went wrong. Please try again.");
    error.fields = payload.errors || {};
    throw error;
  }
  return payload;
}

export function getTransactions(filters, { signal } = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return request(`/transactions${query ? `?${query}` : ""}`, { signal });
}

export function saveTransaction(transaction, id) {
  return request(id ? `/transactions/${id}` : "/transactions", {
    method: id ? "PUT" : "POST",
    body: JSON.stringify(transaction),
  });
}

export function removeTransaction(id) {
  return request(`/transactions/${id}`, { method: "DELETE" });
}
