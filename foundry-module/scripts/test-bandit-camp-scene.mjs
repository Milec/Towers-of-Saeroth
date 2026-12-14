import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { buildBanditCampScene } from "./bandit-camp-scene.mjs";
import { SCENE_CORE_VERSION } from "./caravan-scene-version.mjs";

const root = new URL("../", import.meta.url);
const scope = "saeroth-pf2e-content";
const { scene: expected, asset } = buildBanditCampScene();
const scene = JSON.parse(await readFile(new URL("content/scenes/bandit-camp.json", root), "utf8"));
assert.deepEqual(scene, expected, "Rebuild stale bandit camp scene JSON");
assert.equal(scene._stats.coreVersion, SCENE_CORE_VERSION);
assert.equal(scene.active, false);
assert.equal(scene.tokenVision, true);
assert.equal(scene.width / scene.grid.size, 32);
assert.equal(scene.height / scene.grid.size, 32);
assert.equal(scene.grid.distance, 5);
assert.equal(scene.levels.length, 1);
assert.equal(scene.levels[0].background.src, `modules/${scope}/${asset}`);

const jpg = await readFile(new URL(asset, root));
assert.equal(jpg.readUInt16BE(0), 0xffd8, "Bandit camp art must be a JPEG");
// Find the SOF marker and confirm the 1024px square source the trace assumes.
let at = 2, size;
while (at < jpg.length) {
  const marker = jpg.readUInt16BE(at), length = jpg.readUInt16BE(at + 2);
  if (marker >= 0xffc0 && marker <= 0xffc3) { size = [jpg.readUInt16BE(at + 7), jpg.readUInt16BE(at + 5)]; break; }
  at += 2 + length;
}
assert.deepEqual(size, [1024, 1024]);

const label = w => w.flags[scope].label;
const doors = scene.walls.filter(w => w.door);
assert.deepEqual(doors.map(label).sort(), ["Bolt-hole (secret)", "Cabin door", "Cage door", "Gate east leaf", "Gate west leaf"]);
assert.equal(doors.find(w => label(w) === "Bolt-hole (secret)").door, 2, "Bolt-hole is a secret door");
assert.deepEqual(doors.filter(w => w.ds === 2).map(label), ["Cage door"], "Only the cage starts locked");
const window = scene.walls.find(w => label(w) === "Cabin east window");
assert.ok(window.move && !window.sight && !window.light, "Window blocks movement only");
for (const bar of scene.walls.filter(w => label(w).startsWith("Cage"))) assert.ok(bar.move && !bar.sight, "Cage bars are see-through");

const ids = [scene._id, ...["levels", "walls", "lights"].flatMap(k => scene[k].map(d => d._id))];
assert.equal(ids.length, new Set(ids).size);
for (const id of ids) assert.match(id, /^[a-zA-Z0-9]{16}$/);
for (const wall of scene.walls) {
  assert.deepEqual(wall.levels, [scene.initialLevel]);
  assert.equal(wall.c.length, 4);
  assert.notDeepEqual(wall.c.slice(0, 2), wall.c.slice(2));
  wall.c.forEach((c, i) => assert.ok(Number.isInteger(c) && c >= 0 && c <= (i % 2 ? scene.height : scene.width)));
  assert.equal(wall.light, wall.sight);
}
assert.equal(scene.lights.length, 5);
for (const light of scene.lights) {
  assert.deepEqual(light.levels, [scene.initialLevel]);
  assert.ok(light.x > 0 && light.x < scene.width && light.y > 0 && light.y < scene.height);
  assert.ok(light.config.dim >= light.config.bright);
  assert.equal(light.walls, true);
}
assert.deepEqual(scene.lights.filter(l => l.hidden).map(l => l.name), ["Lookout signal brazier"]);

// Routes in source pixels. Closed doors block; a route through a door must
// cross exactly that door and nothing else.
const px = n => Math.round(n * 3200 / 1024);
function intersects(a, b, c, d) {
  const cross = (p, q, r) => (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
  return cross(a,b,c)*cross(a,b,d) < 0 && cross(c,d,a)*cross(c,d,b) < 0;
}
function crossed(points) {
  const path = points.map(p => p.map(px)), hit = new Set();
  for (let i = 1; i < path.length; i++) for (const wall of scene.walls) {
    if (intersects(path[i-1], path[i], wall.c.slice(0, 2), wall.c.slice(2))) hit.add(label(wall));
  }
  return [...hit].sort();
}
assert.deepEqual(crossed([[470,950],[470,700],[495,600]]), ["Gate west leaf"], "Road to fire passes only the gate");
assert.deepEqual(crossed([[550,950],[550,700]]), ["Gate east leaf"]);
assert.deepEqual(crossed([[330,450],[330,300]]), ["Cabin door"], "Cabin entry passes only its door");
assert.deepEqual(crossed([[650,725],[800,725]]), ["Cage door"]);
assert.deepEqual(crossed([[40,450],[250,450]]), ["Bolt-hole (secret)"]);
assert.deepEqual(crossed([[495,540],[640,420],[640,330]]), [], "Fire to tower ladder is open ground");
// Every straight line from the fire to the map edge, away from the gate, meets the palisade.
for (const [x, y] of [[0,0],[0,300],[0,700],[495,0],[1023,0],[1023,500],[1023,1023],[0,1023]]) {
  assert.ok(crossed([[495,540],[x,y]]).length, `Palisade gap toward ${x},${y}`);
}
console.log(`Bandit camp: ${scene.walls.length} walls, ${doors.length} doors (1 secret, 1 locked), ${scene.lights.length} lights, routes and enclosure passed.`);

if (process.env.FOUNDRY_NODE_MODULES) {
  const require = createRequire(import.meta.url);
  const { ClassicLevel } = require(join(process.env.FOUNDRY_NODE_MODULES, "classic-level"));
  const db = new ClassicLevel(fileURLToPath(new URL("packs/saeroth-scenes", root)), { valueEncoding: "json", createIfMissing: false });
  await db.open();
  try {
    const packed = await db.get(`!scenes!${scene._id}`);
    for (const collection of ["levels", "walls", "lights"]) {
      packed[collection] = await Promise.all(packed[collection].map(id => db.get(`!scenes.${collection}!${scene._id}.${id}`)));
    }
    assert.deepEqual(packed, scene);
    console.log("Bandit camp native scene pack round-trip passed.");
  } finally { await db.close(); }
}
