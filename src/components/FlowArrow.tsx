import { C } from "./constants";
export function FlowArrow({ color }: { color?: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "12px 0" }}>
      <div style={{ width: 2, height: 28, background: color || C.divider, borderRadius: 1 }} />
    </div>
  );
}
