// Rough draft deck for the Dec 2026 FOC talk.
//
// Structure:
//   1. Fast recap of the May 2026 FOC talk (reusing its images via ../apollonius/)
//   2. Live demo of apollonius.design
//   3. French-curve detour → bendy arcs
//   4. Claude-not-code 3D piston conversation
//   5. Over-complicated UIs redux + Euclid + "CAD falls apart" tweet
//   6. Thanks
//
// Placeholder paths that start with `slides/TODO-*` need real screenshots
// grabbed before the talk. See notes.md for the full running order and
// speaker notes.

window.SLIDES = [
    // --- 1. Fast recap ---------------------------------------------------
    "@https://tonycheal.com/",
    "../apollonius/slides/AandBEuclid.jpeg",           // me running Euclid, 1990
    "@https://en.wikipedia.org/wiki/Acorn_Archimedes",
    "../apollonius/slides/ApoManualCover.png",         // Apollonius PDT manual (1994)
    "../apollonius/slides/AutoCAD.png",                // thousands of tools
    "@https://rarehistoricalphotos.com/life-before-autocad-1950-1980/",
    "slides/TODO-drawing-board-tools.png",             // ChatGPT drawing of the few tools you actually use
    "../apollonius/slides/AdjustableSetSquare.jpg",
    "../apollonius/slides/ApoToolSprites.png",         // Point / Line / Circle / Ink
    "slides/TODO-archi-medes-live-original.png",       // screenshot of original running in archi.medes.live

    // --- 2. Now it looks like this (live demo) ---------------------------
    "@https://apollonius.design/",
    "slides/TODO-tldraw-ish.png",                      // "ooh, a bit tldraw-y" — side-by-side or wink

    // --- 3. French-curve detour → bendy arcs -----------------------------
    "slides/TODO-french-curve.jpg",                    // a real French curve
    "slides/TODO-bendy-arcs.png",                      // screenshot of the new bendy-arc feature

    // --- 4. Claude-not-code 3D piston ------------------------------------
    "../apollonius/slides/Piston.png",                 // the 2D piston (already in the old talk)
    "slides/TODO-claude-piston-chat.png",              // screenshot of the Claude conversation
    "@https://apollonius.design/3d",                   // live 3D

    // --- 5. Over-complicated UIs redux + "CAD falls apart" ---------------
    "../apollonius/slides/Euclid21990.jpg",            // Euclid 3D, 1990
    "slides/TODO-cad-falls-apart-tweet.png",           // that tweet

    // --- 6. Thanks -------------------------------------------------------
    "@../apollonius/slides/final.html",                // reuse for now; swap when ready
];
