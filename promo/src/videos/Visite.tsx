/**
 * TikTok — visite du serveur : enregistrement de la liste des salons (Drive SERVEUR/« Serveur »),
 * en-tête avec le nombre de membres retiré au recadrage. Défilement ralenti (0,75×), légende par catégorie,
 * charte RGC (pastilles nacrées, Unbounded + Cormorant). Fin : « lien du serveur en commentaire ».
 */
import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SfxAudio } from "../safe";
import { FONT, Flash, clamp } from "../components";
import { EndCard, Shell } from "../memes";

const RATE = 0.75;
const SRC = 12.2;
const BODY = Math.round((SRC / RATE) * 30); // ≈ 488
export const VISITE_TOTAL = BODY + 90;
const INK = "#2A2140";
const LILAC = "#9B6BE0";

// times in seconds of the SOURCE recording
const LABELS: { from: number; to: number; a: string; b: string }[] = [
  { from: 0, to: 2.55, a: "bienvenue", b: "sur le serveur" },
  { from: 2.55, to: 5.25, a: "girl talk", b: "séries, mangas, livres, cuisine, glow up…" },
  { from: 5.25, to: 8.65, a: "un salon", b: "pour chaque jeu" },
  { from: 8.65, to: 10.55, a: "des vocaux", b: "pour jouer et papoter ensemble" },
  { from: 10.55, to: 12.2, a: "des events chaque mois", b: "soirées jeu, soirées ciné" },
];
const fr = (s: number) => Math.round((s / RATE) * 30);

const Label: React.FC<{ a: string; b: string; dur: number }> = ({ a, b, dur }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 9, dur - 7, dur], [0, 1, 1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", top: 1360, width: "100%", display: "flex", justifyContent: "center", opacity: k, transform: `translateY(${(1 - k) * 24}px)` }}>
      <div style={{ maxWidth: 820, textAlign: "center", padding: "26px 40px", borderRadius: 34, background: "linear-gradient(135deg, rgba(255,255,255,0.96), rgba(237,227,250,0.96) 55%, rgba(251,230,240,0.96))", boxShadow: "0 18px 50px rgba(20,10,40,0.45), 0 0 0 2px rgba(255,255,255,0.6)" }}>
        <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 50, lineHeight: 1.08, letterSpacing: -1, color: INK }}>{a}</div>
        <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 48, lineHeight: 1.12, color: LILAC, marginTop: 4 }}>{b}</div>
      </div>
    </div>
  );
};

export const VisiteVideo: React.FC = () => (
  <Shell hideBugFrom={BODY} brand="center">
    <Sequence durationInFrames={BODY}>
      <AbsoluteFill style={{ background: "#2E1A4F" }}>
        <OffthreadVideo src={staticFile("server/visite-serveur.mp4")} playbackRate={RATE} muted style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1934 }} />
        {/* voile en haut pour le logo, en bas pour la légende */}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(46,26,79,0.95) 0%, rgba(46,26,79,0.6) 14%, rgba(46,26,79,0) 24%, rgba(46,26,79,0) 62%, rgba(46,26,79,0.55) 80%, rgba(46,26,79,0.85) 100%)" }} />
      </AbsoluteFill>
      {LABELS.map((l) => (
        <Sequence key={l.a} from={fr(l.from)} durationInFrames={fr(l.to) - fr(l.from)}>
          <Label a={l.a} b={l.b} dur={fr(l.to) - fr(l.from)} />
        </Sequence>
      ))}
    </Sequence>
    <Sequence from={BODY} durationInFrames={90}>
      <EndCard big="" pill="lien du serveur en commentaire" />
    </Sequence>
    {LABELS.slice(1).map((l) => (
      <Flash key={l.a} at={fr(l.from)} strength={0.12} color="#E7D6FF" />
    ))}
    <Flash at={BODY} strength={0.6} />
    <SfxAudio src={staticFile("audio/sfx-visite.wav")} />
  </Shell>
);
