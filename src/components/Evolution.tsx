"use client";
import { useState } from "react";
import { C } from "./constants";
import { Pill } from "./Pill";

const PHASES = [
  { n: "01", title: "Foundation", label: "Current", focus: "Standardizing connection experiences and establishing the integration lifecycle foundation.", items: ["Standardized connection experience", "Integration lifecycle visibility groundwork", "3PI authorization and connection flows"], goal: "Make integrations reliable and understandable.", status: "In progress", statusColor: C.blue, effort: "Med", color: C.blue, isCurrent: true },
  { n: "02", title: "Connected Ecosystem Experience", label: "Next", focus: "Connecting ecosystem surfaces so users move naturally from integrations to activation.", items: ["Lifecycle visibility across surfaces", "Clearer activation paths", "Guidance across ecosystem steps"], goal: "Integrations become a true activation surface.", status: "Next phase", statusColor: C.green, effort: "Medium", color: C.green, isCurrent: false },
  { n: "03", title: "AI-Enabled Ecosystem", label: "Future", focus: "AI assists users in orchestrating integrations, workflows, and partner solutions based on intent.", items: ["Integration orchestration", "Workflow recommendations", "Partner solution matching"], goal: "The ecosystem becomes intelligent and adaptive.", status: "Future direction", statusColor: C.purple, effort: "High", color: C.purple, isCurrent: false },
];

export function Evolution() {
  const [active, setActive] = useState(0);
  const p = PHASES[active];
  return (
    <section id="evolution" style={{ background: C.soft, padding: "100px 48px", borderTop: `1px solid ${C.divider}`, borderBottom: `1px solid ${C.divider}` }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <Pill label="Ecosystem Evolution" color={C.purple} />
        <h2 style={{ fontSize: 44, fontWeight: 900, color: C.text, letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 20px" }}>Ecosystem evolution</h2>
        <p style={{ fontSize: 18, color: C.mid, lineHeight: 1.7, maxWidth: 560, marginBottom: 48 }}>Foundation → Connected ecosystem → Intelligent ecosystem.</p>

        <div style={{ display: "flex", alignItems: "center", marginBottom: 16, gap: 0 }}>
          {PHASES.map((ph, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", flex: 1 }}>
              <div onClick={() => setActive(i)} style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer", padding: "12px 18px", borderRadius: 12, background: active === i ? `${ph.color}08` : "transparent", border: `2px solid ${active === i ? ph.color : "transparent"}`, transition: "all 0.3s" }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, background: active === i ? ph.color : C.divider, boxShadow: active === i && ph.isCurrent ? `0 0 12px ${ph.color}40` : "none", transition: "all 0.3s" }} />
                <div>
                  <div style={{ fontSize: 10, fontWeight: 800, color: active === i ? ph.color : C.light, letterSpacing: "0.08em", textTransform: "uppercase" }}>Phase {ph.n}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: active === i ? C.text : C.light, transition: "color 0.3s" }}>{ph.title}</div>
                </div>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 2, background: C.divider, minWidth: 16 }} />}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32, padding: "0 18px" }}>
          {PHASES.map((ph, i) => (
            <div key={i} style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: active === i ? ph.color : C.light, transition: "color 0.3s" }}>{ph.label}</div>
          ))}
        </div>

        <div style={{ padding: "36px 40px", borderRadius: 20, background: "#fff", border: `2px solid ${p.color}${p.isCurrent ? "30" : "20"}`, transition: "all 0.4s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div style={{ fontSize: 40, fontWeight: 900, color: p.color, letterSpacing: "-0.04em", lineHeight: 1 }}>{p.n}</div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>{p.title}</div>
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 6, background: `${p.statusColor}10`, color: p.statusColor }}>{p.status}</span>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 6, background: C.soft, color: C.light }}>Effort: {p.effort}</span>
              </div>
            </div>
          </div>
          <p style={{ fontSize: 16, color: C.mid, lineHeight: 1.65, marginBottom: 20, maxWidth: 560 }}>{p.focus}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {p.items.map((item, i) => (
              <div key={i} style={{ padding: "10px 16px", borderRadius: 10, background: `${p.color}08`, border: `1px solid ${p.color}18` }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: p.color }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: "14px 20px", borderRadius: 12, background: `${p.color}06`, borderLeft: `3px solid ${p.color}` }}>
            <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: p.color, marginBottom: 4 }}>Goal</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{p.goal}</div>
          </div>
        </div>
        {active === 2 && (
          <div style={{ marginTop: 16, padding: "16px 24px", borderRadius: 12, border: `1px dashed ${C.divider}`, textAlign: "center" }}>
            <p style={{ fontSize: 13, color: C.light, margin: 0, fontStyle: "italic" }}>AI is a future evolution of the ecosystem — not the primary strategy today.</p>
          </div>
        )}
      </div>
    </section>
  );
}
