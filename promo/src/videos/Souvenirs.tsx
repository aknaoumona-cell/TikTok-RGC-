/**
 * Trend « une mise au point… sur les plus belles images de ma vie » : souvenirs du serveur (moments à plusieurs :
 * spawn, lobby, squad, persos ensemble). Image paysage en grand au centre + même image floutée en fond,
 * étalonnage doux/nostalgique, charte RGC discrète. Images fixes (slideshow) + vidéo « mise au point » (flou → net).
 */
import React from "react";
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT, Sparkles, clamp } from "../components";
import { HANDLE } from "../config";
import { Shell } from "../memes";

export const SOUVENIRS = [
  "s01-spawn-rouge",
  "s02-team-spawn",
  "s03-squad-cod",
  "s04-heartopia-groupe",
  "s05-duo-rivals",
  "s06-ow-face",
  "s07-heartopia-balade",
  "s08-ow-team",
  "s09-among-reunion",
];
const PEARL = "#F4ECFF";

const Grain: React.FC = () => (
  <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1.5px)", backgroundSize: "6px 6px", mixBlendMode: "overlay" }} />
);

export const Souvenir: React.FC<{ img: string; blur?: number; title?: boolean }> = ({ img, blur = 0, title }) => (
  <AbsoluteFill style={{ background: "#1A1426" }}>
    <Img src={staticFile(`souvenirs/${img}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(38px) brightness(0.55) saturate(1.2)", transform: "scale(1.2)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(70% 45% at 50% 50%, rgba(183,139,240,0.18), transparent 70%)" }} />
    <div style={{ position: "absolute", left: 0, top: 960 - 304, width: 1080, height: 608, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.55)" }}>
      <Img src={staticFile(`souvenirs/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(${blur}px) saturate(1.08) contrast(1.03) sepia(0.08)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,214,190,0.10), rgba(183,139,240,0.10))", mixBlendMode: "soft-light" }} />
    </div>
    <Grain />
    {title && (
      <div style={{ position: "absolute", top: 420, width: "100%", textAlign: "center", padding: "0 130px" }}>
        <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 62, lineHeight: 1.1, color: PEARL, textShadow: "0 0 20px rgba(183,139,240,0.9), 0 2px 10px rgba(0,0,0,0.7)" }}>les plus belles images du serveur</div>
      </div>
    )}
    <div style={{ position: "absolute", bottom: 210, width: "100%", textAlign: "center", fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 34, color: "rgba(244,236,255,0.8)" }}>{HANDLE}</div>
  </AbsoluteFill>
);

export const SouvenirEnd: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(170deg, #2A1D4A, #1A1426 60%, #3A2246)" }}>
    <Sparkles count={24} seed="souv-end" />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("brand/logo-rgc.png")} style={{ width: 280, filter: "drop-shadow(0 0 26px rgba(183,139,240,0.95))" }} />
      <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 64, color: PEARL, marginTop: 20, textShadow: "0 0 20px rgba(183,139,240,0.8)" }}>et les prochaines, avec toi ?</div>
      <div style={{ marginTop: 40 }}>
        <span style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 34, color: "#2A2140", padding: "18px 38px", borderRadius: 999, background: "linear-gradient(120deg, #FFFFFF, #E7D6FF 50%, #FBD9E4)", boxShadow: "0 0 30px rgba(231,214,255,0.7)" }}>lien du serveur en commentaire</span>
      </div>
    </AbsoluteFill>
    <div style={{ position: "absolute", bottom: 210, width: "100%", textAlign: "center", fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 34, color: "rgba(244,236,255,0.8)" }}>{HANDLE}</div>
  </AbsoluteFill>
);

/** stills for the slideshow: index via composition props */
export const SouvenirStill: React.FC<{ i: number }> = ({ i }) => (i < SOUVENIRS.length ? <Souvenir img={SOUVENIRS[i]} title={i === 0} /> : <SouvenirEnd />);

/** video version: each image comes into focus (blur → sharp), like the trend */
const PER = 40;
export const SOUVENIRS_TOTAL = SOUVENIRS.length * PER + 75;
const Focus: React.FC<{ img: string; title?: boolean }> = ({ img, title }) => {
  const f = useCurrentFrame();
  const b = interpolate(f, [0, 14], [22, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const z = interpolate(f, [0, PER], [1.06, 1.0], clamp);
  return (
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <Souvenir img={img} blur={b} title={title} />
    </AbsoluteFill>
  );
};
export const SouvenirsVideo: React.FC = () => (
  <Shell brand="watermark">
    {SOUVENIRS.map((s, i) => (
      <Sequence key={s} from={i * PER} durationInFrames={PER}>
        <Focus img={s} title={i === 0} />
      </Sequence>
    ))}
    <Sequence from={SOUVENIRS.length * PER} durationInFrames={75}>
      <SouvenirEnd />
    </Sequence>
  </Shell>
);
