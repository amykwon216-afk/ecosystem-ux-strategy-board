import { C } from "./constants";
import { Pill } from "./Pill";

export function Hero() {
  return (
    <section id="pov" style={{ padding: "128px 48px 100px", maxWidth: 1080, margin: "0 auto" }}>
      <div style={{ maxWidth: 780 }}>
        <Pill label="Ecosystem Experience POV" color={C.blue} />
        <h1 style={{ fontSize: 72, fontWeight: 900, color: C.text, letterSpacing: "-0.045em", lineHeight: 1.05, margin: 0 }}>
          From Connections<br /><span style={{ color: C.green }}>to Ecosystem Value</span>
        </h1>
        <p style={{ fontSize: 19, color: C.mid, lineHeight: 1.7, marginTop: 28, maxWidth: 560 }}>
          Integrations connect the ecosystem. But ecosystem value emerges when those connections turn into real product experiences across the platform.
        </p>
      </div>
      <div style={{ marginTop: 56, padding: "44px 0", borderTop: `3px solid ${C.text}`, borderBottom: `3px solid ${C.text}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 44, fontWeight: 900, color: C.blue, letterSpacing: "-0.03em" }}>Connection</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.light }}>Starting point</span>
          </div>
          <span style={{ fontSize: 32, fontWeight: 600, color: C.light, marginTop: -12 }}>→</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 44, fontWeight: 900, color: C.green, letterSpacing: "-0.03em" }}>Activation</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.light }}>Product value begins</span>
          </div>
          <span style={{ fontSize: 32, fontWeight: 600, color: C.light, marginTop: -12 }}>→</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 44, fontWeight: 900, color: C.orange, letterSpacing: "-0.03em" }}>Growth</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.light }}>Sustained ecosystem usage</span>
          </div>
        </div>
      </div>
    </section>
  );
}
