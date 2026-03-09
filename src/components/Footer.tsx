import { C } from "./constants";
export function Footer() {
  return (
    <footer style={{ padding: "48px 48px", textAlign: "center", borderTop: `2px solid ${C.text}` }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Keap Partner Ecosystem Experience Strategy</div>
      <div style={{ fontSize: 12, color: C.light, marginTop: 6, fontWeight: 500 }}>A Strategic Design Concept — Working Direction</div>
    </footer>
  );
}
