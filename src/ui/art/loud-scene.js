/**
 * Arte procedural da História 2 — Rumo à LOUD.
 * Tudo é SVG/CSS original, sem imagens externas.
 */

function seeded(seed) {
  let value = (Number(seed) || 1) >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function stars(seed, count, maxY, color = '#d8ebf7') {
  const random = seeded(seed);
  let out = '';
  for (let index = 0; index < count; index += 1) {
    const x = Math.round(random() * 1600);
    const y = Math.round(random() * maxY);
    const r = Math.round(1 + random() * 2);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${(0.18 + random() * 0.5).toFixed(2)}"/>`;
  }
  return out;
}

function city(y, color, seed, { opacity = 1, scale = 1 } = {}) {
  const random = seeded(seed);
  let out = `<g opacity="${opacity}">`;
  let x = -40;
  while (x < 1660) {
    const width = Math.round((50 + random() * 100) * scale);
    const height = Math.round((70 + random() * 180) * scale);
    out += `<rect x="${x}" y="${y - height}" width="${width}" height="${height}" fill="${color}"/>`;
    const windows = Math.max(1, Math.floor(width / 24));
    for (let column = 0; column < windows; column += 1) {
      for (let row = 0; row < Math.floor(height / 28); row += 1) {
        if (random() > 0.55) {
          out += `<rect x="${x + 8 + column * 22}" y="${y - height + 12 + row * 26}" width="8" height="10" fill="#f2b544" opacity="${(0.2 + random() * 0.5).toFixed(2)}"/>`;
        }
      }
    }
    x += width + Math.round(random() * 18);
  }
  return `${out}</g>`;
}

function people(seed, count, baseY, color, accent, scale = 1) {
  const random = seeded(seed);
  let out = '';
  for (let index = 0; index < count; index += 1) {
    const x = 60 + random() * 1480;
    const s = (0.75 + random() * 0.6) * scale;
    const shade = index % 3 === 0 ? accent : color;
    out += `
      <g transform="translate(${x.toFixed(0)} ${baseY}) scale(${s.toFixed(2)})" fill="${shade}" opacity="${(0.35 + random() * 0.35).toFixed(2)}">
        <circle cx="0" cy="-58" r="12"/>
        <path d="M-14 -44 C-18 -22 -18 -6 -14 10 L14 10 C18 -6 18 -22 14 -44Z"/>
      </g>`;
  }
  return out;
}

function motes(seed, count, color, maxY = 760) {
  const random = seeded(seed);
  let out = '';
  for (let index = 0; index < count; index += 1) {
    out += `<circle cx="${Math.round(random() * 1600)}" cy="${Math.round(180 + random() * maxY)}" r="${Math.round(1 + random() * 3)}" fill="${color}" opacity="${(0.08 + random() * 0.25).toFixed(2)}"/>`;
  }
  return out;
}

function sky(variant) {
  if (variant === 'noite') return { top: '#04070d', mid: '#0a1725', low: '#183146', sun: '#d8ebf7', star: true };
  if (variant === 'tarde') return { top: '#3d4f7a', mid: '#c46a5a', low: '#f2b544', sun: '#ffe0a3', star: false };
  if (variant === 'manha') return { top: '#3b6f92', mid: '#7fb6d9', low: '#f7d9a0', sun: '#ffe7b0', star: false };
  return { top: '#2c5f7d', mid: '#7fb6d9', low: '#d8ebf7', sun: '#ffe7b0', star: false };
}

function frame(id, inner, accent, extraDefs = '') {
  return `<svg class="loud-scene__svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#04070d"/>
        <stop offset="0.55" stop-color="#0a1725"/>
        <stop offset="1" stop-color="#183146"/>
      </linearGradient>
      <radialGradient id="${id}-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.75"/>
        <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0c1520"/>
        <stop offset="1" stop-color="#03070b"/>
      </linearGradient>
      <radialGradient id="${id}-vig" cx="50%" cy="48%" r="72%">
        <stop offset="0.5" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity="0.55"/>
      </radialGradient>
      <filter id="${id}-blur"><feGaussianBlur stdDeviation="18"/></filter>
      <filter id="${id}-soft"><feGaussianBlur stdDeviation="5"/></filter>
      ${extraDefs}
    </defs>
    <rect width="1600" height="900" fill="url(#${id}-sky)"/>
    ${inner}
    <rect width="1600" height="900" fill="url(#${id}-vig)"/>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/* Quarto                                                              */
/* ------------------------------------------------------------------ */

function quarto({ idPrefix, variant = 'manha', seed = 7, accent = '#19c2b8' }) {
  const id = `${idPrefix}-q`;
  const palette = sky(variant);
  const night = variant === 'noite';
  const warm = variant === 'tarde' || variant === 'manha';
  const random = seeded(seed);

  const windowSky = `
    <g>
      <rect x="122" y="150" width="420" height="330" rx="6" fill="#06101a"/>
      <rect x="132" y="160" width="400" height="310" rx="3" fill="url(#${id}-sky)"/>
      ${palette.star ? stars(seed + 3, 36, 300, '#d8ebf7') : ''}
      <circle cx="${night ? 430 : 380}" cy="${night ? 220 : 250}" r="${night ? 30 : 44}" fill="${palette.sun}" opacity="${night ? 0.55 : 0.85}"/>
      ${city(430, night ? '#02060a' : '#1b3348', seed + 11, { scale: 0.7, opacity: 0.9 })}
      <path d="M132 470 L132 160 L532 160 L532 470" fill="none" stroke="#0b1622" stroke-width="12"/>
      <path d="M332 160 L332 470 M132 315 L532 315" stroke="#0b1622" stroke-width="10"/>
      <rect x="120" y="144" width="424" height="16" rx="4" fill="#182838"/>
      <path d="M96 160 C88 260 100 360 112 470 L140 470 C126 360 122 260 130 160Z" fill="${night ? '#0b1826' : '#20364a'}" opacity="0.9"/>
    </g>`;

  const posterA = `
    <g transform="translate(660 160) rotate(-2)">
      <rect width="170" height="220" rx="4" fill="#0c1a26" stroke="${accent}" stroke-opacity="0.35"/>
      <path d="M18 178 L62 62 L106 178Z" fill="${accent}" opacity="0.35"/>
      <circle cx="120" cy="70" r="22" fill="#f2b544" opacity="0.5"/>
      <path d="M18 196 L150 196" stroke="#d8ebf7" stroke-opacity="0.18" stroke-width="3"/>
    </g>`;

  const posterB = `
    <g transform="translate(860 190) rotate(2)">
      <rect width="130" height="170" rx="4" fill="#0b1622" stroke="#d8ebf7" stroke-opacity="0.12"/>
      <g stroke="${accent}" stroke-opacity="0.5" stroke-width="2">
        <path d="M20 40 L110 40 M20 60 L90 60 M20 80 L104 80 M20 100 L74 100"/>
      </g>
      <rect x="20" y="122" width="90" height="28" rx="3" fill="${accent}" opacity="0.22"/>
    </g>`;

  return frame(
    id,
    `
    <rect width="1600" height="900" fill="${night ? '#07111b' : warm ? '#122131' : '#0c1722'}"/>
    <rect x="0" y="620" width="1600" height="280" fill="#0a1119"/>
    <path d="M0 620 L1600 620" stroke="#1e3245" stroke-width="2"/>
    <g opacity="0.5" stroke="#183044" stroke-width="1">
      <path d="M0 700 L1600 700 M0 800 L1600 800"/>
      <path d="M180 620 L80 900 M420 620 L380 900 M1050 620 L1110 900 M1320 620 L1410 900"/>
    </g>
    ${windowSky}
    ${posterA}
    ${posterB}

    <g>
      <rect x="1010" y="430" width="480" height="28" rx="4" fill="#1c2d3e"/>
      <rect x="1030" y="458" width="18" height="250" fill="#12202c"/>
      <rect x="1452" y="458" width="18" height="250" fill="#12202c"/>
      <rect x="1090" y="286" width="310" height="176" rx="8" fill="#050b12" stroke="${accent}" stroke-opacity="0.3" stroke-width="2"/>
      <rect x="1104" y="300" width="282" height="148" rx="4" fill="#071722"/>
      <g opacity="${night ? 0.95 : 0.7}">
        <path d="M1130 420 L1180 352 L1230 400 L1280 330 L1340 404 L1362 380 L1362 430 L1130 430Z" fill="${accent}" opacity="0.22"/>
        <circle cx="1204" cy="342" r="8" fill="${accent}"/>
        <g stroke="${accent}" stroke-width="2" opacity="0.65">
          <path d="M1140 326 L1236 326 M1140 344 L1210 344"/>
        </g>
      </g>
      <rect x="1224" y="462" width="42" height="22" fill="#0b141d"/>
      <rect x="1190" y="482" width="110" height="10" rx="4" fill="#162839"/>
      <rect x="1110" y="510" width="270" height="10" rx="4" fill="#0a1620" opacity="0.8"/>
      <ellipse cx="1245" cy="520" rx="180" ry="28" fill="${accent}" opacity="${night ? 0.16 : 0.08}" filter="url(#${id}-soft)"/>
      <g>
        <rect x="1120" y="520" width="240" height="8" rx="3" fill="#21384c"/>
        <g fill="#0b1620" stroke="#2a445b" stroke-width="2">
          <rect x="1140" y="528" width="30" height="10" rx="2"/>
          <rect x="1176" y="528" width="30" height="10" rx="2"/>
          <rect x="1212" y="528" width="30" height="10" rx="2"/>
          <rect x="1248" y="528" width="30" height="10" rx="2"/>
          <rect x="1284" y="528" width="30" height="10" rx="2"/>
        </g>
        <rect x="1326" y="522" width="18" height="26" rx="7" fill="#162839"/>
      </g>
    </g>

    <g transform="translate(1050 650)">
      <rect x="0" y="0" width="390" height="110" rx="10" fill="${night ? '#132435' : '#1b3145'}"/>
      <rect x="18" y="-40" width="354" height="70" rx="14" fill="#213d54"/>
      <rect x="24" y="-34" width="342" height="58" rx="10" fill="${night ? '#0f2030' : '#162b3d'}"/>
      <path d="M36 -6 C120 -18 260 -18 354 -6" stroke="${accent}" stroke-width="3" opacity="0.4"/>
    </g>

    <g transform="translate(340 600)">
      <rect x="0" y="0" width="440" height="180" rx="12" fill="#162435"/>
      <rect x="14" y="16" width="412" height="120" rx="8" fill="#20374b"/>
      <rect x="14" y="16" width="412" height="36" rx="8" fill="#2a455c"/>
      <rect x="34" y="56" width="170" height="60" rx="6" fill="#bfd4e2" opacity="0.22"/>
      <rect x="222" y="56" width="170" height="60" rx="6" fill="#bfd4e2" opacity="0.16"/>
      <rect x="0" y="148" width="440" height="22" fill="#0d1926"/>
      <rect x="30" y="170" width="20" height="80" fill="#0b1520"/>
      <rect x="390" y="170" width="20" height="80" fill="#0b1520"/>
    </g>

    <g transform="translate(560 600)">
      <rect x="0" y="0" width="120" height="220" rx="8" fill="${night ? '#0d1d2b' : '#1b3145'}"/>
      <path d="M60 0 L60 120" stroke="#2c4a63" stroke-width="4"/>
      <circle cx="60" cy="130" r="22" fill="${accent}" opacity="0.25"/>
      <path d="M16 190 C26 150 94 150 104 190Z" fill="#0b1622"/>
    </g>

    <g transform="translate(1280 560)">
      <rect x="0" y="0" width="24" height="260" rx="8" fill="#14222f"/>
      <path d="M-18 60 L42 60 L28 34 L-4 34Z" fill="#1b3145"/>
      <path d="M-8 160 L32 160 L24 130 L0 130Z" fill="#1b3145"/>
      <g transform="translate(-8 214)">
        <ellipse cx="20" cy="0" rx="50" ry="14" fill="${accent}" opacity="0.2"/>
        <path d="M-10 -6 C-12 -30 8 -44 20 -44 C34 -44 52 -30 50 -6Z" fill="${accent}" opacity="0.5"/>
        <path d="M-12 -6 L52 -6 L46 4 L-6 4Z" fill="${accent}" opacity="0.3"/>
      </g>
    </g>

    <rect x="0" y="760" width="1600" height="140" fill="url(#${id}-floor)"/>
    <ellipse cx="1240" cy="770" rx="300" ry="60" fill="${accent}" opacity="0.06" filter="url(#${id}-blur)"/>
    ${motes(seed, 18, accent, 240)}
    `,
    accent,
  );
}

/* ------------------------------------------------------------------ */
/* Cozinha                                                             */
/* ------------------------------------------------------------------ */

function cozinha({ idPrefix, variant = 'manha', seed = 7, accent = '#f7a072' }) {
  const id = `${idPrefix}-c`;
  const night = variant === 'noite';
  const sun = variant === 'manha' ? '#ffe0a3' : variant === 'tarde' ? '#ffb26b' : '#8fb6d9';
  return frame(
    id,
    `
    <rect width="1600" height="900" fill="${night ? '#141b24' : '#223240'}"/>
    <rect x="0" y="0" width="1600" height="520" fill="${night ? '#111820' : '#2a3c4c'}"/>
    <path d="M0 520 L1600 520" stroke="#0c141c" stroke-width="8"/>
    <rect x="0" y="520" width="1600" height="380" fill="#1b2732"/>
    <g stroke="#2e4558" stroke-width="2" opacity="0.5">
      <path d="M0 620 L1600 620 M0 720 L1600 720 M0 820 L1600 820"/>
      <path d="M260 520 L200 900 M700 520 L660 900 M1080 520 L1120 900 M1440 520 L1500 900"/>
    </g>

    <g>
      <rect x="80" y="120" width="360" height="230" rx="6" fill="#0b141d" stroke="#345065" stroke-width="6"/>
      <rect x="94" y="134" width="332" height="202" fill="url(#${id}-sky)"/>
      <circle cx="330" cy="200" r="38" fill="${sun}" opacity="0.8"/>
      ${city(380, night ? '#02060a' : '#2b4558', seed + 6, { scale: 0.6 })}
      <path d="M260 134 L260 336 M94 236 L426 236" stroke="#20384a" stroke-width="8"/>
      <path d="M250 270 C210 300 190 360 196 430 L330 430 C330 360 310 300 270 270Z" fill="${night ? '#20344a' : '#f2b544'}" opacity="0.28"/>
    </g>

    <g transform="translate(540 130)">
      <rect width="940" height="250" rx="10" fill="#1a2b39"/>
      <rect x="16" y="18" width="200" height="90" rx="4" fill="#233a4b" stroke="#345065"/>
      <rect x="232" y="18" width="200" height="90" rx="4" fill="#233a4b" stroke="#345065"/>
      <rect x="448" y="18" width="200" height="90" rx="4" fill="#233a4b" stroke="#345065"/>
      <rect x="664" y="18" width="200" height="90" rx="4" fill="#233a4b" stroke="#345065"/>
      <g fill="#7f9ab0" opacity="0.5">
        <rect x="34" y="34" width="150" height="6" rx="3"/>
        <rect x="250" y="34" width="140" height="6" rx="3"/>
        <rect x="466" y="34" width="160" height="6" rx="3"/>
        <rect x="682" y="34" width="120" height="6" rx="3"/>
      </g>
      <rect x="16" y="128" width="200" height="100" rx="4" fill="#1d3040" stroke="#345065"/>
      <rect x="232" y="128" width="200" height="100" rx="4" fill="#1d3040" stroke="#345065"/>
      <rect x="448" y="128" width="200" height="100" rx="4" fill="#1d3040" stroke="#345065"/>
      <rect x="664" y="128" width="200" height="100" rx="4" fill="#1d3040" stroke="#345065"/>
      <g stroke="#f2b544" stroke-width="4" stroke-linecap="round" opacity="0.5">
        <path d="M40 160 L60 160 M48 150 L52 170"/>
        <path d="M256 160 L276 160 M264 150 L268 170"/>
        <path d="M472 160 L492 160 M480 150 L484 170"/>
      </g>
    </g>

    <g>
      <rect x="60" y="470" width="1480" height="46" rx="6" fill="#2f4a5e"/>
      <rect x="60" y="516" width="1480" height="120" fill="#1a2a38"/>
      <g fill="#233a4b" stroke="#345065" stroke-width="2">
        <rect x="120" y="536" width="250" height="82" rx="4"/>
        <rect x="390" y="536" width="250" height="82" rx="4"/>
        <rect x="660" y="536" width="250" height="82" rx="4"/>
      </g>
      <g fill="#3c5a70" opacity="0.7">
        <rect x="140" y="552" width="30" height="52" rx="3"/>
        <rect x="178" y="548" width="30" height="56" rx="3"/>
        <rect x="410" y="552" width="30" height="52" rx="3"/>
        <rect x="680" y="548" width="30" height="56" rx="3"/>
      </g>
    </g>

    <g transform="translate(1080 340)">
      <rect x="0" y="60" width="330" height="80" rx="10" fill="#0d1822"/>
      <rect x="14" y="74" width="302" height="52" rx="6" fill="${night ? '#0a141d' : '#162839'}"/>
      <g fill="#5b7387">
        <circle cx="56" cy="100" r="18"/>
        <circle cx="132" cy="100" r="18"/>
        <circle cx="208" cy="100" r="18"/>
        <circle cx="284" cy="100" r="18"/>
      </g>
      <rect x="0" y="0" width="330" height="58" rx="8" fill="#20384a"/>
      <path d="M30 20 L300 20 M30 40 L220 40" stroke="#7f9ab0" stroke-width="4" opacity="0.4"/>
      <rect x="30" y="138" width="270" height="14" rx="6" fill="#0a141d"/>
    </g>

    <g transform="translate(1180 520)">
      <path d="M0 40 C20 0 120 0 140 40 L132 180 L8 180Z" fill="#b7c9d6" opacity="0.16"/>
      <ellipse cx="70" cy="34" rx="66" ry="14" fill="#0a141d" opacity="0.5"/>
      <path d="M22 58 C26 40 114 40 118 58 L110 150 C110 166 30 166 30 150Z" fill="#263f52"/>
      <path d="M40 40 C40 12 100 12 100 40" fill="none" stroke="#3f5d73" stroke-width="8"/>
      <ellipse cx="70" cy="150" rx="42" ry="8" fill="${accent}" opacity="0.18"/>
    </g>

    <g transform="translate(300 620)">
      <rect width="420" height="20" rx="6" fill="#2b4356"/>
      <rect x="40" y="20" width="16" height="180" fill="#1b2c3a"/>
      <rect x="364" y="20" width="16" height="180" fill="#1b2c3a"/>
      <rect x="0" y="200" width="420" height="18" rx="4" fill="#1b2c3a"/>
      <g transform="translate(70 70)">
        <ellipse cx="50" cy="70" rx="54" ry="16" fill="#0a141d"/>
        <path d="M0 0 C0 -36 100 -36 100 0 L92 68 L8 68Z" fill="#e8eef2" opacity="0.16"/>
        <path d="M10 -2 C10 -24 90 -24 90 -2" fill="none" stroke="#b7c9d6" stroke-width="3" opacity="0.4"/>
      </g>
      <g transform="translate(230 100)">
        <ellipse cx="40" cy="40" rx="44" ry="12" fill="#0a141d"/>
        <path d="M0 40 C0 0 80 0 80 40Z" fill="#e8eef2" opacity="0.12"/>
      </g>
    </g>

    <g transform="translate(80 520)">
      <rect width="220" height="380" rx="12" fill="#c9d6df" opacity="0.16"/>
      <path d="M0 100 L220 100 M0 280 L220 280" stroke="#e8eef2" stroke-width="3" opacity="0.2"/>
      <rect x="98" y="190" width="24" height="56" rx="10" fill="#0a141d" opacity="0.4"/>
      <g fill="#f2b544" opacity="0.6">
        <circle cx="150" cy="54" r="12"/>
        <rect x="164" y="42" width="36" height="24" rx="3"/>
        <circle cx="60" cy="340" r="9"/>
      </g>
    </g>

    <g transform="translate(760 80)">
      <path d="M0 0 L0 120" stroke="#0a141d" stroke-width="4"/>
      <path d="M-60 120 L60 120 L34 170 L-34 170Z" fill="#0a141d" stroke="#345065" stroke-width="3"/>
      <ellipse cx="0" cy="180" rx="90" ry="24" fill="${accent}" opacity="0.12" filter="url(#${id}-soft)"/>
      <rect x="-44" y="150" width="88" height="18" rx="8" fill="${sun}" opacity="0.5"/>
    </g>

    <ellipse cx="800" cy="600" rx="700" ry="300" fill="${accent}" opacity="${night ? 0.06 : 0.09}" filter="url(#${id}-blur)"/>
    ${motes(seed + 2, 16, accent, 300)}
    `,
    accent,
  );
}

/* ------------------------------------------------------------------ */
/* Rua                                                                 */
/* ------------------------------------------------------------------ */

function rua({ idPrefix, variant = 'manha', seed = 7, accent = '#57c785' }) {
  const id = `${idPrefix}-r`;
  const palette = sky(variant);
  const night = variant === 'noite';
  return frame(
    id,
    `
    <rect width="1600" height="900" fill="url(#${id}-sky)"/>
    <g>
      <rect x="0" y="170" width="1600" height="360" fill="url(#${id}-sky)"/>
      ${palette.star ? stars(seed, 60, 360) : ''}
      <circle cx="1260" cy="190" r="${night ? 34 : 50}" fill="${palette.sun}" opacity="${night ? 0.5 : 0.8}"/>
      ${city(470, night ? '#040a11' : '#203b4e', seed + 5, { scale: 1.2 })}
    </g>

    <g>
      <rect x="0" y="470" width="1600" height="430" fill="#0d1722"/>
      <path d="M0 470 L1600 470" stroke="#23384a" stroke-width="4"/>
      <path d="M0 520 L1600 520" stroke="#2c4a5e" stroke-width="3" opacity="0.5"/>
      <rect x="0" y="690" width="1600" height="210" fill="#0a121b"/>
      <path d="M0 720 L1600 720 M0 820 L1600 820" stroke="#21384a" stroke-width="2" opacity="0.4"/>
    </g>

    <g>
      <rect x="90" y="330" width="360" height="260" fill="${night ? '#101d29' : '#244052'}"/>
      <path d="M70 330 L270 250 L470 330Z" fill="#182c3c"/>
      <g fill="${night ? '#0a141d' : '#31536a'}">
        <rect x="130" y="370" width="70" height="90" rx="3"/>
        <rect x="230" y="370" width="70" height="90" rx="3"/>
        <rect x="330" y="370" width="80" height="90" rx="3"/>
      </g>
      <g fill="${night ? '#f2b544' : '#1a2c3a'}" opacity="${night ? 0.55 : 0.7}">
        <rect x="142" y="382" width="46" height="56"/>
        <rect x="242" y="382" width="46" height="56"/>
        <rect x="342" y="382" width="56" height="56"/>
      </g>
      <rect x="250" y="480" width="46" height="110" fill="#1a2c3a"/>
      <path d="M90 590 L450 590" stroke="#2c4a5e" stroke-width="6"/>
    </g>

    <g>
      <rect x="570" y="300" width="300" height="290" fill="${night ? '#0f1c28' : '#294a5e'}"/>
      <path d="M550 300 L720 220 L890 300Z" fill="#172b3a"/>
      <rect x="610" y="350" width="80" height="80" fill="${night ? '#f2b544' : '#1a2c3a'}" opacity="${night ? 0.4 : 0.6}"/>
      <rect x="730" y="350" width="80" height="80" fill="#1a2c3a"/>
      <rect x="610" y="480" width="60" height="110" fill="#1a2c3a"/>
      <rect x="770" y="470" width="60" height="120" fill="#1a2c3a"/>
    </g>

    <g>
      <rect x="1000" y="360" width="420" height="230" fill="${night ? '#111d29' : '#254458'}"/>
      <path d="M980 360 L1210 280 L1440 360Z" fill="#172b3a"/>
      <g fill="#1a2c3a">
        <rect x="1040" y="400" width="90" height="80"/>
        <rect x="1170" y="400" width="90" height="80"/>
        <rect x="1300" y="400" width="80" height="80"/>
      </g>
      <rect x="1160" y="500" width="70" height="90" fill="#0e1a25"/>
    </g>

    <g>
      <rect x="1480" y="300" width="24" height="360" rx="6" fill="#12212e"/>
      <rect x="1452" y="300" width="80" height="16" rx="6" fill="#1c3244"/>
      <circle cx="1492" cy="280" r="34" fill="${accent}" opacity="0.25" filter="url(#${id}-soft)"/>
      <circle cx="1492" cy="280" r="14" fill="${accent}" opacity="0.6"/>
    </g>

    <g transform="translate(520 470)">
      <rect width="20" height="220" fill="#16303f"/>
      <rect x="-58" y="190" width="136" height="30" rx="4" fill="#0d1a24"/>
      <rect x="-52" y="0" width="108" height="70" rx="8" fill="${accent}" opacity="0.55"/>
      <path d="M-36 22 L36 22 M-36 44 L18 44" stroke="#04101a" stroke-width="6"/>
      <circle cx="10" cy="150" r="22" fill="${accent}" opacity="0.16" filter="url(#${id}-soft)"/>
    </g>

    <g>
      <path d="M0 620 C220 600 420 630 640 616 C880 600 1100 640 1320 618 C1450 606 1540 612 1600 620" fill="none" stroke="#0a141d" stroke-width="8"/>
      <path d="M0 650 C200 640 420 660 640 648 C880 634 1100 668 1320 650 C1470 638 1540 644 1600 650" fill="none" stroke="#182d3e" stroke-width="3"/>
      <g fill="#050b11">
        <rect x="250" y="650" width="180" height="40" rx="18"/>
        <rect x="286" y="618" width="80" height="46" rx="12"/>
        <circle cx="286" cy="690" r="20"/>
        <circle cx="400" cy="690" r="20"/>
      </g>
      <g fill="#f2b544" opacity="0.4">
        <circle cx="286" cy="690" r="6"/>
        <circle cx="400" cy="690" r="6"/>
      </g>
    </g>

    <g>
      <path d="M80 250 C260 300 520 280 760 310 C1000 340 1260 300 1520 330" fill="none" stroke="#08121a" stroke-width="4" opacity="0.6"/>
      <path d="M80 290 C280 340 540 320 780 350 C1020 380 1280 340 1520 370" fill="none" stroke="#08121a" stroke-width="3" opacity="0.4"/>
    </g>

    ${people(seed + 5, 9, 680, '#050b11', accent, 0.9)}
    <ellipse cx="820" cy="700" rx="760" ry="150" fill="${accent}" opacity="0.04" filter="url(#${id}-blur)"/>
    ${motes(seed + 9, 20, night ? '#f2b544' : '#d8ebf7', 260)}
    `,
    accent,
  );
}

/* ------------------------------------------------------------------ */
/* Ônibus                                                              */
/* ------------------------------------------------------------------ */

function onibus({ idPrefix, variant = 'manha', seed = 7, accent = '#57c785' }) {
  const id = `${idPrefix}-o`;
  return frame(
    id,
    `
    <rect width="1600" height="900" fill="#16222d"/>
    <path d="M0 0 L1600 0 L1320 900 L280 900Z" fill="#1d2d3a"/>
    <path d="M180 80 L1420 80 L1180 760 L420 760Z" fill="#101b25"/>

    <g>
      <path d="M240 120 L560 120 L500 360 L300 360Z" fill="url(#${id}-sky)"/>
      <path d="M620 120 L940 120 L880 360 L680 360Z" fill="url(#${id}-sky)"/>
      <path d="M990 120 L1300 120 L1240 360 L1050 360Z" fill="url(#${id}-sky)"/>
      <g opacity="0.65">
        <rect x="270" y="260" width="290" height="8" fill="#0a141d"/>
        <rect x="650" y="270" width="260" height="8" fill="#0a141d"/>
        <rect x="1020" y="250" width="260" height="8" fill="#0a141d"/>
      </g>
      <g fill="#203b4e" opacity="0.8">
        <rect x="280" y="180" width="60" height="70"/>
        <rect x="380" y="200" width="80" height="50"/>
        <rect x="700" y="170" width="50" height="80"/>
        <rect x="1080" y="190" width="70" height="60"/>
      </g>
      <g fill="#f2b544" opacity="0.4">
        <circle cx="340" cy="160" r="18"/>
        <circle cx="760" cy="150" r="12"/>
        <circle cx="1140" cy="165" r="16"/>
      </g>
      <path d="M240 120 L300 360 M560 120 L500 360 M620 120 L680 360 M940 120 L880 360 M990 120 L1050 360 M1300 120 L1240 360" stroke="#0a141d" stroke-width="8"/>
    </g>

    <path d="M120 90 L1480 90" stroke="#2c4a5e" stroke-width="18" stroke-linecap="round"/>
    <path d="M140 70 L1460 70" stroke="#0a141d" stroke-width="6"/>
    <g stroke="#7f9ab0" stroke-width="4" opacity="0.35">
      <path d="M420 0 L420 120 M780 0 L780 120 M1120 0 L1120 120"/>
    </g>

    <g transform="translate(80 330)">
      <rect width="380" height="60" rx="18" fill="#243a4c"/>
      <rect x="20" y="20" width="340" height="20" rx="8" fill="#0d1924"/>
      <path d="M30 100 C30 68 130 60 190 60 C250 60 350 68 350 100 L350 250 C350 280 30 280 30 250Z" fill="#2a4356"/>
      <path d="M64 110 C64 82 156 76 190 76 C224 76 316 82 316 110 L316 200 C316 222 64 222 64 200Z" fill="#162636"/>
      <path d="M64 200 L316 200" stroke="${accent}" stroke-width="3" opacity="0.4"/>
    </g>

    <g transform="translate(1160 330)">
      <rect width="380" height="60" rx="18" fill="#243a4c"/>
      <rect x="20" y="20" width="340" height="20" rx="8" fill="#0d1924"/>
      <path d="M30 100 C30 68 130 60 190 60 C250 60 350 68 350 100 L350 250 C350 280 30 280 30 250Z" fill="#2a4356"/>
      <path d="M64 110 C64 82 156 76 190 76 C224 76 316 82 316 110 L316 200 C316 222 64 222 64 200Z" fill="#162636"/>
      <path d="M64 200 L316 200" stroke="${accent}" stroke-width="3" opacity="0.4"/>
    </g>

    <g transform="translate(560 380)">
      <path d="M0 0 C0 -26 28 -42 60 -42 C92 -42 120 -26 120 0 L112 120 C112 146 8 146 8 120Z" fill="#1a2c3a"/>
      <path d="M22 10 L98 10 L94 100 L26 100Z" fill="#0f1b25"/>
      <rect x="0" y="130" width="120" height="12" rx="6" fill="#2c4a5e"/>
      <rect x="42" y="152" width="36" height="8" rx="4" fill="#2c4a5e"/>
    </g>

    <g transform="translate(980 380)">
      <path d="M0 0 C0 -26 28 -42 60 -42 C92 -42 120 -26 120 0 L112 120 C112 146 8 146 8 120Z" fill="#1a2c3a"/>
      <path d="M22 10 L98 10 L94 100 L26 100Z" fill="#0f1b25"/>
      <rect x="0" y="130" width="120" height="12" rx="6" fill="#2c4a5e"/>
      <rect x="42" y="152" width="36" height="8" rx="4" fill="#2c4a5e"/>
    </g>

    <g>
      <path d="M280 900 L420 760 L1180 760 L1320 900Z" fill="#0b141d"/>
      <path d="M430 780 L1170 780" stroke="#1d3345" stroke-width="3"/>
      <path d="M380 860 L1220 860" stroke="#1d3345" stroke-width="3"/>
      <ellipse cx="800" cy="800" rx="360" ry="60" fill="${accent}" opacity="0.06" filter="url(#${id}-blur)"/>
    </g>

    <g transform="translate(740 40)">
      <rect width="120" height="20" rx="8" fill="#2c4a5e"/>
      <rect x="18" y="20" width="84" height="8" rx="4" fill="${accent}" opacity="0.5"/>
      <ellipse cx="60" cy="40" rx="70" ry="20" fill="${accent}" opacity="0.08" filter="url(#${id}-soft)"/>
    </g>

    ${people(seed + 4, 5, 640, '#050b11', accent, 0.7)}
    ${motes(seed + 7, 14, accent, 240)}
    `,
    accent,
  );
}

/* ------------------------------------------------------------------ */
/* Escola                                                              */
/* ------------------------------------------------------------------ */

function escolaCorredor(id, seed, accent) {
  return `
    <rect width="1600" height="900" fill="#1a2937"/>
    <path d="M0 0 L1600 0 L1600 620 L0 620Z" fill="#22384a"/>
    <rect x="0" y="250" width="1600" height="180" fill="#1f3a50"/>
    <rect x="0" y="430" width="1600" height="190" fill="#2d4b60"/>
    <path d="M0 620 L1600 620" stroke="#0c151e" stroke-width="6"/>
    <rect x="0" y="620" width="1600" height="280" fill="#0d1924"/>

    <g>
      <rect x="60" y="120" width="1500" height="26" fill="#142433"/>
      ${Array.from({ length: 10 })
        .map(
          (_, index) => `
        <g transform="translate(${80 + index * 150} 146)">
          <rect width="120" height="230" rx="4" fill="#1c3346" stroke="#35556c" stroke-width="2"/>
          <rect x="14" y="18" width="92" height="18" rx="4" fill="#0e1b26"/>
          <circle cx="60" cy="70" r="10" fill="#0e1b26"/>
          <path d="M30 120 L90 120 M30 150 L90 150 M30 180 L72 180" stroke="#7f9ab0" stroke-width="2" opacity="0.25"/>
        </g>`,
        )
        .join('')}
    </g>

    <g>
      <rect x="620" y="470" width="360" height="150" rx="6" fill="#0e1b26"/>
      <rect x="636" y="486" width="328" height="118" fill="#31556b"/>
      <rect x="770" y="486" width="8" height="118" fill="#0e1b26"/>
      <circle cx="754" cy="548" r="5" fill="#f2b544"/>
      <circle cx="794" cy="548" r="5" fill="#f2b544"/>
      <path d="M0 620 L1600 620" stroke="#0c151e" stroke-width="6"/>
    </g>

    <g transform="translate(180 470)">
      <rect width="300" height="12" rx="4" fill="#2c4a5e"/>
      <rect x="14" y="12" width="12" height="80" fill="#142433"/>
      <rect x="274" y="12" width="12" height="80" fill="#142433"/>
      <path d="M40 500 L40 530" stroke="#0f1d29" stroke-width="4"/>
    </g>

    <g opacity="0.5">
      <rect x="0" y="0" width="1600" height="900" fill="url(#${id}-vig)"/>
      <path d="M0 340 L1600 340" stroke="#7fb6d9" stroke-width="3" opacity="0.12"/>
    </g>

    ${people(seed + 3, 7, 640, '#06101a', accent, 1)}
    ${motes(seed + 8, 16, '#d8ebf7', 300)}
  `;
}

function escolaSala(id, seed, accent) {
  return `
    <rect width="1600" height="900" fill="#1c2d3d"/>
    <path d="M0 0 L1600 0 L1600 600 L0 600Z" fill="#243a4c"/>
    <rect x="0" y="600" width="1600" height="300" fill="#0e1a25"/>

    <g>
      <rect x="120" y="90" width="840" height="380" rx="8" fill="#172b3a" stroke="#3b5d75" stroke-width="8"/>
      <rect x="140" y="110" width="800" height="340" fill="#15302f"/>
      <g stroke="#d8ebf7" stroke-width="3" opacity="0.35">
        <path d="M190 180 L470 180 M190 220 L520 220 M190 260 L420 260 M190 300 L480 300 M190 340 L360 340"/>
        <path d="M560 200 L860 200 M560 240 L780 240"/>
        <path d="M560 320 L820 320 M560 360 L700 360"/>
      </g>
      <path d="M120 470 L960 470" stroke="#0e1a25" stroke-width="8"/>
      <rect x="120" y="470" width="840" height="18" fill="#2c4a5e"/>
    </g>

    <g>
      <rect x="1040" y="110" width="420" height="300" rx="6" fill="#10202c" stroke="#3b5d75" stroke-width="6"/>
      <rect x="1054" y="124" width="392" height="272" fill="url(#${id}-sky)"/>
      <circle cx="1250" cy="190" r="34" fill="#ffe0a3" opacity="0.8"/>
      ${city(396, '#233d50', seed + 4, { scale: 0.7 })}
      <path d="M1250 124 L1250 396 M1054 260 L1446 260" stroke="#20384a" stroke-width="6"/>
    </g>

    <g>
      ${Array.from({ length: 4 })
        .map(
          (_, row) => `
        <g transform="translate(${140 + row * 20} ${560 + row * 70})">
          ${Array.from({ length: 3 })
            .map(
              (_, col) => `
            <g transform="translate(${col * 260} 0) scale(${1 - row * 0.05})">
              <rect width="180" height="18" rx="4" fill="#2f4a5e"/>
              <rect x="14" y="18" width="12" height="90" fill="#1a2c3a"/>
              <rect x="154" y="18" width="12" height="90" fill="#1a2c3a"/>
              <rect x="10" y="18" width="160" height="8" fill="#0e1a25"/>
            </g>`,
            )
            .join('')}
        </g>`,
        )
        .join('')}
    </g>

    <g transform="translate(1180 560)">
      <rect width="230" height="16" rx="4" fill="#2f4a5e"/>
      <rect x="20" y="16" width="14" height="90" fill="#1a2c3a"/>
      <rect x="196" y="16" width="14" height="90" fill="#1a2c3a"/>
      <rect x="60" y="-44" width="110" height="40" rx="4" fill="#0e1a25"/>
      <path d="M70 -34 L160 -34 M70 -20 L130 -20" stroke="#7f9ab0" stroke-width="2" opacity="0.4"/>
    </g>

    <g transform="translate(640 80)">
      <rect width="120" height="40" rx="4" fill="#f2b544" opacity="0.32"/>
      <path d="M18 14 L102 14 M18 26 L84 26" stroke="#0a141d" stroke-width="3" opacity="0.5"/>
    </g>

    ${people(seed + 6, 6, 700, '#07121c', accent, 0.85)}
    ${motes(seed + 9, 14, '#d8ebf7', 260)}
  `;
}

function escolaPatio(id, seed, accent) {
  return `
    <rect width="1600" height="900" fill="url(#${id}-sky)"/>
    <circle cx="1280" cy="170" r="54" fill="#ffe0a3" opacity="0.8"/>
    ${city(430, '#294a5e', seed + 3, { scale: 1.1 })}

    <rect x="0" y="430" width="1600" height="470" fill="#1d3040"/>
    <path d="M0 430 L1600 430" stroke="#2c4a5e" stroke-width="4"/>

    <g>
      <rect x="120" y="190" width="1360" height="260" fill="#22384a"/>
      <path d="M100 190 L1600 190 L1600 214 L120 214Z" fill="#2d4b60"/>
      <g fill="#0f1d29">
        ${Array.from({ length: 8 })
          .map(
            (_, index) => `<rect x="${160 + index * 160}" y="250" width="90" height="120" rx="3"/>`,
          )
          .join('')}
      </g>
      <g fill="#f2b544" opacity="0.25">
        ${Array.from({ length: 5 })
          .map(
            (_, index) => `<rect x="${190 + index * 230}" y="270" width="40" height="60"/>`,
          )
          .join('')}
      </g>
      <rect x="120" y="430" width="1360" height="30" fill="#2c4a5e"/>
    </g>

    <g>
      <rect x="0" y="620" width="1600" height="280" fill="#172936"/>
      <path d="M300 620 L300 900 M1300 620 L1300 900" stroke="#0f1d29" stroke-width="8" opacity="0.5"/>
      <ellipse cx="800" cy="760" rx="420" ry="90" fill="none" stroke="#2c4a5e" stroke-width="4" opacity="0.4"/>
      <path d="M380 760 L1220 760" stroke="#2c4a5e" stroke-width="3" opacity="0.25"/>
    </g>

    <g>
      <rect x="620" y="600" width="360" height="24" rx="6" fill="#2f4a5e"/>
      <rect x="650" y="624" width="16" height="100" fill="#1a2c3a"/>
      <rect x="934" y="624" width="16" height="100" fill="#1a2c3a"/>
      <rect x="600" y="600" width="24" height="80" rx="4" fill="#2f4a5e"/>
      <rect x="976" y="600" width="24" height="80" rx="4" fill="#2f4a5e"/>
    </g>

    <g>
      <rect x="180" y="420" width="26" height="320" fill="#1c3244"/>
      <circle cx="193" cy="400" r="80" fill="#1f4a46" opacity="0.8"/>
      <circle cx="260" cy="430" r="54" fill="#255a50" opacity="0.7"/>
      <circle cx="130" cy="450" r="48" fill="#255a50" opacity="0.6"/>
      <rect x="1390" y="420" width="26" height="320" fill="#1c3244"/>
      <circle cx="1403" cy="400" r="84" fill="#1f4a46" opacity="0.8"/>
      <circle cx="1330" cy="440" r="52" fill="#255a50" opacity="0.7"/>
      <circle cx="1470" cy="450" r="46" fill="#255a50" opacity="0.6"/>
    </g>

    <g transform="translate(1010 470) rotate(2)">
      <rect width="150" height="210" rx="4" fill="#f2b544" opacity="0.82"/>
      <rect x="12" y="14" width="126" height="46" rx="3" fill="#0f1d29" opacity="0.8"/>
      <path d="M20 90 L130 90 M20 112 L110 112 M20 134 L124 134 M20 156 L86 156" stroke="#0f1d29" stroke-width="5" opacity="0.55"/>
      <circle cx="108" cy="180" r="18" fill="${accent}" opacity="0.7"/>
    </g>

    ${people(seed + 7, 12, 700, '#07121c', accent, 0.9)}
    ${motes(seed + 2, 18, '#ffe7b0', 260)}
  `;
}

function escola({ idPrefix, variant = 'corredor', seed = 7, accent = '#6ea8ff' }) {
  const id = `${idPrefix}-e`;
  const inner =
    variant === 'sala'
      ? escolaSala(id, seed, accent)
      : variant === 'patio'
        ? escolaPatio(id, seed, accent)
        : escolaCorredor(id, seed, accent);
  return frame(id, inner, accent);
}

/* ------------------------------------------------------------------ */
/* Lan house                                                           */
/* ------------------------------------------------------------------ */

function lanhouse({ idPrefix, variant = 'tarde', seed = 7, accent = '#19c2b8' }) {
  const id = `${idPrefix}-l`;
  return frame(
    id,
    `
    <rect width="1600" height="900" fill="#07111a"/>
    <rect x="0" y="0" width="1600" height="560" fill="#0b1822"/>
    <rect x="0" y="560" width="1600" height="340" fill="#050b11"/>

    <g stroke="#163244" stroke-width="2" opacity="0.6">
      <path d="M0 640 L1600 640 M0 740 L1600 740 M0 840 L1600 840"/>
      <path d="M200 560 L120 900 M600 560 L560 900 M1000 560 L1040 900 M1400 560 L1480 900"/>
    </g>

    <g>
      <rect x="80" y="80" width="1440" height="30" rx="10" fill="#102434"/>
      <g stroke="${accent}" stroke-width="4" opacity="0.6" stroke-linecap="round">
        <path d="M110 95 L220 95 M260 95 L340 95 M380 95 L500 95"/>
      </g>
      <rect x="110" y="120" width="360" height="120" rx="8" fill="#0a1722" stroke="${accent}" stroke-opacity="0.3"/>
      <text x="130" y="176" fill="${accent}" font-family="Manrope, sans-serif" font-size="34" font-weight="800" letter-spacing="8">NOVA ERA</text>
      <text x="132" y="206" fill="#7f9ab0" font-family="Manrope, sans-serif" font-size="13" letter-spacing="4">TREINO · COMPETIÇÃO · CAFÉ</text>
    </g>

    <g>
      ${Array.from({ length: 3 })
        .map(
          (_, row) => `
        <g transform="translate(0 ${250 + row * 190}) scale(${1 - row * 0.16})" transform-origin="800 0">
          ${Array.from({ length: 4 })
            .map(
              (_, col) => `
            <g transform="translate(${150 + col * 340} 0)">
              <rect width="250" height="18" rx="4" fill="#20384a"/>
              <rect x="10" y="18" width="230" height="10" fill="#0d1c28"/>
              <rect x="34" y="-118" width="182" height="118" rx="8" fill="#040a10" stroke="#2c4a5e" stroke-width="2"/>
              <rect x="44" y="-108" width="162" height="96" rx="4" fill="#0a2230"/>
              <g stroke="${accent}" stroke-width="2" opacity="${0.25 + row * 0.1}">
                <path d="M58 -92 L120 -92 M58 -76 L150 -76 M58 -60 L100 -60"/>
                <circle cx="176" cy="-70" r="12" fill="${accent}" opacity="0.3" stroke="none"/>
              </g>
              <rect x="112" y="-8" width="26" height="10" fill="#0a1722"/>
              <rect x="86" y="2" width="78" height="8" rx="3" fill="#162c3c"/>
              <rect x="40" y="18" width="170" height="12" rx="3" fill="#0d1c28"/>
              <g fill="#0a141d" stroke="#2c4a5e" stroke-width="2">
                <rect x="56" y="32" width="20" height="8" rx="2"/>
                <rect x="80" y="32" width="20" height="8" rx="2"/>
                <rect x="104" y="32" width="20" height="8" rx="2"/>
                <rect x="128" y="32" width="20" height="8" rx="2"/>
                <rect x="152" y="32" width="20" height="8" rx="2"/>
              </g>
              <rect x="188" y="26" width="16" height="20" rx="6" fill="#162c3c"/>
              <rect x="66" y="18" width="12" height="70" fill="#0a141d"/>
              <rect x="170" y="18" width="12" height="70" fill="#0a141d"/>
              <ellipse cx="124" cy="-122" rx="110" ry="26" fill="${accent}" opacity="0.1" filter="url(#${id}-soft)"/>
            </g>`,
            )
            .join('')}
        </g>`,
        )
        .join('')}
    </g>

    <g>
      <rect x="1320" y="180" width="200" height="120" rx="6" fill="#0a1722" stroke="#2c4a5e"/>
      <path d="M1340 220 L1500 220 M1340 250 L1460 250 M1340 280 L1490 280" stroke="${accent}" stroke-width="4" opacity="0.35"/>
      <rect x="1320" y="330" width="200" height="70" rx="6" fill="#0a1722" stroke="#2c4a5e"/>
      <g fill="${accent}" opacity="0.35">
        <circle cx="1356" cy="365" r="10"/>
        <rect x="1380" y="355" width="110" height="6" rx="3"/>
        <rect x="1380" y="370" width="80" height="6" rx="3"/>
      </g>
    </g>

    <g>
      <rect x="60" y="560" width="120" height="180" rx="8" fill="#0c1a24"/>
      <rect x="76" y="576" width="88" height="24" rx="4" fill="#0a141d"/>
      <rect x="76" y="612" width="88" height="110" rx="4" fill="#0a141d"/>
      <g fill="#e8eef2" opacity="0.25">
        <rect x="86" y="624" width="18" height="26" rx="3"/>
        <rect x="112" y="624" width="18" height="26" rx="3"/>
        <rect x="138" y="624" width="18" height="26" rx="3"/>
      </g>
      <text x="82" y="770" fill="${accent}" font-family="Manrope, sans-serif" font-size="12" letter-spacing="3">ÁGUA</text>
    </g>

    <ellipse cx="800" cy="520" rx="700" ry="240" fill="${accent}" opacity="0.06" filter="url(#${id}-blur)"/>
    <ellipse cx="800" cy="760" rx="620" ry="90" fill="${accent}" opacity="0.05" filter="url(#${id}-blur)"/>
    ${motes(seed + 6, 22, accent, 380)}
    `,
    accent,
  );
}

/* ------------------------------------------------------------------ */
/* Discord / quarto à noite                                            */
/* ------------------------------------------------------------------ */

function discord({ idPrefix, variant = 'noite', seed = 7, accent = '#8b7cf6' }) {
  const id = `${idPrefix}-d`;
  return frame(
    id,
    `
    <rect width="1600" height="900" fill="#050a10"/>
    <rect x="0" y="0" width="1600" height="620" fill="#08111a"/>
    <rect x="0" y="620" width="1600" height="280" fill="#04090f"/>

    <g>
      <rect x="210" y="70" width="1180" height="500" rx="16" fill="#03080d" stroke="#1c3244" stroke-width="4"/>
      <rect x="230" y="90" width="1140" height="460" rx="10" fill="#0a141d"/>
      <rect x="230" y="90" width="260" height="460" rx="10" fill="#081019"/>
      <rect x="250" y="110" width="220" height="36" rx="6" fill="#0e1d2b"/>
      <g fill="#7f9ab0" opacity="0.35">
        <circle cx="268" cy="128" r="8"/>
        <rect x="286" y="122" width="120" height="10" rx="5"/>
        <rect x="268" y="170" width="160" height="8" rx="4"/>
        <rect x="268" y="192" width="130" height="8" rx="4"/>
        <rect x="268" y="214" width="150" height="8" rx="4"/>
      </g>
      <g fill="${accent}" opacity="0.25">
        <rect x="268" y="250" width="160" height="8" rx="4"/>
        <rect x="268" y="272" width="110" height="8" rx="4"/>
      </g>
      <g>
        <rect x="530" y="120" width="520" height="54" rx="10" fill="#0e1d2b"/>
        <circle cx="558" cy="147" r="16" fill="${accent}" opacity="0.4"/>
        <rect x="584" y="132" width="180" height="10" rx="5" fill="#7f9ab0" opacity="0.4"/>
        <rect x="584" y="150" width="300" height="8" rx="4" fill="#7f9ab0" opacity="0.2"/>
        <rect x="530" y="200" width="360" height="48" rx="10" fill="${accent}" opacity="0.14"/>
        <rect x="556" y="216" width="250" height="8" rx="4" fill="${accent}" opacity="0.5"/>
        <rect x="530" y="270" width="470" height="60" rx="10" fill="#0e1d2b"/>
        <rect x="556" y="286" width="320" height="8" rx="4" fill="#7f9ab0" opacity="0.35"/>
        <rect x="556" y="304" width="260" height="8" rx="4" fill="#7f9ab0" opacity="0.22"/>
        <rect x="530" y="350" width="300" height="44" rx="10" fill="#0e1d2b"/>
        <rect x="556" y="366" width="210" height="8" rx="4" fill="#7f9ab0" opacity="0.32"/>
      </g>
      <g>
        <rect x="1100" y="110" width="240" height="410" rx="8" fill="#081019"/>
        <g fill="#7f9ab0" opacity="0.25">
          <circle cx="1128" cy="150" r="14"/>
          <rect x="1152" y="142" width="90" height="8" rx="4"/>
          <circle cx="1128" cy="192" r="14"/>
          <rect x="1152" y="184" width="70" height="8" rx="4"/>
          <circle cx="1128" cy="234" r="14"/>
          <rect x="1152" y="226" width="104" height="8" rx="4"/>
        </g>
        <g stroke="${accent}" stroke-width="2" opacity="0.4">
          <circle cx="1128" cy="150" r="7"/>
          <circle cx="1128" cy="192" r="7"/>
        </g>
      </g>
      <rect x="500" y="520" width="620" height="10" rx="5" fill="#20384a"/>
    </g>

    <g>
      <rect x="150" y="600" width="1300" height="26" rx="8" fill="#0e1a24"/>
      <g>
        ${Array.from({ length: 13 })
          .map(
            (_, index) => `
          <g transform="translate(${180 + index * 96} 626)">
            <rect width="80" height="54" rx="6" fill="#0a141d" stroke="#20384a" stroke-width="2"/>
            <g fill="#7f9ab0" opacity="0.25">
              <rect x="10" y="12" width="14" height="14" rx="2"/>
              <rect x="30" y="12" width="14" height="14" rx="2"/>
              <rect x="50" y="12" width="14" height="14" rx="2"/>
              <rect x="10" y="32" width="54" height="8" rx="4"/>
            </g>
          </g>`,
          )
          .join('')}
      </g>
      <rect x="1460" y="626" width="60" height="54" rx="8" fill="#0a141d" stroke="${accent}" stroke-opacity="0.3"/>
      <circle cx="1490" cy="653" r="12" fill="${accent}" opacity="0.4"/>
    </g>

    <g transform="translate(250 610)">
      <rect x="0" y="10" width="70" height="26" rx="10" fill="#0e1a24"/>
      <path d="M20 10 C20 -10 50 -10 50 10" fill="none" stroke="#2c4a5e" stroke-width="6"/>
      <rect x="14" y="30" width="42" height="8" rx="4" fill="${accent}" opacity="0.3"/>
    </g>

    <g>
      <rect x="1260" y="120" width="34" height="480" fill="#0a141d"/>
      <path d="M1260 120 L1260 600" stroke="${accent}" stroke-width="6" opacity="0.35"/>
      <rect x="1240" y="90" width="74" height="20" rx="8" fill="#0e1a24"/>
    </g>

    <g transform="translate(1180 600)">
      <ellipse cx="40" cy="20" rx="60" ry="12" fill="#0a141d"/>
      <rect x="4" y="-76" width="72" height="96" rx="14" fill="#1a2c3a"/>
      <rect x="16" y="-64" width="48" height="58" rx="8" fill="${accent}" opacity="0.22"/>
      <path d="M40 -76 L40 -92" stroke="#2c4a5e" stroke-width="4"/>
      <circle cx="40" cy="-96" r="8" fill="${accent}" opacity="0.4"/>
    </g>

    <ellipse cx="800" cy="540" rx="720" ry="260" fill="${accent}" opacity="0.05" filter="url(#${id}-blur)"/>
    ${motes(seed + 5, 18, accent, 300)}
    `,
    accent,
  );
}

/* ------------------------------------------------------------------ */
/* Praça                                                               */
/* ------------------------------------------------------------------ */

function praca({ idPrefix, variant = 'manha', seed = 7, accent = '#57c785' }) {
  const id = `${idPrefix}-p`;
  const palette = sky(variant);
  return frame(
    id,
    `
    <rect width="1600" height="900" fill="url(#${id}-sky)"/>
    <circle cx="1200" cy="170" r="52" fill="${palette.sun}" opacity="0.8"/>
    ${city(420, '#294a5e', seed + 4, { scale: 1, opacity: 0.9 })}

    <rect x="0" y="420" width="1600" height="480" fill="#1d3040"/>
    <path d="M0 420 L1600 420" stroke="#2c4a5e" stroke-width="4"/>

    <g>
      <path d="M0 620 C280 580 460 640 760 610 C1060 580 1300 640 1600 600 L1600 900 L0 900Z" fill="#172936"/>
      <path d="M0 700 C260 670 480 720 800 690 C1120 660 1320 720 1600 690" fill="none" stroke="#2c4a5e" stroke-width="6" opacity="0.5"/>
      <path d="M300 900 L520 620 M1300 900 L1080 620" stroke="#0f1d29" stroke-width="2" opacity="0.4"/>
    </g>

    <g>
      <rect x="760" y="600" width="380" height="26" rx="6" fill="#2f4a5e"/>
      <rect x="790" y="626" width="18" height="110" fill="#1a2c3a"/>
      <rect x="1092" y="626" width="18" height="110" fill="#1a2c3a"/>
      <rect x="740" y="600" width="30" height="90" rx="4" fill="#2f4a5e"/>
      <rect x="1130" y="600" width="30" height="90" rx="4" fill="#2f4a5e"/>
      <path d="M800 640 L1080 640" stroke="#0f1d29" stroke-width="4" opacity="0.4"/>
    </g>

    <g>
      <rect x="300" y="360" width="26" height="330" fill="#1c3244"/>
      <circle cx="313" cy="350" r="92" fill="#1f4a46" opacity="0.9"/>
      <circle cx="390" cy="380" r="62" fill="#255a50" opacity="0.8"/>
      <circle cx="240" cy="390" r="54" fill="#255a50" opacity="0.7"/>
      <circle cx="330" cy="300" r="50" fill="#2c6a58" opacity="0.7"/>
    </g>
    <g>
      <rect x="1340" y="380" width="24" height="310" fill="#1c3244"/>
      <circle cx="1352" cy="370" r="84" fill="#1f4a46" opacity="0.9"/>
      <circle cx="1420" cy="400" r="56" fill="#255a50" opacity="0.8"/>
      <circle cx="1280" cy="410" r="50" fill="#255a50" opacity="0.7"/>
    </g>

    <g>
      <rect x="560" y="420" width="18" height="230" fill="#12212e"/>
      <rect x="530" y="410" width="80" height="16" rx="6" fill="#1c3244"/>
      <circle cx="569" cy="392" r="28" fill="${accent}" opacity="0.2" filter="url(#${id}-soft)"/>
      <circle cx="569" cy="392" r="12" fill="${accent}" opacity="0.55"/>
      <rect x="1010" y="440" width="18" height="210" fill="#12212e"/>
      <rect x="980" y="430" width="80" height="16" rx="6" fill="#1c3244"/>
      <circle cx="1019" cy="412" r="28" fill="${accent}" opacity="0.2" filter="url(#${id}-soft)"/>
      <circle cx="1019" cy="412" r="12" fill="${accent}" opacity="0.55"/>
    </g>

    <g transform="translate(680 250)">
      <rect width="240" height="130" rx="8" fill="#0f1d29" stroke="#2c4a5e"/>
      <rect x="14" y="14" width="212" height="102" rx="4" fill="${accent}" opacity="0.18"/>
      <path d="M34 50 L100 50 M34 74 L140 74 M34 98 L86 98" stroke="${accent}" stroke-width="5" opacity="0.5"/>
    </g>

    ${people(seed + 8, 8, 640, '#07121c', accent, 0.85)}
    ${motes(seed + 3, 24, '#ffe7b0', 320)}
    `,
    accent,
  );
}

/* ------------------------------------------------------------------ */
/* Arena LOUD                                                          */
/* ------------------------------------------------------------------ */

function loud({ idPrefix, variant = 'day', seed = 7, accent = '#19c2b8' }) {
  const id = `${idPrefix}-a`;
  return frame(
    id,
    `
    <rect width="1600" height="900" fill="#03080d"/>
    <rect x="0" y="0" width="1600" height="620" fill="#06121b"/>
    <rect x="0" y="620" width="1600" height="280" fill="#020609"/>

    <g opacity="0.5">
      ${Array.from({ length: 9 })
        .map(
          (_, index) => `
        <path d="M${800 + index * 20} 0 L${300 + index * 120} 620" stroke="${accent}" stroke-width="2" opacity="0.18"/>`,
        )
        .join('')}
    </g>

    <g>
      <rect x="260" y="90" width="1080" height="430" rx="12" fill="#02070b" stroke="${accent}" stroke-opacity="0.4" stroke-width="4"/>
      <rect x="286" y="116" width="1028" height="378" rx="6" fill="#071822"/>
      <g opacity="0.85">
        <circle cx="800" cy="300" r="120" fill="none" stroke="${accent}" stroke-width="3" opacity="0.35"/>
        <circle cx="800" cy="300" r="80" fill="none" stroke="${accent}" stroke-width="2" opacity="0.25"/>
        <path d="M680 300 L740 240 L800 300 L860 240 L920 300" fill="none" stroke="${accent}" stroke-width="7" opacity="0.65"/>
        <path d="M680 300 L740 360 L800 300 L860 360 L920 300" fill="none" stroke="${accent}" stroke-width="7" opacity="0.35"/>
        <text x="800" y="480" fill="${accent}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="22" letter-spacing="12" opacity="0.6">O PRÓXIMO PASSO</text>
      </g>
      <ellipse cx="800" cy="300" rx="460" ry="180" fill="${accent}" opacity="0.06" filter="url(#${id}-blur)"/>
    </g>

    <g>
      <path d="M220 620 L520 520 L1080 520 L1380 620Z" fill="#071822"/>
      <path d="M320 620 L560 560 L1040 560 L1280 620Z" fill="#0a2130"/>
      <path d="M400 620 L600 588 L1000 588 L1200 620Z" fill="${accent}" opacity="0.12"/>
      <g stroke="${accent}" stroke-width="3" opacity="0.4">
        <path d="M440 620 L440 570 M520 620 L520 560 M1080 620 L1080 560 M1160 620 L1160 570"/>
      </g>
    </g>

    <g>
      <g fill="#050b11">
        ${Array.from({ length: 26 })
          .map((_, index) => {
            const x = 40 + index * 62;
            const y = 660 + (index % 3) * 26;
            return `<circle cx="${x}" cy="${y}" r="${16 + (index % 4) * 2}"/><path d="M${x - 26} ${y + 80} C${x - 30} ${y + 24} ${x + 30} ${y + 24} ${x + 26} ${y + 80}Z"/>`;
          })
          .join('')}
      </g>
      <g fill="${accent}" opacity="0.18">
        ${Array.from({ length: 40 })
          .map((_, index) => `<circle cx="${30 + index * 40}" cy="${720 + (index % 4) * 18}" r="3"/>`)
          .join('')}
      </g>
    </g>

    <g>
      <rect x="60" y="120" width="30" height="320" rx="8" fill="#0b1b26"/>
      <rect x="1510" y="120" width="30" height="320" rx="8" fill="#0b1b26"/>
      <g fill="${accent}" opacity="0.5">
        <rect x="66" y="150" width="18" height="60" rx="4"/>
        <rect x="66" y="240" width="18" height="60" rx="4"/>
        <rect x="1516" y="150" width="18" height="60" rx="4"/>
        <rect x="1516" y="240" width="18" height="60" rx="4"/>
      </g>
      <ellipse cx="800" cy="180" rx="520" ry="120" fill="${accent}" opacity="0.08" filter="url(#${id}-blur)"/>
    </g>

    <g>
      <path d="M760 620 L800 560 L840 620Z" fill="${accent}" opacity="0.25"/>
      <circle cx="800" cy="600" r="6" fill="${accent}" opacity="0.8"/>
    </g>

    ${motes(seed + 6, 30, accent, 380)}
    `,
    accent,
  );
}

/* ------------------------------------------------------------------ */
/* API                                                                 */
/* ------------------------------------------------------------------ */

const RENDERERS = {
  quarto,
  cozinha,
  rua,
  onibus,
  escola,
  lanhouse,
  discord,
  praca,
  loud,
};

export function loudSceneBlock({
  kind = 'quarto',
  idPrefix = 'loud-scene',
  variant = 'manha',
  seed = 7,
  accent = '#19c2b8',
  className = '',
  veil = 'bottom',
} = {}) {
  const render = RENDERERS[kind] ?? quarto;
  const svg = render({ idPrefix, variant, seed, accent });
  return `<div class="loud-scene loud-scene--${escapeKind(kind)} loud-scene--veil-${veil} ${className}" data-scene-kind="${escapeKind(kind)}">
    ${svg}
    <div class="loud-scene__veil" aria-hidden="true"></div>
    <div class="loud-scene__grain" aria-hidden="true"></div>
  </div>`;
}

function escapeKind(kind) {
  return String(kind).replace(/[^a-z0-9-]/gi, '');
}

export default loudSceneBlock;
