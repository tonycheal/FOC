# Apollonius 2 — FOC Dec 2026

Draft running order. Edit freely. The deck at `slides.js` is the working
sequence; this file is the speaker notes and the TODO list for assets.

## Shape of the talk

Roughly two halves:

1. **Fast recap** of the May 2026 FOC talk. Just the setup — Acorn
   Archimedes, CAD systems with thousands of tools vs. the drawing board
   with four, so I made one with four. Punchline images are reused from
   the original deck via `../apollonius/slides/`.
2. **New material.** Live demo of `apollonius.design`, the French-curve
   detour into the new bendy-arc feature, the Claude-not-code 3D piston
   conversation, and a swipe at over-complicated CAD UIs on the way out.

## Section 1 — Fast recap

Opening line: *"I used to write software in the 80s and 90s for the Acorn
Archimedes."*

- `tonycheal.com` — who I am.
- `AandBEuclid.jpeg` — me running Euclid 3D, 1990. (One of the things.)
- Wikipedia Archimedes link — one-sentence gloss for anyone who missed
  the first talk.
- `ApoManualCover.png` — one of the things was a CAD system.
- `AutoCAD.png` — I hated existing CAD. Thousands of tools.
- "Life before AutoCAD" photo — but on an actual drawing board…
- **TODO: drawing-board tools slide.** ChatGPT-drawn picture of the few
  tools people actually used. Badly drawn on purpose.
- `AdjustableSetSquare.jpg` — like this.
- `ApoToolSprites.png` — so I made this: Point / Line / Circle / Ink, and
  an intelligent UI that figures out what you meant.
- **TODO: archi.medes.live screenshot.** Grab the original 1994 Apollonius
  running in the online Archimedes emulator.

## Section 2 — Now it looks like this

- `https://apollonius.design/` — live demo. Open it, draw something small
  and reactive. Keep this punchy — the demo is the second half's job.
- **TODO: tldraw-ish screenshot.** "Ooh, a bit tldraw-y, what a surprise."
  Could be a side-by-side, or just the modern Apollonius with the aside
  spoken.

## Section 3 — French-curve detour → bendy arcs

- **TODO: French curve photo.** The physical drafting tool, for the
  people who have never seen one.
- "Cunningly missing from the original toolset — but drafters had them."
- **TODO: bendy-arcs screenshot** (or demo). The new feature. Also a
  good moment to show how it falls out of the construction-first model
  rather than being bolted on as "another tool".

## Section 4 — Claude-not-code makes the piston in 3D

- `Piston.png` — the 2D piston from the old talk. Everyone remembers it.
- **TODO: Claude-conversation screenshot.** The Claude-not-code chat
  where I had it build the 3D piston. Keep it readable on-screen — one
  long screenshot or a montage of a few turns.
- `https://apollonius.design/3d` — live. Rotate, show the construction
  tree, make the point: this is the same relationship-first idea, just
  with a plane and a Z axis.

## Section 5 — Over-complicated UIs, redux

- `Euclid21990.jpg` — Euclid 3D in 1990. Same philosophy, 36 years ago.
- "Most CAD systems fall apart when you move a parameter."
- **TODO: tweet screenshot.** The one where someone laments exactly that,
  despite making and selling CAD with exactly those defects. Find the
  URL and grab it; attribute politely.

## Section 6 — Thanks

- Reusing `../apollonius/slides/final.html` for now (QR codes to
  `apollonius.design` and `tonycheal.com`). Swap for a talk-specific
  final slide if the content warrants it.

## TODO list (assets to grab)

- [ ] `TODO-drawing-board-tools.png` — ChatGPT-drawn tools-you-actually-use slide
- [ ] `TODO-archi-medes-live-original.png` — original Apollonius in archi.medes.live
- [ ] `TODO-tldraw-ish.png` — tldraw comparison / wink
- [ ] `TODO-french-curve.jpg` — photo of a real French curve
- [ ] `TODO-bendy-arcs.png` — screenshot of the new bendy-arc feature
- [ ] `TODO-claude-piston-chat.png` — Claude conversation building the 3D piston
- [ ] `TODO-cad-falls-apart-tweet.png` — the tweet (find URL, grab, attribute)

Once a TODO is filled, drop the file into `apollonius-2/slides/` under the
same name (minus the `TODO-` prefix if you want, then update `slides.js`).
