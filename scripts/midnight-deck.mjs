// Shared Midnight theme primitives & full-span deck panels (inspired by pages-themes/midnight).

import { logo } from './icons.mjs';

const rect = (x, y, w, h, fill, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${extra}/>`;
const circle = (cx, cy, r, fill, extra = '') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${extra}/>`;
const motion = (still, css) =>
  still ? '' : `<style>@media(prefers-reduced-motion:no-preference){${css}}</style>`;

export function midnightDefs(uid, c, isDay) {
  return `<defs>
    <pattern id="${uid}-stripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="8" height="8" fill="${c.barBg}"/>
      <line x1="0" y1="0" x2="0" y2="8" stroke="${c.barStripe}" stroke-width="3"/>
    </pattern>
    <linearGradient id="${uid}-panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c.panelTop}"/>
      <stop offset="100%" stop-color="${c.panel}"/>
    </linearGradient>
    <linearGradient id="${uid}-btn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c.btnTop}"/>
      <stop offset="100%" stop-color="${c.btnBot}"/>
    </linearGradient>
    <clipPath id="${uid}-card"><rect width="100%" height="100%" rx="10"/></clipPath>
    <linearGradient id="${uid}-bevel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${isDay ? '#FFFFFF' : '#4B4B49'}" stop-opacity="${isDay ? '0.7' : '0.45'}"/>
      <stop offset="100%" stop-color="${isDay ? '#000000' : '#000000'}" stop-opacity="0"/>
    </linearGradient>
  </defs>`;
}

export function toolbarChrome(w, h, uid, c) {
  return (
    rect(0, 0, w, h, `url(#${uid}-stripe)`) +
    `<line x1="0" y1="0.5" x2="${w}" y2="0.5" stroke="${c.barTopLine}" stroke-width="1"/>` +
    rect(0, h - 4, w, 4, c.barRail) +
    `<line x1="0" y1="${h}" x2="${w}" y2="${h}" stroke="${c.grooveDark}" stroke-width="1"/>`
  );
}

export function etchedHr(x1, x2, y, c) {
  return (
    `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c.grooveDark}" stroke-width="1"/>` +
    `<line x1="${x1}" y1="${y + 1}" x2="${x2}" y2="${y + 1}" stroke="${c.grooveLight}" stroke-width="1"/>`
  );
}

export function etchedVr(x, y1, y2, c) {
  return (
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${c.grooveDark}" stroke-width="1"/>` +
    `<line x1="${x + 1}" y1="${y1}" x2="${x + 1}" y2="${y2}" stroke="${c.grooveLight}" stroke-width="1"/>`
  );
}

export function recessedWell(x, y, w, h, rx, c) {
  return (
    rect(x, y, w, h, c.well, rx, ` stroke="${c.grooveDark}" stroke-width="1"`) +
    `<line x1="${x + rx}" y1="${y + h + 0.5}" x2="${x + w - rx}" y2="${y + h + 0.5}" stroke="${c.grooveLight}" stroke-width="1"/>`
  );
}

export function greenButton(x, y, w, h, label, uid, c, text, fontSize = 13.5) {
  return (
    rect(x, y + 1, w, h, c.btnShadow, 4) +
    rect(x, y, w, h, `url(#${uid}-btn)`, 4, ` stroke="${c.btnBorder}" stroke-width="1"`) +
    `<line x1="${x + 3}" y1="${y + 1.2}" x2="${x + w - 3}" y2="${y + 1.2}" stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="1"/>` +
    text(x + w / 2, y + h / 2 + fontSize * 0.34, label, fontSize, c.btnInk, 'Onest,sans-serif', 700, 'middle')
  );
}

function releaseConsole(x, y, w, h, c, isDay, still, uid, text) {
  const rows = [
    ['bulsa', 'Node · SQLite · ₱', 'READY', isDay ? '#4E7A12' : '#90A959'],
    ['pace', 'React · Supabase · AI', 'READY', isDay ? '#4E7A12' : '#90A959'],
    ['sidenote', 'Node · Claude · PDF', 'READY', isDay ? '#4E7A12' : '#90A959'],
    ['surbanos', 'Web · Wall Menu', 'READY', isDay ? '#4E7A12' : '#90A959'],
  ];
  const step = w < 300 ? 29 : 25;
  const headerH = 26;
  const lines = rows
    .map(([slug, stack, state, stateColor], i) => {
      const ry = y + headerH + 22 + i * step;
      return (
        text(x + 12, ry, '»', 12.5, c.accent, 'Onest,sans-serif', 700) +
        text(x + 25, ry, slug, 11.8, c.ink, 'Onest,sans-serif', 700) +
        text(x + 90, ry, stack, 10.6, c.muted, 'Onest,sans-serif', 500) +
        text(x + w - 12, ry, state, 9.8, stateColor, 'Onest,sans-serif', 700, 'end', 'letter-spacing="0.06em"')
      );
    })
    .join('');

  const promptY = y + h - 18;
  const cursorCss = `.${uid}-cur{animation:${uid}-blink 1.1s steps(1) infinite}
    @keyframes ${uid}-blink{0%,49%{opacity:1}50%,100%{opacity:0}}`;

  return (
    motion(still, cursorCss) +
    recessedWell(x, y, w, h, 6, c) +
    rect(x + 1, y + 1, w - 2, headerH, c.barBg, 5) +
    rect(x + 1, y + headerH - 4, w - 2, 5, c.barBg) +
    `<line x1="${x + 1}" y1="${y + headerH + 1}" x2="${x + w - 1}" y2="${y + headerH + 1}" stroke="${c.grooveDark}" stroke-width="1"/>` +
    circle(x + 13, y + 13, 3.1, '#D28445') +
    circle(x + 23, y + 13, 3.1, '#F4BF75') +
    circle(x + 33, y + 13, 3.1, '#90A959') +
    text(x + w - 12, y + 17, 'ACTIVE RELEASES', 9.2, c.muted, 'Onest,sans-serif', 700, 'end', 'letter-spacing="0.08em"') +
    lines +
    etchedHr(x + 12, x + w - 12, promptY - 14, c) +
    text(x + 12, promptY, '$ status --branch main · 4 live', 10.6, c.text, 'Onest,sans-serif', 500) +
    rect(x + 186, promptY - 9, 6, 11, c.accent, 1, ` class="${uid}-cur"`)
  );
}

export function hero({ c, theme, still, mobile, profile, text }) {
  const isDay = theme === 'day';
  const uid = mobile ? 'mhm' : 'mhd';
  const w = mobile ? 360 : 752;
  const h = mobile ? 416 : 308;

  const ledCss = `.${uid}-led{animation:${uid}-pulse 2.8s ease-in-out infinite}
    @keyframes ${uid}-pulse{0%,100%{opacity:.55}50%{opacity:1}}`;

  const topBar =
    toolbarChrome(w, 48, uid, c) +
    greenButton(16, 10, 122, 26, profile.handle, uid, c, text, 11.4) +
    (mobile
      ? text(w - 16, 27, 'UTC+8 · ALBAY', 10, c.accent, 'Onest,sans-serif', 700, 'end', 'letter-spacing="0.07em"')
      : text(152, 27, '»', 13, c.accent, 'Onest,sans-serif', 700) +
        text(165, 27, profile.location, 10.6, c.text, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.07em"') +
        recessedWell(w - 178, 10, 162, 26, 4, c) +
        circle(w - 163, 23, 3.6, '#93BD20', ` class="${uid}-led"`) +
        text(w - 153, 27, '4 LIVE DEPLOYMENTS', 9.6, c.ink, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.06em"'));

  const body = mobile
    ? `
      ${text(18, 92, 'Michael Justin', 32, c.ink, 'Bricolage Grotesque,sans-serif', 700)}
      ${text(18, 128, 'Surbano', 32, c.ink, 'Bricolage Grotesque,sans-serif', 700)}
      ${text(18, 158, profile.tagline, 14.5, c.accent, 'Onest,sans-serif', 700)}
      ${etchedHr(18, w - 18, 174, c)}
      ${text(18, 196, '4th-year BSIT · Bicol University Polangui', 12.6, c.text, 'Onest,sans-serif', 500)}
      ${text(18, 214, 'Polangui, Albay · Philippines (UTC+8)', 11.4, c.muted, 'Onest,sans-serif', 500)}
      ${releaseConsole(18, 234, 324, 164, c, isDay, still, uid, text)}
    `
    : `
      ${text(30, 118, 'Michael Justin', 40, c.ink, 'Bricolage Grotesque,sans-serif', 700)}
      ${text(30, 162, 'Surbano', 40, c.ink, 'Bricolage Grotesque,sans-serif', 700)}
      ${text(30, 196, profile.tagline, 16.5, c.accent, 'Onest,sans-serif', 700)}
      ${etchedHr(30, 424, 216, c)}
      ${text(30, 240, profile.standing, 13.8, c.text, 'Onest,sans-serif', 500)}
      ${text(30, 261, 'Building full-stack web apps with practical AI workflows & fallbacks.', 12.2, c.muted, 'Onest,sans-serif', 500)}
      ${releaseConsole(454, 76, 272, 198, c, isDay, still, uid, text)}
    `;

  const art = `
    ${midnightDefs(uid, c, isDay)}
    ${motion(still, ledCss)}
    <g clip-path="url(#${uid}-card)">
      ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
      ${topBar}
      ${body}
    </g>
    ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
  `;
  return [art, h];
}

export function overview({ c, theme, mobile, bio, capabilities, text, wrap }) {
  const isDay = theme === 'day';
  const uid = mobile ? 'movm' : 'movd';
  const w = mobile ? 360 : 752;

  const topBar =
    toolbarChrome(w, 40, uid, c) +
    text(18, 24, '»', 13, c.accent, 'Onest,sans-serif', 700) +
    text(32, 24, 'PROFILE & CAPABILITIES', 10.6, c.ink, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.08em"') +
    text(w - 18, 24, 'BSIT · 4TH YEAR', 10, c.muted, 'Onest,sans-serif', 700, 'end', 'letter-spacing="0.06em"');

  if (mobile) {
    const b1 = wrap(bio[0], 39);
    const b2 = wrap(bio[1], 41);
    let y = 76;
    const heading1 = text(18, y, 'Behind the builds', 21, c.ink, 'Bricolage Grotesque,sans-serif', 700);
    y += 18;
    const bqH = b1.length * 18.5 + 14;
    const quote =
      rect(18, y, 3, bqH, c.accent, 1.5) +
      b1.map((l, i) => text(30, y + 14 + i * 18.5, l, 12.6, c.ink, 'Onest,sans-serif', 500)).join('');
    y += bqH + 14;
    const p2 = b2.map((l, i) => text(18, y + i * 18.5, l, 12.4, c.text, 'Onest,sans-serif', 500)).join('');
    y += b2.length * 18.5 + 16;
    const div = etchedHr(18, w - 18, y, c);
    y += 28;

    let cy = y + 20;
    const capHeading = text(18, y, 'What I build', 21, c.ink, 'Bricolage Grotesque,sans-serif', 700);
    const caps = capabilities
      .map(([title, desc]) => {
        const lines = wrap(desc, 39);
        const boxH = 34 + lines.length * 16 + 10;
        const el =
          recessedWell(18, cy, 324, boxH, 6, c) +
          text(30, cy + 20, '»', 13, c.accent, 'Onest,sans-serif', 700) +
          text(44, cy + 20, title, 13, c.ink, 'Onest,sans-serif', 700) +
          lines.map((l, j) => text(44, cy + 37 + j * 16, l, 11.4, c.text, 'Onest,sans-serif', 500)).join('');
        cy += boxH + 10;
        return el;
      })
      .join('');

    const h = cy + 12;
    const art = `
      ${midnightDefs(uid, c, isDay)}
      <g clip-path="url(#${uid}-card)">
        ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
        ${topBar}
        ${heading1}${quote}${p2}${div}${capHeading}${caps}
      </g>
      ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
    `;
    return [art, h];
  }

  // Desktop 2-column split with vertical etched bevel divider
  const b1 = wrap(bio[0], 40);
  const b2 = wrap(bio[1], 42);
  const bqY = 98;
  const bqH = b1.length * 20 + 14;
  const p2Y = bqY + bqH + 20;

  let cy = 94;
  const caps = capabilities
    .map(([title, desc]) => {
      const lines = wrap(desc, 43);
      const boxH = 30 + lines.length * 15.5 + 8;
      const el =
        recessedWell(396, cy, 330, boxH, 6, c) +
        text(408, cy + 19, '»', 13, c.accent, 'Onest,sans-serif', 700) +
        text(422, cy + 19, title, 13, c.ink, 'Onest,sans-serif', 700) +
        lines.map((l, j) => text(422, cy + 35 + j * 15.5, l, 11.4, c.text, 'Onest,sans-serif', 500)).join('');
      cy += boxH + 9;
      return el;
    })
    .join('');

  const h = Math.max(396, cy + 16);
  const left =
    text(26, 78, 'Behind the builds', 22, c.ink, 'Bricolage Grotesque,sans-serif', 700) +
    rect(26, bqY, 3, bqH, c.accent, 1.5) +
    b1.map((l, i) => text(40, bqY + 15 + i * 20, l, 13.4, c.ink, 'Onest,sans-serif', 500)).join('') +
    b2.map((l, i) => text(26, p2Y + i * 20, l, 13.2, c.text, 'Onest,sans-serif', 500)).join('') +
    etchedHr(26, 352, h - 72, c) +
    recessedWell(26, h - 54, 272, 30, 5, c) +
    circle(42, h - 39, 3.6, '#93BD20') +
    text(54, h - 35, 'Bicol University Polangui · BSIT 4', 11.4, c.ink, 'Onest,sans-serif', 700);

  const right =
    text(396, 78, 'What I build', 22, c.ink, 'Bricolage Grotesque,sans-serif', 700) + caps;

  const art = `
    ${midnightDefs(uid, c, isDay)}
    <g clip-path="url(#${uid}-card)">
      ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
      ${topBar}
      ${left}
      ${etchedVr(374, 58, h - 20, c)}
      ${right}
    </g>
    ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
  `;
  return [art, h];
}

export function navButton(label, subtitle, c, theme, text, index) {
  const isDay = theme === 'day';
  const uid = `mnav-${index}`;
  const w = 176;
  const h = 56;
  const subSize = subtitle.length > 21 ? 8.8 : 9.8;
  const edgeColor = index === 0 ? c.accent : '#93BD20';

  return `
    ${midnightDefs(uid, c, isDay)}
    <g clip-path="url(#${uid}-card)">
      ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
      ${rect(0, 0, w, 6, `url(#${uid}-stripe)`)}
      ${rect(0, 6, 3, h - 6, edgeColor)}
      ${recessedWell(12, 16, 30, 30, 5, c)}
      ${logo(label, 17, 21, 20, { tint: c.ink, bg: c.well, accent: isDay ? '#4E7A12' : '#93BD20', coral: c.accent })}
      ${text(50, 29, label, 12.8, c.ink, 'Onest,sans-serif', 700)}
      ${text(50, 44, subtitle, subSize, c.muted, 'Onest,sans-serif', 500)}
    </g>
    ${rect(0.5, 0.5, w - 1, h - 1, 'none', 8, ` stroke="${c.line}" stroke-width="1"`)}
  `;
}

export function footer({ c, theme, mobile, closingData, text, wrap }) {
  const isDay = theme === 'day';
  const uid = mobile ? 'mftm' : 'mftd';
  const w = mobile ? 360 : 752;
  const headingLines = mobile ? ['Always learning,', 'always shipping.'] : [closingData.heading];
  const headingY = mobile ? 76 : 86;
  const bodyStartY = mobile ? 128 : 118;
  const bodyLines = wrap(closingData.body, mobile ? 38 : 66);
  const hrY = bodyStartY + bodyLines.length * (mobile ? 19 : 21) + 8;
  const btnW = mobile ? 268 : 292;
  const btnY = hrY + 20;
  const h = btnY + 62;

  const art = `
    ${midnightDefs(uid, c, isDay)}
    <g clip-path="url(#${uid}-card)">
      ${rect(0, 0, w, h, `url(#${uid}-panel)`)}
      ${toolbarChrome(w, 38, uid, c)}
      ${text(18, 23, '»', 13, c.accent, 'Onest,sans-serif', 700)}
      ${text(32, 23, 'CREDITS & NEXT STEPS', 10.2, c.ink, 'Onest,sans-serif', 700, 'start', 'letter-spacing="0.08em"')}
      ${headingLines
        .map((l, i) =>
          text(w / 2, headingY + i * 26, l, mobile ? 22 : 28, c.ink, 'Bricolage Grotesque,sans-serif', 700, 'middle'),
        )
        .join('')}
      ${bodyLines
        .map((l, i) =>
          text(w / 2, bodyStartY + i * (mobile ? 19 : 21), l, mobile ? 12.6 : 14, c.text, 'Onest,sans-serif', 500, 'middle'),
        )
        .join('')}
      ${etchedHr(mobile ? 32 : 120, w - (mobile ? 32 : 120), hrY, c)}
      ${greenButton(w / 2 - btnW / 2, btnY, btnW, 40, closingData.cta + ' ↗', uid, c, text, mobile ? 12.5 : 13.6)}
    </g>
    ${rect(0.5, 0.5, w - 1, h - 1, 'none', 10, ` stroke="${c.line}" stroke-width="1"`)}
  `;
  return [art, h];
}
