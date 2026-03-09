"use client";
import { useState } from "react";
import { C } from "./constants";
import { Pill } from "./Pill";

const METRICS = [
  { label: "Integration activation rate", desc: "Percentage of connected integrations that become active within product workflows.", color: C.green },
  { label: "Workflow usage involving integrations", desc: "Frequency that integrations are used in real automation workflows.", color: C.blue },
  { label: "Time to first activated workflow", desc: "How quickly users create their first workflow using a connected integration.", color: C.orange },
  { label: "Partner solution adoption", desc: "Rate at which users adopt partner-delivered capabilities after integration connection.", color: C.purple },
];

export function MetricsSection() {
  const [hov, setHov] = useState<number | null>(null);
  return (
    <section id="metrics" style={{ padding: "100px 48px", maxWidth: 1080, margin: "0 auto" }}>
      <Pill label="Product Metrics" color={C.orange} />
      <h2 style={{ fontSize: 44, fontWeight: 900, color: C.text, letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 48px" }}>Early ecosystem metrics</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {METRICS.map((m, i) => {
          const isH = hov === i;
          return (
            <div key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} style={{
              padding: "32px 32px", borderRadius: 18, background: C.bg, cursor: "default",
              border: `2px solid ${isH ? m.color : C.divider}`,
              boxShadow: isH ? `0 8px 32px ${m.color}12` : "none", transition: "all 0.3s",
            }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: m.color, marginBottom: 18, boxShadow: isH ? `0 0 12px ${m.color}40` : "none", transition: "box-shadow 0.3s" }} />
              <div style={{ fontSize: 20, fontWeight: 800, color: C.text, letterSpacing: "-0.02em", marginBottom: 8 }}>{m.label}</div>
              <div style={{ fontSize: 15, color: C.mid, lineHeight: 1.6 }}>{m.desc}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
