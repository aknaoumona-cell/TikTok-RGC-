/**
 * Slideshow « rejoindre le serveur en 3 étapes » (contenu preuve + facilité). 5 images 1080×1920, charte RGC nacrée.
 * Étapes vraies : lien en commentaire → petit message vocal (on guide) → rôles jeux (vraie capture) → Vocal.
 */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Bow, FONT, Sparkles } from "../components";
import { HANDLE } from "../config";

const INK = "#2A2140";
const LILAC = "#9B6BE0";

const Frame: React.FC<{ seed: string; children: React.ReactNode }> = ({ seed, children }) => (
  <AbsoluteFill style={{ background: "linear-gradient(170deg, #F6F0FF 0%, #EADCFB 45%, #FBE6F0 100%)" }}>
    <AbsoluteFill style={{ background: "radial-gradient(60% 35% at 50% 45%, rgba(255,255,255,0.9), transparent 70%)" }} />
    <Sparkles count={18} seed={`g-${seed}`} />
    {children}
    <div style={{ position: "absolute", bottom: 200, width: "100%", textAlign: "center", fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 34, color: "rgba(42,33,64,0.6)" }}>{HANDLE}</div>
  </AbsoluteFill>
);

const Title: React.FC<{ step?: string; a: string; b: string; above: number }> = ({ step, a, b, above }) => (
  <div style={{ position: "absolute", bottom: 1920 - above + 50, width: "100%", textAlign: "center", padding: "0 120px" }}>
    {step && (
      <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 96, height: 96, borderRadius: 99, marginBottom: 22, fontFamily: FONT.display, fontWeight: 800, fontSize: 50, color: "#fff", background: `radial-gradient(circle at 35% 30%, #C9A7FF, ${LILAC})`, boxShadow: "0 10px 26px rgba(155,107,224,0.45), inset 0 0 0 4px rgba(255,255,255,0.6)" }}>{step}</div>
    )}
    <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 56, lineHeight: 1.1, letterSpacing: -1, color: INK }}>{a}</div>
    <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 64, lineHeight: 1.1, color: LILAC, marginTop: 6 }}>{b}</div>
  </div>
);

const Card: React.FC<{ top: number; children: React.ReactNode; w?: number }> = ({ top, children, w = 820 }) => (
  <div style={{ position: "absolute", top, left: (1080 - w) / 2, width: w, borderRadius: 40, padding: 14, background: "linear-gradient(145deg, #FFFFFF, #EDE3FA 50%, #FFFFFF)", boxShadow: "0 24px 60px rgba(120,90,170,0.3)" }}>{children}</div>
);

/** Page de garde : à qui on parle. */
export const Guide0: React.FC = () => (
  <Frame seed="0">
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 120px", textAlign: "center" }}>
      <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 80, color: LILAC, lineHeight: 1 }}>t'es une fille,</div>
      {["tu joues aux jeux vidéo,", "t'as plein de passions", "et t'es souvent sur Discord\u00A0?"].map((l) => (
        <div key={l} style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 46, lineHeight: 1.15, letterSpacing: -1, color: INK, marginTop: 22, whiteSpace: "nowrap" }}>{l}</div>
      ))}
      <div style={{ marginTop: 50 }}>
        <Bow width={560} progress={1} />
      </div>
      <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 76, color: LILAC, marginTop: 30 }}>alors rejoins-nous</div>
    </AbsoluteFill>
  </Frame>
);

export const Guide1: React.FC = () => (
  <Frame seed="1">
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("brand/logo-rgc.png")} style={{ width: 300, filter: "drop-shadow(0 0 22px rgba(155,107,224,0.6))" }} />
      <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 62, color: INK, marginTop: 24, letterSpacing: -1 }}>rejoindre le serveur</div>
      <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 72, color: LILAC }}>en 3 étapes</div>
      <div style={{ marginTop: 30 }}>
        <Bow width={640} progress={1} />
      </div>
    </AbsoluteFill>
  </Frame>
);

export const Guide2: React.FC = () => (
  <Frame seed="2">
    <Title step="1" a="clique sur le lien" b="il est en commentaire" above={930} />
    <Card top={930} w={760}>
      <div style={{ borderRadius: 28, background: "#2B2D31", padding: "34px 34px", display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ width: 120, height: 120, borderRadius: 30, background: "linear-gradient(145deg, #2B2340, #1A1626)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 0 3px ${LILAC}` }}>
          <Img src={staticFile("brand/logo-rgc.png")} style={{ width: 92 }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 26, color: "#B5BAC1", letterSpacing: 1 }}>tu as été invitée à rejoindre</div>
          <div style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: 40, color: "#fff", marginTop: 4 }}>Rivals Girls Club</div>
          <div style={{ marginTop: 16, display: "inline-block", fontFamily: FONT.body, fontWeight: 700, fontSize: 28, color: "#fff", background: "#248046", padding: "12px 34px", borderRadius: 10 }}>Rejoindre</div>
        </div>
      </div>
    </Card>
  </Frame>
);

export const Guide3: React.FC = () => (
  <Frame seed="3">
    <Title step="2" a="envoie un petit vocal" b="tout est expliqué, on te guide" above={960} />
    <Card top={960} w={760}>
      <div style={{ borderRadius: 28, background: "#2B2D31", padding: "30px 32px", display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 84, height: 84, borderRadius: 99, background: LILAC, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="34" height="38" viewBox="0 0 18 20"><path d="M2 1l15 9-15 9z" fill="#fff" /></svg>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 6, height: 70 }}>
          {[18, 34, 52, 30, 60, 44, 24, 56, 38, 20, 48, 62, 32, 42, 26, 54, 36, 22, 46, 30].map((h, i) => (
            <div key={i} style={{ flex: 1, height: h, borderRadius: 6, background: i < 8 ? "#E7D6FF" : "rgba(231,214,255,0.4)" }} />
          ))}
        </div>
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 30, color: "#B5BAC1" }}>0:08</div>
      </div>
    </Card>
    <div style={{ position: "absolute", top: 1220, width: "100%", textAlign: "center", fontFamily: FONT.body, fontWeight: 600, fontSize: 36, color: INK, opacity: 0.8 }}>c'est rapide, promis</div>
  </Frame>
);

export const Guide4: React.FC = () => (
  <Frame seed="4">
    <Title step="3" a="choisis tes jeux" b="et trouve ta team" above={900} />
    <Card top={900} w={860}>
      <div style={{ borderRadius: 28, overflow: "hidden" }}>
        <Img src={staticFile("server/rgc-roles-jeux.png")} style={{ width: "100%", display: "block" }} />
      </div>
    </Card>
  </Frame>
);

export const Guide5: React.FC = () => (
  <Frame seed="5">
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 120px" }}>
      <Img src={staticFile("brand/logo-rgc.png")} style={{ width: 240, filter: "drop-shadow(0 0 22px rgba(155,107,224,0.6))" }} />
      <div style={{ fontFamily: FONT.display, fontWeight: 800, fontSize: 58, color: INK, marginTop: 24, letterSpacing: -1, textAlign: "center" }}>et on se retrouve</div>
      <div style={{ fontFamily: FONT.elegant, fontStyle: "italic", fontWeight: 700, fontSize: 70, color: LILAC }}>en vocal</div>
      <div style={{ marginTop: 30 }}>
        <Bow width={640} progress={1} />
      </div>
      <div style={{ marginTop: 40 }}>
        <span style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 34, color: "#fff", padding: "18px 38px", borderRadius: 999, background: `linear-gradient(120deg, ${LILAC}, #C58BE8)`, boxShadow: "0 10px 30px rgba(155,107,224,0.45)" }}>lien du serveur en commentaire</span>
      </div>
    </AbsoluteFill>
  </Frame>
);
