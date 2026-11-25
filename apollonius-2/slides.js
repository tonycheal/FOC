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
// Placeholders are iframed via ../common/TODO.html?<label> — they render a
// big ♠ and the label so you can tell them apart while flipping. Replace
// each with the real asset when it's ready. See notes.md for the full
// running order and speaker notes.

window.SLIDES = [
    // --- 1. Fast recap ---------------------------------------------------
    "@https://tonycheal.com/",
    "../apollonius/slides/AandBEuclid.jpeg",           // me running Euclid, 1990
    "@https://en.wikipedia.org/wiki/Acorn_Archimedes",
    "../apollonius/slides/ApoManualCover.png",         // Apollonius PDT manual (1994)
    "../apollonius/slides/AutoCAD.png",                // thousands of tools
    "@https://rarehistoricalphotos.com/life-before-autocad-1950-1980/",
    "@../common/TODO.html?Drawing-board tools (ChatGPT)",
    "../apollonius/slides/AdjustableSetSquare.jpg",
    "../apollonius/slides/ApoToolSprites.png",         // Point / Line / Circle / Ink
    "@../common/TODO.html?Original Apollonius in archi.medes.live",

    // --- 2. Now it looks like this (live demo) ---------------------------
    "@https://apollonius.design/",
    "@../common/TODO.html?A bit tldraw-y",

    // --- 3. French-curve detour → bendy arcs -----------------------------
    "@../common/TODO.html?French curve",
    "@../common/TODO.html?Bendy arcs",

    // --- 4. Claude-not-code 3D piston ------------------------------------
    "../apollonius/slides/Piston.png",                 // the 2D piston (already in the old talk)
    "@../common/TODO.html?Claude-not-code piston conversation",
    "@https://apollonius.design/3d",                   // live 3D

    // --- 5. Over-complicated UIs redux + "CAD falls apart" ---------------
    "../apollonius/slides/Euclid21990.jpg",            // Euclid 3D, 1990
    "@../common/TODO.html?CAD-falls-apart tweet",

    // --- 6. Thanks -------------------------------------------------------
    "@../apollonius/slides/final.html",                // reuse for now; swap when ready
];
