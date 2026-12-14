import { createHash } from "node:crypto";
import { sceneStats } from "./caravan-scene-version.mjs";

// Reusable ambushed caravan wreck battlemap. Coordinates are traced against the
// unchanged 1024px square source art and fitted to a 3200px canvas: 32 x 32
// five-foot squares (160 x 160 feet), one square per 32 source pixels.
export function buildCaravanWreckScene() {
  const moduleId = "saeroth-pf2e-content";
  const slug = "caravan-wreck";
  const asset = `assets/maps/${slug}.jpg`;
  const art = `modules/${moduleId}/${asset}`;
  const id = key => createHash("sha256").update(`${slug}:${key}`).digest("hex").slice(0, 16);
  const px = n => Math.round(n * 3200 / 1024);
  const levelId = "defaultLevel0000";
  const scene = {
    _stats: sceneStats(), _id: id("scene"), name: "Caravan Wreck — Ambush Site",
    active: false, navigation: false, navOrder: 0,
    width: 3200, height: 3200, padding: 0, shiftX: 0, shiftY: 0,
    initial: { x: 1600, y: 1600, scale: .3 }, initialLevel: levelId, thumb: art,
    grid: { type: 1, size: 100, distance: 5, units: "ft", alpha: .12,
      color: "#c9b99d", style: "solidLines", thickness: 1 },
    tokenVision: true, fog: { exploration: true },
    environment: { darknessLevel: .6, darknessLock: true, cycle: false,
      globalLight: { enabled: false, bright: false, darkness: { min: 0, max: 1 } } },
    levels: [{ _id: levelId, name: "Road", elevation: { bottom: null, top: null },
      background: { src: art, color: "#262820" },
      textures: { fit: "fill", scaleX: 1, scaleY: 1, anchorX: .5, anchorY: .5,
        offsetX: 0, offsetY: 0, rotation: 0 } }],
    walls: [], lights: [], tokens: [], notes: [], sounds: [], drawings: [], regions: [], tiles: [],
    ownership: { default: 0 }, flags: { [moduleId]: {
      setup: "160ft square, 32 x 32 five-foot squares, dusk. Northeast armored paymaster coach has solid walls, a LOCKED southeast side door and a see-through southeast window. Center overturned freight wagon forms a solid barricade with a closed rear hatch. Southwest supply wagon has low see-through bed sides and an openable rear tailgate. Northwest stone wayshrine has solid walls, a closed southeast door, a see-through east window, and a SECRET loose-stone exit on its southwest wall (GM-only until found). Southeast transport cage bars block movement only, with a LOCKED northwest cage door. Four large roadside boulders provide hard cover. Lit lights: wreckage bonfire, coach lantern, coach interior lamp, dropped road lantern, and wayshrine hearth embers. Hidden light: Oil barrel flare beside the center wreck—reveal if the spilled oil ignites. Mud, debris, logs and trees are GM-adjudicated terrain. No actors preplaced."
    } },
  };
  // kind: "solid" blocks movement, sight and light (plus sound when muffled);
  // "bars" / "low" blocks movement only; "window" blocks movement and sound, not sight or light.
  function wall(label, a, b, { door = 0, state = 0, kind = "solid", sound = 0 } = {}) {
    const see = kind === "solid" ? 20 : 0;
    const mute = kind === "window" ? 20 : sound;
    scene.walls.push({ _id: id(`wall:${label}`), c: [...a, ...b].map(px), levels: [levelId],
      move: 20, sight: see, light: see, sound: mute,
      dir: 0, door, ds: state, flags: { [moduleId]: { label } } });
  }
  function line(label, points, options) {
    for (let i = 1; i < points.length; i++) wall(`${label} ${i}`, points[i - 1], points[i], options);
  }
  function polygon(label, points, options) {
    line(label, [...points, points[0]], options);
  }

  // Northwest stone roadside toll-shelter / wayshrine ruin (45-degree square).
  wall("Wayshrine NW wall", [146, 305], [283, 174], { sound: 20 });
  wall("Wayshrine NE wall north", [283, 174], [335, 227], { sound: 20 });
  wall("Wayshrine east window", [335, 227], [370, 263], { kind: "window" });
  wall("Wayshrine NE wall south", [370, 263], [409, 303], { sound: 20 });
  wall("Wayshrine SE wall east", [409, 303], [359, 352], { sound: 20 });
  wall("Wayshrine door", [359, 352], [321, 389], { door: 1, sound: 20 });
  wall("Wayshrine SE wall west", [321, 389], [273, 434], { sound: 20 });
  wall("Wayshrine SW wall south", [273, 434], [196, 356], { sound: 20 });
  wall("Wayshrine secret exit", [196, 356], [166, 326], { door: 2, sound: 20 });
  wall("Wayshrine SW wall north", [166, 326], [146, 305], { sound: 20 });

  // Northeast armored paymaster coach (cutaway timber cabin, locked side door, SE window).
  wall("Paymaster coach NW wall", [665, 202], [808, 120]);
  wall("Paymaster coach NE wall", [808, 120], [863, 204]);
  wall("Paymaster coach SE wall east", [863, 204], [849, 212]);
  wall("Paymaster coach window", [849, 212], [820, 229], { kind: "window" });
  wall("Paymaster coach SE post", [820, 229], [810, 234]);
  wall("Paymaster coach door", [810, 234], [770, 257], { door: 1, state: 2 });
  wall("Paymaster coach SE wall west", [770, 257], [720, 286]);
  wall("Paymaster coach SW wall", [720, 286], [665, 202]);

  // Center overturned freight wagon forming a solid timber barricade across the road.
  wall("Overturned wagon NW hull", [450, 610], [568, 412]);
  wall("Overturned wagon NE end", [568, 412], [624, 446]);
  wall("Overturned wagon SE hull", [624, 446], [506, 646]);
  wall("Overturned wagon rear hatch", [506, 646], [450, 610], { door: 1 });

  // Southwest open-top supply wagon: low sides block movement only, tailgate opens.
  wall("Supply wagon NW side", [162, 822], [296, 718], { kind: "bars" });
  wall("Supply wagon front bulkhead", [296, 718], [360, 800], { kind: "bars" });
  wall("Supply wagon SE side", [360, 800], [226, 902], { kind: "bars" });
  wall("Supply wagon tailgate", [226, 902], [162, 822], { door: 1, kind: "bars" });

  // Southeast fallen iron-barred transport cage: see-through bars, locked NW door.
  wall("Cage NW bars west", [674, 760], [698, 738], { kind: "bars" });
  wall("Cage door", [698, 738], [742, 696], { door: 1, state: 2, kind: "bars" });
  wall("Cage NW bars east", [742, 696], [772, 668], { kind: "bars" });
  line("Cage bars", [[772, 668], [866, 762], [768, 858], [674, 760]], { kind: "bars" });

  // Four large roadside ambush boulders (hard cover blocking movement, sight and light).
  polygon("North boulder", [[498,200],[504,160],[536,128],[584,114],[614,132],[618,166],[592,196],[552,212],[512,216]]);
  polygon("East boulder", [[802,468],[818,434],[852,404],[884,398],[906,422],[914,468],[894,504],[854,522],[814,512]]);
  polygon("West boulder", [[86,674],[96,626],[132,584],[182,568],[216,588],[222,624],[198,662],[154,688],[108,696]]);
  polygon("South boulder", [[296,928],[308,882],[348,850],[394,832],[428,832],[440,860],[426,902],[384,934],[332,948]]);

  function light(label, x, y, bright, dim, { color = "#ffc47a", fire = false, hidden = false, elevation = 4 } = {}) {
    scene.lights.push({ _id: id(`light:${label}`), name: label, x: px(x), y: px(y), elevation,
      levels: [levelId], rotation: 0, walls: true, vision: false, hidden,
      config: { bright, dim, angle: 360, color, alpha: fire ? .32 : .22, luminosity: .5,
        attenuation: .5, darkness: { min: 0, max: 1 },
        animation: { type: "torch", speed: fire ? 3 : 1, intensity: fire ? 3 : 1 } } });
  }
  light("Wreckage bonfire", 638, 560, 25, 50, { color: "#ff9438", fire: true, elevation: 2 });
  light("Coach lantern", 619, 246, 10, 25, { elevation: 3 });
  light("Coach interior lamp", 775, 205, 5, 15, { elevation: 5 });
  light("Dropped road lantern", 286, 682, 10, 25, { elevation: 1 });
  light("Wayshrine hearth", 236, 260, 10, 25, { color: "#ff9f4d", fire: true, elevation: 2 });
  light("Oil barrel flare", 575, 630, 30, 60, { color: "#ff6a28", fire: true, hidden: true, elevation: 2 });
  return { slug, asset, scene };
}
