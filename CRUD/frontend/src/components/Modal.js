import React, { useEffect } from "react";

const styles = {
  overlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 1000, backdropFilter: "blur(4px)",
  },
  modal: {
    background: "var(--surface)", border: "1px solid var(--border)",
    borderRadius: "var(--radius)", padding: "32px", width: "100%",
    maxWidth: "480px", position: "relative",
    boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
  },
  title: {
    fontFamily: "var(--font-mono)", fontSize: "14px", fontWeight: 700,
    color: "var(--accent)", marginBottom: "24px", letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  close: {
    position: "absolute", top: "16px", right: "16px",
    background: "none", color: "var(--muted)", fontSize: "20px",
    padding: "4px 8px", borderRadius: "var(--radius)",
  },
  field: { marginBottom: "16px" },
  label: {
    display: "block", fontSize: "11px", fontFamily: "var(--font-mono)",
    color: "var(--muted)", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.06em",
  },
  input: {
    width: "100%", background: "var(--surface2)", border: "1px solid var(--border)",
    borderRadius: "var(--radius)", color: "var(--text)", padding: "10px 12px",
    fontSize: "14px", transition: "border-color 0.15s",
  },
  actions: { display: "flex", gap: "12px", marginTop: "24px", justifyContent: "flex-end" },
  btnPrimary: {
    background: "var(--accent)", color: "#000", fontWeight: 600,
    padding: "10px 20px", borderRadius: "var(--radius)", fontSize: "13px",
    fontFamily: "var(--font-mono)", letterSpacing: "0.04em",
  },
  btnSecondary: {
    background: "transparent", color: "var(--muted)", border: "1px solid var(--border)",
    padding: "10px 20px", borderRadius: "var(--radius)", fontSize: "13px",
  },
  error: {
    background: "rgba(255,79,79,0.1)", border: "1px solid var(--danger)",
    borderRadius: "var(--radius)", padding: "10px 14px", color: "var(--danger)",
    fontSize: "13px", marginBottom: "16px",
  },
};

export default function Modal({ title, fields, values, onChange, onSubmit, onClose, error, loading }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div style={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal}>
        <button style={styles.close} onClick={onClose}>✕</button>
        <div style={styles.title}>{title}</div>
        {error && <div style={styles.error}>{error}</div>}
        {fields.map((f) => (
          <div key={f.name} style={styles.field}>
            <label style={styles.label}>{f.label}</label>
            {f.type === "select" ? (
              <select
                style={{ ...styles.input, cursor: "pointer" }}
                value={values[f.name] || ""}
                onChange={(e) => onChange(f.name, e.target.value)}
              >
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input
                style={styles.input}
                type={f.type || "text"}
                value={values[f.name] || ""}
                placeholder={f.placeholder}
                onChange={(e) => onChange(f.name, e.target.value)}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
            )}
          </div>
        ))}
        <div style={styles.actions}>
          <button style={styles.btnSecondary} onClick={onClose}>Cancel</button>
          <button style={styles.btnPrimary} onClick={onSubmit} disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
