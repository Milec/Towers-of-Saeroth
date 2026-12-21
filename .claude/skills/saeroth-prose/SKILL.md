---
name: saeroth-prose
description: Apply the Saeroth house voice when writing or revising campaign or player-facing lore. Excludes technical documentation, UI code, commits, and the copied rules vault.
---

# The Saeroth voice

Write notes a GM can use at the table on a phone: clear, grounded prose with
concrete human detail, real internal friction, and room for mystery to breathe.
Preserve the user's canon and requested tone. Read the relevant note and its
linked context before adding details. Distinguish proposed lore from established
facts. Do not invent prices, dates or population figures merely to sound specific.

## Four pillars

1. **Natural, direct prose.** Sound like a sharp field chronicler or grounded
   storyteller, never a smug omniscient narrator delivering epigrams from
   30,000 feet. State facts cleanly and let them land on their own weight.
2. **Internal contradictions.** Every nation, church, guild, and faction has
   fault lines *inside* it: sincere believers beside profiteers, reformers
   against entrenched offices, ordinary people who benefit from a flawed order
   beside those crushed by it. Never make an entire nation agree with its own
   `theme:`.
3. **Human-scale and lived-in.** Ground macro-politics in places, named people,
   habits, prices, grudges, and sensory details a party can overhear or touch.
   High-level summaries are fine for distant sketches, but any active note
   should feel inhabited.
4. **Mystery and myth with weight.** When writing about the Towers, the God
   Sundering, the red layer, or ancient magic, drop the clever irony. Use
   concrete, unsettling observations and incompatible folk accounts rather than
   neat, knowing explanations.

## Habits to break

- **Negative-contrast mic-drops.** Cut repetitive *"It is not X. It is Y."* /
  *"They did not start with X; they started with Y."* / *"Not because of X, but
  because of Y."* constructions. State what the thing *is*.
- **Smug aphorism closers.** Avoid ending every paragraph with a wry twist or a
  three-word punchline (*"It decides often."*, *"Hired constantly and cited
  never."*). One sharp closer in a whole page lands; one per paragraph turns
  the voice into stand-up comedy.
- **Mirrored symmetry and forced fragments.** Vary sentence length naturally
  rather than chopping sentences into fake drama or balancing paired clauses.
- **Decorative filler and inflated rankings.** State a fact once. Cut adjective
  stacks, *"the only/single/greatest"* claims that substitute for concrete
  detail, and closing summaries that repeat what the paragraph already said.
- **Unattributed bias.** Attribute disputed beliefs to the faction or person
  holding them. Do not turn a character's or nation's claim into omniscient
  canon.

## Verification

- Read the result aloud for cadence and warmth. Cut what adds no information,
  but keep connective sentences and concrete details that make a place feel
  real.
- Run `scripts/prose_check.py` on changed prose and inspect its findings.
  Metrics are advisory. Do not rewrite unrelated notes just to chase a score.

From the repository root:

```sh
python .claude/skills/saeroth-prose/scripts/prose_check.py "campaign/nations/Quivar/Quivar.md"
python tools/lint_notes.py
```

Use `python3` if that is the installed command. Script/reference paths are
relative to this canonical skill directory, including when loaded through
its Codex entrypoint in `.agents/skills/`.

## Structure and scope

`AGENTS.md` and `campaign/README.md` govern structure and filing. Preserve
frontmatter, statblocks, action syntax and table constraints. A Political
Relations row's first sentence must stand alone: the sync tool displays that
gist on the affected nation notes. Run the corresponding synchronization
tools when changing diplomatic or faith facts.

Keep player material deliberately separate from GM notes. Do not apply this
voice to `vault/`, which retains source wording, or to technical documentation,
code and commit messages. Permission to revise prose does not authorize
publication or merging.

For a scene or read-aloud passage that needs more craft, consult
[writing techniques](references/authors.md) selectively. Use its techniques
as optional aids, not a mandate to imitate an author or add atmosphere to
every note. Historical checker averages are not current measurements.
