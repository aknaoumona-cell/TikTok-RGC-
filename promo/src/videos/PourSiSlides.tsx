/**
 * Diaporama « pour toi si… » — 5 images fixes 1080×1920, charte RGC.
 * Photos réalistes EN FOND plein écran (pas de cadre) + 2 slides memes sur fond nacré lilas.
 * Éléments RGC : lettres en cases, nœud, sparkles, logo papillon, typo Unbounded + Cormorant italique.
 */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Bow, BoxLetters, FONT, Sparkles } from "../components";
import { HANDLE } from "../config";

const INK = "#2A2140";
const LILAC = "#9B6BE0";
const PEARL = "#F4ECFF";

const Text: React.FC<{ a: string; b: string; dark?: boolean }> = ({ a, b, dark }) => (
  <div style={{ textAlign: "center", padding: "0 120px" }}>
    <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 54, lineHeight: 1.1, letterSpacing: -1, color: dark ? INK : "#fff", textShadow: dark ? "none" : "0 2px 14px rgba(20,10,40,0.75)" }}>{a}</div>
    <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 66, lineHeight: 1.1, marginTop: 4, color: dark ? LILAC : PEARL, textShadow: dark ? "none" : "0 0 18px rgba(183,139,240,0.95), 0 2px 10px rgba(20,10,40,0.7)" }}>{b}</div>
  </div>
);

const Handle: React.FC<{ dark?: boolean; bottom?: number }> = ({ dark, bottom = 200 }) => (
  <div style={{ position: "absolute", bottom, width: "100%", textAlign: "center", fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 34, color: dark ? "rgba(42,33,64,0.6)" : "rgba(244,236,255,0.85)", textShadow: dark ? "none" : "0 1px 8px rgba(0,0,0,0.6)" }}>{HANDLE}</div>
);

/** photo réaliste en fond plein écran, texte RGC par-dessus */
const PhotoSlide: React.FC<{ img: string; a: string; b: string; last?: boolean }> = ({ img, a, b, last }) => (
  <AbsoluteFill style={{ background: INK }}>
    <Img src={staticFile(`slides-poursi/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(42,33,64,0.6) 0%, rgba(42,33,64,0.45) 30%, rgba(42,33,64,0.1) 55%, rgba(42,33,64,0.35) 100%)" }} />
    <Sparkles count={14} seed={`pp-${img}`} />
    <div style={{ position: "absolute", top: 150, width: "100%" }}>
      <BoxLetters text="Rivals Girls Club" start={-100} size={30} />
    </div>
    <div style={{ position: "absolute", top: last ? 300 : 420, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {last && <Img src={staticFile("brand/logo-rgc.png")} style={{ width: 170, marginBottom: 18, filter: "drop-shadow(0 0 16px rgba(183,139,240,0.95))" }} />}
      <Text a={a} b={b} />
      <div style={{ marginTop: 26 }}>
        <Bow width={700} progress={1} />
      </div>
      {last && (
        <div style={{ marginTop: 34 }}>
          <span style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 32, color: INK, padding: "16px 34px", borderRadius: 999, background: "linear-gradient(120deg, #FFFFFF, #E7D6FF 50%, #FBD9E4)", boxShadow: "0 0 30px rgba(231,214,255,0.7)" }}>lien du serveur en commentaire</span>
        </div>
      )}
    </div>
    <Handle bottom={last ? 110 : 200} />
  </AbsoluteFill>
);

/** meme sur fond nacré lilas */
const MemeSlide: React.FC<{ meme: string; a: string; b: string; w: number }> = ({ meme, a, b, w }) => (
  <AbsoluteFill style={{ background: "linear-gradient(170deg, #F6F0FF 0%, #EADCFB 45%, #FBE6F0 100%)" }}>
    <AbsoluteFill style={{ background: "radial-gradient(60% 35% at 50% 42%, rgba(255,255,255,0.9), transparent 70%)" }} />
    <Sparkles count={18} seed={`pm-${meme}`} />
    <div style={{ position: "absolute", top: 150, width: "100%" }}>
      <BoxLetters text="Rivals Girls Club" start={-100} size={30} />
    </div>
    <div style={{ position: "absolute", top: 420, width: "100%" }}>
      <Text a={a} b={b} dark />
    </div>
    <div style={{ position: "absolute", top: 1010 - (w * 0.95) / 2, left: 540 - w / 2, width: w, transform: "rotate(-3deg)" }}>
      <Img src={staticFile(meme)} style={{ width: "100%", display: "block", borderRadius: 26, boxShadow: "0 22px 50px rgba(120,90,170,0.35)" }} />
    </div>
    <div style={{ position: "absolute", top: 1470, left: 190 }}>
      <Bow width={700} progress={1} />
    </div>
    <Handle dark />
  </AbsoluteFill>
);

export const PourSi1: React.FC = () => <PhotoSlide img="s1-nuit" a="pour toi si tu joues" b="souvent le soir" />;
export const PourSi2: React.FC = () => <PhotoSlide img="s2-manettes" a="peu importe sur quoi" b="PC, console, petits jeux" />;
export const PourSi3: React.FC = () => <MemeSlide meme="memes/meuf-tel-sourire.jpg" w={640} a="que t'aimes discuter," b="partager, rigoler" />;
export const PourSi4: React.FC = () => <MemeSlide meme="memes/meufs-celebrent.jpg" w={700} a="et que tu cherches des filles" b="avec qui jouer" />;
export const PourSi5: React.FC = () => <PhotoSlide img="s5-lilas" last a="une communauté discord" b="100% filles et bienveillante" />;

/** dernière slide sans photo : fond nacré lilas */
export const PourSi5Plain: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(170deg, #F6F0FF 0%, #EADCFB 45%, #FBE6F0 100%)" }}>
    <AbsoluteFill style={{ background: "radial-gradient(60% 35% at 50% 45%, rgba(255,255,255,0.9), transparent 70%)" }} />
    <Sparkles count={22} seed="pm-last" />
    <div style={{ position: "absolute", top: 150, width: "100%" }}>
      <BoxLetters text="Rivals Girls Club" start={-100} size={30} />
    </div>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("brand/logo-rgc.png")} style={{ width: 260, marginBottom: 26, filter: "drop-shadow(0 0 20px rgba(155,107,224,0.7))" }} />
      <Text a="une communauté discord" b="100% filles et bienveillante" dark />
      <div style={{ marginTop: 30 }}>
        <Bow width={700} progress={1} />
      </div>
      <div style={{ marginTop: 40 }}>
        <span style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 34, color: "#fff", padding: "18px 38px", borderRadius: 999, background: `linear-gradient(120deg, ${LILAC}, #C58BE8)`, boxShadow: "0 10px 30px rgba(155,107,224,0.45)" }}>lien du serveur en commentaire</span>
      </div>
    </AbsoluteFill>
    <Handle dark />
  </AbsoluteFill>
);
