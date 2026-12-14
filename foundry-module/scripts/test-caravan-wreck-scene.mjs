import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { buildCaravanWreckScene } from "./caravan-wreck-scene.mjs";
import { SCENE_CORE_VERSION } from "./caravan-scene-version.mjs";

const root = new URL("../", import.meta.url);
const scope = "saeroth-pf2e-content";
const { scene: expected, asset } = buildCaravanWreckScene();
const scene = JSON.parse(await readFile(new URL("content/scenes/caravan-wreck.json", root), "utf8"));
assert.deepEqual(scene, expected, "Rebuild stale caravan wreck scene JSON");
assert.equal(scene._stats.coreVersion, SCENE_CORE_VERSION);
assert.equal(scene.active, false);
assert.equal(scene.navigation, false);
assert.equal(scene.tokenVision, true);
assert.equal(scene.width / scene.grid.size, 32);
assert.equal(scene.height / scene.grid.size, 32);
assert.equal(scene.grid.distance, 5);
assert.equal(scene.levels.length, 1);
assert.equal(scene.levels[0].background.src, `modules/${scope}/${asset}`);

const jpg = await readFile(new URL(asset, root));
assert.equal(jpg.readUInt16BE(0), 0xffd8, "Caravan wreck art must be a JPEG");
let at = 2, size;
while (at < jpg.length) {
  const marker = jpg.readUInt16BE(at), length = jpg.readUInt16BE(at + 2);
  if (marker >= 0xffc0 && marker <= 0xffc3) { size = [jpg.readUInt16BE(at + 7), jpg.readUInt16BE(at + 5)]; break; }
  at += 2 + length;
}
assert.deepEqual(size, [1024, 1024]);

const label = w => w.flags[scope].label;
const doors = scene.walls.filter(w => w.door);
assert.deepEqual(doors.map(label).sort(), [
  "Cage door",
  "Overturned wagon rear hatch",
  "Paymaster coach door",
  "Supply wagon tailgate",
  "Wayshrine door",
  "Wayshrine secret exit",
]);
assert.equal(doors.find(w => label(w) === "Wayshrine secret exit").door, 2, "Wayshrine secret exit is a secret door");
assert.deepEqual(
  doors.filter(w => w.ds === 2).map(label).sort(),
  ["Cage door", "Paymaster coach door"],
  "Only the cage and paymaster coach doors start locked"
);
for (const name of ["Wayshrine east window", "Paymaster coach window"]) {
  const win = scene.walls.find(w => label(w) === name);
  assert.ok(win && win.move && !win.sight && !win.light && win.sound, `${name} blocks movement and sound only`);
}
for (const bar of scene.walls.filter(w => label(w).startsWith("Cage") || label(w).startsWith("Supply wagon"))) {
  assert.ok(bar.move && !bar.sight && !bar.light, `${label(bar)} must be see-through`);
}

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
assert.equal(scene.lights.length, 6);
for (const light of scene.lights) {
  assert.deepEqual(light.levels, [scene.initialLevel]);
  assert.ok(light.x > 0 && light.x < scene.width && light.y > 0 && light.y < scene.height);
  assert.ok(light.config.dim >= light.config.bright);
  assert.equal(light.walls, true);
}
assert.deepEqual(scene.lights.filter(l => l.hidden).map(l => l.name), ["Oil barrel flare"]);

// Routes in source pixels. Closed doors block; a route through an opening must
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
assert.deepEqual(crossed([[390, 420], [280, 310]]), ["Wayshrine door"], "Road to wayshrine passes only its door");
assert.deepEqual(crossed([[140, 380], [240, 290]]), ["Wayshrine secret exit"], "Forest to wayshrine passes only the secret exit");
assert.deepEqual(crossed([[820, 295], [765, 200]]), ["Paymaster coach door"], "Boarding paymaster coach passes only its locked door");
assert.deepEqual(crossed([[445, 670], [520, 560]]), ["Overturned wagon rear hatch"], "Entering overturned wagon passes only its rear hatch");
assert.deepEqual(crossed([[150, 900], [250, 815]]), ["Supply wagon tailgate"], "Boarding supply wagon passes only its tailgate");
assert.deepEqual(crossed([[680, 680], [765, 760]]), ["Cage door"], "Entering cage passes only its locked door");
assert.deepEqual(crossed([[640, 350], [660, 520], [660, 660]]), [], "East side of the road past the bonfire is open ground");

// Every structure must be fully enclosed (no gaps from its interior to the map perimeter).
const interiors = [
  ["Wayshrine", [280, 305]],
  ["Paymaster coach", [765, 200]],
  ["Overturned wagon", [537, 528]],
  ["Supply wagon", [260, 810]],
  ["Cage", [770, 760]],
];
const edgeTargets = [[0,0],[512,0],[1023,0],[1023,512],[1023,1023],[512,1023],[0,1023],[0,512]];
for (const [name, center] of interiors) {
  for (const edge of edgeTargets) {
    assert.ok(crossed([center, edge]).length, `${name} has an enclosure gap toward ${edge.join(",")}`);
  }
}
console.log(`Caravan wreck: ${scene.walls.length} walls, ${doors.length} doors (1 secret, 2 locked), ${scene.lights.length} lights (1 hidden), routes and enclosures passed.`);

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
    console.log("Caravan wreck native scene pack round-trip passed.");
  } finally { await db.close(); }
}
