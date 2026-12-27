// 2x2 Bento release window cards (370 x 474 each) in the Midnight theme.

import { etchedHr, greenButton, midnightDefs, recessedWell, toolbarChrome } from './midnight-deck.mjs';

const rect = (x, y, w, h, fill, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${extra}/>`;
const g = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;
const circle = (cx, cy, r, fill, extra = '') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${extra}/>`;
const motion = (still, css) =>
  still ? '' : `<style>@media(prefers-reduced-motion:no-preference){${css}}</style>`;

function estimateWidth(str, fontSize) {
  let u = 0;
  for (const ch of String(str)) {
    if ('ilIjtf.,:;|!() '.includes(ch)) u += 0.3;
    else if ('rsce'.includes(ch)) u += 0.48;
    else if ('mwMW@&'.includes(ch)) u += 0.84;
    else if (ch >= 'A' && ch <= 'Z') u += 0.65;
    else u += 0.54;
  }
  return Math.ceil(u * fontSize);
}

function viewportFrame(screenUri, x, y, w, h, label, uid) {
  const barH = 18;
  return g(
    x,
    y,
    rect(-2, -2, w + 4, h + 4, '#0F0F0F', 6, ' stroke="#3E3E3C" stroke-width="1"') +
      rect(0, 0, w, h, '#FFFFFF', 4) +
      rect(0, 0, w, barH, '#252524', 4) +
      rect(0, barH - 5, w, 5, '#252524') +
      circle(10, 9, 2.5, '#D28445') +
      circle(19, 9, 2.5, '#F4BF75') +
      circle(28, 9, 2.5, '#90A959') +
      rect(39, 4, w - 49, 10, '#141413', 3) +
      `<text x="46" y="11.4" font-family="Onest,sans-serif" font-size="6.8" fill="#B6B3AC">${label}</text>` +
      `<clipPath id="${uid}-scr"><rect x="0" y="${barH}" width="${w}" height="${h - barH}"/></clipPath>` +
      `<image x="0" y="${barH}" width="${w}" height="${h - barH}" preserveAspectRatio="xMidYMin slice" clip-path="url(#${uid}-scr)" href="${screenUri}"/>`,
  );
}

function marinMock(x, y, w, h) {
  const barH = 18;
  return g(
    x,
    y,
    rect(-2, -2, w + 4, h + 4, '#0F0F0F', 6, ' stroke="#3E3E3C" stroke-width="1"') +
      rect(0, 0, w, h, '#1F1F1E', 4) +
      rect(0, 0, w, barH, '#2C2C2A', 4) +
      rect(0, barH - 5, w, 5, '#2C2C2A') +
      circle(10, 9, 2.5, '#D28445') +
      circle(19, 9, 2.5, '#F4BF75') +
      circle(28, 9, 2.5, '#90A959') +
      `<text x="40" y="12" font-family="Onest,sans-serif" font-size="7.2" font-weight="700" fill="#F0E7D5">M.A.R.I.N. · Multi-Store Inventory</text>` +
      rect(0, barH, 52, h - barH, '#161615') +
      rect(7, barH + 10, 38, 6, '#FFCC00', 2) +
      rect(7, barH + 22, 30, 5, '#4A4A48', 2) +
      rect(7, barH + 33, 34, 5, '#4A4A48', 2) +
      rect(7, barH + 44, 24, 5, '#4A4A48', 2) +
      // KPI wells in Base16 colors
      rect(62, barH + 10, 68, 34, '#262624', 4, ' stroke="#3A3A38" stroke-width="1"') +
      `<text x="69" y="${barH + 21}" font-family="Onest,sans-serif" font-size="6" fill="#ABA79E">STOCK SKUs</text>` +
      `<text x="69" y="${barH + 36}" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="700" fill="#6A9FB5">1,248</text>` +
      rect(136, barH + 10, 68, 34, '#262624', 4, ' stroke="#3A3A38" stroke-width="1"') +
      `<text x="143" y="${barH + 21}" font-family="Onest,sans-serif" font-size="6" fill="#ABA79E">LOW STOCK</text>` +
      `<text x="143" y="${barH + 36}" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="700" fill="#D28445">14</text>` +
      rect(210, barH + 10, 68, 34, '#262624', 4, ' stroke="#3A3A38" stroke-width="1"') +
      `<text x="217" y="${barH + 21}" font-family="Onest,sans-serif" font-size="6" fill="#ABA79E">BRANCHES</text>` +
      `<text x="217" y="${barH + 36}" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="700" fill="#90A959">3 Sync</text>` +
      // Base16 bar chart
      rect(62, barH + 52, 216, 76, '#171716', 4, ' stroke="#333331" stroke-width="1"') +
      `<text x="71" y="${barH + 66}" font-family="Onest,sans-serif" font-size="6.8" font-weight="700" fill="#E8E8E8">Weekly stock movement</text>` +
      rect(76, barH + 92, 18, 26, '#6A9FB5', 2) +
      rect(104, barH + 80, 18, 38, '#F4BF75', 2) +
      rect(132, barH + 86, 18, 32, '#90A959', 2) +
      rect(160, barH + 74, 18, 44, '#75B5AA', 2) +
      rect(188, barH + 84, 18, 34, '#AA759F', 2) +
      rect(216, barH + 70, 18, 48, '#F4BF75', 2) +
      rect(244, barH + 88, 18, 30, '#D28445', 2),
  );
}

function viewportBay(item, screenUri, still, uid, c) {
  const x = 14,
    y = 50,
    w = 342,
    h = 188;

  if (item.name === 'bulsa') {
    return (
      recessedWell(x, y, w, h, 6, c) +
      viewportFrame(screenUri, x + 16, y + 14, 290, 160, 'bulsa-seven.vercel.app', uid) +
      g(
        x + 236,
        y + 148,
        rect(0, 0, 90, 22, '#1A1A18', 4, ' stroke="#90A959" stroke-width="1"') +
          circle(12, 11, 3.2, '#93BD20') +
          `<text x="21" y="14.5" font-family="Onest,sans-serif" font-size="9" font-weight="700" fill="#F0E7D5">5 PH wallets</text>`,
      )
    );
  }

  if (item.name === 'pace') {
    const css = `.${uid}-ring{stroke-dasharray:100;stroke-dashoffset:24;animation:${uid}-sw 6.5s ease-in-out infinite alternate}
      @keyframes ${uid}-sw{from{stroke-dashoffset:80}to{stroke-dashoffset:16}}`;
    return (
      motion(still, css) +
      recessedWell(x, y, w, h, 6, c) +
      viewportFrame(screenUri, x + 16, y + 14, 290, 160, 'pace-nu-ruby.vercel.app', uid) +
      g(
        x + 308,
        y + 34,
        circle(0, 0, 20, '#191919', ' stroke="#3C3C3A" stroke-width="3.5"') +
          `<circle r="20" fill="none" stroke="#93BD20" stroke-width="3.5" stroke-linecap="round" class="${uid}-ring" transform="rotate(-90)"/>` +
          `<text y="3.5" text-anchor="middle" font-family="Onest,sans-serif" font-size="9.5" font-weight="700" fill="#F0E7D5">25m</text>`,
      )
    );
  }

  if (item.name === 'sidenote') {
    const css = `.${uid}-scan{animation:${uid}-mv 4.8s ease-in-out infinite alternate}
      @keyframes ${uid}-mv{from{transform:translateY(0)}to{transform:translateY(96px)}}`;
    return (
      motion(still, css) +
      recessedWell(x, y, w, h, 6, c) +
      viewportFrame(screenUri, x + 16, y + 14, 290, 160, 'sidenote-tau.vercel.app', uid) +
      rect(x + 20, y + 42, 282, 3.5, '#FFCC00', 1.5, ` opacity="0.32" class="${uid}-scan"`) +
      g(
        x + 244,
        y + 148,
        rect(0, 0, 82, 22, '#1A1A18', 4, ' stroke="#FFCC00" stroke-width="1"') +
          circle(12, 11, 3.5, '#FFCC00') +
          `<text x="21" y="14.5" font-family="Onest,sans-serif" font-size="9" font-weight="700" fill="#F0E7D5">4 risk tiers</text>`,
      )
    );
  }

  if (item.name === 'surbanos') {
    return (
      recessedWell(x, y, w, h, 6, c) +
      viewportFrame(screenUri, x + 16, y + 14, 290, 160, 'surbanos-eatery.vercel.app', uid) +
      g(
        x + 276,
        y + 146,
        rect(0, 0, 50, 24, '#FFCC00', 4, ' stroke="#8F6200" stroke-width="1"') +
          `<text x="25" y="15.5" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="700" fill="#1C1908">₱50</text>`,
      )
    );
  }

  const css = `.${uid}-ping{transform-box:fill-box;transform-origin:center;animation:${uid}-p 3s ease-out infinite}
    @keyframes ${uid}-p{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.8);opacity:0}}`;
  return (
    motion(still, css) +
    recessedWell(x, y, w, h, 6, c) +
    marinMock(x + 16, y + 14, 290, 160) +
    g(
      x + 240,
      y + 148,
      rect(0, 0, 86, 22, '#1A1A18', 4, ' stroke="#90A959" stroke-width="1"') +
        circle(12, 11, 3.8, '#93BD20', ` class="${uid}-ping"`) +
        circle(12, 11, 2.8, '#93BD20') +
        `<text x="21" y="14.5" font-family="Onest,sans-serif" font-size="9" font-weight="700" fill="#F0E7D5">3 branches</text>`,
    )
  );
}

export function releaseCard({ c, theme, still, item, text, wrap }) {
  const isDay = theme === 'day';
  const w = 370;
  const h = 474;
  const uid = `mrel-${item.name}`;
  const isGold = item.badgeTone === 'coral';
  const tagColor = isGold ? c.accent : isDay ? '#4E7A12' : '#90A959';

  const summaryLines = wrap(item.summary, 42).slice(0, 4);

  let cx = 18;
  const cy = 382;
  const chipsArt = item.chips
    .map((chip) => {
      const cw = estimateWidth(chip, 10.4) + 16;
      if (cx + cw > 352) return '';
      const el =
        recessedWell(cx, cy, cw, 22, 4, c) +
        text(cx + cw / 2, cy + 14.5, chip, 10, c.text, 'Onest,sans-serif', 700, 'middle');
      cx += cw + 6;
      return el;
    })
    .join('');

  const art = `
    ${midnightDefs(uid, c, isDay)}
    <g clip-path="url(#${uid}-card)">
      ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
      ${toolbarChrome(w, 38, uid, c)}
      ${text(14, 23, '»', 13, c.accent, 'Onest,sans-serif', 700)}
      ${text(27, 23, item.badge, 9.6, tagColor, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.06em"')}
      ${text(w - 14, 23, `BUILD ${item.specimen}`, 9.4, c.muted, 'Onest,sans-serif', 700, 'end', 'letter-spacing="0.06em"')}
      ${viewportBay(item, item.screenUri || '', still, uid, c)}
      ${text(18, 270, item.title, 22, c.ink, 'Bricolage Grotesque,sans-serif', 700)}
      ${etchedHr(18, 352, 282, c)}
      ${summaryLines
        .map((l, i) => text(18, 304 + i * 18.5, l, 12.6, c.text, 'Onest,sans-serif', 500))
        .join('')}
      ${chipsArt}
      ${greenButton(18, 418, 334, 38, item.label + ' ↗', uid, c, text, 13.4)}
    </g>
    ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
  `;
  return [art, h];
}
