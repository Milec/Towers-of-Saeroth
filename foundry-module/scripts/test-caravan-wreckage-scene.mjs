import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildCaravanWreckageScene } from "./caravan-wreckage-scene.mjs";

const root = new URL("../", import.meta.url);
const { slug, asset, scene } = buildCaravanWreckageScene();
const exported = JSON.parse(await readFile(new URL(`content/scenes/${slug}.json`, root), "utf8"));
assert.deepEqual(exported, scene);
assert.equal(scene.width / scene.grid.size, 24);
assert.equal(scene.height / scene.grid.size, 16);
assert.equal(scene.grid.distance, 5);
assert.equal(scene.active, false);
assert.equal(scene.navigation, false);
assert.equal(scene.walls.length, 0);
assert.equal(scene.tokens.length, 0);

const art = await readFile(new URL(asset, root));
assert.equal(art.toString("ascii", 8, 12), "WEBP");
assert.equal(art.toString("ascii", 12, 16), "VP8 ");
assert.equal(art.readUInt16LE(26) & 0x3fff, scene.width);
assert.equal(art.readUInt16LE(28) & 0x3fff, scene.height);

const require = createRequire(import.meta.url);
const { ClassicLevel } = require(join(process.env.FOUNDRY_NODE_MODULES, "classic-level"));
const pack = new ClassicLevel(fileURLToPath(new URL("packs/saeroth-scenes", root)), {
  valueEncoding: "json", createIfMissing: false
});
try {
  const stored = await pack.get(`!scenes!${scene._id}`);
  assert.deepEqual(stored, { ...scene, levels: [scene.initialLevel] });
  const packedLevel = await pack.get(`!scenes.levels!${scene._id}.${scene.initialLevel}`);
  assert.deepEqual(packedLevel, scene.levels[0]);
  assert.equal(packedLevel.background.src, `modules/saeroth-pf2e-content/${asset}`);
} finally {
  await pack.close();
}
console.log("Caravan wreckage artwork, grid, and native scene pack round-trip passed.");
