// Run `node scripts/build.mjs` to regenerate README.md, README-still.md, and all SVG variants.
// Run `node scripts/build.mjs --check` to detect drift without modifying files.

import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  bio,
  capabilities,
  closing as closingData,
  profile,
  projects,
  quickLinks,
  skills,
} from './content.mjs';
import { footer, hero, navButton, overview } from './midnight-deck.mjs';
import { activity, languages, toolkit } from './midnight-metrics.mjs';
import { releaseCard } from './midnight-releases.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');

export const PALETTES = {
  day: {
    canvas: '#ECEAE4',
    panelTop: '#FAF9F5',
    panel: '#F3F1EC',
    well: '#E8E5DD',
    chipBg: '#FFFFFF',
    barBg: '#DFDCD4',
    barStripe: '#D3CFC5',
    barTopLine: '#FFFFFF',
    barRail: '#C4C0B5',
    grooveDark: '#C9C5BA',
    grooveLight: '#FFFFFF',
    line: '#C7C3B8',
    ink: '#1D1D1B',
    text: '#363532',
    muted: '#57554F',
    accent: '#825800',
    btnTop: '#A4CF2E',
    btnBot: '#7CA614',
    btnBorder: '#5D910B',
    btnShadow: '#58780A',
    btnInk: '#111904',
  },
  night: {
    canvas: '#1C1C1C',
    panelTop: '#2A2A29',
    panel: '#212120',
    well: '#171716',
    chipBg: '#2A2A28',
    barBg: '#353535',
    barStripe: '#292929',
    barTopLine: '#494947',
    barRail: '#434343',
    grooveDark: '#111110',
    grooveLight: '#383836',
    line: '#3A3A38',
    ink: '#E8E8E8',
    text: '#F0E7D5',
    muted: '#ABA79E',
    accent: '#FFCC00',
    btnTop: '#A4CF2E',
    btnBot: '#7CA614',
    btnBorder: '#5D910B',
    btnShadow: '#121212',
    btnInk: '#111904',
  },
};

const FONT_CSS = (() => {
  const faces = [
    ['Bricolage Grotesque', 700, 'bricolage-700.woff2'],
    ['Onest', 500, 'onest-500.woff2'],
    ['Onest', 700, 'onest-700.woff2'],
  ].map(([family, weight, file]) => {
    const bytes = readFileSync(`${root}assets/fonts/${file}`).toString('base64');
    return `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};src:url(data:font/woff2;base64,${bytes}) format("woff2")}`;
  });
  return `<style>${faces.join('')}text{font-family:"Onest",sans-serif}</style>`;
})();

const stats = JSON.parse(readFileSync(`${root}scripts/stats.json`, 'utf8'));

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function wrap(copy, maxChars) {
  const lines = [''];
  for (const word of String(copy).split(/\s+/)) {
    const candidate = (lines.at(-1) + ' ' + word).trim();
    if (candidate.length <= maxChars || lines.at(-1) === '') {
      lines[lines.length - 1] = candidate;
    } else {
      lines.push(word);
    }
  }
  return lines;
}

function text(
  x,
  y,
  value,
  size,
  color,
  font = 'Onest,sans-serif',
  weight = 500,
  anchor = 'start',
  extra = '',
) {
  const extraAttr = extra ? ` ${extra}` : '';
  return `<text x="${x}" y="${y}" font-family='${font}' font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}"${extraAttr}>${esc(value)}</text>`;
}

function svgDoc(label, body, w, h, bg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
${FONT_CSS}
<rect width="${w}" height="${h}" rx="10" fill="${bg}"/>
${body}
</svg>
`;
}

function loadScreen(name) {
  const file = `${root}assets/screens/${name}.jpg`;
  if (!existsSync(file)) return '';
  return `data:image/jpeg;base64,${readFileSync(file).toString('base64')}`;
}

function emit(relPath, content) {
  const full = root + relPath;
  if (check) {
    assert(existsSync(full), `Missing generated file: ${relPath}`);
    const actual = readFileSync(full, 'utf8').replaceAll('\r\n', '\n');
    assert.equal(actual, content.replaceAll('\r\n', '\n'), `${relPath} is out of date`);
    return;
  }
  if (existsSync(full) && readFileSync(full, 'utf8').replaceAll('\r\n', '\n') === content.replaceAll('\r\n', '\n')) {
    return;
  }
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
}

const screens = {
  bulsa: loadScreen('bulsa'),
  pace: loadScreen('pace'),
  sidenote: loadScreen('sidenote'),
  surbanos: loadScreen('surbanos'),
};

const fullPanels = [
  [
    'hero',
    `${profile.name} (${profile.handle}) — ${profile.tagline}. ${profile.standing}. ${profile.locationReadable}.`,
    profile.githubUrl,
    (ctx) => hero({ ...ctx, profile }),
  ],
  [
    'overview',
    `Behind the builds. ${bio.join(' ')} What I build: ${capabilities.map(([t, d]) => `${t}: ${d}`).join(' ')}`,
    '',
    (ctx) => overview({ ...ctx, bio, capabilities }),
  ],
  [
    'toolkit',
    `Technical toolkit. ${skills.map(([cat, ...items]) => `${cat}: ${items.join(', ')}`).join('. ')}`,
    '',
    (ctx) => toolkit({ ...ctx, skills }),
  ],
  [
    'footer',
    `${closingData.heading} ${closingData.body} ${closingData.cta}.`,
    closingData.url,
    (ctx) => footer({ ...ctx, closingData }),
  ],
];

const pairCards = [
  ...projects.map((item) => [
    item.name,
    `${item.title} — ${item.summary} Stack: ${item.chips.join(', ')}. ${item.label}.`,
    item.url,
    (ctx) => releaseCard({ ...ctx, item: { ...item, screenUri: screens[item.name] || '' } }),
  ]),
  [
    'activity',
    `GitHub activity. Public repositories: ${stats.publicRepos}. Live Vercel apps: ${stats.liveApps}. Commits last year: ${stats.commitsLastYear}. Active repositories: ${stats.activeRepos}. Stars earned: ${stats.stars}.`,
    profile.reposUrl,
    (ctx) => activity({ ...ctx, stats }),
  ],
  [
    'languages',
    `Language breakdown. ${stats.languages.map((l) => `${l.name} ${l.percent.toFixed(2)}%`).join(' · ')}`,
    profile.reposUrl,
    (ctx) => languages({ ...ctx, stats }),
  ],
];

function pictureTag(key, alt, url, still, width, responsive) {
  const src = (theme, frozen, phone = false) =>
    `./assets/profile/${frozen ? 'still/' : ''}${theme}${phone ? '-mobile' : ''}/${key}.svg`;
  const phones = responsive ? [true, false] : [false];
  const frozenStates = still ? [true] : [true, false];
  let html = '<picture>';
  for (const phone of phones) {
    for (const frozen of frozenStates) {
      for (const theme of ['day', 'night']) {
        const conds = [
          phone && '(max-width: 767px)',
          frozen && !still && '(prefers-reduced-motion: reduce)',
          theme === 'day' && '(prefers-color-scheme: light)',
        ].filter(Boolean);
        if (conds.length > 0) {
          html += `<source media="${conds.join(' and ')}" srcset="${src(theme, frozen, phone)}">`;
        }
      }
    }
  }
  html += `<img src="${src('night', still)}" width="${width}" alt="${esc(alt)}"></picture>`;
  return url ? `<a href="${url}">${html}</a>` : html;
}

function buildReadme(still) {
  const fullByKey = new Map(fullPanels.map(([k, alt, url]) => [k, pictureTag(k, alt, url, still, '752', true)]));
  const pairByKey = new Map(pairCards.map(([k, alt, url]) => [k, pictureTag(k, alt, url, still, '370', false)]));
  const navs = quickLinks
    .map(([label, , url]) =>
      pictureTag(`nav-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, label, url, still, '176', false),
    )
    .join(' ');

  return (
    [
      '<!-- Generated by node scripts/build.mjs. Inspired by pages-themes/midnight. -->',
      `<p align="center">${fullByKey.get('hero')}</p>`,
      `<p align="center">${fullByKey.get('overview')}</p>`,
      `<p align="center">${navs}</p>`,
      `<p align="center">${pairByKey.get('bulsa')}&nbsp;&nbsp;${pairByKey.get('pace')}</p>`,
      `<p align="center">${pairByKey.get('sidenote')}&nbsp;&nbsp;${pairByKey.get('surbanos')}</p>`,
      `<p align="center">${pairByKey.get('marin')}</p>`,
      `<p align="center">${pairByKey.get('activity')}&nbsp;&nbsp;${pairByKey.get('languages')}</p>`,
      `<p align="center">${fullByKey.get('toolkit')}</p>`,
      `<p align="center">${fullByKey.get('footer')}</p>`,
    ].join('\n\n') + '\n'
  );
}

for (const [theme, c] of Object.entries(PALETTES)) {
  for (const still of [false, true]) {
    const folder = `${still ? 'still/' : ''}${theme}`;

    // Midnight quick-jump controls (176 x 56)
    quickLinks.forEach(([label, subtitle], idx) => {
      const key = `nav-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      const body = navButton(label, subtitle, c, theme, text, idx);
      emit(`assets/profile/${folder}/${key}.svg`, svgDoc(`${label} — ${subtitle}`, body, 176, 56, c.canvas));
    });

    // Full-span panels (752 desktop + 360 mobile)
    for (const [key, alt, , render] of fullPanels) {
      for (const mobile of [false, true]) {
        const w = mobile ? 360 : 752;
        const [body, h] = render({ c, theme, still, mobile, text, wrap });
        const target = `${folder}${mobile ? '-mobile' : ''}`;
        emit(`assets/profile/${target}/${key}.svg`, svgDoc(alt, body, w, h, c.canvas));
      }
    }

    // 2-up Bento cards (natively 370px)
    for (const [key, alt, , render] of pairCards) {
      const [body, h] = render({ c, theme, still, mobile: false, text, wrap });
      emit(`assets/profile/${folder}/${key}.svg`, svgDoc(alt, body, 370, h, c.canvas));
    }
  }
}

emit('README.md', buildReadme(false));
emit('README-still.md', buildReadme(true));

console.log(check ? 'Both profiles and all SVGs match their sources.' : 'Built both profiles.');
