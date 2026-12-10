/**
 * Diaporama « ta place est peut-être ici » (version 3) — 4 images fixes 1080×1920 à poster comme slideshow TikTok.
 * Style sobre façon texte TikTok (blanc, contour léger), vraies photos d'ambiance, rester digne : donner envie, ne pas supplier.
 */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONT } from "../components";
import { HANDLE } from "../config";

const tiktok: React.CSSProperties = {
  fontFamily: FONT.body,
  fontWeight: 700,
  fontSize: 58,
  lineHeight: 1.22,
  color: "#fff",
  textAlign: "center",
  textShadow: "0 0 3px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.55)",
};

const Slide: React.FC<{ img: string; lines: string[]; logo?: boolean; small?: string }> = ({ img, lines, logo, small }) => (
  <AbsoluteFill style={{ background: "#120E1A" }}>
    <Img src={staticFile(`slides-papote/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.15))" }} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 130px" }}>
      {logo && <Img src={staticFile("brand/logo-rgc.png")} style={{ width: 210, marginBottom: 30, filter: "drop-shadow(0 0 18px rgba(183,139,240,0.9))" }} />}
      {lines.map((l) => (
        <div key={l} style={tiktok}>{l}</div>
      ))}
      {small && <div style={{ ...tiktok, fontSize: 40, marginTop: 34, fontWeight: 600 }}>{small}</div>}
    </AbsoluteFill>
    <div style={{ position: "absolute", bottom: 210, width: "100%", textAlign: "center", fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 34, color: "rgba(255,255,255,0.75)", textShadow: "0 1px 6px rgba(0,0,0,0.7)" }}>{HANDLE}</div>
  </AbsoluteFill>
);

export const Papote1: React.FC = () => <Slide img="s1-soiree" lines={["tu cherches un endroit", "où discuter tranquillement ?"]} />;
export const Papote2: React.FC = () => <Slide img="s2-chambre" lines={["une communauté 100% filles,", "safe et bienveillante"]} />;
export const Papote3: React.FC = () => <Slide img="s3-casque" lines={["on échange, on partage,", "et on joue aussi"]} />;
export const Papote4: React.FC = () => <Slide img="s4-setup" logo lines={["on t'attend"]} small="lien du serveur en commentaire" />;
