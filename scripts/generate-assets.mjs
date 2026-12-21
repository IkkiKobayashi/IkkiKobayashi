import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(__dirname, '..', 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

const SANS = `'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif`;

const THEMES = {
  light: {
    canvas: '#F8F7F4',
    card: '#FFFFFF',
    cardAlt: '#F3F1EC',
    gridDot: '#DCD8CE',
    gridLine: '#ECE9E1',
    ink: '#18222D',
    inkSoft: '#334150',
    muted: '#52606D',
    line: '#DCD8CE',
    lineStrong: '#C5C0B4',
    accent: '#1D4E89',
    accentSoft: '#E8F0FA',
    accentMid: '#4A7AB5',
    accentStroke: '#B7CFE8',
    green: '#1B7A4A',
    greenSoft: '#E6F4EC',
    greenDot: '#20925A',
    ochre: '#A35A11',
    ochreSoft: '#FDF1E2',
    ochreDot: '#C4711C',
    noteBg: '#FFF1A8',
    noteInk: '#3D350C',
    noteChipBg: '#FDE0C2',
    noteChipInk: '#8A4300',
    teal: '#0F766E',
    tealSoft: '#DCF2EE',
    rose: '#9D2A5C',
    roseSoft: '#F6DCE7',
    laptopBody: '#2A3441',
    laptopScreen: '#15202E',
    laptopRim: '#4A586B',
    notebookTop: '#FFFDF8',
    notebookBottom: '#1D4E89',
    mugBody: '#FFFFFF',
    mugCoffee: '#5A3A28',
    shadow: '#18222D',
    shadowOpacity: '0.07',
  },
  dark: {
    canvas: '#0D1117',
    card: '#161B22',
    cardAlt: '#1C222B',
    gridDot: '#2B3340',
    gridLine: '#212731',
    ink: '#E6EDF3',
    inkSoft: '#C9D1D9',
    muted: '#8B949E',
    line: '#30363D',
    lineStrong: '#444C56',
    accent: '#58A6FF',
    accentSoft: '#152538',
    accentMid: '#3B7DD8',
    accentStroke: '#25446B',
    green: '#3FB950',
    greenSoft: '#142B1E',
    greenDot: '#3FB950',
    ochre: '#D29922',
    ochreSoft: '#2D2210',
    ochreDot: '#D29922',
    noteBg: '#463D14',
    noteInk: '#F5E7A1',
    noteChipBg: '#5C3A16',
    noteChipInk: '#FFD49E',
    teal: '#45C4B6',
    tealSoft: '#13312E',
    rose: '#E879A9',
    roseSoft: '#351829',
    laptopBody: '#2C3542',
    laptopScreen: '#0E1520',
    laptopRim: '#6B7B90',
    notebookTop: '#2D3542',
    notebookBottom: '#235694',
    mugBody: '#D6DEE8',
    mugCoffee: '#5E3B27',
    shadow: '#000000',
    shadowOpacity: '0.32',
  },
};

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function estimateTextWidth(text, fontSize, weight = 600) {
  let units = 0;
  for (const ch of String(text)) {
    if ('ilIjtf.,:;|!() '.includes(ch)) units += 0.3;
    else if ('r-/\'"'.includes(ch)) units += 0.38;
    else if ('mwMW@&'.includes(ch)) units += 0.84;
    else if (ch >= 'A' && ch <= 'Z') units += 0.66;
    else if (ch >= '0' && ch <= '9') units += 0.56;
    else units += 0.52;
  }
  const weightBoost = weight >= 700 ? 1.04 : 1.0;
  return Math.ceil(units * fontSize * weightBoost);
}

function regMark(cx, cy, color, size = 5) {
  return `<path d="M${cx - size} ${cy}H${cx + size}M${cx} ${cy - size}V${cy + size}" stroke="${color}" stroke-width="1.2" stroke-linecap="round"/>`;
}

function pill({ x, y, text, bg, fg, stroke, dotColor, fontSize = 11.5, height = 24, padX = 11, fontWeight = 600 }) {
  const textW = estimateTextWidth(text, fontSize, fontWeight);
  const dotSpace = dotColor ? 12 : 0;
  const w = Math.max(44, textW + padX * 2 + dotSpace);
  const strokeAttr = stroke ? ` stroke="${stroke}" stroke-width="1"` : '';
  const centerX = x + padX + dotSpace + textW / 2;
  const textY = y + height / 2 + fontSize * 0.35;
  const dot = dotColor
    ? `<circle cx="${x + padX + 3}" cy="${y + height / 2}" r="3.5" fill="${dotColor}"/>`
    : '';
  return {
    width: w,
    svg: `<g>
      <rect x="${x}" y="${y}" width="${w}" height="${height}" rx="${height / 2}" fill="${bg}"${strokeAttr}/>
      ${dot}
      <text x="${centerX.toFixed(1)}" y="${textY.toFixed(1)}" text-anchor="middle" font-family="${SANS}" font-size="${fontSize}" font-weight="${fontWeight}" fill="${fg}">${esc(text)}</text>
    </g>`,
  };
}

function chipRow(tags, startX, y, t, gap = 8) {
  let cx = startX;
  const out = [];
  for (const tag of tags) {
    const p = pill({
      x: cx,
      y,
      text: tag,
      bg: t.cardAlt,
      fg: t.inkSoft,
      stroke: t.line,
      fontSize: 11,
      height: 22,
      padX: 10,
    });
    out.push(p.svg);
    cx += p.width + gap;
  }
  return out.join('\n  ');
}

function heroSvg(mode, t) {
  const id = `hero-${mode}`;
  const statusPill = pill({
    x: 48,
    y: 252,
    text: 'Building individual projects',
    bg: t.ochreSoft,
    fg: t.ochre,
    stroke: t.ochreDot,
    dotColor: t.ochreDot,
    fontSize: 12,
    height: 30,
    padX: 12,
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 310" width="900" height="310" role="img" aria-label="Michael Justin Surbano — Aspiring IT professional and 4th year student at Bicol University Polangui">
  <defs>
    <clipPath id="${id}-clip">
      <rect x="1" y="1" width="898" height="308" rx="18"/>
    </clipPath>
    <pattern id="${id}-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1.05" fill="${t.gridDot}"/>
    </pattern>
    <pattern id="${id}-grid" x="0" y="0" width="96" height="96" patternUnits="userSpaceOnUse">
      <path d="M96 0H0V96" fill="none" stroke="${t.gridLine}" stroke-width="0.9"/>
    </pattern>
  </defs>

  <g clip-path="url(#${id}-clip)">
    <rect x="0" y="0" width="900" height="310" fill="${t.card}"/>
    <rect x="0" y="0" width="900" height="310" fill="url(#${id}-grid)"/>
    <rect x="0" y="0" width="900" height="310" fill="url(#${id}-dots)"/>

    <!-- Cobalt drafting top rule -->
    <rect x="0" y="0" width="900" height="5" fill="${t.accent}"/>

    <!-- Subtle soft blueprint halo behind desk illustration -->
    <circle cx="724" cy="164" r="118" fill="${t.accentSoft}" opacity="0.72"/>
    <circle cx="724" cy="164" r="118" fill="none" stroke="${t.accentStroke}" stroke-width="1" stroke-dasharray="4 5"/>

    <!-- Original vector drafting & study desk vignette (25+ shapes) -->
    <g transform="translate(592, 48)">
      <!-- Subtle drafting dimension ticks above illustration -->
      <line x1="20" y1="10" x2="244" y2="10" stroke="${t.lineStrong}" stroke-width="1"/>
      <line x1="20" y1="6" x2="20" y2="14" stroke="${t.lineStrong}" stroke-width="1"/>
      <line x1="244" y1="6" x2="244" y2="14" stroke="${t.lineStrong}" stroke-width="1"/>
      <text x="132" y="6" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="600" letter-spacing="1.2" fill="${t.muted}">WORKSPACE · 01</text>

      <!-- Ground shadow -->
      <ellipse cx="132" cy="204" rx="116" ry="11" fill="${t.shadow}" opacity="${t.shadowOpacity}"/>

      <!-- Drafting set square / triangle ruler behind laptop -->
      <g transform="rotate(-12 68 122)">
        <polygon points="18,162 18,46 112,162" fill="${t.accentSoft}" stroke="${t.accent}" stroke-width="1.5" stroke-linejoin="round" opacity="0.95"/>
        <polygon points="34,146 34,92 78,146" fill="${t.card}" stroke="${t.accentStroke}" stroke-width="1" stroke-linejoin="round"/>
        <line x1="18" y1="74" x2="26" y2="74" stroke="${t.accent}" stroke-width="1"/>
        <line x1="18" y1="90" x2="24" y2="90" stroke="${t.accent}" stroke-width="1"/>
        <line x1="18" y1="106" x2="26" y2="106" stroke="${t.accent}" stroke-width="1"/>
        <line x1="18" y1="122" x2="24" y2="122" stroke="${t.accent}" stroke-width="1"/>
        <line x1="18" y1="138" x2="26" y2="138" stroke="${t.accent}" stroke-width="1"/>
      </g>

      <!-- Stacked college notebooks (right side) -->
      <g transform="translate(158, 128)">
        <rect x="4" y="34" width="84" height="36" rx="5" fill="${t.notebookBottom}"/>
        <rect x="10" y="39" width="76" height="6" rx="2" fill="${t.card}" opacity="0.92"/>
        <rect x="10" y="47" width="76" height="4" rx="1.5" fill="${t.accentStroke}" opacity="0.85"/>
        <rect x="0" y="16" width="86" height="22" rx="4" fill="${t.notebookTop}" stroke="${t.lineStrong}" stroke-width="1.2"/>
        <line x1="10" y1="23" x2="62" y2="23" stroke="${t.lineStrong}" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="10" y1="30" x2="46" y2="30" stroke="${t.gridDot}" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Bookmark ribbon -->
        <path d="M68 16V44L73 40L78 44V16Z" fill="${t.ochreDot}"/>
      </g>

      <!-- Open laptop (center-left) -->
      <g transform="translate(26, 62)">
        <!-- Lid frame -->
        <rect x="14" y="0" width="154" height="106" rx="9" fill="${t.laptopBody}" stroke="${t.laptopRim}" stroke-width="1.4"/>
        <!-- Screen inset -->
        <rect x="22" y="8" width="138" height="90" rx="5" fill="${t.laptopScreen}"/>
        <!-- Subtle top bar inside editor -->
        <rect x="22" y="8" width="138" height="16" rx="5" fill="#1F2D3D"/>
        <rect x="22" y="19" width="138" height="5" fill="#1F2D3D"/>
        <circle cx="32" cy="16" r="2.2" fill="#58A6FF"/>
        <circle cx="40" cy="16" r="2.2" fill="#3FB950"/>
        <circle cx="48" cy="16" r="2.2" fill="#D29922"/>
        <!-- Sidebar strip -->
        <rect x="22" y="24" width="24" height="74" fill="#192534"/>
        <rect x="27" y="34" width="14" height="3.5" rx="1.75" fill="#4A7AB5"/>
        <rect x="27" y="43" width="11" height="3.5" rx="1.75" fill="#3E5066"/>
        <rect x="27" y="52" width="15" height="3.5" rx="1.75" fill="#3E5066"/>
        <rect x="27" y="61" width="10" height="3.5" rx="1.75" fill="#3E5066"/>
        <!-- Code lines -->
        <rect x="54" y="33" width="38" height="4.5" rx="2.25" fill="#58A6FF"/>
        <rect x="96" y="33" width="28" height="4.5" rx="2.25" fill="#7D93AE"/>
        <rect x="62" y="44" width="52" height="4.5" rx="2.25" fill="#3FB950"/>
        <rect x="118" y="44" width="22" height="4.5" rx="2.25" fill="#7D93AE"/>
        <rect x="62" y="55" width="34" height="4.5" rx="2.25" fill="#D29922"/>
        <rect x="100" y="55" width="44" height="4.5" rx="2.25" fill="#4A7AB5"/>
        <rect x="62" y="66" width="60" height="4.5" rx="2.25" fill="#C9D1D9" opacity="0.65"/>
        <rect x="54" y="77" width="26" height="4.5" rx="2.25" fill="#58A6FF"/>
        <rect x="84" y="77" width="3" height="8" rx="1" fill="#E6EDF3"/>
        <!-- Status bar -->
        <rect x="22" y="88" width="138" height="10" fill="#1D4E89"/>
        <rect x="28" y="91.5" width="28" height="3" rx="1.5" fill="#E8F0FA" opacity="0.85"/>
        <!-- Camera dot -->
        <circle cx="91" cy="4" r="1.4" fill="#7D93AE"/>
        <!-- Base deck -->
        <path d="M2 108H180L192 126C193 128 191.5 130 189 130H-7C-9.5 130 -11 128 -10 126Z" fill="${t.laptopBody}" stroke="${t.laptopRim}" stroke-width="1.2"/>
        <rect x="16" y="112" width="150" height="4" rx="2" fill="${t.laptopRim}" opacity="0.5"/>
        <rect x="68" y="119" width="46" height="6" rx="3" fill="#18222D" opacity="0.45"/>
        <!-- Front lip highlight -->
        <rect x="-2" y="127" width="186" height="2" rx="1" fill="${t.card}" opacity="0.35"/>
      </g>

      <!-- Ceramic mug sitting beside notebooks -->
      <g transform="translate(194, 78)">
        <!-- Calm static steam wisps -->
        <path d="M16 14C13 8 19 4 16 -2" fill="none" stroke="${t.lineStrong}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M27 16C24 10 30 6 27 0" fill="none" stroke="${t.lineStrong}" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Handle -->
        <path d="M39 28C49 28 49 48 39 48" fill="none" stroke="${t.lineStrong}" stroke-width="4" stroke-linecap="round"/>
        <!-- Cup body -->
        <rect x="5" y="20" width="34" height="38" rx="7" fill="${t.mugBody}" stroke="${t.lineStrong}" stroke-width="1.5"/>
        <!-- Subtle highlight stripe -->
        <rect x="10" y="27" width="4" height="24" rx="2" fill="${t.accentSoft}"/>
        <!-- Coffee rim -->
        <ellipse cx="22" cy="21" rx="15" ry="4" fill="${t.mugCoffee}" stroke="${t.lineStrong}" stroke-width="1.2"/>
        <!-- Tiny cobalt saucer band -->
        <rect x="5" y="45" width="34" height="5" fill="${t.accent}" opacity="0.9"/>
      </g>

      <!-- Caption under desk vignette -->
      <text x="132" y="226" text-anchor="middle" font-family="${SANS}" font-size="10.5" font-weight="600" fill="${t.muted}">Bicol University Polangui · 4th Year</text>
    </g>

    <!-- Corner registration marks -->
    ${regMark(22, 24, t.lineStrong, 5)}
    ${regMark(878, 24, t.lineStrong, 5)}
    ${regMark(22, 286, t.lineStrong, 5)}
    ${regMark(878, 286, t.lineStrong, 5)}

    <!-- Left column identity & copy -->
    <text x="48" y="56" font-family="${SANS}" font-size="11.5" font-weight="700" letter-spacing="1.4" fill="${t.muted}">POLANGUI, ALBAY · PHILIPPINES · UTC+8</text>
    <text x="48" y="106" font-family="${SANS}" font-size="38" font-weight="800" letter-spacing="-0.8" fill="${t.ink}">Michael Justin Surbano</text>
    <text x="48" y="133" font-family="${SANS}" font-size="15.5" font-weight="700" fill="${t.accent}">@IkkiKobayashi</text>

    <line x1="48" y1="149" x2="108" y2="149" stroke="${t.accent}" stroke-width="2.5" stroke-linecap="round"/>

    <text x="48" y="177" font-family="${SANS}" font-size="16.5" font-weight="500" fill="${t.ink}">Aspiring IT professional &amp; 4th year student at</text>
    <text x="48" y="199" font-family="${SANS}" font-size="16.5" font-weight="700" fill="${t.ink}">Bicol University Polangui.</text>

    <text x="48" y="226" font-family="${SANS}" font-size="14" font-weight="400" fill="${t.muted}">Currently in the midst of building practical full-stack web apps</text>
    <text x="48" y="244" font-family="${SANS}" font-size="14" font-weight="400" fill="${t.muted}">and AI-assisted tools as individual projects.</text>

    ${statusPill.svg}
  </g>

  <rect x="1" y="1" width="898" height="308" rx="18" fill="none" stroke="${t.line}" stroke-width="1.2"/>
</svg>
`;
}

function statusSvg(mode, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 164" width="900" height="164" role="img" aria-label="Current standing, individual projects status, and GitHub snapshot">
  <!-- Card 1: Current standing (320px) -->
  <g>
    <rect x="1" y="1" width="318" height="162" rx="16" fill="${t.card}" stroke="${t.line}" stroke-width="1.2"/>
    <rect x="1" y="1" width="5" height="162" rx="2.5" fill="${t.accent}"/>
    <text x="26" y="34" font-family="${SANS}" font-size="11" font-weight="700" letter-spacing="1.2" fill="${t.muted}">CURRENT STANDING</text>
    <text x="26" y="68" font-family="${SANS}" font-size="24" font-weight="800" letter-spacing="-0.4" fill="${t.ink}">4th Year Student</text>
    <text x="26" y="92" font-family="${SANS}" font-size="14.5" font-weight="700" fill="${t.accent}">Bicol University Polangui</text>
    <text x="26" y="120" font-family="${SANS}" font-size="13" fill="${t.muted}">Aspiring IT professional focusing on</text>
    <text x="26" y="139" font-family="${SANS}" font-size="13" fill="${t.muted}">full-stack &amp; AI-assisted systems.</text>
  </g>

  <!-- Card 2: In progress (360px) -->
  <g>
    <rect x="340" y="1" width="358" height="162" rx="16" fill="${t.card}" stroke="${t.line}" stroke-width="1.2"/>
    <text x="364" y="34" font-family="${SANS}" font-size="11" font-weight="700" letter-spacing="1.2" fill="${t.muted}">CURRENT FOCUS</text>
    <circle cx="674" cy="30" r="4" fill="${t.ochreDot}"/>
    <text x="364" y="68" font-family="${SANS}" font-size="24" font-weight="800" letter-spacing="-0.4" fill="${t.ink}">Individual projects</text>
    <text x="364" y="98" font-family="${SANS}" font-size="13" fill="${t.muted}">Actively designing, coding, and testing</text>
    <text x="364" y="117" font-family="${SANS}" font-size="13" fill="${t.muted}">standalone web apps from scratch—keeping</text>
    <text x="364" y="136" font-family="${SANS}" font-size="13" fill="${t.muted}">interfaces clear and demos runnable locally.</text>
  </g>

  <!-- Card 3: GitHub snapshot (180px) -->
  <g>
    <rect x="719" y="1" width="180" height="162" rx="16" fill="${t.card}" stroke="${t.line}" stroke-width="1.2"/>
    <text x="741" y="34" font-family="${SANS}" font-size="11" font-weight="700" letter-spacing="1.2" fill="${t.muted}">GITHUB SNAPSHOT</text>
    <text x="741" y="92" font-family="${SANS}" font-size="48" font-weight="800" letter-spacing="-1" fill="${t.accent}">6</text>
    <text x="778" y="80" font-family="${SANS}" font-size="12.5" font-weight="600" fill="${t.inkSoft}">public</text>
    <text x="778" y="94" font-family="${SANS}" font-size="12.5" font-weight="600" fill="${t.inkSoft}">repos</text>
    <line x1="741" y1="110" x2="877" y2="110" stroke="${t.line}" stroke-width="1"/>
    <text x="741" y="130" font-family="${SANS}" font-size="12" font-weight="600" fill="${t.green}">● 2 featured shipped</text>
    <text x="741" y="148" font-family="${SANS}" font-size="12" font-weight="600" fill="${t.ochre}">● 1 local in progress</text>
  </g>
</svg>
`;
}

function projectCardShell({ title, statusText, statusTone, linkArrow, desc1, desc2, wireframeSvg, tags, footerNote, dashed }, t) {
  const badgeBg = statusTone === 'green' ? t.greenSoft : t.ochreSoft;
  const badgeFg = statusTone === 'green' ? t.green : t.ochre;
  const badgeDot = statusTone === 'green' ? t.greenDot : t.ochreDot;
  const p = pill({
    x: 0,
    y: 22,
    text: statusText,
    bg: badgeBg,
    fg: badgeFg,
    dotColor: badgeDot,
    fontSize: 11,
    height: 24,
    padX: 10,
  });
  const badgeX = (linkArrow ? 394 : 416) - p.width;
  const badgeGroup = `<g transform="translate(${badgeX}, 0)">${p.svg}</g>`;

  const dashAttr = dashed ? ` stroke-dasharray="6 5" stroke="${t.lineStrong}"` : ` stroke="${t.line}"`;
  const bottom = tags
    ? chipRow(tags, 24, 188, t, 8)
    : `<text x="24" y="203" font-family="${SANS}" font-size="12" font-weight="600" fill="${t.muted}">${esc(footerNote)}</text>`;
  const arrow = linkArrow
    ? `<text x="415" y="39" text-anchor="end" font-family="${SANS}" font-size="16" font-weight="700" fill="${t.accent}">↗</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 228" width="440" height="228" role="img" aria-label="${esc(title)} — ${esc(statusText)}">
  <rect x="1" y="1" width="438" height="226" rx="16" fill="${t.card}"${dashAttr} stroke-width="1.2"/>
  <text x="24" y="40" font-family="${SANS}" font-size="20" font-weight="800" letter-spacing="-0.3" fill="${t.ink}">${esc(title)}</text>
  ${badgeGroup}
  ${arrow}

  <text x="24" y="65" font-family="${SANS}" font-size="12.8" fill="${t.muted}">${esc(desc1)}</text>
  <text x="24" y="83" font-family="${SANS}" font-size="12.8" fill="${t.muted}">${esc(desc2)}</text>

  <!-- Mini static UI wireframe -->
  <g transform="translate(24, 98)">
    ${wireframeSvg}
  </g>

  ${bottom}
</svg>
`;
}

function projectFocusPulse(t) {
  const wireframeSvg = `
    <rect x="0" y="0" width="392" height="76" rx="10" fill="${t.cardAlt}" stroke="${t.line}" stroke-width="1"/>
    <!-- Left: energy selector pills + task rows -->
    <rect x="14" y="12" width="48" height="19" rx="9.5" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
    <text x="38" y="25" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="600" fill="${t.muted}">Low</text>
    <rect x="68" y="12" width="52" height="19" rx="9.5" fill="${t.teal}"/>
    <text x="94" y="25" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#FFFFFF">Med</text>
    <rect x="126" y="12" width="48" height="19" rx="9.5" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
    <text x="150" y="25" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="600" fill="${t.muted}">High</text>

    <!-- Task bar 1 -->
    <rect x="14" y="40" width="234" height="12" rx="4" fill="${t.card}" stroke="${t.line}" stroke-width="0.9"/>
    <circle cx="22" cy="46" r="3" fill="${t.greenDot}"/>
    <rect x="30" y="44" width="118" height="4" rx="2" fill="${t.inkSoft}" opacity="0.55"/>
    <rect x="210" y="44" width="30" height="4" rx="2" fill="${t.tealSoft}"/>

    <!-- Task bar 2 -->
    <rect x="14" y="56" width="234" height="12" rx="4" fill="${t.card}" stroke="${t.line}" stroke-width="0.9"/>
    <circle cx="22" cy="62" r="3" fill="${t.teal}"/>
    <rect x="30" y="60" width="152" height="4" rx="2" fill="${t.muted}" opacity="0.55"/>
    <rect x="210" y="60" width="30" height="4" rx="2" fill="${t.tealSoft}"/>

    <!-- Right: circular countdown ring -->
    <line x1="268" y1="12" x2="268" y2="64" stroke="${t.line}" stroke-width="1"/>
    <circle cx="330" cy="38" r="24" fill="${t.card}" stroke="${t.tealSoft}" stroke-width="5"/>
    <path d="M330 14 A24 24 0 1 1 307 44" fill="none" stroke="${t.teal}" stroke-width="5" stroke-linecap="round"/>
    <text x="330" y="42" text-anchor="middle" font-family="${SANS}" font-size="11" font-weight="800" fill="${t.ink}">25:00</text>
  `;

  return projectCardShell(
    {
      title: 'FocusPulse',
      statusText: 'Shipped',
      statusTone: 'green',
      linkArrow: true,
      desc1: 'Energy-matched AI task breakdown with an 8h adjustable',
      desc2: 'timer, daily streak tracking, and username/password auth.',
      wireframeSvg,
      tags: ['React', 'TypeScript', 'Express', 'SQLite'],
      dashed: false,
    },
    t
  );
}

function projectSideNote(t) {
  const wireframeSvg = `
    <rect x="0" y="0" width="392" height="76" rx="10" fill="${t.cardAlt}" stroke="${t.line}" stroke-width="1"/>
    <!-- Left column: document clause -->
    <rect x="12" y="10" width="178" height="56" rx="7" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
    <rect x="22" y="19" width="70" height="5" rx="2.5" fill="${t.inkSoft}" opacity="0.7"/>
    <rect x="22" y="30" width="154" height="4" rx="2" fill="${t.muted}" opacity="0.4"/>
    <rect x="22" y="38" width="142" height="4" rx="2" fill="${t.noteBg}"/>
    <rect x="22" y="46" width="128" height="4" rx="2" fill="${t.muted}" opacity="0.4"/>
    <rect x="22" y="54" width="90" height="4" rx="2" fill="${t.muted}" opacity="0.3"/>

    <!-- Arrow connector -->
    <path d="M196 38H206M203 35L206 38L203 41" fill="none" stroke="${t.accent}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Right column: highlighter margin note -->
    <rect x="212" y="10" width="168" height="56" rx="7" fill="${t.noteBg}"/>
    <rect x="222" y="18" width="54" height="14" rx="7" fill="${t.noteChipBg}"/>
    <text x="249" y="28.5" text-anchor="middle" font-family="${SANS}" font-size="8.5" font-weight="700" fill="${t.noteChipInk}">Medium</text>
    <rect x="222" y="39" width="146" height="4.5" rx="2.25" fill="${t.noteInk}" opacity="0.7"/>
    <rect x="222" y="48" width="124" height="4.5" rx="2.25" fill="${t.noteInk}" opacity="0.5"/>
    <rect x="222" y="57" width="84" height="4" rx="2" fill="${t.noteInk}" opacity="0.38"/>
  `;

  return projectCardShell(
    {
      title: 'SideNote',
      statusText: 'Shipped',
      statusTone: 'green',
      linkArrow: true,
      desc1: 'Document reader that pairs fine-print clauses with plain-',
      desc2: 'language notes, risk labels, and questions before signing.',
      wireframeSvg,
      tags: ['Node.js', 'Express', 'HTML / CSS', 'JavaScript'],
      dashed: false,
    },
    t
  );
}

function projectSnapBrief(t) {
  const wireframeSvg = `
    <rect x="0" y="0" width="392" height="76" rx="10" fill="${t.cardAlt}" stroke="${t.line}" stroke-width="1"/>
    <!-- 3 synced tabs -->
    <rect x="14" y="10" width="60" height="18" rx="9" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
    <text x="44" y="22.5" text-anchor="middle" font-family="${SANS}" font-size="9" font-weight="600" fill="${t.muted}">TL;DR</text>
    <rect x="80" y="10" width="68" height="18" rx="9" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
    <text x="114" y="22.5" text-anchor="middle" font-family="${SANS}" font-size="9" font-weight="600" fill="${t.muted}">Checklist</text>
    <rect x="154" y="10" width="60" height="18" rx="9" fill="${t.rose}"/>
    <text x="184" y="22.5" text-anchor="middle" font-family="${SANS}" font-size="9" font-weight="700" fill="#FFFFFF">Cards</text>

    <!-- Stacked flip-card silhouette -->
    <rect x="26" y="34" width="340" height="32" rx="7" fill="${t.roseSoft}" transform="rotate(1 196 50)"/>
    <rect x="16" y="34" width="360" height="34" rx="7" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
    <text x="30" y="48" font-family="${SANS}" font-size="8.5" font-weight="700" fill="${t.rose}">PROMPT · FLIP</text>
    <rect x="30" y="54" width="210" height="5" rx="2.5" fill="${t.inkSoft}" opacity="0.65"/>
    <!-- Flip icon arc -->
    <path d="M352 46 A6 6 0 1 1 346 53" fill="none" stroke="${t.muted}" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M352 43V47H348" fill="none" stroke="${t.muted}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  return projectCardShell(
    {
      title: 'SnapBrief',
      statusText: 'In progress',
      statusTone: 'ochre',
      linkArrow: false,
      desc1: 'Local build turning lecture or meeting notes into a summary,',
      desc2: 'action checklist with @owner cues, and flip flashcards.',
      wireframeSvg,
      tags: ['Next.js', 'TypeScript', 'Tailwind', 'SQLite'],
      dashed: false,
    },
    t
  );
}

function projectNext(t) {
  const wireframeSvg = `
    <rect x="0" y="0" width="392" height="76" rx="10" fill="${t.cardAlt}" stroke="${t.line}" stroke-width="1" stroke-dasharray="4 4"/>
    <!-- Blueprint wireframe boxes -->
    <rect x="18" y="14" width="84" height="48" rx="6" fill="none" stroke="${t.accentStroke}" stroke-width="1.3"/>
    <line x1="26" y1="24" x2="72" y2="24" stroke="${t.accentStroke}" stroke-width="2" stroke-linecap="round"/>
    <line x1="26" y1="33" x2="88" y2="33" stroke="${t.lineStrong}" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="26" y1="42" x2="64" y2="42" stroke="${t.lineStrong}" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="26" y1="51" x2="80" y2="51" stroke="${t.lineStrong}" stroke-width="1.5" stroke-linecap="round"/>

    <rect x="114" y="14" width="260" height="48" rx="6" fill="none" stroke="${t.accentStroke}" stroke-width="1.3" stroke-dasharray="3 3"/>
    <text x="244" y="36" text-anchor="middle" font-family="${SANS}" font-size="11.5" font-weight="700" fill="${t.inkSoft}">Next build · planning &amp; prototyping</text>
    <text x="244" y="52" text-anchor="middle" font-family="${SANS}" font-size="10.5" fill="${t.muted}">Refining architecture, auth, tests, and AI workflows</text>
  `;

  return projectCardShell(
    {
      title: 'More individual builds',
      statusText: 'On the bench',
      statusTone: 'ochre',
      linkArrow: false,
      desc1: 'Adding new standalone full-stack and AI-assisted projects',
      desc2: 'regularly while finishing my 4th year at BU Polangui.',
      wireframeSvg,
      footerNote: 'Regular updates via Git & GitHub',
      dashed: true,
    },
    t
  );
}

function stackSvg(mode, t) {
  const col1 = chipRow(['TypeScript', 'React', 'Next.js'], 30, 82, t, 7);
  const col1b = chipRow(['Tailwind CSS', 'HTML & CSS'], 30, 110, t, 7);
  const col2 = chipRow(['Node.js', 'Express', 'C# (.NET)'], 330, 82, t, 7);
  const col2b = chipRow(['SQLite', 'REST APIs'], 330, 110, t, 7);
  const col3 = chipRow(['Git & GitHub', 'Vitest', 'Docker'], 630, 82, t, 7);
  const col3b = chipRow(['GitHub Actions', 'Gemini / OpenAI'], 630, 110, t, 7);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 184" width="900" height="184" role="img" aria-label="Technical toolkit: Interface, Server and data, Workflow and AI">
  <rect x="1" y="1" width="898" height="182" rx="16" fill="${t.card}" stroke="${t.line}" stroke-width="1.2"/>

  <!-- Column 1: Interface -->
  <text x="30" y="34" font-family="${SANS}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${t.accent}">INTERFACE</text>
  <text x="30" y="60" font-family="${SANS}" font-size="18" font-weight="800" fill="${t.ink}">Frontend &amp; UI</text>
  ${col1}
  ${col1b}

  <!-- Divider 1 -->
  <line x1="300" y1="22" x2="300" y2="134" stroke="${t.line}" stroke-width="1"/>

  <!-- Column 2: Server & Data -->
  <text x="330" y="34" font-family="${SANS}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${t.accent}">SERVER &amp; DATA</text>
  <text x="330" y="60" font-family="${SANS}" font-size="18" font-weight="800" fill="${t.ink}">Backend &amp; storage</text>
  ${col2}
  ${col2b}

  <!-- Divider 2 -->
  <line x1="600" y1="22" x2="600" y2="134" stroke="${t.line}" stroke-width="1"/>

  <!-- Column 3: Workflow & AI -->
  <text x="630" y="34" font-family="${SANS}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${t.accent}">WORKFLOW &amp; AI</text>
  <text x="630" y="60" font-family="${SANS}" font-size="18" font-weight="800" fill="${t.ink}">Tooling &amp; AI</text>
  ${col3}
  ${col3b}

  <!-- Bottom note strip -->
  <line x1="24" y1="146" x2="876" y2="146" stroke="${t.line}" stroke-width="1"/>
  <text x="30" y="168" font-family="${SANS}" font-size="12" fill="${t.muted}">Every AI-assisted app includes a zero-key local fallback so anyone cloning the repo can test it right away.</text>
</svg>
`;
}

for (const mode of ['light', 'dark']) {
  const t = THEMES[mode];
  const outputs = [
    [`hero-${mode}.svg`, heroSvg(mode, t)],
    [`status-${mode}.svg`, statusSvg(mode, t)],
    [`project-focuspulse-${mode}.svg`, projectFocusPulse(t)],
    [`project-sidenote-${mode}.svg`, projectSideNote(t)],
    [`project-snapbrief-${mode}.svg`, projectSnapBrief(t)],
    [`project-next-${mode}.svg`, projectNext(t)],
    [`stack-${mode}.svg`, stackSvg(mode, t)],
  ];
  for (const [name, content] of outputs) {
    const outPath = path.join(assetsDir, name);
    fs.writeFileSync(outPath, content, 'utf8');
  }
}

console.log(`Generated ${fs.readdirSync(assetsDir).filter((f) => f.endsWith('.svg')).length} SVG files in ${assetsDir}`);
