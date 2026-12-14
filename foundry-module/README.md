# Towers of Saeroth PF2e Content

This module publishes homebrew creatures and NPCs as a native Foundry VTT
PF2e Actor compendium, with native compendiums for maps, items, and player
ancestries. The initial build discovers five existing campaign statblocks, including Skinwright,
The Cream Man, Wenzel Grauth, Garrick Thorne, and Ashwin Devaraj.

## Import Saeroth Items

With version **0.6.0** or newer enabled in a Foundry PF2e world, open the
**Items** directory as GM and click **Import Saeroth Items**. This copies the
four items from the **Saeroth Items** compendium into the world's Items
directory. Imports start with no player ownership. In **0.6.1**, repeating the
import refreshes the stock description of an existing world item, including
copies made from standalone JSON. Edited descriptions, quantities, and uses
are preserved.

| Item | Type |
| --- | --- |
| Last Key | Equipment |
| Wand of the Special Drip Cannon | Equipment |
| Teleportation Towel Talisman | Consumable |
| Vox Silentii Mission Briefing | Equipment |

The **Saeroth Item Actions & Effects** compendium supplies the controls linked
in the item descriptions:

- **Last Key.** Open or post its Failsafe card. It has a 5-foot burst
  template, a fixed DC 31 basic Fortitude save, and a 12d10 untyped damage
  roll. The GM decides when the return fails and resolves what is destroyed.
- **Wand.** Open or post the two-action **Special Drip Cannon** card. Drag
  **Conjured Outfit** to the target to track the outfit. Keep the existing
  effect when the wand replaces the outfit. Remove it once the last garment
  is gone. The effect tracks the clothing without adding bonuses.
- **Towel.** Resolve the transfer of the assigned flask, then click
  **Consume** in the actor's inventory to spend the towel's single use.
- **Briefing.** Give the briefing item to the intended character. Its
  description contains the private orders and a link to the printable PDF.

The GM resolves teleportation and the follow-up assignment. Artwork for the
module imports ships with the module.

[Standalone Item JSON files](content/items/) are also available. Create a
matching item in Foundry, right-click it, and choose **Import Data**. The
standalone files load custom artwork from the campaign repository.

## Session Inbox (0.5.0)

The GM website can export one session package containing a journal, selected
Saeroth NPC references, and an optional encounter roster. The **Session
Inbox** imports that file through Foundry's document APIs. It requires this module
enabled in a PF2e world on **Foundry VTT 14.364 or newer**. It does not require the
MCP bridge, a relay token, or a Script macro.

Version 3 packages add mixed-level parties, native elite/weak opponents, and
generated loot, merchants, and named NPCs. Versions 1 and 2 retain their prior
identities and remain supported. Update the module to **0.5.0** before importing
the new features.

The website's **Generators** shortcut exports loot or shop stock as native
PF2e loot actors, with **Merchant** selected for shops. Physical items and coins
are copied from `pf2e.equipment-srd` using validated Item UUIDs and quantities.
NPC generation copies a published humanoid profile and adds the generated name
and GM notes. The import preview lists generated inventory and character details.
Each generated package snapshot has its own actor identities; importing the
same completed file again does not duplicate or reset its sheets.

Adjusted opponents are separate actors keyed by source and adjustment. The
native PF2e adjustment flag controls their statistics; current HP is initialized
with the corresponding adjustment. Existing normal or adjusted world sheets
are reused only when the source and version match. Mixed-party journals include
the reference party level, individual levels, and catch-up XP estimates.

### Prepare and import

1. On the GM website's **Campaign** desk, title the session and add entries to its
   reference packet with **Add to session**. The checklist and scratchpad become
   the journal's first page, followed by the complete selected notes in order.
2. Under **Session package**, use **Choose NPCs** to select actor sheets. Notes
   and sheets are separate selections: including an NPC note alone adds its
   journal page, not an actor.
3. For the ready-made expedition packet, open **Start with prepared expedition
   content** and choose **Add preparation**. This merges its notes and NPCs into
   your current selections, preserving the scratchpad and checklist.
4. Review **Package contents**, then **Download session package**. Transfer this
   JSON file to the device running your Foundry GM client if necessary.
5. In Foundry's **Scenes** or **Journals** directory, choose **Import Saeroth
   Session**, select the JSON, review the preview, and choose **Import session**.

The journal and scene start with no player ownership. The scene is inactive and
hidden from scene navigation; it contains its bundled background, native v14
level, walls, doors, lights, and five-foot grid. Version 2 encounter packages can
stage explicitly placed opponents as hidden, unlinked, hostile tokens. No combat
is created or started. Open the scene and reveal its opponents when ready;
roster-only imports leave token placement to the GM.
The website no longer generates scenes or places opponents, so new packages carry
only a journal, NPC references and an optional roster; the importer still accepts
scenes and placements from earlier packages.

Map and journal images travel inside the JSON as PNG, JPEG, or WebP assets. The
importer checks their dimensions and uploads them under
`worlds/<world-id>/saeroth-sessions` before creating the scene. NPCs are resolved
by their campaign source path: a matching world NPC wins and remains unchanged;
otherwise the importer checks **Saeroth Synced Creatures** before the installed
**Saeroth Creatures & NPCs** pack. It copies a missing NPC into Actors without editing
its compendium source. The source sheet supplies its mechanics, portrait, and
prototype token art. Existing world HP, equipment, ownership, and GM edits are
preserved. If the preview reports a missing NPC, use **Sync Saeroth Content** or
install the current module, then choose **Refresh preview**.

Encounter rosters can additionally reference native PF2e Actor compendiums. The
importer reuses a matching world actor by its source identity, or copies the
compendium sheet without editing its source. Preview verifies each planned
level and staged footprint against the actual actor and adds an encounter roster
journal page with counts, target, measured XP, and the recorded rules profile.
The planner matches Foundry PF2e 8.5 standard-proficiency math; Proficiency
Without Level worlds must import a package without an encounter roster.
See [Planning an encounter](../docs/Campaign%20workspace.md#planning-an-encounter)
for the five-player defaults, source catalog, placement controls, rules
discrepancy, and portable backups.

The website desk and its selections are local browser state, not a live
connection to Foundry. The downloaded file is a snapshot. Its NPC references do
not turn arbitrary Markdown or new lore entries into PF2e mechanics; those sheets
must first be built and published through the normal content workflow.

### Repeated imports and interrupted work

The package's content hash gives its journal and scene stable identities.
Downloading the same content at a later time does not create another identity.
Importing an already completed package leaves its documents unchanged, including
GM edits. Changing the notes, map, selections, or session title creates a separate
snapshot; it does not update an earlier imported session. Existing matching world
NPCs are still reused across packages.

After a failed import, choose **Refresh preview** before retrying. If Foundry was
closed or reloaded, reopen the importer and select the same file again.
It offers **Resume import** for a recorded failure, or after five minutes without
progress on an abandoned import. A current import must finish first. Resuming
keeps its existing notes, scene, and actors instead of overwriting them. If an
operation fails, cleanup attempts to remove only its own unchanged new documents;
GM edits and actors adopted by another session or placed in a scene are retained.
The error lists documents that need review. Previously uploaded artwork may remain
in the world's `saeroth-sessions` folder and is reported rather than deleted.

The importer is GM-only, accepts data rather than executable macros, rejects
unsupported package versions and external journal images, and validates native
Foundry documents before writing them. The initial limits are 50 NPC references,
100 journal pages, one map, 100 raster images, 20 MiB per image, 48 MiB of image
bytes, and a 72 MiB package file. The website's reference packet currently allows
60 notes plus its session-plan page. Failed exports do not download partial files.
Version 2 allows at most 20 opponent types and 40 opponent tokens, with 99 input
journal pages reserving one for the generated roster. All planned opponents
must be positioned together, or all positions omitted for a roster-only import.

The implementation is `scripts/session-inbox.mjs`; the shared website/Foundry
contract is `scripts/session-package.mjs`. For integrations, a GM client exposes
`game.saerothContent.sessionInbox.preview(package)` and
`game.saerothContent.sessionInbox.import(package, {resume: false})`, plus `open()`
for the dialog. These use the same validation and permissions as the UI.
`scripts/encounter-plan.mjs` supplies shared encounter math and geometry checks;
`node --test foundry-module/scripts/test-encounter-plan.mjs` checks that contract.

Run `node foundry-module/scripts/test-session-inbox.mjs` from the repository root
after installing the test dependencies in `tools/atlas-tests`. Tests cover native
schema validation, image failures, legacy/current actor references, preservation,
duplicate imports, rollback, and concurrent recovery without changing a world
database. Set `FOUNDRY_APP_PATH` to the installed Foundry `resources/app` directory
if it is not in the normal Windows location. Website checks are documented in
[`tools/atlas-tests/README.md`](../tools/atlas-tests/README.md).

## Battle maps

Battle maps are made with ImageGen, not by the website. The site once generated
maps procedurally; that generator was retired and only this pipeline remains:

1. Write the prompt beside the art as `assets/maps/<name>.prompt.txt` (or
   `.prompt.json` for a multi-image set). It records the grid, size and the
   features the walls and lights must match.
2. Generate the gridless image with ImageGen and save it in `assets/maps/`.
3. Describe walls, doors, lights and tokens in a scene builder under `scripts/`
   (for example `mountain-campsite-scene.mjs` or `tavern-scene.mjs`), register it
   in `scripts/build-scenes.mjs`, and add a `test-*.mjs` check for geometry.
4. Run `node foundry-module/scripts/build-scenes.mjs` to write
   `content/scenes/*.json` and the `saeroth-scenes` compendium.

`expedition-supply-recovery` predates this pipeline. Its scene and WebP were
produced by the retired generator and are kept as fixed artifacts; its builder
only reloads the committed JSON.

### Blank-background repair in 0.1.21

Version 0.1.20 omitted the scenes' `_stats.coreVersion`. Foundry consequently
ran the legacy pre-v14 level conversion, replacing native levels with an empty
background. Generated scenes now declare their v14 schema version. The module
requires Foundry 14.364 or later.

On GM login, the module repairs missing backgrounds in its scene compendium
and identifiable world imports. Only single-level scenes with an empty
background are eligible; user-selected images and multi-level scenes are left
alone. The repair changes only that Level's image and texture fit, not tokens,
walls, lights, grid, or scene dimensions. It uses Foundry's document API and
restores the compendium lock afterward. Restart Foundry after installing the
new module script. A successful repair shows a notification with the counts.

The repair is idempotent and can be run again from the GM console with
`await game.modules.get("saeroth-pf2e-content").api.repairCaravanBackgrounds()`.

### Available scenes

**Saeroth Battle Maps** contains Foundry v14 Scenes, including those below. Import the desired
scene from that compendium into Scenes. The campsite and woodland road are
reusable encounters, not alternate states of the Session 1 ambush.

| Scene | Grid and area | Setup |
| --- | --- | --- |
| Berruel Caravan — Woodland Campsite | 32 x 32 squares; 160 x 160 feet | Night camp, three wagons, four tents, central fire |
| Berruel Caravan — Woodland Road | 32 x 32 squares; 160 x 160 feet | Daylight, three intact wagons, clear verges and boulder cover |
| Berruel Caravan — Roadside Ambush | 32 x 32 squares; 160 x 160 feet | Original Session 1 setup, unchanged |
| Large Roadside Tavern — Three Floors | 36 x 24 squares; 180 x 120 feet | Taproom, cellar, upstairs with eight bedrooms |
| Bandit Camp — Forest Stockade | 32 x 32 squares; 160 x 160 feet | Dusk, palisade ring, gate, cabin, lookout, prisoner cage |
| Caravan Wreck — Ambush Site | 32 x 32 squares; 160 x 160 feet | Dusk, three wrecked wagons, stone wayshrine, cage, bonfire |

All use five-foot squares and gridless source art; Foundry supplies the grid.
The caravan's original 1254px square rasters are fitted to the scene canvas without
changing their image detail. Both new maps were edited from the original
ambush artwork to retain the same wagon row, cargo, construction and scale;
the independent-wagon drafts were rejected. No actors, horses, enemies, corpses, or traps are
preplaced in the new scenes. Add the encounter's tokens yourself.

### Campsite and woodland road

- The campsite has three wagon tailgates and four tent-flap doors. Canvas
  sides and three large boulders block movement, sight, and light. Wagon
  sides block movement only. The canvas roofs are part of the background;
  opening a flap does not reveal a roofless tent interior.
- Night camp starts at 0.75 darkness with global illumination off. Its fire
  and three lanterns each give 20ft bright / 40ft dim animated warm light.
  Tokens need their normal PF2e vision settings. For a daytime camp, enable
  global illumination and reduce scene darkness.
- The road starts in bright global daylight with three rear (east) wagon
  tailgates and three boulder outlines. Its three lanterns activate when
  darkness reaches 0.25; for night use, raise darkness and disable global
  illumination. Daylight remains unchanged by their warm color settings.
- Trees, logs, brush, cover and terrain costs are adjudicated by the GM.
  There are no automatic fire-damage rules or scripted encounters.
- Wagons and tents are fixed background artwork, not movable tiles. Doors
  control collision and vision, not the painted appearance. Moving vehicles
  requires separate tiles and corresponding wall/light adjustments.

Assets are `assets/maps/berruel-caravan-campsite.png` and
`assets/maps/berruel-caravan-road.png`, with their complete built-in ImageGen
prompts retained beside them as `.prompt.txt` files. Standalone imports are
`content/scenes/berruel-caravan-campsite.json` and
`content/scenes/berruel-caravan-road.json`; the installed module is required
to resolve their local artwork URLs.

### Original roadside ambush

The generated gridless image is included at
`modules/saeroth-pf2e-content/assets/maps/berruel-caravan-ambush.png`.
A standalone importable scene JSON is also supplied in
`content/scenes/berruel-caravan-ambush.json` (requires the installed module for art).

- 32 x 32 squares, 5 feet per square, 160 x 160 feet. The original raster is
  fitted to a 3200px square canvas; this does not increase its image detail.
- Three open-top wagons with movement-blocking sides; the short east side of
  each is an openable tailgate. Low sides do not block vision or lantern light.
- Two boulder outlines block movement, sight and light. Shallow ditch, crossings,
  brush and road exits remain traversable; adjudicate cover and terrain manually.
- Three warm animated lanterns: 20ft bright / 40ft dim. Dim global light and
  mild dusk darkness keep the open battlefield readable. Token vision is on.
- No actors or encounter spoilers are baked into the map or preplaced.
  Wagon artwork is part of the background, not movable tiles. If a wagon moves
  during play, adjudicate its position or use a separate tile and move its walls
  and light; this scene does not automate vehicle movement, fire, or terrain costs.

Build with `node foundry-module/scripts/build-scenes.mjs` after setting
`FOUNDRY_NODE_MODULES` as below. This writes only the scene pack and scene JSON;
the creature builder does not erase it. Run `node foundry-module/scripts/test-caravan-scene.mjs`.
The creature live-sync button does not import Scenes. Module installation and
scene import are separate steps; existing world scenes are not overwritten.

### Large roadside tavern (0.1.24)

One native v14 Scene contains three separate Levels, each with its own locally
packaged background, walls and lighting: **Cellar (-10ft)**, **Ground floor
(0ft)**, and **Upstairs (10ft)**. Select a level using Foundry's level controls.
No third-party multi-level module is required. Each 1536 x 1024 image fits a
3600 x 2400 scene; this increases canvas size, not raster detail.

- Ground: large taproom, stage, bar, hearth, kitchen, pantry and private dining.
- Upstairs: eight bedrooms, including double and twin rooms, with a broad hall.
- Cellar: casks, wine room, stores and stone pillars; the west wine-room door
  begins locked. There are 21 operable doors and 30 warm animated lights total.
- Masonry blocks movement, vision, light and sound. Low tables, cask racks and
  stair rails block movement without hiding everything behind them. Furniture
  is painted background art, not movable tiles. Door leaves are also painted;
  Foundry's door state controls collision and visibility, not that painted pose.
- Darkness is 0.7 and global illumination is off. Tokens need normal vision.
  Actors, sounds, roof tiles and automatic stair teleporting are not included.

**Stairs:** the guest flight rises north from the taproom. Upstairs, exit north
onto the landing, then use the east-side walkway to the bedroom corridor. The
old northwest table was removed to clear the approach. Native rails follow
each floor's artwork; use the corresponding landing coordinates below rather
than assuming an unchanged x/y position at a level change.

The GM changes the token's Level/elevation and places it on the destination
landing manually. These are scene-pixel **token-center** positions (subtract
half the token size if entering top-left x/y values):

| Connection | Lower landing | Upper landing |
| --- | --- | --- |
| Taproom / bedrooms | Ground 0ft: (970, 795) | Upstairs 10ft: (1017, 328) |
| Cellar / pantry | Cellar -10ft: (3152, 1230) | Ground 0ft: (3152, 780) |

Import `Large Roadside Tavern — Three Floors` from **Saeroth Battle Maps** after
installing the module update. Creature live sync does not deliver Scenes.
Standalone import: `content/scenes/large-tavern.json` (installed module assets
still required). Built-in ImageGen source images and prompts are under
`assets/maps/large-tavern-*`. Run `node foundry-module/scripts/test-tavern-scene.mjs`
after rebuilding; setting `FOUNDRY_NODE_MODULES` also checks the native pack.

### Bandit camp (0.6.2)

`Bandit Camp — Forest Stockade` is a reusable, unlocated camp; it is not tied
to a particular session. The art was generated with Nano Banana through the
Antigravity `generate_image` tool; its prompt is in
`assets/maps/bandit-camp.prompt.txt`. The 1024px square JPEG is fitted to a
3200px canvas: 32 x 32 five-foot squares. The scene starts at dusk (darkness
0.6, no global light) with token vision and fog exploration.

- **Palisade.** Blocks movement, sight and light, but not sound, so sentries
  can hear trouble outside. The lookout tower's outer face closes the
  northeast corner.
- **Doors.** The south gate has two independent closed leaves. The leader's
  cabin has one closed south door and an east window that blocks movement
  but not sight. The prisoner cage door starts **locked**. Its bars block
  movement only.
- **Secret bolt-hole.** A loose section of the west palisade is a secret
  door, visible only to the GM until it is revealed.
- **Lights.** The campfire, cabin lamp post, gate lantern and cabin desk
  candle are lit. The **Lookout signal brazier** on the tower starts hidden.
  Show it in the Lighting layer when the alarm goes up.
- **Terrain.** Exterior boulders block movement and sight. Tents, logs, loot
  stacks, the weapon rack and the northeast ravine are painted terrain for
  the GM to adjudicate. The platform stands 10 feet up, with its ladder on
  the south side; set token elevation manually.

No actors are placed. Standalone import: `content/scenes/bandit-camp.json`
(installed module assets still required). Run
`node foundry-module/scripts/test-bandit-camp-scene.mjs` after rebuilding. It
checks the enclosure, the door, gate and cage routes, the secret and locked
doors, and the hidden brazier.

### Caravan wreck (0.6.3)

`Caravan Wreck — Ambush Site` is a reusable roadside ambush scene; it is
separate from `Session 6 — Caravan Wreckage`. The art was generated with Nano
Banana through the Antigravity `generate_image` tool; its prompt is in
`assets/maps/caravan-wreck.prompt.txt`. The 1024px square JPEG is fitted to a
3200px canvas: 32 x 32 five-foot squares. The scene starts at dusk (darkness
0.6, no global light) with token vision and fog exploration.

- **Wrecked wagons.** The northeast armored paymaster coach has solid walls, a
  **locked** southeast side door above its running board, and a see-through
  southeast window. The overturned center freight wagon forms a solid timber
  barricade with a closed southwest rear hatch. The southwest open-top supply
  wagon has low sides that block movement only and an openable southwest
  tailgate.
- **Wayshrine ruin.** The northwest stone shelter blocks movement, sight,
  light, and sound, with a closed southeast door, a see-through east window,
  and a **secret** loose-stone exit on the southwest wall (GM-only until
  revealed).
- **Transport cage.** The fallen southeast cage has see-through bars that block
  movement only and a **locked** northwest cage door.
- **Lights.** The wreckage bonfire, coach lantern, coach interior lamp, dropped
  road lantern, and wayshrine hearth are lit. The **Oil barrel flare** beside
  the center wreck starts hidden; reveal it in the Lighting layer if the
  spilled oil ignites.
- **Terrain.** Four large ambush boulders block movement, sight, and light.
  Mud, fallen logs, crates, barrels, and trees are painted terrain for the GM
  to adjudicate.

No actors are placed. Standalone import: `content/scenes/caravan-wreck.json`
(installed module assets still required). Run
`node foundry-module/scripts/test-caravan-wreck-scene.mjs` after rebuilding. It
checks all enclosures, door routes, locked and secret doors, windows, bars, and
the hidden flare light.

## Creature source format

Milo Calvetti is included as a homebrew level 2 caravan master, with separate
portrait and stamped token art. Roadwise and Steady the Team appear on his sheet;
the latter links the frightened condition, but its reduction and temporary
immunity are adjudicated manually. His original WebP remains in the campaign.

New notes may set `foundry-item-ids: alphanumeric` to use v14-safe embedded
document IDs. Milo opts in; existing actors retain their IDs to avoid migration
or duplicate-item changes outside this addition.

An eligible NPC lives in `campaign/npcs/`; an NPC owned by a nation lives in
`campaign/nations/<Nation>/npcs/`; and a creature lives in
`campaign/world/bestiary/`. It has frontmatter with `type: creature` or
`type: npc`, and contains a `pf2e-stats` fenced block. The campaign note stays
the editable source of truth; the generated LevelDB pack is an output. The first
Markdown image in an eligible note is copied into `assets/actors/` and used as
both the Actor portrait and its prototype token texture. Their generated paths
are module-qualified, so portraits load from the compendium as well as after an
actor is dragged into a scene. An optional `token-image` frontmatter field
overrides only the prototype token, leaving the sheet portrait unchanged.
Use a percent-encoded path relative to the note, such as
`token-image: "Kindled%20Shambler%20token.png"`. Both images are packaged locally
and receive separate URLs in the runtime-sync feed. Older notes without this
field keep their existing portrait-as-token behavior.

### Stamped tokens

For new complete creature/NPC requests, create the full portrait first, then run
`node foundry-module/scripts/token-request.mjs "campaign/path/Creature Name.md"`.
Use its edit prompt and source portrait to produce a separate circular token:
dark iron ring, subtle aged-brass edge, readable face and identifying equipment,
and transparent corners. The approved local finishing step is
`python foundry-module/scripts/stamp-token.py INPUT OUTPUT --crop LEFT TOP RIGHT BOTTOM`.
It accepts a portrait or framed draft, stamps the same iron/brass rim, and saves
a 512px RGBA PNG with verified clear corners. Pillow is required. Choose a crop
that keeps the face and identifying equipment readable, inspect the result,
and retain the source. Existing outputs require explicit `--force` to replace.
Keep the full portrait as the note's first Markdown
image and add the helper's `token-image` field. Inspect both art and actual alpha
before packaging; a painted checkerboard is not transparency. Do not silently
replace older portraits or restamp unrelated creatures.

An eligible `type: ancestry` note is generated into the **Saeroth Ancestries**
compendium. Sanguinor reads its mechanics directly from Isaiah's campaign note;
its core ancestry values are native Foundry fields. A **Fed / Unfed** tracker
appears in the Actions tab of a Sanguinor character sheet and keeps the linked
effects synchronized. **Red Thirst** applies its melee damage, Intimidation,
and Will modifiers natively when combat begins while the tracker is Unfed.

## Local MCP bridge

Version 0.2.0 includes an optional, GM-only local MCP bridge. With an open
Foundry world and a matching random token, it lets an MCP client inspect and
manage supported world documents through Foundry's document APIs. The relay
binds only to `127.0.0.1`; it is not a public Foundry API and it does not expose
arbitrary macro or shell execution. See [mcp/README.md](mcp/README.md) for the
one-time Foundry setting and MCP-client configuration.

The bridge can also build a complete native v14 Scene from one structured
source: levels and background images, walls and doors, lighting, tiles,
drawings, map notes, sounds, regions, and token placements. This lets the GM
review one generated scene source before it is created rather than assembling a
blank map by hand.

It can also validate a scene before writing it, set up a combat encounter from
placed NPCs, create linked journal/map pins from campaign locations, and make
PF2e Loot actors for chests, merchant inventories, and treasure parcels. It can
publish approved documents into compendia without a restart, copy assets from
one configured safe source folder into Foundry data, and undo the last fifty
MCP creations or field updates while the same GM client remains connected.
The bridge token is local to the GM browser, asset paths are checked after
resolving filesystem links, and multi-step creation failures clean up their
documents. Undo refuses conflicting later edits; it is not a full world rollback.
See the bridge README for migration, validation, undo limits, and regression tests.

## Portrait workflow

For a newly created creature or NPC, add a concise `portrait-prompt` field to
its frontmatter. Use the portrait-request helper to produce the standardized
prompt and intended output filename:

```powershell
node foundry-module/scripts/portrait-request.mjs "campaign/npcs/New NPC.md"
```

Generate that request with Codex ImageGen, save the selected PNG next to the
source note using the reported filename, and insert the reported Markdown image
line in the note. The default art direction is hand-inked dark fantasy: strong
black contour lines, cross-hatching, muted earth tones, expressive stylized
faces, and a charcoal-and-parchment atmosphere. `--check` scans all eligible
notes and returns a nonzero exit code while any portraits are ready to generate. A build refuses a note that has
`portrait-prompt` but no Markdown image, preventing a source change from being
published without its requested token art. The normal build then copies the
image into `assets/actors/` and references it from the Actor and token
automatically; no image URL or API key is needed.

## Build

Run the builder from the repository root after installing Foundry VTT. It needs
Foundry's bundled `classic-level` package to write the native compendium pack.
It also reads the installed PF2e system's `spells` pack so official spells retain
their current Foundry data. Set `FOUNDRY_DATA_DIR` only if the Foundry user-data
directory is somewhere other than `%LOCALAPPDATA%\\FoundryVTT\\Data`.

```powershell
$env:FOUNDRY_NODE_MODULES = "$env:LOCALAPPDATA\Programs\Foundry Virtual Tabletop\resources\app\node_modules"
node foundry-module/scripts/build-packs.mjs
```

The script validates frontmatter and the core PF2e stat lines before rebuilding
the module's generated packs. It builds NPC actor statistics,
melee strikes, action entries, and spellcasting entries. Action descriptions
turn common statblock mechanics into PF2e inline check, damage, Escape, and
template controls, as well as links to the standard PF2e conditions named in
an ability's text. Official spells are
copied from the installed PF2e system; a spell that is absent there becomes a
clearly marked placeholder while its source statblock remains in the actor's
public notes. Commit the generated pack with the source-note changes so a
GitHub release can ship an installable module zip.

To rebuild the **Saeroth Items** and **Saeroth Item Actions & Effects** packs
from `content/items/`, run
`node foundry-module/scripts/build-packs.mjs --items-only` with
`FOUNDRY_NODE_MODULES` set. This leaves the scene, actor, and ancestry packs in
place and skips reading the installed PF2e spell pack.

If Foundry is running, its spell compendium is locked. In that case the builder
preserves official spell documents from the existing Saeroth pack while it
rebuilds the actors.
