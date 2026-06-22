import type { ReactNode } from "react";

interface ReferenceSectionProps {
  title?: string;
  description?: string;
  form: ReactNode;
  table: ReactNode;
}

export function ReferenceSection({ title, description, form, table }: ReferenceSectionProps) {
  return (
    <div style={{ display: "grid", gap: 20 }}>
      {(title || description) && (
        <div>
          {title && <div style={{ fontSize: 15, fontWeight: 700, color: "var(--c-text)", marginBottom: description ? 6 : 0 }}>{title}</div>}
          {description && <div style={{ fontSize: 13, color: "var(--c-t3)", lineHeight: 1.6 }}>{description}</div>}
        </div>
      )}
      <div style={{ overflowX: "auto" }}>
        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "minmax(280px, 360px) minmax(0, 1fr)", alignItems: "start" }}>
          <div>{form}</div>
          <div style={{ minWidth: 0 }}>{table}</div>
        </div>
      </div>
    </div>
  );
}
