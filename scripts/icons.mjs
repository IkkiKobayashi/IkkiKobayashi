// Recognizable 24x24 vector glyphs with theme-aware tints for dark/light surfaces.

const GLYPHS = {
  JavaScript: `
    <rect x="2" y="2" width="20" height="20" rx="3" fill="#E8C236"/>
    <path d="M12.2 17.5c.3.5.7.9 1.5.9.7 0 1.2-.3 1.2-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.8 0-1.4 1.1-2.5 2.7-2.5 1.2 0 2 .4 2.6 1.5l-1.4.9c-.3-.6-.6-.8-1.2-.8s-.9.3-.9.8c0 .5.3.8 1.2 1.1l.5.2c1.6.7 2.5 1.4 2.5 3 0 1.7-1.3 2.6-3.1 2.6-1.7 0-2.8-.8-3.3-1.9l1.5-.9zm-6.1.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.5h1.9v6.6c0 2-1.2 2.9-2.9 2.9-1.5 0-2.4-.8-2.9-1.8l1.7-.9z" fill="#18221D"/>
  `,
  TypeScript: `
    <rect x="2" y="2" width="20" height="20" rx="3" fill="#2E77BB"/>
    <path d="M5.5 11.4h6.2v1.6H9.6v6.5H7.7V13H5.5v-1.6zm7.7 6.2c.4.4 1 .7 1.8.7.8 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.4-1.1-1.5-.5-2.6-1.2-2.6-2.7 0-1.5 1.2-2.5 3-2.5 1.1 0 2 .3 2.7.9l-.9 1.4c-.5-.4-1.1-.7-1.8-.7s-1.1.3-1.1.7c0 .5.4.7 1.4 1.1 1.6.6 2.6 1.2 2.6 2.8 0 1.6-1.2 2.6-3.2 2.6-1.3 0-2.4-.4-3.1-1.1l.9-1.3z" fill="#FFFFFF"/>
  `,
  HTML5: `
    <path d="M3.5 2.5h17l-1.5 17-7 2-7-2L3.5 2.5z" fill="#D95338"/>
    <path d="M12 4.1v15.8l5.6-1.6 1.2-14.2H12z" fill="#EA6B4F"/>
    <path d="M7.2 7.2h9.6l-.3 2.4H9.6l.2 2.4h6.4l-.6 5.3L12 18.4l-3.6-1.1-.2-2.7h2.2l.1 1.2 1.5.4 1.5-.4.2-2H7.6L7.2 7.2z" fill="#FFFFFF"/>
  `,
  CSS3: `
    <path d="M3.5 2.5h17l-1.5 17-7 2-7-2L3.5 2.5z" fill="#2A5CD6"/>
    <path d="M12 4.1v15.8l5.6-1.6 1.2-14.2H12z" fill="#3B72EB"/>
    <path d="M7 7.2h10l-.3 2.4H9.3l.2 2.2h6.8l-.6 5.5-3.7 1.1-3.6-1.1-.2-2.5h2.2l.1 1.1 1.5.4 1.5-.4.2-2.1H7.4L7 7.2z" fill="#FFFFFF"/>
  `,
  'C#': `
    <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#783F8E"/>
    <path d="M12 6.5a5.5 5.5 0 1 0 4.5 8.6l-2-1.2a3.1 3.1 0 1 1-.1-3.9l2-1.2A5.5 5.5 0 0 0 12 6.5z" fill="#FFFFFF"/>
    <path d="M16.1 10.6h.8l-.2 1h.9l-.1.7h-.9l-.2 1h-.8l.2-1h-.8l-.2 1H14l.2-1h-.8l.1-.7h.8l.2-1h.8l-.2 1h.8l.2-1z" fill="#E3CCE9"/>
  `,
  SQL: `
    <ellipse cx="12" cy="6.2" rx="7.2" ry="3" fill="#2B7F78"/>
    <path d="M4.8 6.2v11.4c0 1.7 3.2 3 7.2 3s7.2-1.3 7.2-3V6.2" fill="#1E5D58"/>
    <ellipse cx="12" cy="6.2" rx="7.2" ry="3" fill="#4FA39B"/>
    <path d="M4.8 10.2c0 1.7 3.2 3 7.2 3s7.2-1.3 7.2-3M4.8 14c0 1.7 3.2 3 7.2 3s7.2-1.3 7.2-3" fill="none" stroke="#BCE6E2" stroke-width="1.4"/>
  `,
  React: `
    <circle cx="12" cy="12" r="2.1" fill="#27A6C7"/>
    <ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="#27A6C7" stroke-width="1.5"/>
    <ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="#27A6C7" stroke-width="1.5" transform="rotate(60 12 12)"/>
    <ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="#27A6C7" stroke-width="1.5" transform="rotate(120 12 12)"/>
  `,
  'Tailwind CSS': `
    <path d="M12 6.2c-2.9 0-4.7 1.5-5.4 4.4 1.1-1.5 2.4-2 3.8-1.6.8.2 1.4.8 2 1.5 1 1 2.2 2.2 4.8 2.2 2.9 0 4.7-1.5 5.4-4.4-1.1 1.5-2.4 2-3.8 1.6-.8-.2-1.4-.8-2-1.5-1-1-2.2-2.2-4.8-2.2zM6.6 12.8c-2.9 0-4.7 1.5-5.4 4.4 1.1-1.5 2.4-2 3.8-1.6.8.2 1.4.8 2 1.5 1 1 2.2 2.2 4.8 2.2 2.9 0 4.7-1.5 5.4-4.4-1.1 1.5-2.4 2-3.8 1.6-.8-.2-1.4-.8-2-1.5-1-1-2.2-2.2-4.8-2.2z" fill="#06B6D4"/>
  `,
  Bootstrap: `
    <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="#7851B0"/>
    <path d="M8.6 7.4h4.2c1.8 0 3 .9 3 2.4 0 1.1-.7 1.8-1.7 2 1.3.2 2.2 1 2.2 2.3 0 1.7-1.3 2.7-3.4 2.7H8.6V7.4zm2.1 1.6v2.1h1.7c.9 0 1.4-.4 1.4-1.1 0-.6-.5-1-1.4-1h-1.7zm0 3.7v2.4h2c1 0 1.5-.4 1.5-1.2 0-.8-.5-1.2-1.6-1.2h-1.9z" fill="#FFFFFF"/>
  `,
  Vite: `
    <path d="M20.5 4.8L12.5 19.6c-.3.5-1 .5-1.2 0L3.5 4.8c-.3-.5.1-1.1.7-1l7.8 1.4 7.8-1.4c.6-.1 1 .5.7 1z" fill="#646CFF"/>
    <path d="M15.4 3.4L9.8 14.3l2.6-.7-1 4.4 5.7-8.4-2.8.8 1.1-7z" fill="#FFD62E"/>
  `,
  'Node.js': `
    <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="#468A3E"/>
    <path d="M9.6 8.5v5.6c0 1.2-.6 1.7-1.6 1.7-.6 0-1-.2-1.3-.5l.6-1.2c.2.2.4.3.6.3.3 0 .5-.2.5-.6V8.5h1.2zm5.6 5.4c0 1.4-1 2.1-2.5 2.1-1.1 0-2-.4-2.5-1.1l.9-.9c.4.4.9.7 1.6.7.6 0 1-.2 1-.7 0-.4-.3-.6-1.2-.9-1.2-.4-2-.9-2-2.1 0-1.3 1-2.1 2.4-2.1.9 0 1.7.3 2.2.8l-.8.9c-.4-.3-.9-.5-1.4-.5-.6 0-.9.2-.9.6 0 .4.3.6 1.2.9 1.2.4 2 .9 2 2.3z" fill="#FFFFFF"/>
  `,
  Express: `
    <rect x="2" y="2" width="20" height="20" rx="5" fill="__TINT__"/>
    <text x="12" y="15.8" text-anchor="middle" font-family="Onest,sans-serif" font-size="10.5" font-weight="700" fill="__BG__">Ex</text>
  `,
  SQLite: `
    <rect x="3" y="3" width="18" height="18" rx="4" fill="#1D5F8A"/>
    <path d="M16.8 6.5c-2.6 1.1-5.7 4.2-6.8 8.3l-1.5-.8 1.1 2.9 2.9-1.1-1.1-.8c1-2.5 2.9-5 5.4-6.4l1-2.1z" fill="#C7E6FA"/>
    <path d="M6.4 17.6h11.2" stroke="#6FB4DE" stroke-width="1.4" stroke-linecap="round"/>
  `,
  Supabase: `
    <path d="M13.6 2.3L4.4 13.7c-.5.6-.1 1.5.7 1.5h6.1l-.8 6.5c-.1.9 1 1.4 1.6.7l9.2-11.4c.5-.6.1-1.5-.7-1.5h-6.1l.8-6.5c.1-.9-1-1.4-1.6-.7z" fill="#3ECF8E"/>
    <path d="M13.6 2.3l-.9 7.2h7.8c.8 0 1.2.9.7 1.5L12 22.4l.8-7.2H5.1c-.8 0-1.2-.9-.7-1.5L13.6 2.3z" fill="#1F9D68" fill-opacity="0.32"/>
  `,
  PostgreSQL: `
    <path d="M16.2 4.1c-1.8-.9-3.9-.6-5.2.5-.9-.4-2.1-.6-3.3-.3C5.3 4.9 3.6 6.9 3.8 9.6c.2 2.4 1.3 4.5 2.7 5.7.2 1.2.1 2.4-.2 3.3-.2.7.5 1.3 1.2 1l1.7-.7c.9.4 1.9.6 2.9.5.4 1.2 1.2 2.2 2.4 2.4 1 .2 1.9-.3 2.1-1.2.1-.7-.2-1.4-.7-1.8 1.9-1.2 3.4-3.7 3.8-6.8.5-3.4-.8-6.5-3.5-7.9z" fill="#336791"/>
    <path d="M11 4.6c1.5-.8 3.6-.8 5.2 0 1.9 1 2.9 3.3 2.5 5.9-.3 2.1-1.3 4-2.7 5-.4.3-.7.8-.6 1.3l-.1.6c-.1.4-.6.6-1 .4-.8-.3-1.2-1.1-1.1-2l.3-2.5" fill="none" stroke="#DCE9F5" stroke-width="1.25" stroke-linecap="round"/>
    <path d="M9.6 13.7c-.2 1.6.1 3.3.9 4.5M12.6 13.9c-.4 1.5-.9 2.6-1.7 3.6" fill="none" stroke="#DCE9F5" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="9.2" cy="9.2" r="1.05" fill="#DCE9F5"/>
    <circle cx="14.2" cy="9.2" r="1.05" fill="#DCE9F5"/>
    <path d="M8.1 13.8c-1.1.4-2.2.3-3-.2" fill="none" stroke="#DCE9F5" stroke-width="1.2" stroke-linecap="round"/>
  `,
  MongoDB: `
    <path d="M12 2.4c-1.4 2.4-4.7 5.8-4.7 10.6 0 3.7 2.2 6.6 4.1 7.9l.6 1.5.6-1.5c1.9-1.3 4.1-4.2 4.1-7.9 0-4.8-3.3-8.2-4.7-10.6z" fill="#439945"/>
    <path d="M12 4v17.4" stroke="#B7E4B7" stroke-width="1.2"/>
  `,
  'Vercel AI SDK': `
    <path d="M12 4L20.5 19H3.5L12 4z" fill="__TINT__"/>
    <circle cx="12" cy="14" r="2.2" fill="#F07167"/>
  `,
  Claude: `
    <path d="M12 3.2l1.6 5.4 4.8-3.1-2.7 5 5.5 1.5-5.5 1.5 2.7 5-4.8-3.1L12 20.8l-1.6-5.4-4.8 3.1 2.7-5L2.8 12l5.5-1.5-2.7-5 4.8 3.1L12 3.2z" fill="#DC7656"/>
  `,
  Gemini: `
    <path d="M12 2.6c1 5.1 4.3 8.4 9.4 9.4-5.1 1-8.4 4.3-9.4 9.4-1-5.1-4.3-8.4-9.4-9.4 5.1-1 8.4-4.3 9.4-9.4z" fill="#4A89F3"/>
  `,
  'Meta API': `
    <path d="M3.5 13.8c0-3.2 1.7-5.8 3.8-5.8 1.9 0 3.3 2 4.7 4.2 1.4-2.2 2.8-4.2 4.7-4.2 2.1 0 3.8 2.6 3.8 5.8 0 2.5-1.2 4.2-2.8 4.2-1.8 0-3-1.4-4.3-3.6L12 12.1l-1.4 2.3C9.3 16.6 8.1 18 6.3 18c-1.6 0-2.8-1.7-2.8-4.2z" fill="none" stroke="#1877F2" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  Git: `
    <path d="M12 2.3l9.7 9.7-9.7 9.7L2.3 12 12 2.3z" fill="#E85338"/>
    <path d="M9.6 7.5l5.1 5.1M12 9.9v5.2" stroke="#FFFFFF" stroke-width="1.6"/>
    <circle cx="9.6" cy="7.5" r="1.4" fill="#FFFFFF"/>
    <circle cx="14.7" cy="12.6" r="1.4" fill="#FFFFFF"/>
    <circle cx="12" cy="15.3" r="1.4" fill="#FFFFFF"/>
  `,
  GitHub: `
    <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.2-1.2-3.2-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.7-2.2 4.6-4.4 4.8.3.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z" fill="__TINT__"/>
  `,
  Vercel: `
    <path d="M12 4.2L21 19.8H3L12 4.2z" fill="__TINT__"/>
  `,
  'VS Code': `
    <path d="M17.8 3.2L8.4 11.7 4.7 8.8 3 9.7v4.6l1.7.9 3.7-2.9 9.4 8.5 3.2-1.5V4.7l-3.2-1.5zM17.5 8v8L12.1 12l5.4-4z" fill="#0B84D8"/>
  `,
  npm: `
    <rect x="2.5" y="6.5" width="19" height="11" rx="1.8" fill="#CB3837"/>
    <path d="M5.5 9.5h3v5h-1v-4h-1v4h-1v-5zm4 0h3v4h-1.5v1.5H9.5V9.5zm1.5 1v2h.5v-2H11zm2.5-1h5v5h-1v-4h-1v4h-1v-4h-1v4h-1v-5z" fill="#FFFFFF"/>
  `,
  Bulsa: `
    <rect x="3.2" y="6.2" width="17.6" height="12.6" rx="2.8" fill="none" stroke="__ACCENT__" stroke-width="1.9"/>
    <path d="M3.6 9.8h16.8" stroke="__ACCENT__" stroke-width="1.5"/>
    <rect x="14.2" y="12.2" width="6.6" height="4.2" rx="1.2" fill="__BG__" stroke="__ACCENT__" stroke-width="1.6"/>
    <circle cx="16.4" cy="14.3" r="0.9" fill="__ACCENT__"/>
  `,
  'Pace App': `
    <circle cx="12" cy="12" r="8.2" fill="none" stroke="__ACCENT__" stroke-width="2.1"/>
    <path d="M12 7.5V12l3 2" fill="none" stroke="__ACCENT__" stroke-width="2.1" stroke-linecap="round"/>
  `,
  SideNote: `
    <rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="__CORAL__" stroke-width="2"/>
    <path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" stroke="__CORAL__" stroke-width="1.9" stroke-linecap="round"/>
  `,
  "Surbano's": `
    <path d="M5 13h14l-1.5 5.5H6.5L5 13z" fill="none" stroke="#E0604E" stroke-width="2" stroke-linejoin="round"/>
    <path d="M9 10c0-1.2.8-2 0-3.2M12.5 9.5c0-1.2.8-2 0-3.2M15.8 10c0-1.2.8-2 0-3.2" fill="none" stroke="#E0604E" stroke-width="1.7" stroke-linecap="round"/>
  `,
};

export function logo(name, x, y, size, opts = {}) {
  let art = GLYPHS[name];
  if (!art) return '';
  const tint = opts.tint || '#16261D';
  const bg = opts.bg || '#FCFDF9';
  const accent = opts.accent || '#1B6B4A';
  const coral = opts.coral || '#B83B48';
  art = art
    .replaceAll('__TINT__', tint)
    .replaceAll('__BG__', bg)
    .replaceAll('__ACCENT__', accent)
    .replaceAll('__CORAL__', coral);
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24">${art}</svg>`;
}
