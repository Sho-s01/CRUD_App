const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

// Products
export const getProducts = () => request("/api/products");
export const createProduct = (data) => request("/api/products", { method: "POST", body: JSON.stringify(data) });
export const updateProduct = (id, data) => request(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteProduct = (id) => request(`/api/products/${id}`, { method: "DELETE" });

// Users
export const getUsers = () => request("/api/users");
export const createUser = (data) => request("/api/users", { method: "POST", body: JSON.stringify(data) });
export const updateUser = (id, data) => request(`/api/users/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteUser = (id) => request(`/api/users/${id}`, { method: "DELETE" });
