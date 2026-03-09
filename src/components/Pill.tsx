interface PillProps { label: string; color: string; }
export function Pill({ label, color }: PillProps) {
  return (
    <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: `${color}0D`, marginBottom: 20 }}>
      <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color }}>{label}</span>
    </div>
  );
}
