import React, { useState, useEffect, useCallback } from "react";
import Modal from "../components/Modal";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../api/client";

const s = {
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" },
  title: { fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" },
  count: { fontFamily: "var(--font-mono)", fontSize: "28px", fontWeight: 700, color: "var(--text)", lineHeight: 1 },
  addBtn: {
    background: "var(--accent)", color: "#000", fontWeight: 700, padding: "10px 18px",
    borderRadius: "var(--radius)", fontFamily: "var(--font-mono)", fontSize: "12px",
    letterSpacing: "0.06em", textTransform: "uppercase",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left", fontFamily: "var(--font-mono)", fontSize: "10px",
    color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em",
    padding: "10px 14px", borderBottom: "1px solid var(--border)",
  },
  td: { padding: "14px", borderBottom: "1px solid var(--border)", fontSize: "14px", color: "var(--text)" },
  badge: {
    display: "inline-block", padding: "3px 10px", borderRadius: "100px",
    fontSize: "11px", fontFamily: "var(--font-mono)", background: "var(--surface2)",
    color: "var(--accent2)", border: "1px solid var(--border)",
  },
  price: { fontFamily: "var(--font-mono)", color: "var(--accent)", fontWeight: 700 },
  actions: { display: "flex", gap: "8px" },
  editBtn: {
    background: "var(--surface2)", color: "var(--text)", border: "1px solid var(--border)",
    padding: "5px 12px", borderRadius: "var(--radius)", fontSize: "12px",
  },
  delBtn: {
    background: "transparent", color: "var(--danger)", border: "1px solid rgba(255,79,79,0.3)",
    padding: "5px 12px", borderRadius: "var(--radius)", fontSize: "12px",
  },
  empty: { textAlign: "center", padding: "60px", color: "var(--muted)", fontFamily: "var(--font-mono)", fontSize: "13px" },
  loading: { textAlign: "center", padding: "60px", color: "var(--muted)" },
};

const FIELDS = [
  { name: "name", label: "Product Name", placeholder: "e.g. Wireless Mouse" },
  { name: "category", label: "Category", placeholder: "e.g. Electronics" },
  { name: "price", label: "Price (USD)", type: "number", placeholder: "0.00" },
  { name: "stock", label: "Stock Quantity", type: "number", placeholder: "0" },
];

const EMPTY = { name: "", category: "", price: "", stock: "" };

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | "add" | "edit"
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try { setProducts(await getProducts()); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => { setForm(EMPTY); setError(""); setModal("add"); };
  const openEdit = (p) => { setEditing(p); setForm({ name: p.name, category: p.category, price: p.price, stock: p.stock }); setError(""); setModal("edit"); };
  const closeModal = () => { setModal(null); setEditing(null); };

  const handleSave = async () => {
    if (!form.name || !form.category || !form.price) { setError("Name, category and price are required."); return; }
    setSaving(true); setError("");
    try {
      if (modal === "add") await createProduct(form);
      else await updateProduct(editing.id, form);
      await load();
      closeModal();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try { await deleteProduct(id); setProducts((p) => p.filter((x) => x.id !== id)); }
    catch (e) { alert(e.message); }
  };

  return (
    <div>
      <div style={s.header}>
        <div>
          <div style={s.title}>Products</div>
          <div style={s.count}>{products.length}</div>
        </div>
        <button style={s.addBtn} onClick={openAdd}>+ Add Product</button>
      </div>

      {loading ? (
        <div style={s.loading}>Loading...</div>
      ) : products.length === 0 ? (
        <div style={s.empty}>No products yet. Add one above.</div>
      ) : (
        <table style={s.table}>
          <thead>
            <tr>
              {["Name", "Category", "Price", "Stock", "Created", "Actions"].map((h) => (
                <th key={h} style={s.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={{ transition: "background 0.1s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={s.td}>{p.name}</td>
                <td style={s.td}><span style={s.badge}>{p.category}</span></td>
                <td style={{ ...s.td, ...s.price }}>${Number(p.price).toFixed(2)}</td>
                <td style={s.td}>{p.stock}</td>
                <td style={{ ...s.td, color: "var(--muted)", fontSize: "12px", fontFamily: "var(--font-mono)" }}>
                  {new Date(p.createdAt).toLocaleDateString()}
                </td>
                <td style={s.td}>
                  <div style={s.actions}>
                    <button style={s.editBtn} onClick={() => openEdit(p)}>Edit</button>
                    <button style={s.delBtn} onClick={() => handleDelete(p.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modal && (
        <Modal
          title={modal === "add" ? "Add Product" : "Edit Product"}
          fields={FIELDS}
          values={form}
          onChange={(k, v) => setForm((f) => ({ ...f, [k]: v }))}
          onSubmit={handleSave}
          onClose={closeModal}
          error={error}
          loading={saving}
        />
      )}
    </div>
  );
}
