const MODULE_ID = "saeroth-pf2e-content";
const ITEM_PACK = `${MODULE_ID}.saeroth-items`;
const BUTTON = ".saeroth-item-import-button";
const OUTFIT = "effect-special-drip-cannon-outfit";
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
    const missing = [];
    const updates = [];
    for (const source of sources) {
      const matches = existing.filter(item => sameItem(item, source));
      if (!matches.length) missing.push(source);

      // Migrate only the old, unedited description. Keep other fields and GM text.
      const previous = source.flags?.[MODULE_ID]?.previousDescription;
      const current = source.system.description?.value;
      if (typeof previous !== "string" || typeof current !== "string" || previous === current) continue;
      for (const item of matches) {
        const description = item._source?.system.description?.value ?? item.system.description?.value;
        if (description === previous) updates.push({ _id: item.id, "system.description.value": current });
      }
    }
    if (!missing.length && !updates.length) {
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
    const ItemClass = CONFIG.Item.documentClass;
    const created = data.length ? await ItemClass.createDocuments(data, { keepId: true }) : [];
    const updated = updates.length ? await ItemClass.updateDocuments(updates) : [];
    ui.notifications.info(`Saeroth items: ${created.length} imported, ${updated.length} descriptions refreshed.`);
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

Hooks.on("preCreateItem", item => {
  if (item.type !== "effect" || item.system.slug !== OUTFIT) return;
  if (item.parent?.itemTypes?.effect?.some(effect => effect.system.slug === OUTFIT && !effect.isExpired)) {
    ui.notifications.info("The target already has a conjured outfit effect. Keep it for the replacement outfit.");
    return false;
  }
});
