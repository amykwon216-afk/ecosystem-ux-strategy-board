"use client";
import { useState, useEffect } from "react";
import { C } from "./constants";

const links = [
  { l: "POV", h: "#pov" }, { l: "Gaps", h: "#gaps" }, { l: "Strategy", h: "#narrative" },
  { l: "Evolution", h: "#evolution" }, { l: "Metrics", h: "#metrics" },
];

export function Nav() {
  const [s, setS] = useState(false);
  useEffect(() => { const h = () => setS(window.scrollY > 20); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: s ? "rgba(255,255,255,0.96)" : "transparent", backdropFilter: s ? "blur(16px)" : "none", borderBottom: s ? `1px solid ${C.divider}` : "none", transition: "all 0.3s" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56, padding: "0 48px" }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", color: C.blue, textTransform: "uppercase" }}>Keap Partner Ecosystem</div>
        <div style={{ display: "flex", gap: 1 }}>
          {links.map(l => <a key={l.h} href={l.h} style={{ padding: "6px 10px", fontSize: 11, fontWeight: 700, color: C.light, textDecoration: "none", borderRadius: 6, transition: "color 0.2s" }} onMouseEnter={e => (e.target as HTMLElement).style.color = C.text} onMouseLeave={e => (e.target as HTMLElement).style.color = C.light}>{l.l}</a>)}
        </div>
      </div>
    </nav>
  );
}
