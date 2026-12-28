// Midnight telemetry & equipment rack panels: activity meter (370x336), Base16 language donut (370x336),
// and 5-bay recessed equipment rack (752x376 desktop / 360px mobile).

import { logo } from './icons.mjs';
import { etchedHr, midnightDefs, recessedWell, toolbarChrome } from './midnight-deck.mjs';

const rect = (x, y, w, h, fill, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${extra}/>`;
const circle = (cx, cy, r, fill, extra = '') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${extra}/>`;
const motion = (still, css) =>
  still ? '' : `<style>@media(prefers-reduced-motion:no-preference){${css}}</style>`;

// Rouge Base16 Dark colors straight from pages-themes/midnight/_sass/rouge-base16-dark.scss
const BASE16_LANG = {
  JavaScript: '#F4BF75',
  TypeScript: '#6A9FB5',
  HTML: '#D28445',
  CSS: '#AA759F',
  'C#': '#75B5AA',
  Others: '#90A959',
};

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Current';
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Manila',
  });
}

function estimateChipWidth(label) {
  let u = 0;
  for (const ch of String(label)) {
    if ('ilIjtf., '.includes(ch)) u += 0.28;
    else if ('rsce'.includes(ch)) u += 0.46;
    else if ('mwMW'.includes(ch)) u += 0.82;
    else if (ch >= 'A' && ch <= 'Z') u += 0.62;
    else u += 0.52;
  }
  return Math.ceil(28 + u * 11.0 + 10);
}

export function activity({ c, theme, still, stats, text }) {
  const isDay = theme === 'day';
  const uid = 'mact';
  const w = 370;
  const h = 336;
  const css = `.${uid}-sweep{transform-origin:185px 120px;animation:${uid}-spin 20s linear infinite}
    @keyframes ${uid}-spin{to{transform:rotate(360deg)}}`;

  const tiles = [
    ['Live Vercel apps', String(stats.liveApps), isDay ? '#4E7A12' : '#90A959'],
    ['Commits (last year)', stats.commitsLastYear.toLocaleString('en-US'), c.accent],
    ['Active repositories', String(stats.activeRepos), isDay ? '#356075' : '#6A9FB5'],
    ['Stars earned', String(stats.stars), isDay ? '#8F4D1E' : '#F4BF75'],
  ];

  const tilesArt = tiles
    .map(([lbl, val, color], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const tx = 18 + col * 172;
      const ty = 196 + row * 64;
      return (
        recessedWell(tx, ty, 162, 56, 6, c) +
        text(tx + 14, ty + 27, val, 21, color, 'Bricolage Grotesque,sans-serif', 700) +
        text(tx + 14, ty + 45, lbl, 11.2, c.muted, 'Onest,sans-serif', 500)
      );
    })
    .join('');

  const art = `
    ${midnightDefs(uid, c, isDay)}
    ${motion(still, css)}
    <g clip-path="url(#${uid}-card)">
      ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
      ${toolbarChrome(w, 38, uid, c)}
      ${text(14, 23, '»', 13, c.accent, 'Onest,sans-serif', 700)}
      ${text(27, 23, 'GITHUB ACTIVITY', 10, c.ink, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.08em"')}
      ${text(w - 14, 23, formatDate(stats.updated), 9.6, c.muted, 'Onest,sans-serif', 700, 'end')}

      <!-- Machined radial build meter -->
      ${circle(185, 120, 56, c.well, ` stroke="${c.grooveDark}" stroke-width="1"`)}
      <circle cx="185" cy="120" r="49" fill="none" stroke="${c.line}" stroke-width="3" stroke-dasharray="6 5"/>
      <circle cx="185" cy="120" r="42" fill="none" stroke="${c.accent}" stroke-opacity="0.65" stroke-width="3" stroke-dasharray="180 90" transform="rotate(-140 185 120)"/>
      <circle cx="185" cy="120" r="35" fill="none" stroke="#90A959" stroke-opacity="0.72" stroke-width="2.5" stroke-dasharray="110 110" transform="rotate(40 185 120)"/>
      <g class="${uid}-sweep">
        <circle cx="185" cy="71" r="3.6" fill="#FFCC00"/>
      </g>
      ${text(185, 124, String(stats.publicRepos), 26, c.ink, 'Bricolage Grotesque,sans-serif', 700, 'middle')}
      ${text(185, 139, 'REPOS', 9, c.muted, 'Onest,sans-serif', 700, 'middle', 'letter-spacing="0.09em"')}

      ${tilesArt}
    </g>
    ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
  `;
  return [art, h];
}

export function languages({ c, theme, still, stats, text }) {
  const isDay = theme === 'day';
  const uid = 'mlng';
  const w = 370;
  const h = 336;
  const r = 56;
  const cx = 100;
  const cy = 192;
  const circ = 2 * Math.PI * r;
  const langs = stats.languages || [];
  const top = langs[0] || { name: 'Code', percent: 100 };

  let offset = 0;
  const arcs = langs
    .map((row) => {
      const len = Math.max(2, (row.percent / 100) * circ);
      const color = BASE16_LANG[row.name] || c.accent;
      const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="19"
        stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += len;
      return seg;
    })
    .join('');

  const legend = langs
    .map((row, i) => {
      const ly = 102 + i * 34;
      const color = BASE16_LANG[row.name] || c.accent;
      return (
        rect(188, ly - 9, 8, 8, color, 2) +
        text(204, ly - 1, row.name, 12.6, c.ink, 'Onest,sans-serif', 700) +
        text(350, ly - 1, row.percent.toFixed(2) + '%', 12.2, c.accent, 'Onest,sans-serif', 700, 'end') +
        (i < langs.length - 1 ? etchedHr(188, 350, ly + 12, c) : '')
      );
    })
    .join('');

  const css = `.${uid}-ring{transform-origin:${cx}px ${cy}px;animation:${uid}-pop .7s ease-out both}
    @keyframes ${uid}-pop{from{opacity:.45;transform:scale(.92)}to{opacity:1;transform:scale(1)}}`;

  const art = `
    ${midnightDefs(uid, c, isDay)}
    ${motion(still, css)}
    <g clip-path="url(#${uid}-card)">
      ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
      ${toolbarChrome(w, 38, uid, c)}
      ${text(14, 23, '»', 13, c.accent, 'Onest,sans-serif', 700)}
      ${text(27, 23, 'LANGUAGE BREAKDOWN', 10, c.ink, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.08em"')}
      ${text(18, 66, 'Rouge Base16 share by repository bytes', 11.4, c.muted, 'Onest,sans-serif', 500)}
      <g class="${uid}-ring">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c.well}" stroke-width="19"/>
        ${arcs}
      </g>
      ${circle(cx, cy, 41, c.well, ` stroke="${c.grooveDark}" stroke-width="1"`)}
      ${text(cx, cy + 3, `${top.percent.toFixed(1)}%`, 19, c.ink, 'Bricolage Grotesque,sans-serif', 700, 'middle')}
      ${text(cx, cy + 19, top.name, 10, c.muted, 'Onest,sans-serif', 700, 'middle')}
      ${legend}
    </g>
    ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
  `;
  return [art, h];
}

function renderBay(x, y, w, h, category, tools, c, text) {
  let px = x + 12;
  let py = y + 36;
  const maxX = x + w - 10;
  const chips = tools
    .map((tool) => {
      const cw = estimateChipWidth(tool);
      if (px + cw > maxX && px > x + 12) {
        px = x + 12;
        py += 36;
      }
      const el =
        rect(px, py, cw, 28, c.chipBg, 4, ` stroke="${c.line}" stroke-width="1"`) +
        logo(tool, px + 7, py + 6, 16, { tint: c.ink, bg: c.chipBg, accent: c.accent, coral: '#D28445' }) +
        text(px + 28, py + 18, tool, 11.1, c.ink, 'Onest,sans-serif', 700);
      px += cw + 7;
      return el;
    })
    .join('');

  return (
    recessedWell(x, y, w, h, 6, c) +
    text(x + 12, y + 22, '»', 12, c.accent, 'Onest,sans-serif', 700) +
    text(x + 24, y + 22, category.toUpperCase(), 9.8, c.muted, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.08em"') +
    chips
  );
}

export function toolkit({ c, theme, mobile, skills, text }) {
  const isDay = theme === 'day';
  const uid = mobile ? 'mtkm' : 'mtkd';

  if (mobile) {
    const w = 360;
    let y = 56;
    const bays = skills
      .map(([category, ...tools]) => {
        let px = 12,
          rows = 1;
        for (const t of tools) {
          const cw = estimateChipWidth(t);
          if (px + cw > 314 && px > 12) {
            px = 12;
            rows += 1;
          }
          px += cw + 7;
        }
        const bh = 46 + rows * 36;
        const el = renderBay(18, y, 324, bh, category, tools, c, text);
        y += bh + 12;
        return el;
      })
      .join('');
    const h = y + 6;
    const art = `
      ${midnightDefs(uid, c, isDay)}
      <g clip-path="url(#${uid}-card)">
        ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
        ${toolbarChrome(w, 40, uid, c)}
        ${text(16, 24, '»', 13, c.accent, 'Onest,sans-serif', 700)}
        ${text(30, 24, 'TECHNICAL TOOLKIT', 10.6, c.ink, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.08em"')}
        ${bays}
      </g>
      ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
    `;
    return [art, h];
  }

  // Desktop: 5-Bay Midnight Equipment Rack (752 x 394)
  const w = 752;
  const h = 394;
  const totalTools = skills.reduce((sum, [, ...items]) => sum + items.length, 0);
  const [s0, s1, s2, s3, s4] = skills;
  const art = `
    ${midnightDefs(uid, c, isDay)}
    <g clip-path="url(#${uid}-card)">
      ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
      ${toolbarChrome(w, 42, uid, c)}
      ${text(18, 25, '»', 13, c.accent, 'Onest,sans-serif', 700)}
      ${text(32, 25, 'TECHNICAL TOOLKIT', 10.8, c.ink, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.08em"')}
      ${text(w - 18, 25, `${skills.length} BAYS · ${totalTools} TOOLS`, 9.8, c.muted, 'Onest,sans-serif', 700, 'end', 'letter-spacing="0.06em"')}
      ${renderBay(20, 62, 396, 134, s0[0], s0.slice(1), c, text)}
      ${renderBay(428, 62, 304, 134, s1[0], s1.slice(1), c, text)}
      ${renderBay(20, 208, 228, 166, s2[0], s2.slice(1), c, text)}
      ${renderBay(260, 208, 232, 166, s3[0], s3.slice(1), c, text)}
      ${renderBay(504, 208, 228, 166, s4[0], s4.slice(1), c, text)}
    </g>
    ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
  `;
  return [art, h];
}
