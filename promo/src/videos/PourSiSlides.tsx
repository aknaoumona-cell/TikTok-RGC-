/**
 * Diaporama « pour toi si… » (stratégie : persona = filles qui jouent souvent le soir, toutes plateformes,
 * aiment parler/partager, cherchent des filles avec qui jouer). 5 images fixes 1080×1920, ton sobre et digne.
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

/** small photos: shown full width in the middle over a blurred copy (no pixelated upscale) */
const Photo: React.FC<{ src: string; fit?: boolean }> = ({ src, fit }) =>
  fit ? (
    <>
      <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(40px) brightness(0.7)", transform: "scale(1.2)" }} />
      <Img src={staticFile(src)} style={{ position: "absolute", left: 0, top: "50%", width: "100%", transform: "translateY(-50%)" }} />
    </>
  ) : (
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  );

const Slide: React.FC<{ img: string; fit?: boolean; lines: string[]; logo?: boolean; small?: string }> = ({ img, fit, lines, logo, small }) => (
  <AbsoluteFill style={{ background: "#120E1A" }}>
    <Photo src={`slides-poursi/${img}.jpg`} fit={fit} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.38) 45%, rgba(0,0,0,0.15))" }} />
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

export const PourSi1: React.FC = () => <Slide img="s1-soir" lines={["pour toi si tu joues", "souvent le soir"]} />;
export const PourSi2: React.FC = () => <Slide img="s2-manette" lines={["peu importe sur quoi :", "PC, console, petits jeux"]} />;
export const PourSi3: React.FC = () => <Slide img="s3-chocolat" fit lines={["que t'aimes discuter,", "partager, rigoler"]} />;
export const PourSi4: React.FC = () => <Slide img="s4-canape" fit lines={["et que tu cherches des filles", "avec qui jouer"]} />;
export const PourSi5: React.FC = () => <Slide img="s5-tv" logo lines={["une communauté discord", "100% filles et bienveillante"]} small="lien du serveur en commentaire" />;
