/**
 * Bannière de profil TikTok : fond violet nuit + halo lilas au centre (sans étoiles), texte
 * « jouer, papoter, se retrouver » / « COMMUNAUTÉ GAMING 100% FILLES ». 3 polices au choix (font).
 * Spécification non officielle → 1500×500 (3:1) et 1600×900 (16:9). Bas fondu vers le noir du profil.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/inter-tight/500.css";
import "@fontsource/fraunces/600-italic.css";
import "@fontsource/playfair-display/600-italic.css";
import "@fontsource/syne/700.css";

const FONTS: Record<string, { family: string; style: string; weight: number; size: number; spacing: number }> = {
  fraunces: { family: "'Fraunces', serif", style: "italic", weight: 600, size: 72, spacing: -1 },
  playfair: { family: "'Playfair Display', serif", style: "italic", weight: 600, size: 72, spacing: 0 },
  syne: { family: "'Syne', sans-serif", style: "normal", weight: 700, size: 66, spacing: -1 },
};

export const Banner: React.FC<{ h: number; font: string }> = ({ h, font }) => {
  const u = h / 500;
  const f = FONTS[font] ?? FONTS.fraunces;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A1A4A 0%, #1E1433 45%, #1A1230 80%, #140E24 100%)" }}>
      <AbsoluteFill style={{ background: "radial-gradient(45% 55% at 50% 50%, rgba(155,107,224,0.5), transparent 70%)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div>
        <div style={{ fontFamily: f.family, fontStyle: f.style, fontWeight: f.weight, fontSize: f.size * u, letterSpacing: f.spacing * u, lineHeight: 1.1, color: "#F4ECFF", textShadow: "0 0 24px rgba(183,139,240,0.7)" }}>jouer, papoter, se retrouver</div>
        <div style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: 22 * u, letterSpacing: 7 * u, color: "rgba(244,236,255,0.75)", marginTop: 16 * u }}>COMMUNAUTÉ GAMING 100% FILLES</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 80%, rgba(0,0,0,0.6) 100%)" }} />
    </AbsoluteFill>
  );
};
export const Banner3x1: React.FC<{ font?: string }> = ({ font = "fraunces" }) => <Banner h={500} font={font} />;
export const Banner16x9: React.FC<{ font?: string }> = ({ font = "fraunces" }) => <Banner h={900} font={font} />;
