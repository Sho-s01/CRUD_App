import React, { useState } from "react";
import Products from "./pages/Products";
import Users from "./pages/Users";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const s = {
  layout: { display: "flex", minHeight: "100vh" },
  sidebar: {
    width: "220px", background: "var(--surface)", borderRight: "1px solid var(--border)",
    display: "flex", flexDirection: "column", padding: "28px 0", flexShrink: 0,
  },
  logo: {
    fontFamily: "var(--font-mono)", fontSize: "15px", fontWeight: 700, color: "var(--accent)",
    padding: "0 24px 32px", letterSpacing: "0.08em", borderBottom: "1px solid var(--border)",
    marginBottom: "20px",
  },
  logoSub: { fontSize: "10px", color: "var(--muted)", fontWeight: 400, marginTop: "4px", letterSpacing: "0.12em" },
  navLabel: {
    fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--muted)",
    textTransform: "uppercase", letterSpacing: "0.14em", padding: "0 24px", marginBottom: "8px",
  },
  navItem: (active) => ({
    display: "flex", alignItems: "center", gap: "10px",
    padding: "10px 24px", fontSize: "14px", fontWeight: active ? 500 : 400,
    color: active ? "var(--text)" : "var(--muted)",
    background: active ? "var(--surface2)" : "transparent",
    borderLeft: active ? "2px solid var(--accent)" : "2px solid transparent",
    cursor: "pointer", transition: "all 0.12s", border: "none", width: "100%", textAlign: "left",
    marginBottom: "2px",
  }),
  navIcon: { fontSize: "16px" },
  status: {
    marginTop: "auto", padding: "16px 24px", borderTop: "1px solid var(--border)",
  },
  statusDot: (ok) => ({
    display: "inline-block", width: "7px", height: "7px", borderRadius: "50%",
    background: ok ? "#4ade80" : "var(--danger)", marginRight: "8px",
  }),
  statusText: { fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--muted)" },
  main: { flex: 1, padding: "40px", overflow: "auto" },
  topBar: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    marginBottom: "36px", paddingBottom: "20px", borderBottom: "1px solid var(--border)",
  },
  pageTitle: { fontFamily: "var(--font-mono)", fontSize: "20px", fontWeight: 700, color: "var(--text)" },
  apiUrl: {
    fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--muted)",
    background: "var(--surface)", border: "1px solid var(--border)", padding: "6px 12px",
    borderRadius: "var(--radius)",
  },
};

const NAV = [
  { id: "products", label: "Products", icon: "📦" },
  { id: "users", label: "Users", icon: "👥" },
];

export default function App() {
  const [page, setPage] = useState("products");

  return (
    <div style={s.layout}>
      <aside style={s.sidebar}>
        <div style={s.logo}>
          CRUD_APP
          <div style={s.logoSub}>MANAGEMENT SYSTEM</div>
        </div>
        <div style={s.navLabel}>Navigation</div>
        {NAV.map((n) => (
          <button key={n.id} style={s.navItem(page === n.id)} onClick={() => setPage(n.id)}>
            <span style={s.navIcon}>{n.icon}</span>
            {n.label}
          </button>
        ))}
        <div style={s.status}>
          <div>
            <span style={s.statusDot(true)} />
            <span style={s.statusText}>API CONNECTED</span>
          </div>
        </div>
      </aside>

      <main style={s.main}>
        <div style={s.topBar}>
          <div style={s.pageTitle}>{page.toUpperCase()}</div>
          <div style={s.apiUrl}>API: {API_URL}</div>
        </div>
        {page === "products" ? <Products /> : <Users />}
      </main>
    </div>
  );
}
