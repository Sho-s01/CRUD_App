import React, { useState, useEffect, useCallback } from "react";
import Modal from "../components/Modal";
import { getUsers, createUser, updateUser, deleteUser } from "../api/client";

const s = {
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" },
  title: { fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" },
  count: { fontFamily: "var(--font-mono)", fontSize: "28px", fontWeight: 700, color: "var(--text)", lineHeight: 1 },
  addBtn: {
    background: "var(--accent2)", color: "#000", fontWeight: 700, padding: "10px 18px",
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
  avatar: {
    width: "32px", height: "32px", borderRadius: "50%", background: "var(--surface2)",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 700, color: "var(--accent2)",
    border: "1px solid var(--border)", marginRight: "10px", verticalAlign: "middle",
  },
  roleBadge: (role) => ({
    display: "inline-block", padding: "3px 10px", borderRadius: "100px",
    fontSize: "11px", fontFamily: "var(--font-mono)",
    background: role === "Admin" ? "rgba(232,255,71,0.1)" : "var(--surface2)",
    color: role === "Admin" ? "var(--accent)" : "var(--muted)",
    border: `1px solid ${role === "Admin" ? "rgba(232,255,71,0.3)" : "var(--border)"}`,
  }),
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
};

const FIELDS = [
  { name: "name", label: "Full Name", placeholder: "e.g. Jane Doe" },
  { name: "email", label: "Email Address", type: "email", placeholder: "jane@example.com" },
  { name: "role", label: "Role", type: "select", options: ["User", "Admin", "Editor"] },
];

const EMPTY = { name: "", email: "", role: "User" };

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try { setUsers(await getUsers()); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => { setForm(EMPTY); setError(""); setModal("add"); };
  const openEdit = (u) => { setEditing(u); setForm({ name: u.name, email: u.email, role: u.role }); setError(""); setModal("edit"); };
  const closeModal = () => { setModal(null); setEditing(null); };

  const handleSave = async () => {
    if (!form.name || !form.email) { setError("Name and email are required."); return; }
    setSaving(true); setError("");
    try {
      if (modal === "add") await createUser(form);
      else await updateUser(editing.id, form);
      await load();
      closeModal();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try { await deleteUser(id); setUsers((u) => u.filter((x) => x.id !== id)); }
    catch (e) { alert(e.message); }
  };

  return (
    <div>
      <div style={s.header}>
        <div>
          <div style={s.title}>Users</div>
          <div style={s.count}>{users.length}</div>
        </div>
        <button style={s.addBtn} onClick={openAdd}>+ Add User</button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "60px", color: "var(--muted)" }}>Loading...</div>
      ) : users.length === 0 ? (
        <div style={s.empty}>No users yet. Add one above.</div>
      ) : (
        <table style={s.table}>
          <thead>
            <tr>
              {["User", "Email", "Role", "Created", "Actions"].map((h) => (
                <th key={h} style={s.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={s.td}>
                  <span style={s.avatar}>{u.name.charAt(0).toUpperCase()}</span>
                  {u.name}
                </td>
                <td style={{ ...s.td, color: "var(--muted)", fontSize: "13px" }}>{u.email}</td>
                <td style={s.td}><span style={s.roleBadge(u.role)}>{u.role}</span></td>
                <td style={{ ...s.td, color: "var(--muted)", fontSize: "12px", fontFamily: "var(--font-mono)" }}>
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
                <td style={s.td}>
                  <div style={s.actions}>
                    <button style={s.editBtn} onClick={() => openEdit(u)}>Edit</button>
                    <button style={s.delBtn} onClick={() => handleDelete(u.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modal && (
        <Modal
          title={modal === "add" ? "Add User" : "Edit User"}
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
