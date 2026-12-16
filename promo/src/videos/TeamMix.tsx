/**
 * « pov : t'as trouvé ta team » — montage multi-jeux de moments où on VOIT la team (spawns, lobby, en jeu).
 * SANS bruitages (demandé) : seulement le son des jeux. Clips en paysage quasi entiers (on voit toute la team),
 * fond = copie floutée (pas de bandes noires). Police de base TikTok. Pas d'écran noir à la fin.
 */
import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "@fontsource/tiktok-sans/600.css";
import "@fontsource/tiktok-sans/800.css";
import { GameVideo } from "../safe";
import { Flash, clamp } from "../components";
import { Shell } from "../memes";

const TT = "'TikTok Sans', sans-serif";
const LILAC = "#B98CFF";

/** n = numéro du fichier clips/tm/team-NN.mp4 (01 et 08 écartés : « Nelfy » visible) */
const SHOTS: { n: number; game: string; dur: number }[] = [
  { n: 2, game: "call of duty", dur: 90 }, // accroche : la team alignée
  { n: 3, game: "heartopia", dur: 50 },
  { n: 4, game: "marvel rivals", dur: 48 },
  { n: 5, game: "overwatch", dur: 50 },
  { n: 6, game: "call of duty", dur: 50 },
  { n: 7, game: "marvel rivals", dur: 46 },
  { n: 9, game: "heartopia", dur: 50 },
  { n: 10, game: "marvel rivals", dur: 48 },
  { n: 11, game: "marvel rivals", dur: 96 }, // fin
];
const STARTS = SHOTS.reduce<number[]>((a, s, i) => [...a, i ? a[i - 1] + SHOTS[i - 1].dur : 0], []);
export const TEAM_MIX_TOTAL = STARTS[STARTS.length - 1] + SHOTS[SHOTS.length - 1].dur;

const src = (n: number) => staticFile(`clips/tm/team-${String(n).padStart(2, "0")}.mp4`);

const Shot: React.FC<{ n: number; dur: number; last?: boolean }> = ({ n, dur, last }) => {
  const f = useCurrentFrame();
  const punch = interpolate(f, [0, 9], [1.1, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const drift = 1 + (f / dur) * 0.04;
  const rate = last ? 0.7 : 1;
  const v = (sound: boolean) => <GameVideo src={src(n)} playbackRate={rate} volume={0.55} sound={sound} style={{ width: "100%", height: "100%", objectFit: "cover" }} />;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: "scale(1.25)", filter: "blur(40px) brightness(0.45) saturate(1.3)" }}>{v(false)}</AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 640, width: 1080, height: 700, overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: `scale(${punch * drift})` }}>{v(true)}</AbsoluteFill>
      </div>
    </AbsoluteFill>
  );
};

const GameTag: React.FC<{ game: string }> = ({ game }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [2, 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", top: 1380, width: "100%", textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
      <span style={{ fontFamily: TT, fontWeight: 600, fontSize: 34, color: "#fff", letterSpacing: 1, borderBottom: `3px solid ${LILAC}`, paddingBottom: 6 }}>{game}</span>
    </div>
  );
};

const Hook: React.FC = () => (
  <div style={{ position: "absolute", top: 400, width: "100%", textAlign: "center", padding: "0 120px" }}>
    <div style={{ fontFamily: TT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, color: "#fff", textShadow: "0 3px 18px rgba(0,0,0,0.8)" }}>
      pov : t'as enfin trouvé
      <br />
      <span style={{ color: LILAC }}>ta team</span>
    </div>
  </div>
);

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, 16], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <div style={{ position: "absolute", top: 400, width: "100%", textAlign: "center", padding: "0 120px" }}>
      <div style={{ fontFamily: TT, fontWeight: 800, fontSize: 56, lineHeight: 1.15, color: "#fff", textShadow: "0 3px 18px rgba(0,0,0,0.8)", opacity: p }}>
        une team sur <span style={{ color: LILAC }}>chaque jeu</span>
      </div>
      <div style={{ marginTop: 26, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
        <span style={{ fontFamily: TT, fontWeight: 800, fontSize: 32, color: "#1E1630", background: "#fff", padding: "14px 34px", borderRadius: 999 }}>lien du serveur en commentaire</span>
      </div>
    </div>
  );
};

export const TeamMix: React.FC = () => (
  <Shell brand="center">
    {SHOTS.map((s, i) => (
      <Sequence key={i} from={STARTS[i]} durationInFrames={s.dur}>
        <Shot n={s.n} dur={s.dur} last={i === SHOTS.length - 1} />
        <GameTag game={s.game} />
      </Sequence>
    ))}
    <Sequence durationInFrames={SHOTS[0].dur}>
      <Hook />
    </Sequence>
    <Sequence from={STARTS[STARTS.length - 1]}>
      <Outro />
    </Sequence>
    {STARTS.slice(1).map((c) => (
      <Flash key={c} at={c} strength={0.25} />
    ))}
  </Shell>
);
