import "./Video";
import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL, WIDTH } from "./config";
import { RGCPromo } from "./Video";
import { withSafeZone } from "./safe";
import { SOLO_TOTAL, SoloVideo } from "./videos/Solo";
import { TYPES_TOTAL, TypesVideo } from "./videos/Types";
import { JEUX_TOTAL, JeuxVideo } from "./videos/Jeux";
import { FLAGS_TOTAL, FlagsVideo } from "./videos/Flags";
import { MAINS_TOTAL, MainsVideo } from "./videos/Mains";
import { JAMAIS_TOTAL, JamaisVideo } from "./videos/Jamais";
import { TIER_TOTAL, TierVideo } from "./videos/Tier";
import { POVTEAM_TOTAL, PovTeamVideo } from "./videos/PovTeam";
import { PHRASES_TOTAL, PhrasesVideo } from "./videos/Phrases";
import { REALITE_TOTAL, RealiteVideo } from "./videos/Realite";
import { SONS_TOTAL, SonsVideo } from "./videos/Sons";
import { MATEFLAGS_TOTAL, MateFlagsVideo } from "./videos/MateFlags";
import { DIMANCHE_TOTAL, DimancheVideo } from "./videos/Dimanche";
import { VERIF_TOTAL, VerifVideo } from "./videos/Verif";
import { ASTRO_TOTAL, AstroVideo } from "./videos/Astro";
import { DISFAIS_TOTAL, DisFaisVideo } from "./videos/DisFais";
import { AMONG_TOTAL, AmongVideo } from "./videos/AmongTypes";
import { ROUE_TOTAL, RoueVideo } from "./videos/Roue";
import { COEUR_TOTAL, CoeurVideo } from "./videos/Coeur";
import { SLIDER_TOTAL, SliderVideo } from "./videos/Slider";
import { JURY_TOTAL, JuryVideo } from "./videos/Jury";
import { MOOD_TOTAL, MoodVideo } from "./videos/Mood";
import { MYMOON_TOTAL, MyMoonVideo } from "./videos/MyMoon";
import { HISTOIRE_TOTAL, HistoireVideo } from "./videos/Histoire";
import { EDIT_MR_TOTAL, EDIT_MULTI_TOTAL, EDIT_OW3_TOTAL, EDIT_OW_TOTAL, EditOw3, EDIT_TOTAL, EDIT_VALO_TOTAL, EditMr, EditMulti, EditOw, EditValo, EditVideo } from "./videos/Edit";
import { CAMP_TOTAL, CampVideo } from "./videos/Camp";
import { GTA_TOTAL, GtaVideo } from "./videos/Gta";
import { GtaSlide1, GtaSlide2, GtaSlide3 } from "./videos/GtaSlides";
import { Papote1, Papote2, Papote3, Papote4 } from "./videos/PapoteSlides";
import { PourSi1, PourSi2, PourSi3, PourSi4, PourSi5, PourSi5Plain } from "./videos/PourSiSlides";
import { POURSI_TOTAL, PourSiVideo } from "./videos/PourSiVideo";
import { VISITE_TOTAL, VisiteVideo } from "./videos/Visite";
import { SOUVENIRS_TOTAL, SouvenirStill, SouvenirsVideo } from "./videos/Souvenirs";
import { OW_TYPES_TOTAL, OwTypes } from "./videos/OwTypes";
import { TEAM_MIX_TOTAL, TeamMix } from "./videos/TeamMix";
import { TEAM_MIX2_TOTAL, TeamMix2 } from "./videos/TeamMix2";
import { Guide0, Guide1, Guide2, Guide3, Guide4, Guide5 } from "./videos/GuideSlides";
import { Banner16x9, Banner3x1 } from "./videos/Banner";

const common = { fps: FPS, width: WIDTH, height: HEIGHT };

// Every video is wrapped in the TikTok safe zone (see src/safe.tsx).
const S = {
  SouvenirsVideo: withSafeZone(SouvenirsVideo, { full: true }),
  EditMulti: withSafeZone(EditMulti, { full: true }),
  VisiteVideo: withSafeZone(VisiteVideo, { full: true }),
  PourSiVideo: withSafeZone(PourSiVideo, { full: true }),
  RGCPromo: withSafeZone(RGCPromo),
  SoloVideo: withSafeZone(SoloVideo),
  TypesVideo: withSafeZone(TypesVideo),
  JeuxVideo: withSafeZone(JeuxVideo),
  FlagsVideo: withSafeZone(FlagsVideo),
  MainsVideo: withSafeZone(MainsVideo),
  JamaisVideo: withSafeZone(JamaisVideo),
  TierVideo: withSafeZone(TierVideo),
  PovTeamVideo: withSafeZone(PovTeamVideo),
  PhrasesVideo: withSafeZone(PhrasesVideo),
  RealiteVideo: withSafeZone(RealiteVideo),
  SonsVideo: withSafeZone(SonsVideo),
  MateFlagsVideo: withSafeZone(MateFlagsVideo),
  DimancheVideo: withSafeZone(DimancheVideo),
  VerifVideo: withSafeZone(VerifVideo),
  AstroVideo: withSafeZone(AstroVideo),
  DisFaisVideo: withSafeZone(DisFaisVideo, { full: true }),
  AmongVideo: withSafeZone(AmongVideo, { full: true }),
  RoueVideo: withSafeZone(RoueVideo),
  CoeurVideo: withSafeZone(CoeurVideo),
  SliderVideo: withSafeZone(SliderVideo),
  JuryVideo: withSafeZone(JuryVideo),
  MoodVideo: withSafeZone(MoodVideo),
  MyMoonVideo: withSafeZone(MyMoonVideo, { full: true }),
  HistoireVideo: withSafeZone(HistoireVideo, { full: true }),
  EditVideo: withSafeZone(EditVideo, { full: true }),
  CampVideo: withSafeZone(CampVideo, { full: true }),
  GtaVideo: withSafeZone(GtaVideo, { full: true }),
  EditValo: withSafeZone(EditValo, { full: true }),
  EditOw: withSafeZone(EditOw, { full: true }),
  EditOw3: withSafeZone(EditOw3, { full: true }),
  OwTypes: withSafeZone(OwTypes, { full: true }),
  TeamMix: withSafeZone(TeamMix, { full: true }),
  TeamMix2: withSafeZone(TeamMix2, { full: true }),
  EditMr: withSafeZone(EditMr, { full: true }),
};

export const Root: React.FC = () => (
  <>
    <Composition id="RGCPromo" component={S.RGCPromo} durationInFrames={TOTAL} {...common} />
    <Composition id="RGCSolo" component={S.SoloVideo} durationInFrames={SOLO_TOTAL} {...common} />
    <Composition id="RGCTypes" component={S.TypesVideo} durationInFrames={TYPES_TOTAL} {...common} />
    <Composition id="RGCJeux" component={S.JeuxVideo} durationInFrames={JEUX_TOTAL} {...common} />
    <Composition id="RGCFlags" component={S.FlagsVideo} durationInFrames={FLAGS_TOTAL} {...common} />
    <Composition id="RGCMains" component={S.MainsVideo} durationInFrames={MAINS_TOTAL} {...common} />
    <Composition id="RGCJamais" component={S.JamaisVideo} durationInFrames={JAMAIS_TOTAL} {...common} />
    <Composition id="RGCTier" component={S.TierVideo} durationInFrames={TIER_TOTAL} {...common} />
    <Composition id="RGCPovTeam" component={S.PovTeamVideo} durationInFrames={POVTEAM_TOTAL} {...common} />
    <Composition id="RGCPhrases" component={S.PhrasesVideo} durationInFrames={PHRASES_TOTAL} {...common} />
    <Composition id="RGCRealite" component={S.RealiteVideo} durationInFrames={REALITE_TOTAL} {...common} />
    <Composition id="RGCSons" component={S.SonsVideo} durationInFrames={SONS_TOTAL} {...common} />
    <Composition id="RGCMateFlags" component={S.MateFlagsVideo} durationInFrames={MATEFLAGS_TOTAL} {...common} />
    <Composition id="RGCDimanche" component={S.DimancheVideo} durationInFrames={DIMANCHE_TOTAL} {...common} />
    <Composition id="RGCVerif" component={S.VerifVideo} durationInFrames={VERIF_TOTAL} {...common} />
    <Composition id="RGCAstro" component={S.AstroVideo} durationInFrames={ASTRO_TOTAL} {...common} />
    <Composition id="RGCDisFais" component={S.DisFaisVideo} durationInFrames={DISFAIS_TOTAL} {...common} />
    <Composition id="RGCAmong" component={S.AmongVideo} durationInFrames={AMONG_TOTAL} {...common} />
    <Composition id="RGCRoue" component={S.RoueVideo} durationInFrames={ROUE_TOTAL} {...common} />
    <Composition id="RGCCoeur" component={S.CoeurVideo} durationInFrames={COEUR_TOTAL} {...common} />
    <Composition id="RGCSlider" component={S.SliderVideo} durationInFrames={SLIDER_TOTAL} {...common} />
    <Composition id="RGCJury" component={S.JuryVideo} durationInFrames={JURY_TOTAL} {...common} />
    <Composition id="RGCMood" component={S.MoodVideo} durationInFrames={MOOD_TOTAL} {...common} />
    <Composition id="RGCMyMoon" component={S.MyMoonVideo} durationInFrames={MYMOON_TOTAL} {...common} />
    <Composition id="RGCHistoire" component={S.HistoireVideo} durationInFrames={HISTOIRE_TOTAL} {...common} />
    <Composition id="RGCEdit" component={S.EditVideo} durationInFrames={EDIT_TOTAL} {...common} />
    <Composition id="RGCCamp" component={S.CampVideo} durationInFrames={CAMP_TOTAL} {...common} />
    <Composition id="RGCGta" component={S.GtaVideo} durationInFrames={GTA_TOTAL} {...common} />
    <Composition id="RGCGtaSlide1" component={GtaSlide1} durationInFrames={1} {...common} />
    <Composition id="RGCGtaSlide2" component={GtaSlide2} durationInFrames={1} {...common} />
    <Composition id="RGCGtaSlide3" component={GtaSlide3} durationInFrames={1} {...common} />
    <Composition id="RGCPapote1" component={Papote1} durationInFrames={1} {...common} />
    <Composition id="RGCPapote2" component={Papote2} durationInFrames={1} {...common} />
    <Composition id="RGCPapote3" component={Papote3} durationInFrames={1} {...common} />
    <Composition id="RGCPapote4" component={Papote4} durationInFrames={1} {...common} />
    <Composition id="RGCEditMulti" component={S.EditMulti} durationInFrames={EDIT_MULTI_TOTAL} {...common} />
    <Composition id="RGCSouvenirs" component={S.SouvenirsVideo} durationInFrames={SOUVENIRS_TOTAL} {...common} />
    <Composition id="RGCSouvenirStill" component={SouvenirStill} durationInFrames={1} defaultProps={{ i: 0 }} {...common} />
    <Composition id="RGCGuide0" component={Guide0} durationInFrames={1} {...common} />
    <Composition id="RGCGuide1" component={Guide1} durationInFrames={1} {...common} />
    <Composition id="RGCGuide2" component={Guide2} durationInFrames={1} {...common} />
    <Composition id="RGCGuide3" component={Guide3} durationInFrames={1} {...common} />
    <Composition id="RGCGuide4" component={Guide4} durationInFrames={1} {...common} />
    <Composition id="RGCGuide5" component={Guide5} durationInFrames={1} {...common} />
    <Composition id="RGCBanner3x1" component={Banner3x1} defaultProps={{ font: "fraunces" }} durationInFrames={1} fps={FPS} width={1500} height={500} />
    <Composition id="RGCBanner16x9" component={Banner16x9} defaultProps={{ font: "fraunces" }} durationInFrames={1} fps={FPS} width={1600} height={900} />
    <Composition id="RGCVisite" component={S.VisiteVideo} durationInFrames={VISITE_TOTAL} {...common} />
    <Composition id="RGCPourSiVideo" component={S.PourSiVideo} durationInFrames={POURSI_TOTAL} {...common} />
    <Composition id="RGCPourSi5Plain" component={PourSi5Plain} durationInFrames={1} {...common} />
    <Composition id="RGCPourSi1" component={PourSi1} durationInFrames={1} {...common} />
    <Composition id="RGCPourSi2" component={PourSi2} durationInFrames={1} {...common} />
    <Composition id="RGCPourSi3" component={PourSi3} durationInFrames={1} {...common} />
    <Composition id="RGCPourSi4" component={PourSi4} durationInFrames={1} {...common} />
    <Composition id="RGCPourSi5" component={PourSi5} durationInFrames={1} {...common} />
    <Composition id="RGCEditValo" component={S.EditValo} durationInFrames={EDIT_VALO_TOTAL} {...common} />
    <Composition id="RGCEditOw" component={S.EditOw} durationInFrames={EDIT_OW_TOTAL} {...common} />
    <Composition id="RGCTeamMix2" component={S.TeamMix2} durationInFrames={TEAM_MIX2_TOTAL} {...common} />
    <Composition id="RGCTeamMix" component={S.TeamMix} durationInFrames={TEAM_MIX_TOTAL} {...common} />
    <Composition id="RGCOwTypes" component={S.OwTypes} durationInFrames={OW_TYPES_TOTAL} {...common} />
    <Composition id="RGCEditOw3" component={S.EditOw3} durationInFrames={EDIT_OW3_TOTAL} {...common} />
    <Composition id="RGCEditMr" component={S.EditMr} durationInFrames={EDIT_MR_TOTAL} {...common} />
  </>
);
