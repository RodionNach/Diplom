"use client";

import { useEffect } from "react";
import { D, T, SANS } from "@/components/shared/ui";

interface ConfirmDialogProps {
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ message, confirmLabel = "Удалить", onConfirm, onCancel }: ConfirmDialogProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onCancel();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div style={{ background: D.panel, borderRadius: 4, border: `1px solid ${D.bdStr}`, padding: "28px 32px", maxWidth: 420, width: "90%", boxShadow: "0 4px 24px rgba(0,0,0,0.12)", fontFamily: SANS }}>
        <p style={{ margin: "0 0 20px", fontSize: T.md, lineHeight: 1.5, color: D.text }}>{message}</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button
            type="button"
            onClick={onCancel}
            style={{ padding: "9px 16px", borderRadius: 2, border: `1px solid ${D.bdStr}`, background: D.panel, fontSize: T.base, cursor: "pointer", color: D.t2, fontFamily: SANS }}
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={onConfirm}
            style={{ padding: "9px 16px", borderRadius: 2, border: "none", background: D.red, color: "#ffffff", fontWeight: 600, fontSize: T.base, cursor: "pointer", fontFamily: SANS }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
