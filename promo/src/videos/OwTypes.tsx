/**
 * Remake Overwatch (l'edit « qui veut nous rejoindre » n'a fait que ~200 vues) :
 * accroche lisible dès l'image 0 + format « t'es laquelle ? » (situations vécues → commentaires),
 * gameplay plein écran (son du jeu gardé), pas d'écran noir à la fin (on reste sur le gameplay).
 * Look : bandeaux biseautés blanc/lilas, typo Unbounded + Fraunces.
 */
import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "@fontsource/fraunces/600-italic.css";
import { GameVideo, SfxAudio } from "../safe";
import { FONT, Flash, clamp } from "../components";
import { Shell } from "../memes";

const LILAC = "#B98CFF";
const INK = "#1E1630";
const SERIF = "'Fraunces', serif";

export const HOOK = 90;
export const TYPE = 100;
export const END = 90;

/** 5 situations précises (vécues), sans compteur */
const TYPES = [
  { a: "celle qui dit", b: "« dernière game »", c: "à 3h du mat" },
  { a: "la heal qui sauve", b: "toute la team", c: "et personne la remercie" },
  { a: "celle qui fonce seule", b: "« vous étiez où ? »", c: "" },
  { a: "celle qui est mute", b: "mais qui carry", c: "quand même" },
  { a: "celle qui choisit", b: "son perso", c: "pour le skin" },
];

/** 2 plans par situation + 1 plan pour l'accroche + 1 pour la fin */
const CLIP = (n: number) => `clips/e5/ow-${String(n).padStart(2, "0")}.mp4`;

export const OW_TYPES_TOTAL = HOOK + TYPES.length * TYPE + END;

const Shot: React.FC<{ n: number; dur: number; rate?: number; dark?: number }> = ({ n, dur, rate = 1, dark = 0 }) => {
  const f = useCurrentFrame();
  const punch = interpolate(f, [0, 8], [1.18, 1.04], { ...clamp, easing: Easing.out(Easing.cubic) });
  const drift = 1 + (f / dur) * 0.05;
  const shake = f < 6 ? Math.sin(f * 3.1) * (6 - f) * 2 : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: `translateX(${shake}px) scale(${punch * drift})`, filter: rate < 0.9 ? "contrast(1.1) saturate(1.15)" : "contrast(1.05)" }}>
        <GameVideo src={staticFile(CLIP(n))} playbackRate={rate} volume={0.5} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 55%, transparent 50%, rgba(0,0,0,0.55))" }} />
      {dark > 0 && <AbsoluteFill style={{ background: `rgba(10,6,20,${dark})` }} />}
    </AbsoluteFill>
  );
};

/** bandeau biseauté (parallélogramme) */
const Band: React.FC<{ children: React.ReactNode; bg: string; color: string; delay: number; font: React.CSSProperties; from: "l" | "r" }> = ({ children, bg, color, delay, font, from }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + 7], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
      <div style={{ background: bg, transform: `skewX(-12deg) translateX(${(1 - p) * (from === "l" ? -700 : 700)}px)`, opacity: Math.min(1, p * 1.5), padding: "10px 34px", boxShadow: "0 10px 30px rgba(0,0,0,0.45)", maxWidth: 840 }}>
        <div style={{ transform: "skewX(12deg)", color, ...font, whiteSpace: "nowrap" }}>{children}</div>
      </div>
    </div>
  );
};

const display: React.CSSProperties = { fontFamily: FONT.display, fontWeight: 800, fontSize: 50, letterSpacing: -1, lineHeight: 1.15 };
const serif: React.CSSProperties = { fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: 64, lineHeight: 1.1 };

const Caption: React.FC<{ t: (typeof TYPES)[number]; first?: boolean }> = ({ t, first }) => {
  const d = first ? 0 : 2; // accroche visible dès l'image 0
  return (
    <div style={{ position: "absolute", top: 330, width: "100%" }}>
      <Band bg="#FFFFFF" color={INK} delay={d - (first ? 8 : 0)} font={display} from="l">{t.a}</Band>
      <Band bg={LILAC} color="#fff" delay={d + 4 - (first ? 8 : 0)} font={serif} from="r">{t.b}</Band>
      {t.c && <Band bg="#FFFFFF" color={INK} delay={d + 8 - (first ? 8 : 0)} font={display} from="l">{t.c}</Band>}
    </div>
  );
};

const Hook: React.FC = () => (
  <div style={{ position: "absolute", top: 620, width: "100%" }}>
    <Band bg="#FFFFFF" color={INK} delay={-8} font={{ ...display, fontSize: 46 }} from="l">les filles que t'as forcément</Band>
    <Band bg={LILAC} color="#fff" delay={-4} font={{ ...serif, fontSize: 70 }} from="r">dans ta team overwatch</Band>
  </div>
);

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const pill = interpolate(f, [14, 22], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top: 700, width: "100%" }}>
      <Band bg="#FFFFFF" color={INK} delay={0} font={{ ...display, fontSize: 46 }} from="l">et toi,</Band>
      <Band bg={LILAC} color="#fff" delay={4} font={{ ...serif, fontSize: 84 }} from="r">t'es laquelle ?</Band>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 60, opacity: pill, transform: `translateY(${(1 - pill) * 20}px)` }}>
        <span style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 32, color: INK, background: "#fff", padding: "16px 36px", borderRadius: 999, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>lien du serveur en commentaire</span>
      </div>
    </div>
  );
};

export const OwTypes: React.FC = () => {
  const cuts: number[] = [];
  return (
    <Shell brand="center">
      <Sequence durationInFrames={HOOK}>
        <Shot n={1} dur={HOOK} rate={1} dark={0.25} />
        <Hook />
      </Sequence>
      {TYPES.map((t, i) => {
        const from = HOOK + i * TYPE;
        cuts.push(from, from + 50);
        return (
          <Sequence key={i} from={from} durationInFrames={TYPE}>
            <Sequence durationInFrames={50}>
              <Shot n={2 + i * 2} dur={50} rate={1} />
            </Sequence>
            <Sequence from={50} durationInFrames={50}>
              <Shot n={3 + i * 2} dur={50} rate={i % 2 ? 0.75 : 1.2} />
            </Sequence>
            <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 38%)" }} />
            <Caption t={t} />
          </Sequence>
        );
      })}
      <Sequence from={HOOK + TYPES.length * TYPE} durationInFrames={END}>
        <Shot n={12} dur={END} rate={0.6} dark={0.4} />
        <Outro />
      </Sequence>
      {cuts.map((c, i) => (
        <Flash key={c} at={c} strength={i % 2 ? 0.18 : 0.4} />
      ))}
      <Flash at={HOOK + TYPES.length * TYPE} strength={0.5} />
      <SfxAudio src={staticFile("audio/sfx-owtypes.wav")} />
    </Shell>
  );
};
