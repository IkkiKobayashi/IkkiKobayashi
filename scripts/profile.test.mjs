import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

import { PALETTES } from './build.mjs';
import { aggregateLanguages, snapshot, validateStats } from './stats.mjs';

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

test('both day and night Midnight palettes meet WCAG AA contrast (>= 4.5:1)', () => {
  for (const [name, c] of Object.entries(PALETTES)) {
    for (const bgKey of ['panel', 'well']) {
      for (const fg of ['ink', 'text', 'muted', 'accent']) {
        const ratio = contrastRatio(c[fg], c[bgKey]);
        assert(
          ratio >= 4.5,
          `Palette "${name}" ${fg} (${c[fg]}) on ${bgKey} (${c[bgKey]}) is ${ratio.toFixed(2)}:1 (< 4.5)`,
        );
      }
    }
    for (const stop of ['btnTop', 'btnBot']) {
      const btnRatio = contrastRatio(c.btnInk, c[stop]);
      assert(
        btnRatio >= 4.5,
        `Palette "${name}" btnInk (${c.btnInk}) on ${stop} (${c[stop]}) is ${btnRatio.toFixed(2)}:1 (< 4.5)`,
      );
    }
  }
});

test('stats aggregation and validation reject bad payloads and keep timestamp stable', () => {
  const rows = aggregateLanguages([
    { JavaScript: 500, HTML: 200 },
    { TypeScript: 300 },
  ]);
  assert.equal(rows[0].name, 'JavaScript');
  assert.equal(rows.reduce((s, r) => s + r.percent, 0), 100);

  const valid = {
    publicRepos: 8,
    liveApps: 3,
    commitsLastYear: 29,
    activeRepos: 6,
    stars: 1,
    languages: rows,
  };
  assert.doesNotThrow(() => validateStats(valid));
  assert.throws(() => validateStats({ ...valid, publicRepos: -1 }));
  assert.throws(() =>
    validateStats({
      ...valid,
      languages: [
        { name: 'JS', percent: 50 },
        { name: 'js', percent: 50 },
      ],
    }),
  );

  const stamp = new Date('2026-12-23T00:00:00.000Z');
  const first = snapshot({}, valid, stamp);
  assert.equal(first.updated, stamp.toISOString());
  assert.deepEqual(snapshot(first, valid, new Date('2026-12-25T00:00:00.000Z')), first);
  const changed = snapshot(first, { ...valid, stars: 2 }, new Date('2026-12-25T00:00:00.000Z'));
  assert.equal(changed.stars, 2);
  assert.equal(changed.updated, '2026-12-25T00:00:00.000Z');
});

test('README.md and README-still.md resolve every SVG asset, match alt text, and obey exclusions', () => {
  const rootUrl = new URL('../', import.meta.url);
  const [live, still] = ['README.md', 'README-still.md'].map((file) =>
    readFileSync(new URL(file, rootUrl), 'utf8'),
  );

  const liveAlts = [...live.matchAll(/alt="([^"]+)"/g)].map((m) => m[1]);
  const stillAlts = [...still.matchAll(/alt="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(liveAlts, stillAlts);
  assert(liveAlts.length >= 12, 'Expected full set of Midnight Bento panels');

  const forbidden = [
    /tsugumii/i,
    /\bAllen\b/i,
    /NASA/i,
    /Ibalong/i,
    /Hackstreet/i,
    /Sukli/i,
    /MerkadoGo/i,
    /Pieces of Home/i,
    /\bSARO\b/i,
    /BU GWA/i,
    /FocusPulse/i,
    /\b(unlock|elevate|seamless|effortless|empower|next-gen|cutting-edge|world-class|revolutionize|supercharge|curated|bespoke|reimagined|synergy|telemetry|dossier|matrix|vitrine)\b/i,
  ];

  for (const doc of [live, still]) {
    for (const pattern of forbidden) {
      assert.doesNotMatch(doc, pattern, `Found forbidden term matching ${pattern}`);
    }
    const paths = new Set([...doc.matchAll(/(?:src|srcset)="(\.\/assets\/[^"]+)"/g)].map((m) => m[1]));
    assert(paths.size > 0, 'Expected generated SVG asset references');
    for (const rel of paths) {
      const full = new URL(rel, rootUrl);
      assert(existsSync(full), `Missing asset referenced by README: ${rel}`);
      const svg = readFileSync(full, 'utf8');
      assert.doesNotMatch(svg, /\bundefined\b|\bNaN\b/, `Invalid token in ${rel}`);
      assert(svg.length < 350_000, `SVG exceeds 350 KB limit: ${rel} (${svg.length} bytes)`);
      if (rel.includes('/still/')) {
        assert.doesNotMatch(svg, /@keyframes/, `Still variant must not animate: ${rel}`);
      }
      const searchable = svg
        .replace(/<style[\s\S]*?<\/style>/g, '')
        .replace(/data:[^"'\s)]+/g, '');
      for (const pattern of forbidden) {
        assert.doesNotMatch(searchable, pattern, `Found forbidden term ${pattern} inside ${rel}`);
      }
    }
  }
});
