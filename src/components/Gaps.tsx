"use client";
import { useState } from "react";
import { C } from "./constants";

const FLOW_NODES = [
  { label: "Marketplace", color: C.purple },
  { label: "3PI", color: C.blue },
  { label: "Integrations\nPage", color: C.blue },
  { label: "Automation\nBuilder", color: C.green },
  { label: "Partner\nHub", color: C.orange },
  { label: "Solution\nLaunchpad", color: C.teal },
  { label: "Coaching\nPortal", color: C.purple },
];

const GAPS = [
  {
    afterIdx: 2, tag: "GAP 1", title: "Integration Connection vs Activation Journey",
    signals: [
      "Users successfully connect integrations through the Integrations Page",
      "A checklist widget provides onboarding and setup tasks after connection",
      "However, the integration connection itself does not directly initiate an activation journey",
    ],
    industry: {
      intro: "Many SaaS ecosystems use the connection moment to trigger activation suggestions.",
      examples: [
        { name: "HubSpot", pattern: 'Integration connected → Suggested workflow setup' },
        { name: "Shopify Apps", pattern: 'App installed → "Start using this app"' },
        { name: "Slack Integrations", pattern: 'Integration connected → "Try this workflow"' },
      ],
      closing: "These patterns use the connection event as the starting point for product activation.",
    },
    caption: "Connections succeed — but they rarely initiate activation journeys.",
  },
  {
    afterIdx: 3, tag: "GAP 2", title: "Ecosystem Lifecycle Visibility",
    signals: [
      "Ecosystem surfaces operate independently with limited lifecycle visibility",
      "Solutions, automation, and onboarding guidance exist across multiple product surfaces",
      "However, the lifecycle between these surfaces is not clearly connected",
      "Partners have limited visibility into how customers progress from connection to activation",
    ],
    industry: null,
    caption: "Capabilities exist — but the ecosystem lifecycle remains fragmented.",
  },
];

export function GapsSection() {
  const [hov, setHov] = useState<number | null>(null);
  const [activeGap, setActiveGap] = useState<number | null>(null);
  const gapMap: Record<number, number> = {};
  GAPS.forEach((g, i) => { gapMap[g.afterIdx] = i; });

  return (
    <section id="gaps" style={{ background: C.text, padding: "100px 48px", color: "#fff" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 100, background: "rgba(255,255,255,0.07)", marginBottom: 28 }}>
          <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: C.red }}>Ecosystem Experience Today</span>
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 20px" }}>Where the ecosystem breaks down</h2>
        <p style={{ fontSize: 17, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, maxWidth: 520, marginBottom: 48 }}>Ecosystem capabilities exist across the platform — but they are experienced separately.</p>

        <div style={{ display: "flex", alignItems: "center", overflowX: "auto", paddingBottom: 52, gap: 0 }}>
          {FLOW_NODES.map((n, i) => {
            const isH = hov === i;
            const isGap = gapMap[i] !== undefined;
            const gI = gapMap[i];
            const isGA = activeGap === gI;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                <div onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} style={{
                  minWidth: 96, padding: "20px 12px", borderRadius: 14, textAlign: "center", cursor: "default",
                  background: isH ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.03)",
                  border: `2px solid ${isH ? n.color : "rgba(255,255,255,0.08)"}`,
                  transition: "all 0.3s", boxShadow: isH ? `0 0 0 4px ${n.color}20` : "none",
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: n.color, margin: "0 auto 8px", boxShadow: `0 0 8px ${n.color}50` }} />
                  <div style={{ fontSize: 11, fontWeight: 700, color: isH ? "#fff" : "rgba(255,255,255,0.6)", whiteSpace: "pre-line", lineHeight: 1.3, transition: "color 0.3s" }}>{n.label}</div>
                </div>
                {i < FLOW_NODES.length - 1 && (
                  <div style={{ width: 36, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
                    <div style={{ width: 36, height: isGap ? 3 : 2, background: isGap ? `repeating-linear-gradient(90deg, ${C.red} 0, ${C.red} 5px, transparent 5px, transparent 10px)` : "rgba(255,255,255,0.1)" }} />
                    {isGap && (
                      <div onClick={() => setActiveGap(isGA ? null : gI)} style={{ position: "absolute", top: 12, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                        <div style={{ width: 22, height: 22, borderRadius: 11, background: isGA ? C.red : "rgba(220,38,38,0.35)", border: `2px solid ${C.red}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", boxShadow: isGA ? `0 0 14px ${C.red}50` : "none" }}>
                          <span style={{ fontSize: 11, fontWeight: 900, color: "#fff" }}>!</span>
                        </div>
                        <div style={{ background: isGA ? C.red : "rgba(220,38,38,0.55)", padding: "2px 7px", borderRadius: 4, whiteSpace: "nowrap", transition: "background 0.3s" }}>
                          <span style={{ fontSize: 8, fontWeight: 800, color: "#fff", letterSpacing: "0.05em" }}>{GAPS[gI].tag}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {GAPS.map((gp, i) => {
            const isA = activeGap === i;
            return (
              <div key={i} onClick={() => setActiveGap(isA ? null : i)} style={{
                padding: isA ? "28px 32px" : "20px 28px", borderRadius: 16, cursor: "pointer",
                background: isA ? "rgba(220,38,38,0.07)" : "rgba(255,255,255,0.025)",
                border: `2px solid ${isA ? C.red : "rgba(255,255,255,0.06)"}`,
                transition: "all 0.35s", boxShadow: isA ? "0 8px 28px rgba(220,38,38,0.1)" : "none",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: isA ? C.red : "rgba(220,38,38,0.12)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: isA ? "#fff" : C.red }}>!</span>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 800, color: C.red, letterSpacing: "0.08em" }}>{gp.tag}</span>
                  <span style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>{gp.title}</span>
                  <div style={{ flex: 1 }} />
                  <div style={{ fontSize: 16, color: "rgba(255,255,255,0.25)", transform: isA ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s" }}>▾</div>
                </div>
                <div style={{ maxHeight: isA ? 500 : 0, opacity: isA ? 1 : 0, overflow: "hidden", transition: "all 0.4s ease" }}>
                  <div style={{ paddingTop: 18, paddingLeft: 48 }}>
                    {gp.signals.map((s, si) => (
                      <div key={si} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                        <span style={{ fontSize: 13, color: C.red, fontWeight: 900, lineHeight: 1.4 }}>×</span>
                        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.78)", lineHeight: 1.5 }}>{s}</span>
                      </div>
                    ))}
                    {gp.industry && (
                      <div style={{ marginTop: 18, padding: "16px 20px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: C.blue, marginBottom: 10 }}>Industry Pattern</div>
                        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.55, margin: "0 0 12px" }}>{gp.industry.intro}</p>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                          {gp.industry.examples.map((ex, ei) => (
                            <div key={ei} style={{ padding: "8px 14px", borderRadius: 8, background: `${C.blue}12`, border: `1px solid ${C.blue}20` }}>
                              <div style={{ fontSize: 11, fontWeight: 800, color: C.blue, marginBottom: 3 }}>{ex.name}</div>
                              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)" }}>{ex.pattern}</div>
                            </div>
                          ))}
                        </div>
                        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.5, margin: 0, fontStyle: "italic" }}>{gp.industry.closing}</p>
                      </div>
                    )}
                    <div style={{ marginTop: 14, padding: "10px 16px", borderRadius: 8, background: "rgba(220,38,38,0.05)", borderLeft: `3px solid ${C.red}` }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.55)", fontStyle: "italic" }}>{gp.caption}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: "center", padding: "24px 32px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", marginTop: 24 }}>
          <p style={{ fontSize: 16, fontWeight: 600, color: "rgba(255,255,255,0.6)", margin: 0, lineHeight: 1.6, fontStyle: "italic" }}>The ecosystem capabilities exist across the product,<br />but the experience between them remains disconnected.</p>
        </div>
      </div>
    </section>
  );
}
