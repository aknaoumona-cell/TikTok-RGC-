/**
 * Bannière de profil TikTok. Vraie photo de setup lilas (Pinterest), typo sobre (Inter Tight), sans nom du serveur.
 * Spécification non officielle → 1500×500 (3:1) et 1600×900 (16:9). Texte en haut-centre, bas fondu vers le noir.
 */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/600.css";

export const Banner: React.FC<{ w: number; h: number; pos: string }> = ({ h, pos }) => {
  const u = h / 500;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Img src={staticFile("banner/setup-lilas.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: "saturate(0.9) brightness(0.95)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,12,34,0.55) 0%, rgba(20,12,34,0.1) 35%, rgba(0,0,0,0.1) 60%, #000 100%)" }} />
      <div style={{ position: "absolute", top: h * 0.12, width: "100%", textAlign: "center", fontFamily: "'Inter Tight', sans-serif", color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,0.45)" }}>
        <div style={{ fontWeight: 600, fontSize: 52 * u, letterSpacing: -0.5 * u }}>un discord entre gameuses</div>
        <div style={{ fontWeight: 400, fontSize: 24 * u, marginTop: 8 * u, color: "rgba(255,255,255,0.8)", letterSpacing: 1 * u }}>multi-jeux · safe place · bienveillance</div>
      </div>
    </AbsoluteFill>
  );
};
export const Banner3x1: React.FC = () => <Banner w={1500} h={500} pos="50% 28%" />;
export const Banner16x9: React.FC = () => <Banner w={1600} h={900} pos="50% 35%" />;
