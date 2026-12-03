import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import vm from "node:vm";

const code = await readFile(new URL("saeroth-item-import.mjs", import.meta.url), "utf8");
const itemDir = new URL("../content/items/", import.meta.url);
const packId = "saeroth-pf2e-content.saeroth-items";
const files = (await readdir(itemDir)).filter(file => file.endsWith(".json")).sort();
const sources = await Promise.all(files.map(async (file, index) => {
  const data = JSON.parse(await readFile(new URL(file, itemDir), "utf8"));
  const id = `item${String(index).padStart(12, "0")}`;
  return {
    id,
    uuid: `Compendium.${packId}.Item.${id}`,
    type: data.type,
    system: data.system,
    toObject: () => ({ ...structuredClone(data), _id: id, folder: "pack-folder", ownership: { default: 2 } }),
  };
}));
assert.equal(sources.length, 4);

const game = { user: { isGM: false }, system: { id: "pf2e" }, items: new Map(), packs: new Map() };
const notices = { info: [], error: [] };
const buttons = [];
let hook;
let attempts = 0;
let blocked = false;
class ItemDirectoryRoot {
  querySelector(selector) {
    if (selector === ".directory-footer, footer") return this;
    return this.button?.className === selector.slice(1) ? this.button : null;
  }
  append(button) {
    this.button = button;
    buttons.push(button);
  }
}
const config = { Item: { documentClass: {
  async createDocuments(data, options) {
    attempts++;
    assert.equal(options.keepId, true);
    for (const document of data) {
      assert.equal(document.folder, null);
      assert.equal(document.ownership.default, 0);
      assert(document._stats.compendiumSource.startsWith(`Compendium.${packId}.Item.`));
      assert(!game.items.has(document._id), "an existing item cannot be overwritten");
      game.items.set(document._id, document);
      if (blocked) throw Error("simulated write failure after one item");
    }
    return data;
  },
} } };
vm.runInNewContext(code, {
  Hooks: { on(name, callback) { assert.equal(name, "renderItemDirectory"); hook = callback; } },
  game,
  CONFIG: config,
  HTMLElement: ItemDirectoryRoot,
  document: {
    querySelectorAll: () => buttons,
    createElement: () => ({ addEventListener(event, listener) { assert.equal(event, "click"); this.click = listener; } }),
  },
  ui: { notifications: { info: m => notices.info.push(m), error: m => notices.error.push(m) } },
  console: { error() {} },
});

const directory = new ItemDirectoryRoot();
hook(null, directory);
assert(!directory.button, "players should not see the import control");
game.user.isGM = true;
hook(null, directory);
hook(null, directory);
assert.equal(buttons.length, 1);
assert.match(directory.button.innerHTML, /Import Saeroth Items/);

await directory.button.click();
assert.match(notices.error.at(-1), /compendium is missing/);
assert.equal(directory.button.disabled, false);

let resume;
game.packs.set(packId, { getDocuments: () => new Promise(resolve => { resume = resolve; }) });
const previous = sources[0].toObject();
previous.name = "A GM's edited Last Key";
game.items.set("previous-import", previous); // legacy standalone JSON, no compendium source
const importing = directory.button.click();
assert.equal(directory.button.disabled, true);
const rerender = new ItemDirectoryRoot();
hook(null, [rerender]);
assert.equal(rerender.button.disabled, true);
await rerender.button.click();
blocked = true;
resume(sources);
await importing;
assert.equal(attempts, 1, "simultaneous clicks should create one batch");
assert.match(notices.error.at(-1), /simulated write failure/);
assert.equal(rerender.button.disabled, false);
assert.equal(game.items.size, 2);

game.packs.set(packId, { getDocuments: async () => sources });
blocked = false;
await rerender.button.click();
assert.equal(attempts, 2);
assert.equal(game.items.size, 4);
assert.equal(game.items.get("previous-import").name, previous.name);
assert(!game.items.has(sources[0].id), "the older standalone import should not be duplicated");

const item = game.items.get(sources.at(-1).id);
item.name = "Another GM edit";
await directory.button.click();
assert.equal(attempts, 2);
assert.equal(item.name, "Another GM edit");
assert.match(notices.info.at(-1), /already in this world's Items directory/);
console.log("Saeroth item import: GM access, private copies, existing edits, duplicate clicks, repeat imports, and recovery passed.");
