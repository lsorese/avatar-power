# Ritual Cheat Sheet Conventions

Every ritual cheat sheet in this directory follows this format. Source: *The Miracle of New Avatar Power* by Geof Gray-Cobb.

## File naming

Kebab-case, prefixed with a two-digit chapter number: `07-fountain-ritual.md`.

## Frontmatter

```yaml
---
name: Fountain Ritual
slug: fountain-ritual
chapter: 7
purpose: One-line statement of what the ritual is for
book_pages: "141-143"
pdf_pages: "124-126"
entities: [Names of any spirits/intelligences called]
words_of_power: ["EXACT WORDS IN CAPS"]
requires: [nap-ritual-core]   # or other prerequisites; empty list if standalone. Slug = target filename minus the two-digit prefix and .md
---
```

## Body sections (in order; omit a section only if the book has nothing for it)

1. `## Purpose` — what it does, when to use it, per the book.
2. `## Preparation` — prerequisites, materials, timing, positioning. Most rituals begin "Perform the NAP Ritual to Point A" — say so and link: see `00-nap-ritual-core.md`.
3. `## Steps` — numbered, concise, faithful to the book's sequence (visualizations, gestures, breathing, etc.).
4. `## Words to speak` — the invocation/chant/incantation **verbatim** in blockquotes. Preserve the book's `...` pause marks, capitalized WORDS OF POWER, and paragraphing. Mark any placeholder like *(state your desire)* in italics.
5. `## Pronunciation notes` — every footnote from the source pages that clarifies pronunciation or spelling, e.g. `- Labezerin — LAH-BEES-EAR-EEN (book footnote, p.50)`. Also restate the book's global rule when relevant: Words of Power are pronounced exactly as spelled.
6. `## Ending` — how the book says to close (usually the standard Coming Back count, 1–5; see `00-nap-ritual-core.md`), plus any ritual-specific closing steps.
7. `## Notes` — repetition schedule (e.g. daily until result), cautions, variations, and anything else the book flags.

## Accuracy rules

- The **scanned page images are the source of truth**, not the OCR text file.
- Transcribe spoken words exactly — no paraphrasing inside blockquotes.
- Words of Power are pronounced exactly as spelled; transcribe their hyphenation precisely.
- Capture every pronunciation/spelling footnote on the source pages.
- Record the printed book page numbers you actually see on the page images in `book_pages`.
