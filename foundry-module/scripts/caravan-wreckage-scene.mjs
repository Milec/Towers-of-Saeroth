import { createHash } from "node:crypto";
import { sceneStats } from "./caravan-scene-version.mjs";

export function buildCaravanWreckageScene() {
  const slug = "caravan-wreckage";
  const asset = `assets/maps/${slug}.webp`;
  const art = `modules/saeroth-pf2e-content/${asset}`;
  const levelId = "defaultLevel0000";
  const width = 1536;
  const height = 1024;
  const scene = {
    _id: createHash("sha256").update(`saeroth:${slug}`).digest("hex").slice(0, 16),
    _stats: sceneStats(),
    name: "Session 6 — Caravan Wreckage",
    active: false,
    navigation: false,
    width,
    height,
    padding: 0,
    initial: { x: width / 2, y: height / 2, scale: 0.65 },
    initialLevel: levelId,
    thumb: art,
    grid: { type: 1, size: 64, distance: 5, units: "ft", alpha: 0.15,
      color: "#c6bca3", style: "solidLines", thickness: 1 },
    tokenVision: false,
    fog: { mode: 0 },
    environment: { darknessLevel: 0, darknessLock: true, cycle: false,
      globalLight: { enabled: true, bright: true, darkness: { min: 0, max: 1 } } },
    levels: [{ _id: levelId, name: "Ground", elevation: { bottom: null, top: null },
      background: { src: art, color: "#34352a" }, textures: { fit: "fill" } }],
    walls: [], lights: [], tokens: [], notes: [], sounds: [], drawings: [], regions: [], tiles: [],
    ownership: { default: 0 },
    flags: { saeroth: { source: "campaign/sessions/Session 6 Prep - The Bandits of Frohn.md" } }
  };
  return { slug, asset, scene };
}
