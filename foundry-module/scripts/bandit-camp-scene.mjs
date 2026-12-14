import { createHash } from "node:crypto";
import { sceneStats } from "./caravan-scene-version.mjs";

// Reusable fortified bandit camp. Coordinates are traced against the unchanged
// 1024px square source art and fitted to a 3200px canvas: 32 x 32 five-foot
// squares (160 x 160 feet), one square per 32 source pixels.
export function buildBanditCampScene() {
  const moduleId = "saeroth-pf2e-content";
  const slug = "bandit-camp";
  const asset = `assets/maps/${slug}.jpg`;
  const art = `modules/${moduleId}/${asset}`;
  const id = key => createHash("sha256").update(`${slug}:${key}`).digest("hex").slice(0, 16);
  const px = n => Math.round(n * 3200 / 1024);
  const levelId = "defaultLevel0000";
  const scene = {
    _stats: sceneStats(), _id: id("scene"), name: "Bandit Camp — Forest Stockade",
    active: false, navigation: false, navOrder: 0,
    width: 3200, height: 3200, padding: 0, shiftX: 0, shiftY: 0,
    initial: { x: 1600, y: 1600, scale: .3 }, initialLevel: levelId, thumb: art,
    grid: { type: 1, size: 100, distance: 5, units: "ft", alpha: .12,
      color: "#c9b99d", style: "solidLines", thickness: 1 },
    tokenVision: true, fog: { exploration: true },
    environment: { darknessLevel: .6, darknessLock: true, cycle: false,
      globalLight: { enabled: false, bright: false, darkness: { min: 0, max: 1 } } },
    levels: [{ _id: levelId, name: "Camp", elevation: { bottom: null, top: null },
      background: { src: art, color: "#262a1f" },
      textures: { fit: "fill", scaleX: 1, scaleY: 1, anchorX: .5, anchorY: .5,
        offsetX: 0, offsetY: 0, rotation: 0 } }],
    walls: [], lights: [], tokens: [], notes: [], sounds: [], drawings: [], regions: [], tiles: [],
    ownership: { default: 0 }, flags: { [moduleId]: {
      setup: "160ft square, 32 x 32 five-foot squares, dusk. Log palisade blocks movement, sight and light but not sound. Interactive: south double gate (two closed leaves), leader's cabin door (closed), east cabin window (see-through, blocks movement), prisoner cage door (LOCKED, barred: blocks movement only), and a SECRET bolt-hole in the west palisade (GM-only until found). The Lookout signal brazier on the northeast tower starts hidden: reveal it when the alarm is raised. Lookout platform is 10ft up; its ladder is on the south side—set token elevation manually. Tents, logs, crates and the ravine are GM-adjudicated terrain/cover, not walls. Exterior boulders block movement and sight. No actors preplaced."
    } },
  };
  // kind: "solid" blocks everything but sound; "bars" blocks movement only;
  // "window" blocks movement and sound but not sight or light.
  function wall(label, a, b, { door = 0, state = 0, kind = "solid" } = {}) {
    const see = kind === "solid" ? 20 : 0;
    scene.walls.push({ _id: id(`wall:${label}`), c: [...a, ...b].map(px), levels: [levelId],
      move: 20, sight: see, light: see, sound: kind === "window" ? 20 : 0,
      dir: 0, door, ds: state, flags: { [moduleId]: { label } } });
  }
  function line(label, points, options) {
    for (let i = 1; i < points.length; i++) wall(`${label} ${i}`, points[i - 1], points[i], options);
  }
  function blob(label, x, y, rx, ry) {
    const p = Array.from({ length: 8 }, (_, i) => [x + Math.cos(i * Math.PI / 4) * rx, y + Math.sin(i * Math.PI / 4) * ry]);
    line(label, [...p, p[0]]);
  }

  // Palisade ring, traced along the log centrelines clockwise from the gate.
  line("West palisade", [[430,824],[298,828],[265,795],[225,760],[185,725],[150,695],[132,670],[132,470]]);
  wall("Bolt-hole (secret)", [132,470], [132,430], { door: 2 });
  line("Northwest palisade", [[132,430],[132,210],[150,170],[180,145],[205,136],[480,136],[510,155],[540,185],[556,210],[618,214]]);
  // The lookout tower's outer posts and cladding close the northeast corner.
  line("Lookout tower outer face", [[618,214],[618,188],[735,188],[735,290]]);
  line("East palisade", [[735,290],[760,310],[790,340],[820,370],[855,395],[890,412],[892,826],[592,824]]);
  // Gate posts stand at x 430 and 592; each leaf opens independently.
  wall("Gate west leaf", [430,824], [511,824], { door: 1 });
  wall("Gate east leaf", [511,824], [592,824], { door: 1 });

  // Leader's cabin. The plank south wall's centre bay is the door.
  wall("Cabin north wall", [202,206], [404,206]);
  wall("Cabin west wall", [202,206], [202,382]);
  wall("Cabin south wall west", [202,382], [308,382]);
  wall("Cabin door", [308,382], [356,382], { door: 1 });
  wall("Cabin south wall east", [356,382], [404,382]);
  wall("Cabin east wall south", [404,382], [404,306]);
  wall("Cabin east window", [404,306], [404,272], { kind: "window" });
  wall("Cabin east wall north", [404,272], [404,206]);

  // Barred prisoner cage against the east palisade. Its west gate is locked.
  line("Cage bars", [[733,700],[733,670],[856,670],[856,788],[733,788],[733,750]], { kind: "bars" });
  wall("Cage door", [733,750], [733,700], { door: 1, state: 2, kind: "bars" });

  // Large exterior boulders (hard cover).
  blob("Southwest boulder", 162, 903, 42, 38);
  blob("Southeast boulder", 772, 935, 38, 28);
  blob("North boulder", 315, 22, 30, 22);
  blob("West boulder", 24, 548, 22, 40);

  function light(label, x, y, bright, dim, { color = "#ffc47a", fire = false, hidden = false, elevation = 5 } = {}) {
    scene.lights.push({ _id: id(`light:${label}`), name: label, x: px(x), y: px(y), elevation,
      levels: [levelId], rotation: 0, walls: true, vision: false, hidden,
      config: { bright, dim, angle: 360, color, alpha: fire ? .3 : .22, luminosity: .5,
        attenuation: .5, darkness: { min: 0, max: 1 },
        animation: { type: "torch", speed: fire ? 3 : 1, intensity: fire ? 3 : 1 } } });
  }
  light("Campfire", 495, 540, 20, 40, { color: "#ff9b42", fire: true, elevation: 1 });
  light("Cabin lamp post", 442, 362, 10, 25);
  light("Gate lantern", 598, 760, 10, 25);
  light("Cabin desk candle", 255, 355, 5, 15);
  light("Lookout signal brazier", 676, 240, 30, 60, { color: "#ff7a3a", fire: true, hidden: true, elevation: 12 });
  return { slug, asset, scene };
}
