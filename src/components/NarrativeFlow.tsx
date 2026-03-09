"use client";
import { useState } from "react";
import { C } from "./constants";
import { Pill } from "./Pill";
import { FlowArrow } from "./FlowArrow";

const JOURNEY_STEPS = [
  { action: "Discover integrations", surface: "Marketplace", color: C.purple },
  { action: "Connect integrations", surface: "3PI", color: C.blue },
  { action: "Understand and manage", surface: "Integrations Page", color: C.blue },
  { action: "Activate workflows", surface: "Workflows", color: C.green },
  { action: "Deliver ecosystem value", surface: "Partner Hub · SLP · CP", color: C.orange },
];

const STRAT = [
  {
    title: "Reveal ecosystem connections",
    desc: "Help users clearly understand which integrations are connected, what they do, and where they are used across the product.",
    color: C.blue, from: "Connect", to: "Setup",
    exec: ["Integration lifecycle visibility", "Integration usage understanding", "Cross-product integration status"],
    research: ["Integration usage patterns", "Integration visibility gaps"],
  },
  {
    title: "Guide users from connection to activation",
    desc: "Use the Integrations Page as the primary activation surface, guiding users from successful connections into meaningful workflows.",
    color: C.green, from: "Setup", to: "Activate",
    exec: ["Integrations Page as activation surface", "Bridge integrations into workflow creation", "Surface where integrations are used"],
    research: ["Post-connection behavior", "Activation friction points"],
  },
  {
    title: "Extend product capability through the ecosystem",
    desc: "Use ecosystem signals to surface relevant partner solutions that expand product capability and deliver ongoing value.",
    color: C.orange, from: "Activate", to: "Grow",
    exec: ["Partner solution recommendations", "Workflow solution templates", "Guided partner adoption"],
    research: ["Partner solution discovery", "Ecosystem capability needs"],
  },
];

export function NarrativeFlow() {
  const [hovJ, setHovJ] = useState<number | null>(null);
  const [hovS, setHovS] = useState<number | null>(null);

  return (
    <section id="narrative" style={{ padding: "100px 48px 80px", maxWidth: 1080, margin: "0 auto" }}>
      <Pill label="Ecosystem Design Strategy" color={C.green} />
      <h2 style={{ fontSize: 44, fontWeight: 900, color: C.text, letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 20px" }}>
        Design the journey from connection to ecosystem value
      </h2>
      <p style={{ fontSize: 18, color: C.mid, lineHeight: 1.7, maxWidth: 620, marginBottom: 48 }}>
        Rather than focusing only on individual product surfaces, the experience should guide users from connection through activation and into sustained ecosystem usage.
      </p>

      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: C.light, marginBottom: 14 }}>User Journey</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, marginBottom: 0 }}>
        {JOURNEY_STEPS.map((j, i) => {
          const isH = hovJ === i;
          return (
            <div key={i} onMouseEnter={() => setHovJ(i)} onMouseLeave={() => setHovJ(null)} style={{
              padding: "22px 14px 18px", borderRadius: 14, textAlign: "center", cursor: "default",
              background: isH ? `${j.color}06` : C.bg,
              border: `2px solid ${isH ? j.color : C.divider}`,
              boxShadow: isH ? `0 4px 20px ${j.color}12` : "none", transition: "all 0.4s",
            }}>
              <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.03em", color: isH ? j.color : C.divider, marginBottom: 8, transition: "color 0.4s" }}>{String(i + 1).padStart(2, "0")}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: isH ? j.color : C.text, marginBottom: 6, lineHeight: 1.3, transition: "color 0.4s" }}>{j.action}</div>
              <div style={{ fontSize: 9, fontWeight: 600, color: isH ? j.color : C.light, transition: "color 0.4s" }}>{j.surface}</div>
            </div>
          );
        })}
      </div>

      <FlowArrow />

      <div style={{ textAlign: "center", padding: "32px 40px", borderRadius: 18, background: C.soft, border: `1px solid ${C.divider}` }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: C.light, marginBottom: 14 }}>Insight</div>
        <p style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.5, margin: 0, letterSpacing: "-0.01em" }}>
          <span style={{ color: C.blue }}>Connections</span><span style={{ color: C.text }}> enable product activation.</span>
        </p>
        <p style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.5, margin: 0, letterSpacing: "-0.01em" }}>
          <span style={{ color: C.orange }}>Partners</span><span style={{ color: C.text }}> extend long-term ecosystem value.</span>
        </p>
      </div>

      <FlowArrow />

      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: C.light, marginBottom: 14 }}>Strategy</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 0 }}>
        {STRAT.map((s, i) => {
          const isH = hovS === i;
          return (
            <div key={i} onMouseEnter={() => setHovS(i)} onMouseLeave={() => setHovS(null)} style={{
              padding: "24px 22px", borderRadius: 16, cursor: "default",
              background: isH ? `${s.color}05` : C.bg,
              border: `2px solid ${isH ? s.color : C.divider}`,
              borderTop: `4px solid ${isH ? s.color : `${s.color}20`}`,
              transition: "all 0.4s",
              boxShadow: isH ? `0 6px 24px ${s.color}12` : "0 1px 3px rgba(0,0,0,0.03)",
              transform: isH ? "translateY(-2px)" : "translateY(0)",
            }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "4px 10px", borderRadius: 8, marginBottom: 14, background: isH ? `${s.color}12` : `${s.color}06`, transition: "background 0.4s" }}>
                <div style={{ width: 7, height: 7, borderRadius: 4, background: s.color }} />
                <span style={{ fontSize: 10, fontWeight: 700, color: s.color, letterSpacing: "0.03em" }}>{s.from} → {s.to}</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: isH ? s.color : C.text, letterSpacing: "-0.02em", lineHeight: 1.3, marginBottom: 8, transition: "color 0.4s" }}>{s.title}</div>
              <div style={{ fontSize: 13, color: C.mid, lineHeight: 1.55 }}>{s.desc}</div>
              <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${isH ? `${s.color}18` : C.divider}`, transition: "border-color 0.4s" }}>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: C.light, marginBottom: 8 }}>Research focus</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {s.research.map((r, ri) => (
                    <span key={ri} style={{ fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 100, background: isH ? `${s.color}0D` : C.soft, color: isH ? s.color : C.light, transition: "all 0.4s" }}>{r}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <FlowArrow />

      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: C.light, marginBottom: 14 }}>Activation Capabilities</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {STRAT.map((s, si) => {
          const isH = hovS === si;
          return (
            <div key={si} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {s.exec.map((label, ei) => (
                <div key={ei} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "14px 16px", borderRadius: 12, cursor: "default",
                  background: isH ? `${s.color}04` : C.bg,
                  border: `1px solid ${isH ? `${s.color}35` : C.divider}`,
                  transition: "all 0.4s",
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: 3, flexShrink: 0, background: isH ? s.color : `${s.color}40`, transition: "background 0.4s" }} />
                  <div style={{ fontSize: 13, fontWeight: 700, color: isH ? s.color : C.text, transition: "color 0.4s" }}>{label}</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
