/**
 * Bannière de profil TikTok (fond derrière le nom). Spécification non officielle → 2 formats :
 * 1500×500 (3:1) et 1600×900 (16:9). Contenu centré en haut-centre, bas qui fond vers le noir du profil
 * (le nom, les stats et la photo de profil passent par-dessus en bas).
 */
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { FONT } from "../components";

const PEARL = "#F4ECFF";

const Stars: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <AbsoluteFill>
    {new Array(70).fill(0).map((_, i) => {
      const s = 2 + random(`bs${i}`) * 4;
      return <div key={i} style={{ position: "absolute", left: random(`bx${i}`) * w, top: random(`by${i}`) * h * 0.85, width: s, height: s, borderRadius: 9, background: PEARL, opacity: 0.25 + random(`bo${i}`) * 0.6 }} />;
    })}
    {new Array(9).fill(0).map((_, i) => (
      <svg key={`sp${i}`} width="40" height="40" viewBox="0 0 24 24" style={{ position: "absolute", left: random(`sx${i}`) * w, top: random(`sy${i}`) * h * 0.7, opacity: 0.55, transform: `scale(${0.5 + random(`ss${i}`)})` }}>
        <path d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z" fill="#D9C3FF" />
      </svg>
    ))}
  </AbsoluteFill>
);

const Boxes: React.FC<{ text: string; size: number }> = ({ text, size }) => (
  <div style={{ display: "flex", justifyContent: "center", gap: size * 0.18 }}>
    {text.split("").map((ch, i) =>
      ch === " " ? (
        <span key={i} style={{ width: size * 0.6 }} />
      ) : (
        <span key={i} style={{ width: size * 1.1, height: size * 1.3, borderRadius: size * 0.22, background: "rgba(56,48,74,0.85)", border: "1.5px solid rgba(244,236,255,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.mono, fontWeight: 700, fontSize: size, color: "#fff", boxShadow: "0 4px 14px rgba(0,0,0,0.4)" }}>{ch}</span>
      ),
    )}
  </div>
);

export const Banner: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const u = h / 500; // scale unit
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A1A4A 0%, #1E1433 45%, #0E0A16 80%, #000 100%)" }}>
      <AbsoluteFill style={{ background: `radial-gradient(45% 55% at 50% 30%, rgba(155,107,224,0.45), transparent 70%)` }} />
      <Stars w={w} h={h} />
      <div style={{ position: "absolute", top: h * 0.14, width: "100%", textAlign: "center" }}>
        <Boxes text="Rivals Girls Club" size={30 * u} />
        <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 74 * u, lineHeight: 1.05, color: PEARL, marginTop: 16 * u, textShadow: "0 0 24px rgba(183,139,240,0.9)" }}>jouer, papoter, se retrouver</div>
        <div style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 24 * u, letterSpacing: 6 * u, color: "rgba(244,236,255,0.75)", marginTop: 10 * u }}>COMMUNAUTÉ GAMING 100% FILLES</div>
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 62%, #000 100%)" }} />
    </AbsoluteFill>
  );
};
export const Banner3x1: React.FC = () => <Banner w={1500} h={500} />;
export const Banner16x9: React.FC = () => <Banner w={1600} h={900} />;
