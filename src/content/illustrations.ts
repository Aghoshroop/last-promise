import type { IllustrationAsset } from "./types";

export const ILLUSTRATIONS: Record<string, IllustrationAsset> = {
  coverMoonlitRidge: {
    id: "cover-moonlit-ridge",
    src: "/illustrations/cover-moonlit-ridge.svg",
    alt: "Pale full moon hanging above layered midnight mountain ridges, pine boughs, and drifting blossom petals with a crimson seal",
    caption: "Frontispiece — Cover Atmosphere Study",
    plateNumber: "Frontispiece",
    aspectRatio: "3/4",
    width: 900,
    height: 1200,
    focalPoint: "50% 34%",
  },
  actOneBridgeMist: {
    id: "act-1-bridge-mist",
    src: "/illustrations/act-1-bridge-mist.svg",
    alt: "Two distant silhouettes standing atop an arched timber bridge over dark water as dusk mist gathers between mountain ridges",
    caption: "Atmospheric Plate — Unassigned Manuscript Slot",
    plateNumber: "Plate Reserve A",
    aspectRatio: "16/9",
    width: 1600,
    height: 900,
    focalPoint: "50% 58%",
  },
  chapterOneLanternPetals: {
    id: "chapter-1-lantern-petals",
    src: "/illustrations/chapter-1-lantern-petals.svg",
    alt: "A solitary stone lantern glowing softly behind wooden latticework while fallen blossom petals rest on dark stone",
    caption: "Atmospheric Plate — Unassigned Manuscript Slot",
    plateNumber: "Plate Reserve B",
    aspectRatio: "4/3",
    width: 1200,
    height: 900,
    focalPoint: "50% 50%",
  },
};
