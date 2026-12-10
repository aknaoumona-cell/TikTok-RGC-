/**
 * Diaporama « pour toi si… » — 5 images fixes 1080×1920, charte RGC :
 * fond nacré lilas, photo réaliste dans un cadre perle, perles, nœud, sparkles, lettres en cases, logo papillon.
 */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Bow, BoxLetters, FONT, Sparkles } from "../components";
import { HANDLE } from "../config";

const INK = "#2A2140";
const LILAC = "#9B6BE0";

const Pearls: React.FC<{ y: number }> = ({ y }) => (
  <div style={{ position: "absolute", top: y, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
    {new Array(7).fill(0).map((_, i) => (
      <div key={i} style={{ width: i === 3 ? 26 : 16, height: i === 3 ? 26 : 16, borderRadius: 99, background: "radial-gradient(circle at 35% 30%, #fff, #EDE3FA 55%, #C9B6EA)", boxShadow: "0 2px 6px rgba(120,90,170,0.35)" }} />
    ))}
  </div>
);

const Slide: React.FC<{ img: string; a: string; b: string; last?: boolean }> = ({ img, a, b, last }) => (
  <AbsoluteFill style={{ background: "linear-gradient(170deg, #F6F0FF 0%, #EADCFB 45%, #FBE6F0 100%)" }}>
    <AbsoluteFill style={{ background: "radial-gradient(60% 35% at 50% 40%, rgba(255,255,255,0.9), transparent 70%)" }} />
    <Sparkles count={18} seed={`ps-${img}`} />
    <div style={{ position: "absolute", top: 150, width: "100%" }}>
      <BoxLetters text="Rivals Girls Club" start={-100} size={30} />
    </div>
    <div style={{ position: "absolute", left: 150, top: 270, width: 780, height: 980, borderRadius: 46, padding: 12, boxSizing: "border-box", background: "linear-gradient(145deg, #FFFFFF, #EDE3FA 50%, #FFFFFF)", boxShadow: "0 24px 60px rgba(120,90,170,0.35), 0 0 0 2px rgba(155,107,224,0.25)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 36, overflow: "hidden" }}>
        <Img src={staticFile(`slides-poursi/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 70%, rgba(155,107,224,0.18))" }} />
      </div>
    </div>
    {last ? (
      <Img src={staticFile("brand/logo-rgc.png")} style={{ position: "absolute", left: 540 - 85, top: 1190, width: 170, filter: "drop-shadow(0 0 16px rgba(155,107,224,0.8))" }} />
    ) : (
      <Pearls y={1250} />
    )}
    <div style={{ position: "absolute", top: last ? 1370 : 1310, left: 120, right: 120, textAlign: "center" }}>
      <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 52, lineHeight: 1.1, letterSpacing: -1, color: INK }}>{a}</div>
      <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 62, lineHeight: 1.1, color: LILAC, marginTop: 4 }}>{b}</div>
    </div>
    <div style={{ position: "absolute", top: last ? 1560 : 1520, left: 160 }}>
      <Bow width={760} progress={1} />
    </div>
    {last && (
      <div style={{ position: "absolute", top: 1650, width: "100%", textAlign: "center" }}>
        <span style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 32, color: "#fff", padding: "16px 34px", borderRadius: 999, background: `linear-gradient(120deg, ${LILAC}, #C58BE8)`, boxShadow: "0 10px 30px rgba(155,107,224,0.45)" }}>lien du serveur en commentaire</span>
      </div>
    )}
    <div style={{ position: "absolute", bottom: last ? 110 : 200, width: "100%", textAlign: "center", fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 34, color: "rgba(42,33,64,0.6)" }}>{HANDLE}</div>
  </AbsoluteFill>
);

export const PourSi1: React.FC = () => <Slide img="s1-nuit" a="pour toi si tu joues" b="souvent le soir" />;
export const PourSi2: React.FC = () => <Slide img="s2-rose" a="peu importe sur quoi" b="PC, console, petits jeux" />;
export const PourSi3: React.FC = () => <Slide img="s3-appel" a="que t'aimes discuter," b="partager, rigoler" />;
export const PourSi4: React.FC = () => <Slide img="s4-setup" a="et que tu cherches des filles" b="avec qui jouer" />;
export const PourSi5: React.FC = () => <Slide img="s5-blanc" last a="une communauté discord" b="100% filles et bienveillante" />;
