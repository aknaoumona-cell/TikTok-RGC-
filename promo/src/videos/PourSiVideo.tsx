/**
 * Vidéo TikTok à partir du diaporama « pour toi si… » : 5 slides × 3,5 s, zoom lent, glissement droite → gauche,
 * bruitages légers (le son tendance est ajouté dans TikTok). Filigrane centré.
 */
import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SfxAudio } from "../safe";
import { clamp } from "../components";
import { Shell } from "../memes";
import { PourSi1, PourSi2, PourSi3, PourSi4, PourSi5 } from "./PourSiSlides";

const SLIDES = [PourSi1, PourSi2, PourSi3, PourSi4, PourSi5];
const DUR = 105; // 3,5 s
const T = 10; // transition
export const POURSI_TOTAL = DUR * SLIDES.length + 30;

const Animated: React.FC<{ C: React.FC; first: boolean }> = ({ C, first }) => {
  const f = useCurrentFrame();
  const inX = first ? 0 : interpolate(f, [0, T], [1080, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const zoom = 1 + f * 0.0004;
  return (
    <AbsoluteFill style={{ transform: `translateX(${inX}px)` }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <C />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PourSiVideo: React.FC = () => (
  <Shell brand="watermark">
    <AbsoluteFill style={{ background: "#2A2140" }} />
    {SLIDES.map((C, i) => (
      <Sequence key={i} from={i * DUR} durationInFrames={i === SLIDES.length - 1 ? DUR + 30 : DUR + T}>
        <Animated C={C} first={i === 0} />
      </Sequence>
    ))}
    <SfxAudio src={staticFile("audio/sfx-poursi.wav")} />
  </Shell>
);
