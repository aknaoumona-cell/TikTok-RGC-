/**
 * Team multi-jeux v2 : plus de jeux (Marvel Rivals, Among Us, Valorant, Heartopia, COD, DBD, Overwatch),
 * clips différents (jamais utilisés, sans « Nelfy »). SANS bruitages et SANS phrases (elle ajoute sa phrase) :
 * seulement le logo + @rivalsgirlsclub et le nom du jeu sous chaque plan. Clips en paysage quasi entiers.
 */
import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import "@fontsource/tiktok-sans/600.css";
import { GameVideo } from "../safe";
import { Flash, clamp } from "../components";
import { Shell } from "../memes";

const TT = "'TikTok Sans', sans-serif";
const LILAC = "#B98CFF";

const SHOTS: { game: string; dur: number }[] = [
  { game: "marvel rivals", dur: 60 },
  { game: "among us", dur: 50 },
  { game: "valorant", dur: 48 },
  { game: "heartopia", dur: 52 },
  { game: "call of duty", dur: 50 },
  { game: "dead by daylight", dur: 50 },
  { game: "overwatch", dur: 48 },
  { game: "marvel rivals", dur: 48 },
  { game: "among us", dur: 50 },
  { game: "call of duty", dur: 50 },
  { game: "marvel rivals", dur: 48 },
  { game: "valorant", dur: 96 },
];
const STARTS = SHOTS.reduce<number[]>((a, s, i) => [...a, i ? a[i - 1] + SHOTS[i - 1].dur : 0], []);
export const TEAM_MIX2_TOTAL = STARTS[STARTS.length - 1] + SHOTS[SHOTS.length - 1].dur;
const src = (i: number) => staticFile(`clips/tm2/team-${String(i + 1).padStart(2, "0")}.mp4`);

const Shot: React.FC<{ i: number; dur: number; last?: boolean }> = ({ i, dur, last }) => {
  const f = useCurrentFrame();
  const punch = interpolate(f, [0, 9], [1.1, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const drift = 1 + (f / dur) * 0.04;
  const v = (sound: boolean) => <GameVideo src={src(i)} playbackRate={last ? 0.8 : 1} volume={0.55} sound={sound} style={{ width: "100%", height: "100%", objectFit: "cover" }} />;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: "scale(1.25)", filter: "blur(40px) brightness(0.45) saturate(1.3)" }}>{v(false)}</AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 610, width: 1080, height: 700, overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: `scale(${punch * drift})` }}>{v(true)}</AbsoluteFill>
      </div>
    </AbsoluteFill>
  );
};

const GameTag: React.FC<{ game: string }> = ({ game }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [2, 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", top: 1350, width: "100%", textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
      <span style={{ fontFamily: TT, fontWeight: 600, fontSize: 36, color: "#fff", letterSpacing: 1, borderBottom: `3px solid ${LILAC}`, paddingBottom: 6 }}>{game}</span>
    </div>
  );
};

export const TeamMix2: React.FC = () => (
  <Shell brand="center">
    {SHOTS.map((s, i) => (
      <Sequence key={i} from={STARTS[i]} durationInFrames={s.dur}>
        <Shot i={i} dur={s.dur} last={i === SHOTS.length - 1} />
        <GameTag game={s.game} />
      </Sequence>
    ))}
    {STARTS.slice(1).map((c) => (
      <Flash key={c} at={c} strength={0.25} />
    ))}
  </Shell>
);
