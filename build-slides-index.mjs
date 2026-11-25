#!/usr/bin/env node
// Regenerates each talk's slides/index.html from its slides.js so that
// Claude (not Code) can fetch a single page listing everything in the deck.
//
// Usage:
//   node build-slides-index.mjs            # rebuild every talks/*/slides/index.html
//   node build-slides-index.mjs apollonius # just that talk
//
// A talk is any top-level folder that contains a slides.js file.

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = dirname(fileURLToPath(import.meta.url));

function findTalks() {
    return readdirSync(root)
        .filter(name => !name.startsWith('.') && !name.startsWith('node_modules'))
        .filter(name => {
            try {
                return statSync(join(root, name)).isDirectory()
                    && existsSync(join(root, name, 'slides.js'));
            } catch {
                return false;
            }
        });
}

const requested = process.argv.slice(2);
const talks = requested.length ? requested : findTalks();

const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

for (const talk of talks) {
    const talkDir = join(root, talk);
    const slidesJs = join(talkDir, 'slides.js');
    if (!existsSync(slidesJs)) {
        console.warn(`Skipping ${talk}: no slides.js`);
        continue;
    }

    const ctx = { window: {} };
    vm.runInNewContext(readFileSync(slidesJs, 'utf8'), ctx);
    const slides = ctx.window.SLIDES;
    if (!Array.isArray(slides)) {
        console.warn(`Skipping ${talk}: slides.js did not set window.SLIDES`);
        continue;
    }

    const entries = slides.map((entry, i) => {
        const n = i + 1;
        const target = entry.startsWith('@') ? entry.substring(1) : entry;
        const isUrl = /^https?:\/\//i.test(target);
        const isPdf = /\.pdf$/i.test(target);
        const isImage = /\.(png|jpe?g|gif|webp|svg)$/i.test(target);
        // Paths in slides.js are relative to the talk's directory (e.g. "slides/foo.png").
        // This file is written to <talk>/slides/index.html, so strip the leading "slides/".
        const localSrc = target.startsWith('slides/') ? target.substring('slides/'.length) : target;
        const label = escape(target);
        const href = escape(isUrl ? target : localSrc);

        if (isImage && !isUrl) {
            return `<figure>
  <figcaption>${n}. <a href="${href}">${label}</a></figcaption>
  <img alt="${escape(label)}" src="${escape(localSrc)}">
</figure>`;
        }
        if (isPdf) {
            return `<figure>
  <figcaption>${n}. PDF — <a href="${href}">${label}</a></figcaption>
</figure>`;
        }
        return `<figure>
  <figcaption>${n}. Link — <a href="${href}">${label}</a></figcaption>
</figure>`;
    });

    const html = `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>All slides — ${escape(talk)}</title>
    <style>
        body { font-family: sans-serif; }
        figure { margin: 1em 0; }
        img { max-width: 100%; border: 1px solid red; padding: 2px; }
        figcaption { margin-bottom: 4px; }
    </style>
</head>
<body>
<h1>All slides — ${escape(talk)} (${slides.length})</h1>
<p>Generated from <a href="../slides.js">../slides.js</a> by <code>build-slides-index.mjs</code>.</p>
${entries.join('\n')}
</body>
</html>
`;

    writeFileSync(join(talkDir, 'slides', 'index.html'), html);
    console.log(`Wrote ${talk}/slides/index.html (${slides.length} entries)`);
}
