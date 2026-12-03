const MODULE_ID = "saeroth-pf2e-content";
const ITEM_PACK = `${MODULE_ID}.saeroth-items`;
const BUTTON = ".saeroth-item-import-button";
let importing = false;

function canImportItems() {
  return game.user?.isGM && game.system?.id === "pf2e";
}

function setImporting(value) {
  importing = value;
  for (const button of document.querySelectorAll(BUTTON)) button.disabled = value;
}

function sameItem(item, source) {
  if (item._stats?.compendiumSource === source.uuid || item.flags?.core?.sourceId === source.uuid) return true;
  // Recognize the standalone JSON copies and preserve any GM edits to them.
  const slug = source.system.slug;
  return slug && item.type === source.type && item.system?.slug === slug
    && item.system.publication?.title === source.system.publication.title;
}

async function importSaerothItems() {
  if (!canImportItems() || importing) return;
  setImporting(true);
  try {
    const pack = game.packs.get(ITEM_PACK);
    if (!pack) throw new Error("The Saeroth Items compendium is missing. Reinstall the current module.");
    const sources = await pack.getDocuments();
    if (!sources.length) throw new Error("The Saeroth Items compendium is empty.");

    const existing = [...game.items.values()];
    const missing = sources.filter(source => !existing.some(item => sameItem(item, source)));
    if (!missing.length) {
      ui.notifications.info("All Saeroth items are already in this world's Items directory.");
      return;
    }
    const data = missing.map(source => {
      if (game.items.has(source.id)) throw new Error(`A world item already occupies the ID for ${source.name}.`);
      const item = source.toObject();
      item.folder = null;
      item.ownership = { default: 0 };
      item._stats = { ...item._stats, compendiumSource: source.uuid };
      return item;
    });
    const created = await CONFIG.Item.documentClass.createDocuments(data, { keepId: true });
    ui.notifications.info(`Saeroth items imported: ${created.length} new, ${sources.length - missing.length} already present.`);
  } catch (error) {
    console.error(`${MODULE_ID}: item import failed`, error);
    ui.notifications.error(`Saeroth item import failed: ${error.message}`);
  } finally {
    setImporting(false);
  }
}

Hooks.on("renderItemDirectory", (_app, html) => {
  if (!canImportItems()) return;
  const root = html instanceof HTMLElement ? html : html?.[0];
  if (!root || root.querySelector(BUTTON)) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = BUTTON.slice(1);
  button.disabled = importing;
  button.innerHTML = '<i class="fas fa-box-open" aria-hidden="true"></i> Import Saeroth Items';
  button.addEventListener("click", importSaerothItems);
  (root.querySelector(".directory-footer, footer") ?? root).append(button);
});
