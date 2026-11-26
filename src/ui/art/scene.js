function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function crowd(seed, count = 70) {
  const random = seededRandom(seed);
  return Array.from({ length: count }, () => {
    const x = 90 + random() * 1420;
    const y = 548 + random() * 104;
    const radius = 0.8 + random() * 2.4;
    const opacity = 0.12 + random() * 0.38;
    const color = random() > 0.68 ? '#cfe4f3' : '#7fa6c2';
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(2)}" fill="${color}" opacity="${opacity.toFixed(2)}"/>`;
  }).join('');
}

function motes(seed, count = 26) {
  const random = seededRandom(seed);
  return Array.from({ length: count }, (_, index) => {
    const x = 120 + random() * 1360;
    const y = 220 + random() * 660;
    const radius = 0.6 + random() * 1.7;
    const delay = (random() * 14).toFixed(2);
    const duration = (12 + random() * 12).toFixed(2);
    return `<circle class="scene-mote" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(2)}" fill="#d8ebf7" opacity="${(0.1 + random() * 0.32).toFixed(2)}" style="animation-delay:-${delay}s;animation-duration:${duration}s;--drift:${(random() * 30 - 15).toFixed(1)}px"/>`;
  }).join('');
}

function player(x, y, scale, accent, prefix) {
  return `
    <g transform="translate(${x} ${y}) scale(${scale})" opacity="0.97">
      <ellipse cx="4" cy="4" rx="72" ry="12" fill="#000" opacity="0.35"/>
      <g fill="#02060b">
        <ellipse cx="0" cy="-211" rx="18" ry="21"/>
        <path d="M-18 -209 C-21 -230 -9 -240 2 -238 C15 -235 21 -224 18 -209 C10 -217 -8 -218 -18 -209Z"/>
        <path d="M-9 -194 L9 -194 L11 -176 L-11 -176Z"/>
        <path d="M-23 -184 C-36 -171 -42 -144 -39 -114 L-36 -96 L-25 -95 L-19 -136 L-12 -176 L12 -176 L19 -136 L25 -95 L36 -96 L39 -114 C42 -144 36 -171 23 -184 C12 -174 -12 -174 -23 -184Z"/>
        <path d="M-24 -177 C-38 -156 -47 -127 -50 -97 L-41 -95 C-36 -127 -29 -152 -18 -171Z"/>
        <path d="M24 -177 C38 -156 47 -127 50 -97 L41 -95 C36 -127 29 -152 18 -171Z"/>
        <path d="M-22 -104 L22 -104 L27 -64 L-27 -64Z"/>
        <path d="M-25 -68 L-5 -68 L-3 -6 L-16 -6 L-21 -38 L-28 -6 L-40 -6Z"/>
        <path d="M5 -68 L25 -68 L39 -6 L27 -6 L21 -38 L16 -6 L3 -6Z"/>
        <path d="M-28 -7 L-14 -7 L-12 2 L-34 2Z"/>
        <path d="M3 -7 L17 -7 L36 2 L14 2Z"/>
      </g>
      <text x="0" y="-132" text-anchor="middle" font-family="Manrope, sans-serif" font-size="17" font-weight="700" letter-spacing="2" fill="${accent}" opacity="0.16">10</text>
      <path d="M23 -184 C36 -171 42 -144 39 -114 L36 -96" fill="none" stroke="${accent}" stroke-width="2" opacity="0.3"/>
      <path d="M18 -209 C21 -224 15 -235 2 -238" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.32"/>
      <path d="M24 -177 C38 -156 47 -127 50 -97" fill="none" stroke="${accent}" stroke-width="1.4" opacity="0.18"/>
      <path d="M15 -70 L18 -38" fill="none" stroke="${accent}" stroke-width="1.4" opacity="0.2"/>
      <ellipse cx="0" cy="-211" rx="18" ry="21" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.28"/>
      <g transform="translate(62 2)">
        <circle r="13" fill="#07121c" stroke="#9fc5dd" stroke-opacity="0.26"/>
        <path d="M-8 -3 Q0 3 8 -3 M-4 8 Q1 2 5 8" fill="none" stroke="#9fc5dd" stroke-opacity="0.16" stroke-width="1"/>
      </g>
      <ellipse cx="0" cy="3" rx="28" ry="4.5" fill="#000" opacity="0.36"/>
    </g>`;
}

export function stadiumScene({ idPrefix = 'stadium', variant = 'night', seed = 7, accent = '#7fb6d9' } = {}) {
  const p = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  const glowX = variant === 'splash' ? 1050 : 950;
  const cloudOpacity = variant === 'splash' ? 0.16 : 0.1;

  return `
  <svg class="scene__svg scene__svg--stadium" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.48" stop-color="#071424"/>
        <stop offset="0.78" stop-color="#0c2236"/>
        <stop offset="1" stop-color="#0a1a2a"/>
      </linearGradient>
      <radialGradient id="${p}-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#d7ecf9" stop-opacity="0.72"/>
        <stop offset="0.18" stop-color="#8fc4e2" stop-opacity="0.4"/>
        <stop offset="0.5" stop-color="#4a84ab" stop-opacity="0.14"/>
        <stop offset="1" stop-color="#193a54" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${p}-beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d8ecfa" stop-opacity="0.28"/>
        <stop offset="1" stop-color="#7fb6d9" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${p}-field" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#102a2b"/>
        <stop offset="0.45" stop-color="#0a1d21"/>
        <stop offset="1" stop-color="#040b10"/>
      </linearGradient>
      <linearGradient id="${p}-stands" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#08111d"/>
        <stop offset="1" stop-color="#03070d"/>
      </linearGradient>
      <linearGradient id="${p}-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8ab4cf" stop-opacity="0"/>
        <stop offset="0.6" stop-color="#8ab4cf" stop-opacity="0.12"/>
        <stop offset="1" stop-color="#8ab4cf" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${p}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f2f9ff"/>
        <stop offset="0.22" stop-color="#bcdcf0"/>
        <stop offset="1" stop-color="#7fb6d9" stop-opacity="0"/>
      </radialGradient>
      <filter id="${p}-blur-lg" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="38"/>
      </filter>
      <filter id="${p}-blur-md" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
      <filter id="${p}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.4"/>
      </filter>
      <clipPath id="${p}-pitch">
        <path d="M0 668 Q400 610 800 616 T1600 658 L1600 1000 L0 1000Z"/>
      </clipPath>
    </defs>

    <rect width="1600" height="1000" fill="url(#${p}-sky)"/>
    <ellipse cx="${glowX}" cy="352" rx="690" ry="455" fill="url(#${p}-glow)"/>
    <ellipse cx="760" cy="560" rx="880" ry="150" fill="#8ab4cf" opacity="${cloudOpacity}" filter="url(#${p}-blur-lg)"/>
    <path d="M0 520 L170 492 L220 510 L310 486 L390 508 L520 480 L610 504 L720 478 L840 508 L980 482 L1090 510 L1200 484 L1330 506 L1430 488 L1600 516 L1600 660 L0 660Z" fill="#03080f" opacity="0.72"/>

    <g opacity="0.9">
      <path d="M0 700 Q380 596 800 604 T1600 676 L1600 1000 L0 1000Z" fill="url(#${p}-stands)"/>
      <path d="M0 690 Q380 592 800 600 T1600 668" fill="none" stroke="#8fb6ce" stroke-opacity="0.12" stroke-width="2"/>
      <g filter="url(#${p}-blur-sm)" >${crowd(seed)}</g>
    </g>

    <g opacity="0.9">
      <rect x="242" y="220" width="7" height="390" fill="#03080e"/>
      <rect x="1372" y="214" width="7" height="398" fill="#03080e"/>
      <g>
        <rect x="196" y="204" width="104" height="46" rx="3" fill="#050b12" stroke="#6e94ad" stroke-opacity="0.24"/>
        <g fill="#e8f5ff">
          <rect x="204" y="211" width="20" height="11" rx="1"/>
          <rect x="230" y="211" width="20" height="11" rx="1"/>
          <rect x="256" y="211" width="20" height="11" rx="1"/>
          <rect x="204" y="227" width="20" height="11" rx="1"/>
          <rect x="230" y="227" width="20" height="11" rx="1"/>
          <rect x="256" y="227" width="20" height="11" rx="1"/>
        </g>
        <ellipse cx="248" cy="227" rx="250" ry="190" fill="url(#${p}-lamp)" opacity="0.32" filter="url(#${p}-blur-lg)"/>
      </g>
      <g>
        <rect x="1320" y="198" width="104" height="46" rx="3" fill="#050b12" stroke="#6e94ad" stroke-opacity="0.24"/>
        <g fill="#e8f5ff">
          <rect x="1328" y="205" width="20" height="11" rx="1"/>
          <rect x="1354" y="205" width="20" height="11" rx="1"/>
          <rect x="1380" y="205" width="20" height="11" rx="1"/>
          <rect x="1328" y="221" width="20" height="11" rx="1"/>
          <rect x="1354" y="221" width="20" height="11" rx="1"/>
          <rect x="1380" y="221" width="20" height="11" rx="1"/>
        </g>
        <ellipse cx="1372" cy="221" rx="270" ry="200" fill="url(#${p}-lamp)" opacity="0.3" filter="url(#${p}-blur-lg)"/>
      </g>
      <path class="scene-beam" d="M248 232 L690 690 L900 748 L268 252Z" fill="url(#${p}-beam)"/>
      <path class="scene-beam" d="M1372 226 L1190 718 L930 765 L1350 248Z" fill="url(#${p}-beam)" opacity="0.6"/>
      <path d="M1580 40 L1420 470 L1470 512 L1600 150Z" fill="#a9cee4" opacity="0.03"/>
    </g>

    <g clip-path="url(#${p}-pitch)">
      <path d="M0 668 Q400 610 800 616 T1600 658 L1600 1000 L0 1000Z" fill="url(#${p}-field)"/>
      <g opacity="0.26">
        <path d="M0 706 Q400 647 800 650 T1600 696 L1600 738 Q1180 690 800 687 T0 748Z" fill="#163433"/>
        <path d="M0 802 Q400 742 800 748 T1600 792 L1600 850 Q1180 802 800 796 T0 858Z" fill="#132c2e"/>
        <path d="M0 922 Q400 868 800 874 T1600 910 L1600 976 Q1180 934 800 928 T0 984Z" fill="#0f2528"/>
      </g>
      <g fill="none" stroke="#d4e6f2" stroke-opacity="0.17" stroke-width="2">
        <path d="M0 704 Q400 646 800 650 T1600 692"/>
        <path d="M560 656 L500 1000"/>
        <path d="M1080 658 L1180 1000"/>
        <ellipse cx="820" cy="900" rx="250" ry="72"/>
      </g>
      <g opacity="0.28" fill="none" stroke="#d9ebf7" stroke-width="1.6">
        <path d="M6 626 L6 806 L322 788 L322 650Z"/>
        <path d="M6 704 L322 718"/>
        <path d="M110 632 L110 802 M205 636 L205 797 M280 642 L280 793"/>
        <path d="M6 645 L320 670 M6 690 L321 705 M6 742 L321 748 M6 786 L322 788"/>
        <path d="M322 650 Q380 652 392 692 Q382 748 322 788"/>
      </g>
    </g>

    <ellipse cx="760" cy="640" rx="760" ry="86" fill="url(#${p}-haze)"/>
    <ellipse cx="1030" cy="760" rx="220" ry="62" fill="#9bc4dc" opacity="0.05" filter="url(#${p}-blur-md)"/>
    ${player(variant === 'splash' ? 1120 : 1000, 852, variant === 'splash' ? 1.48 : 1.24, accent, p)}
    <g class="scene-dust">${motes(seed + 5)}</g>
    <rect width="1600" height="1000" fill="none"/>
  </svg>`;
}

export function tunnelScene({ idPrefix = 'tunnel', seed = 11, accent = '#7fb6d9' } = {}) {
  const p = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');

  return `
  <svg class="scene__svg scene__svg--tunnel" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${p}-wall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.72" stop-color="#060e18"/>
        <stop offset="1" stop-color="#0a1826"/>
      </linearGradient>
      <linearGradient id="${p}-wall-r" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.72" stop-color="#060e18"/>
        <stop offset="1" stop-color="#0a1826"/>
      </linearGradient>
      <linearGradient id="${p}-opening" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2b4d63"/>
        <stop offset="0.28" stop-color="#608aa3"/>
        <stop offset="0.48" stop-color="#a7cbdd"/>
        <stop offset="0.57" stop-color="#c5dfee"/>
        <stop offset="0.62" stop-color="#82a9bd"/>
        <stop offset="0.66" stop-color="#274550"/>
        <stop offset="0.76" stop-color="#102a2d"/>
        <stop offset="1" stop-color="#050d10"/>
      </linearGradient>
      <linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#091722"/>
        <stop offset="1" stop-color="#02050a"/>
      </linearGradient>
      <radialGradient id="${p}-halo" cx="50%" cy="52%" r="50%">
        <stop offset="0" stop-color="#d4eaf7" stop-opacity="0.48"/>
        <stop offset="0.42" stop-color="#7cb0cf" stop-opacity="0.16"/>
        <stop offset="1" stop-color="#1c3a54" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${p}-lamp" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#d9eefc" stop-opacity="0"/>
        <stop offset="0.5" stop-color="#eaf6ff" stop-opacity="0.8"/>
        <stop offset="1" stop-color="#d9eefc" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${p}-spill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bcdcee" stop-opacity="0.16"/>
        <stop offset="1" stop-color="#bcdcee" stop-opacity="0"/>
      </linearGradient>
      <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="34"/>
      </filter>
      <filter id="${p}-blur-small" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <clipPath id="${p}-exit">
        <path d="M646 300 L1002 300 L1070 906 L572 906Z"/>
      </clipPath>
    </defs>

    <rect width="1600" height="1000" fill="#02050a"/>
    <ellipse cx="824" cy="520" rx="560" ry="470" fill="url(#${p}-halo)" opacity="0.5" filter="url(#${p}-blur)"/>

    <g clip-path="url(#${p}-exit)">
      <rect x="560" y="280" width="530" height="650" fill="url(#${p}-opening)"/>
      <ellipse cx="820" cy="636" rx="300" ry="72" fill="#d4eaf7" opacity="0.16" filter="url(#${p}-blur-small)"/>
      <path d="M560 610 L1090 610 L1090 700 L560 700Z" fill="#0b2027" opacity="0.62"/>
      <path d="M560 640 Q700 620 820 624 T1090 638" fill="none" stroke="#cfe7f4" stroke-width="2" opacity="0.2"/>
      <g fill="#061218" opacity="0.88">
        <path d="M560 660 L600 646 L640 656 L690 642 L730 654 L790 640 L840 654 L900 642 L950 656 L1000 640 L1050 654 L1090 646 L1090 720 L560 720Z"/>
      </g>
      <g opacity="0.35" filter="url(#${p}-blur-small)">
        <path d="M610 676 Q820 654 1030 676 L1048 824 Q820 796 592 824Z" fill="#123b33"/>
        <g fill="none" stroke="#d8ebf7" stroke-width="1.2">
          <path d="M640 690 L632 862 M650 690 L640 860 M660 690 L650 858"/>
          <path d="M640 690 Q820 668 1000 690"/>
          <path d="M650 760 Q820 740 990 760"/>
        </g>
      </g>
      <g transform="translate(820 884) scale(0.92)">
        <ellipse cx="4" cy="3" rx="48" ry="8" fill="#000" opacity="0.35"/>
        <g fill="#02060b">
          <ellipse cx="0" cy="-203" rx="17" ry="21"/>
          <path d="M-17 -201 C-20 -222 -8 -232 2 -230 C15 -227 20 -216 18 -201 C10 -209 -7 -210 -17 -201Z"/>
          <path d="M-15 -184 C-24 -168 -28 -141 -24 -110 L-31 -22 L-19 -19 L-5 -86 L-1 3 L12 3 L15 -82 L27 -19 L39 -22 L31 -110 C35 -141 29 -168 20 -184 C11 -176 -7 -176 -15 -184Z"/>
          <path d="M-20 -176 C-32 -156 -40 -124 -42 -92 L-34 -90 C-29 -123 -23 -149 -13 -168Z"/>
          <path d="M20 -176 C33 -155 41 -124 43 -92 L35 -90 C29 -123 23 -148 13 -168Z"/>
        </g>
        <path d="M20 -184 C29 -168 35 -141 31 -110 L39 -22" fill="none" stroke="${accent}" stroke-width="1.6" opacity="0.3"/>
        <ellipse cx="0" cy="-203" rx="17" ry="21" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.26"/>
      </g>
      <path d="M560 906 L1070 906 L1090 1000 L540 1000Z" fill="${accent}" opacity="0.045"/>
    </g>

    <path d="M0 0 L646 300 L572 906 L0 1000Z" fill="url(#${p}-wall)"/>
    <path d="M1600 0 L1002 300 L1070 906 L1600 1000Z" fill="url(#${p}-wall-r)"/>
    <path d="M0 0 L1600 0 L1002 300 L646 300Z" fill="#02050a"/>
    <path d="M0 1000 L572 906 L1070 906 L1600 1000Z" fill="url(#${p}-floor)"/>

    <g fill="none" stroke="#9fc9e1" opacity="0.07">
      <path d="M0 120 L646 333"/>
      <path d="M0 330 L614 480"/>
      <path d="M1600 120 L1002 333"/>
      <path d="M1600 330 L1034 480"/>
      <path d="M100 1000 L590 906"/>
      <path d="M1500 1000 L1052 906"/>
    </g>

    <path d="M646 300 L1002 300 L1070 906 L572 906Z" fill="none" stroke="#a9d0e6" stroke-opacity="0.16" stroke-width="3"/>
    <path d="M646 300 L572 906" fill="none" stroke="${accent}" stroke-opacity="0.12" stroke-width="7"/>
    <path d="M1002 300 L1070 906" fill="none" stroke="#d8ebf7" stroke-opacity="0.06" stroke-width="7"/>

    <g opacity="0.78">
      <g>
        <rect x="246" y="104" width="190" height="5" rx="2" fill="url(#${p}-lamp)"/>
        <ellipse cx="341" cy="108" rx="150" ry="50" fill="#b9daed" opacity="0.09" filter="url(#${p}-blur)"/>
      </g>
      <g>
        <rect x="1164" y="104" width="190" height="5" rx="2" fill="url(#${p}-lamp)"/>
        <ellipse cx="1259" cy="108" rx="150" ry="50" fill="#b9daed" opacity="0.09" filter="url(#${p}-blur)"/>
      </g>
      <g>
        <rect x="120" y="430" width="130" height="3" rx="2" fill="url(#${p}-lamp)" opacity="0.48"/>
        <rect x="1350" y="430" width="130" height="3" rx="2" fill="url(#${p}-lamp)" opacity="0.48"/>
      </g>
      <path d="M590 906 L650 906 L668 1000 L540 1000Z" fill="url(#${p}-spill)"/>
      <path d="M990 906 L1050 906 L1090 1000 L962 1000Z" fill="url(#${p}-spill)" opacity="0.8"/>
    </g>

    <g opacity="0.62">
      <path d="M440 930 L520 930 L532 1000 L414 1000Z" fill="#a9d0e6" opacity="0.05"/>
      <path d="M1090 930 L1170 930 L1196 1000 L1078 1000Z" fill="#a9d0e6" opacity="0.04"/>
    </g>

    <g class="scene-dust">${motes(seed + 9, 26)}</g>
  </svg>`;
}

const TIME_PALETTES = {
  dawn: {
    sky: ['#04070e', '#0b1522', '#28323d', '#8a5a45'],
    sun: '#e7a36f',
    sunGlow: 0.36,
    haze: '#c58f6b',
    ground: '#08100f',
    ambient: '#9db8c9',
    window: '#e9c48f',
    stars: true,
  },
  morning: {
    sky: ['#061019', '#123047', '#3f6f8c', '#a9cfe2'],
    sun: '#f6e6c8',
    sunGlow: 0.3,
    haze: '#a8c8d8',
    ground: '#0a1716',
    ambient: '#a9cee4',
    window: '#f1d6a4',
    stars: false,
  },
  day: {
    sky: ['#07131f', '#1b4a66', '#6ca3bf', '#d9edf8'],
    sun: '#f7f2df',
    sunGlow: 0.26,
    haze: '#cfe6f2',
    ground: '#0b1a17',
    ambient: '#cfe6f2',
    window: '#f2e1b5',
    stars: false,
  },
  afternoon: {
    sky: ['#080f16', '#2a3b45', '#7c6a58', '#d69a63'],
    sun: '#f2c27f',
    sunGlow: 0.32,
    haze: '#d8a77c',
    ground: '#0c1714',
    ambient: '#d8b18a',
    window: '#f2cf93',
    stars: false,
  },
  evening: {
    sky: ['#06080f', '#1a1722', '#4a3040', '#a05a52'],
    sun: '#e88f6c',
    sunGlow: 0.3,
    haze: '#b0786c',
    ground: '#08100f',
    ambient: '#c99a8c',
    window: '#f0c08a',
    stars: true,
  },
  night: {
    sky: ['#02050a', '#06101d', '#0a1c2e', '#1c354b'],
    sun: '#cfe4f3',
    sunGlow: 0.22,
    haze: '#7fa6c2',
    ground: '#050d10',
    ambient: '#8fb6c9',
    window: '#e8c48a',
    stars: true,
  },
  break: {
    sky: ['#071019', '#183246', '#4c7389', '#b9d4e2'],
    sun: '#e6f2fa',
    sunGlow: 0.24,
    haze: '#b8d2df',
    ground: '#0a1716',
    ambient: '#b8d2df',
    window: '#ecd7a6',
    stars: false,
  },
};

function timePalette(variant) {
  return TIME_PALETTES[variant] ?? TIME_PALETTES.day;
}

function starField(seed, count = 70) {
  const random = seededRandom(seed);
  return Array.from({ length: count }, () => {
    const x = random() * 1600;
    const y = random() * 400;
    const radius = 0.5 + random() * 1.3;
    const opacity = 0.12 + random() * 0.5;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(2)}" fill="#d8ebf7" opacity="${opacity.toFixed(2)}"/>`;
  }).join('');
}

function windowGrid(
  seed,
  { x, y, cols, rows, width, height, gapX, gapY, color = '#e8c48a', opacity = 0.5 },
) {
  const random = seededRandom(seed);
  let markup = '';
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (random() > 0.52) continue;
      const wx = x + col * (width + gapX);
      const wy = y + row * (height + gapY);
      markup += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="${width}" height="${height}" rx="1" fill="${color}" opacity="${(opacity * (0.5 + random() * 0.7)).toFixed(2)}"/>`;
    }
  }
  return markup;
}

function streetFigure(x, y, scale, accent) {
  return `
    <g transform="translate(${x} ${y}) scale(${scale})" opacity="0.9">
      <ellipse cx="3" cy="4" rx="46" ry="9" fill="#000" opacity="0.32"/>
      <g fill="#02060b">
        <ellipse cx="0" cy="-196" rx="16" ry="19"/>
        <path d="M-16 -194 C-19 -214 -8 -223 2 -221 C14 -218 19 -208 17 -194 C9 -202 -7 -203 -16 -194Z"/>
        <path d="M-13 -178 C-22 -160 -25 -132 -21 -102 L-28 -18 L-17 -15 L-5 -82 L-1 3 L11 3 L14 -78 L26 -16 L37 -19 L29 -102 C33 -132 27 -160 18 -178 C10 -170 -6 -170 -13 -178Z"/>
        <path d="M-18 -170 C-30 -150 -38 -118 -40 -86 L-32 -84 C-27 -117 -21 -143 -11 -162Z"/>
        <path d="M18 -170 C31 -149 39 -118 41 -86 L33 -84 C27 -117 21 -142 11 -162Z"/>
      </g>
      <path d="M18 -178 C27 -160 33 -132 29 -102 L37 -19" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.28"/>
      <ellipse cx="0" cy="-196" rx="16" ry="19" fill="none" stroke="${accent}" stroke-width="1.1" opacity="0.24"/>
    </g>`;
}

export function streetScene({ idPrefix = 'street', variant = 'day', seed = 7, accent = '#7fb6d9' } = {}) {
  const p = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  const t = timePalette(variant);

  return `
  <svg class="scene__svg scene__svg--street" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.sky[0]}"/>
        <stop offset="0.4" stop-color="${t.sky[1]}"/>
        <stop offset="0.72" stop-color="${t.sky[2]}"/>
        <stop offset="1" stop-color="${t.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${p}-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.ambient}" stop-opacity="0.28"/>
        <stop offset="1" stop-color="${t.ground}" stop-opacity="0.9"/>
      </linearGradient>
      <linearGradient id="${p}-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a141c"/>
        <stop offset="0.5" stop-color="#060c12"/>
        <stop offset="1" stop-color="#02050a"/>
      </linearGradient>
      <linearGradient id="${p}-house" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0c151d"/>
        <stop offset="1" stop-color="#04080d"/>
      </linearGradient>
      <radialGradient id="${p}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${t.sun}" stop-opacity="0.9"/>
        <stop offset="0.22" stop-color="${t.sun}" stop-opacity="0.35"/>
        <stop offset="1" stop-color="${t.sun}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${p}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${t.window}" stop-opacity="0.55"/>
        <stop offset="1" stop-color="${t.window}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="26"/>
      </filter>
      <filter id="${p}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${p}-sky)"/>
    ${t.stars ? `<g>${starField(seed + 2)}</g>` : ''}
    <ellipse cx="1180" cy="430" rx="420" ry="330" fill="url(#${p}-sun)" filter="url(#${p}-blur)"/>
    <circle cx="1180" cy="430" r="34" fill="${t.sun}" opacity="0.55"/>
    <ellipse cx="760" cy="510" rx="900" ry="120" fill="${t.haze}" opacity="0.12" filter="url(#${p}-blur)"/>

    <rect x="0" y="438" width="1600" height="120" fill="url(#${p}-sea)"/>
    <g fill="none" stroke="${t.ambient}" stroke-opacity="0.16" stroke-width="1.4">
      <path d="M0 470 Q200 462 400 470 T800 468 T1200 472 T1600 466"/>
      <path d="M0 500 Q260 492 520 500 T1040 498 T1600 502"/>
      <path d="M0 530 Q300 522 600 530 T1200 528 T1600 532"/>
    </g>

    <path d="M0 470 L70 452 L130 464 L196 438 L260 458 L340 446 L430 462 L520 440 L620 460 L700 448 L790 462 L880 442 L980 460 L1080 446 L1180 462 L1280 444 L1380 460 L1480 448 L1600 464 L1600 570 L0 570Z" fill="#04090f" opacity="0.88"/>
    <g opacity="0.6">
      ${windowGrid(seed + 7, { x: 100, y: 470, cols: 5, rows: 2, width: 9, height: 12, gapX: 26, gapY: 22, color: t.window, opacity: 0.4 })}
      ${windowGrid(seed + 9, { x: 900, y: 468, cols: 7, rows: 2, width: 9, height: 12, gapX: 30, gapY: 22, color: t.window, opacity: 0.34 })}
    </g>

    <g>
      <path d="M-60 306 L150 250 L360 306 L360 700 L-60 700Z" fill="url(#${p}-house)"/>
      <path d="M-80 312 L150 238 L382 312 L360 330 L150 266 L-58 330Z" fill="#03070b"/>
      <path d="M-60 306 L150 250 L360 306" fill="none" stroke="${t.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      ${windowGrid(seed + 12, { x: 22, y: 360, cols: 3, rows: 3, width: 42, height: 54, gapX: 26, gapY: 30, color: t.window, opacity: 0.62 })}
      <rect x="236" y="430" width="66" height="118" rx="2" fill="#02060a"/>
      <rect x="248" y="444" width="42" height="48" fill="${t.window}" opacity="0.16"/>
      <path d="M-60 690 L360 690 L360 700 L-60 700Z" fill="#010407"/>
    </g>

    <g>
      <path d="M1240 316 L1450 258 L1660 316 L1660 700 L1240 700Z" fill="url(#${p}-house)"/>
      <path d="M1218 322 L1450 246 L1682 322 L1660 340 L1450 274 L1240 340Z" fill="#03070b"/>
      <path d="M1240 316 L1450 258 L1660 316" fill="none" stroke="${t.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      ${windowGrid(seed + 15, { x: 1290, y: 370, cols: 3, rows: 3, width: 42, height: 54, gapX: 28, gapY: 30, color: t.window, opacity: 0.58 })}
      <rect x="1270" y="440" width="64" height="112" rx="2" fill="#02060a"/>
      <rect x="1282" y="454" width="40" height="44" fill="${t.window}" opacity="0.14"/>
      <path d="M1240 690 L1660 690 L1660 700 L1240 700Z" fill="#010407"/>
    </g>

    <path d="M0 1000 L610 566 L990 566 L1600 1000Z" fill="url(#${p}-road)"/>
    <path d="M0 1000 L560 620 L610 566 L640 566 L760 1000Z" fill="#0a1118" opacity="0.8"/>
    <path d="M1600 1000 L1040 620 L990 566 L960 566 L840 1000Z" fill="#0a1118" opacity="0.8"/>
    <g stroke="${t.ambient}" stroke-opacity="0.18" stroke-width="2">
      <path d="M0 1000 L610 566"/>
      <path d="M1600 1000 L990 566"/>
      <path d="M400 1000 L640 566" stroke-dasharray="30 26"/>
      <path d="M1200 1000 L960 566" stroke-dasharray="30 26"/>
    </g>

    <g>
      <rect x="416" y="404" width="7" height="258" fill="#02060a"/>
      <path d="M382 404 L457 404 L450 420 L389 420Z" fill="#050b12"/>
      <ellipse cx="419" cy="414" rx="70" ry="58" fill="url(#${p}-lamp)" opacity="0.6"/>
      <circle cx="419" cy="414" r="5" fill="${t.window}" opacity="0.85"/>
    </g>
    <g>
      <rect x="1178" y="420" width="7" height="240" fill="#02060a"/>
      <path d="M1144 420 L1219 420 L1212 436 L1151 436Z" fill="#050b12"/>
      <ellipse cx="1181" cy="430" rx="70" ry="58" fill="url(#${p}-lamp)" opacity="0.55"/>
      <circle cx="1181" cy="430" r="5" fill="${t.window}" opacity="0.8"/>
    </g>

    ${streetFigure(800, 856, 1.02, accent)}
    <g class="scene-dust">${motes(seed + 4, 22)}</g>
  </svg>`;
}

export function homeScene({ idPrefix = 'home', variant = 'morning', seed = 7, accent = '#c9aa79' } = {}) {
  const p = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  const t = timePalette(variant);

  return `
  <svg class="scene__svg scene__svg--home" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1218"/>
        <stop offset="0.62" stop-color="#0a1015"/>
        <stop offset="1" stop-color="#050a0e"/>
      </linearGradient>
      <linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a0d0f"/>
        <stop offset="1" stop-color="#030608"/>
      </linearGradient>
      <linearGradient id="${p}-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.sky[1]}"/>
        <stop offset="0.55" stop-color="${t.sky[2]}"/>
        <stop offset="1" stop-color="${t.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${p}-light" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.window}" stop-opacity="0.2"/>
        <stop offset="1" stop-color="${t.window}" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${p}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${t.window}" stop-opacity="0.5"/>
        <stop offset="1" stop-color="${t.window}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${p}-wall)"/>
    <rect x="0" y="742" width="1600" height="258" fill="url(#${p}-floor)"/>
    <path d="M0 742 L1600 742" stroke="${t.ambient}" stroke-opacity="0.1" stroke-width="2"/>

    <g>
      <rect x="1036" y="150" width="356" height="404" rx="4" fill="#03070b" stroke="#0d1a22" stroke-width="10"/>
      <rect x="1052" y="166" width="324" height="372" fill="url(#${p}-window)"/>
      <path d="M1052 430 Q1180 404 1376 424 L1376 538 L1052 538Z" fill="${t.ground}" opacity="0.82"/>
      <path d="M1052 420 L1376 404" stroke="${t.ambient}" stroke-opacity="0.24" stroke-width="2"/>
      <circle cx="1280" cy="248" r="30" fill="${t.sun}" opacity="0.35"/>
      <g fill="none" stroke="${t.ambient}" stroke-opacity="0.18" stroke-width="1.5">
        <path d="M1052 458 Q1190 440 1376 452"/>
        <path d="M1052 486 Q1190 468 1376 480"/>
        <path d="M1052 514 Q1190 496 1376 508"/>
      </g>
      <path d="M1214 166 L1214 538 M1052 348 L1376 348" stroke="#03070b" stroke-width="8"/>
      <path d="M1018 150 Q1030 330 1018 560 L1052 540 L1052 170Z" fill="#050a0e"/>
      <path d="M1410 150 Q1398 330 1410 560 L1376 540 L1376 170Z" fill="#050a0e"/>
      <path d="M1046 170 L960 742 L1140 742 L1070 170Z" fill="url(#${p}-light)"/>
      <path d="M1382 170 L1500 742 L1280 742 L1360 170Z" fill="url(#${p}-light)" opacity="0.6"/>
    </g>

    <g>
      <path d="M812 0 L812 44" stroke="#02060a" stroke-width="3"/>
      <path d="M748 44 L876 44 L900 84 L724 84Z" fill="#050b12"/>
      <ellipse cx="812" cy="78" rx="130" ry="90" fill="url(#${p}-lamp)" filter="url(#${p}-blur)"/>
      <ellipse cx="812" cy="78" rx="18" ry="8" fill="${t.window}" opacity="0.75"/>
    </g>

    <g>
      <rect x="120" y="286" width="352" height="14" rx="2" fill="#050b12"/>
      <rect x="140" y="300" width="12" height="70" fill="#04090e"/>
      <rect x="440" y="300" width="12" height="70" fill="#04090e"/>
      <g fill="#0b141a">
        <rect x="160" y="226" width="18" height="60" rx="2"/>
        <rect x="184" y="238" width="14" height="48" rx="2"/>
        <rect x="204" y="218" width="22" height="68" rx="2"/>
        <rect x="232" y="244" width="12" height="42" rx="2"/>
        <rect x="250" y="230" width="18" height="56" rx="2"/>
        <rect x="274" y="252" width="10" height="34" rx="2"/>
      </g>
      <g fill="${t.window}" opacity="0.2">
        <rect x="162" y="230" width="4" height="52"/>
        <rect x="206" y="222" width="4" height="60"/>
        <rect x="252" y="234" width="4" height="48"/>
      </g>
      <rect x="330" y="202" width="86" height="84" rx="3" fill="#050b12" stroke="${t.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M344 270 L362 240 L382 258 L398 226" fill="none" stroke="${t.ambient}" stroke-opacity="0.2" stroke-width="2"/>
      <circle cx="356" cy="226" r="6" fill="${t.window}" opacity="0.24"/>
    </g>

    <g>
      <rect x="700" y="664" width="470" height="26" rx="3" fill="#0a1116"/>
      <rect x="720" y="690" width="18" height="170" fill="#060c10"/>
      <rect x="1132" y="690" width="18" height="170" fill="#060c10"/>
      <rect x="700" y="664" width="470" height="8" fill="${t.window}" opacity="0.08"/>
      <g>
        <rect x="792" y="612" width="96" height="52" rx="6" fill="#0c151b"/>
        <rect x="806" y="624" width="68" height="28" rx="3" fill="${t.window}" opacity="0.16"/>
        <path d="M888 630 Q920 622 916 644 Q912 660 888 652" fill="none" stroke="#0c151b" stroke-width="8"/>
      </g>
      <g>
        <ellipse cx="1020" cy="656" rx="34" ry="9" fill="#050a0e"/>
        <path d="M998 648 L1042 648 L1034 610 L1006 610Z" fill="#0a1116"/>
        <path d="M1000 612 Q1020 598 1040 612" fill="none" stroke="#0a1116" stroke-width="4"/>
      </g>
      <g>
        <rect x="640" y="676" width="52" height="10" rx="2" fill="#0a1116"/>
        <rect x="650" y="686" width="8" height="118" fill="#060c10"/>
        <rect x="676" y="686" width="8" height="118" fill="#060c10"/>
        <rect x="642" y="596" width="48" height="80" rx="4" fill="#0a1116"/>
      </g>
      <g transform="translate(1232 610)">
        <path d="M0 70 L0 30" stroke="#0a1116" stroke-width="8"/>
        <path d="M-18 30 Q-26 6 -10 -2 Q6 -10 16 4 Q26 18 12 30Z" fill="#0b141a"/>
        <path d="M-14 28 Q-4 14 8 22" fill="none" stroke="${t.ambient}" stroke-opacity="0.16" stroke-width="2"/>
        <path d="M-14 74 L18 74 L12 100 L-8 100Z" fill="#080f14"/>
      </g>
    </g>

    <g opacity="0.5">
      <rect x="0" y="0" width="1600" height="1000" fill="none"/>
      <path d="M0 742 L1600 742" stroke="${t.window}" stroke-opacity="0.06" stroke-width="40"/>
    </g>
    <g class="scene-dust">${motes(seed + 6, 24)}</g>
  </svg>`;
}

export function gateScene({ idPrefix = 'gate', variant = 'morning', seed = 7, accent = '#8fb6c9' } = {}) {
  const p = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  const t = timePalette(variant);

  return `
  <svg class="scene__svg scene__svg--gate" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.sky[0]}"/>
        <stop offset="0.46" stop-color="${t.sky[1]}"/>
        <stop offset="0.78" stop-color="${t.sky[2]}"/>
        <stop offset="1" stop-color="${t.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${p}-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1a16"/>
        <stop offset="1" stop-color="#03080a"/>
      </linearGradient>
      <linearGradient id="${p}-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b1218"/>
        <stop offset="1" stop-color="#020509"/>
      </linearGradient>
      <radialGradient id="${p}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${t.sun}" stop-opacity="0.8"/>
        <stop offset="0.24" stop-color="${t.sun}" stop-opacity="0.28"/>
        <stop offset="1" stop-color="${t.sun}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${p}-crest" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.5"/>
        <stop offset="1" stop-color="${accent}" stop-opacity="0.08"/>
      </linearGradient>
      <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
      <filter id="${p}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${p}-sky)"/>
    ${t.stars ? `<g>${starField(seed + 3)}</g>` : ''}
    <ellipse cx="480" cy="380" rx="420" ry="320" fill="url(#${p}-sun)" filter="url(#${p}-blur)"/>
    <circle cx="480" cy="380" r="30" fill="${t.sun}" opacity="0.5"/>
    <ellipse cx="800" cy="520" rx="900" ry="130" fill="${t.haze}" opacity="0.14" filter="url(#${p}-blur)"/>

    <path d="M0 500 L180 474 L340 492 L520 468 L700 490 L880 466 L1060 490 L1240 468 L1420 492 L1600 470 L1600 760 L0 760Z" fill="#050c11" opacity="0.85"/>
    <g opacity="0.5">
      ${windowGrid(seed + 8, { x: 120, y: 512, cols: 8, rows: 2, width: 10, height: 14, gapX: 34, gapY: 24, color: t.window, opacity: 0.36 })}
    </g>

    <rect x="0" y="640" width="1600" height="360" fill="url(#${p}-ground)"/>
    <g opacity="0.6">
      <path d="M0 700 Q400 676 800 682 T1600 700 L1600 760 Q1180 720 800 724 T0 762Z" fill="#10261f"/>
      <g fill="none" stroke="#d8ebf7" stroke-opacity="0.12" stroke-width="1.6">
        <path d="M0 716 Q400 690 800 696 T1600 716"/>
        <path d="M320 700 L300 1000"/>
        <path d="M1280 700 L1320 1000"/>
      </g>
    </g>

    <g>
      <rect x="290" y="286" width="72" height="446" rx="3" fill="#080f14" stroke="#13232c" stroke-width="3"/>
      <rect x="1238" y="286" width="72" height="446" rx="3" fill="#080f14" stroke="#13232c" stroke-width="3"/>
      <rect x="272" y="258" width="108" height="40" rx="3" fill="#050b10"/>
      <rect x="1220" y="258" width="108" height="40" rx="3" fill="#050b10"/>
      <circle cx="326" cy="278" r="5" fill="${t.window}" opacity="0.5"/>
      <circle cx="1274" cy="278" r="5" fill="${t.window}" opacity="0.5"/>
    </g>

    <g stroke="#0b161d" stroke-width="7">
      <path d="M362 300 L362 742"/>
      <path d="M406 300 L406 742"/>
      <path d="M450 300 L450 742"/>
      <path d="M494 300 L494 742"/>
      <path d="M538 300 L538 742"/>
      <path d="M582 300 L582 742"/>
      <path d="M626 300 L626 742"/>
      <path d="M670 300 L670 742"/>
      <path d="M714 300 L714 742"/>
      <path d="M758 300 L758 742"/>
      <path d="M802 300 L802 742"/>
      <path d="M846 300 L846 742"/>
      <path d="M890 300 L890 742"/>
      <path d="M934 300 L934 742"/>
      <path d="M978 300 L978 742"/>
      <path d="M1022 300 L1022 742"/>
      <path d="M1066 300 L1066 742"/>
      <path d="M1110 300 L1110 742"/>
      <path d="M1154 300 L1154 742"/>
      <path d="M1198 300 L1198 742"/>
    </g>
    <g stroke="#0b161d" stroke-width="5">
      <path d="M340 380 L1220 380"/>
      <path d="M340 470 L1220 470"/>
      <path d="M340 560 L1220 560"/>
      <path d="M340 650 L1220 650"/>
    </g>
    <g stroke="${accent}" stroke-opacity="0.2" stroke-width="1.4">
      <path d="M362 300 L362 742"/>
      <path d="M670 300 L670 742"/>
      <path d="M978 300 L978 742"/>
      <path d="M1198 300 L1198 742"/>
    </g>

    <g>
      <rect x="706" y="220" width="188" height="118" rx="6" fill="#050b10" stroke="${accent}" stroke-opacity="0.22" stroke-width="2"/>
      <path d="M800 238 L844 256 L844 296 Q844 320 800 332 Q756 320 756 296 L756 256Z" fill="url(#${p}-crest)" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.6"/>
      <text x="800" y="300" text-anchor="middle" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="42" fill="${t.ambient}" opacity="0.8">A</text>
      <text x="800" y="360" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" letter-spacing="4" fill="${t.ambient}" opacity="0.4">CLUBE ATLÂNTICO</text>
    </g>

    <path d="M0 1000 L600 742 L1000 742 L1600 1000Z" fill="url(#${p}-road)"/>
    <g stroke="${t.ambient}" stroke-opacity="0.14" stroke-width="2">
      <path d="M0 1000 L600 742"/>
      <path d="M1600 1000 L1000 742"/>
      <path d="M420 1000 L700 742" stroke-dasharray="26 24"/>
      <path d="M1180 1000 L900 742" stroke-dasharray="26 24"/>
    </g>

    <g opacity="0.8">
      <rect x="1420" y="330" width="6" height="412" fill="#02060a"/>
      <rect x="1388" y="318" width="70" height="26" rx="3" fill="#050b12"/>
      <ellipse cx="1423" cy="332" rx="80" ry="60" fill="${t.window}" opacity="0.08" filter="url(#${p}-blur-sm)"/>
      <circle cx="1423" cy="332" r="4" fill="${t.window}" opacity="0.6"/>
    </g>

    ${streetFigure(806, 892, 0.86, accent)}
    <g class="scene-dust">${motes(seed + 10, 22)}</g>
  </svg>`;
}

export function lockerScene({ idPrefix = 'locker', variant = 'morning', seed = 7, accent = '#8fb6c9' } = {}) {
  const p = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  const t = timePalette(variant);

  return `
  <svg class="scene__svg scene__svg--locker" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1218"/>
        <stop offset="1" stop-color="#04080c"/>
      </linearGradient>
      <linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#080d10"/>
        <stop offset="1" stop-color="#020507"/>
      </linearGradient>
      <linearGradient id="${p}-locker" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#101b22"/>
        <stop offset="1" stop-color="#060d12"/>
      </linearGradient>
      <linearGradient id="${p}-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.sky[2]}"/>
        <stop offset="1" stop-color="${t.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${p}-shaft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.window}" stop-opacity="0.22"/>
        <stop offset="1" stop-color="${t.window}" stop-opacity="0"/>
      </linearGradient>
      <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="24"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${p}-wall)"/>
    <rect x="0" y="760" width="1600" height="240" fill="url(#${p}-floor)"/>
    <path d="M0 760 L1600 760" stroke="${t.ambient}" stroke-opacity="0.1" stroke-width="2"/>

    <g>
      <rect x="1160" y="108" width="300" height="196" rx="3" fill="#03070b" stroke="#0d1a22" stroke-width="8"/>
      <rect x="1174" y="122" width="272" height="168" fill="url(#${p}-window)"/>
      <path d="M1174 210 Q1280 190 1446 206 L1446 290 L1174 290Z" fill="${t.ground}" opacity="0.8"/>
      <path d="M1320 122 L1320 290 M1174 206 L1446 206" stroke="#03070b" stroke-width="7"/>
      <path d="M1170 122 L980 760 L1180 760 L1240 122Z" fill="url(#${p}-shaft)"/>
      <path d="M1440 122 L1600 760 L1420 760 L1360 122Z" fill="url(#${p}-shaft)" opacity="0.6"/>
    </g>

    <g>
      ${Array.from({ length: 7 }, (_, index) => {
        const x = 120 + index * 140;
        const number = String(index + 1).padStart(2, '0');
        return `
          <g>
            <rect x="${x}" y="300" width="124" height="330" rx="3" fill="url(#${p}-locker)" stroke="#0d1a22" stroke-width="2"/>
            <rect x="${x + 10}" y="314" width="104" height="302" rx="2" fill="none" stroke="${t.ambient}" stroke-opacity="0.08"/>
            <g fill="${t.ambient}" opacity="0.16">
              <rect x="${x + 18}" y="330" width="40" height="4" rx="2"/>
              <rect x="${x + 18}" y="342" width="66" height="4" rx="2"/>
              <rect x="${x + 18}" y="354" width="30" height="4" rx="2"/>
            </g>
            <text x="${x + 62}" y="420" text-anchor="middle" font-family="Manrope, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${t.ambient}" opacity="0.28">${number}</text>
            <circle cx="${x + 98}" cy="470" r="4" fill="${t.ambient}" opacity="0.24"/>
            <rect x="${x + 18}" y="520" width="88" height="3" rx="1" fill="${t.ambient}" opacity="0.1"/>
          </g>`;
      }).join('')}
    </g>

    <g>
      <rect x="620" y="290" width="6" height="220" fill="#03070b"/>
      <path d="M574 290 L672 290 L690 312 L556 312Z" fill="#0a1319"/>
      <path d="M588 312 Q623 340 623 470 L623 620 L608 620 L608 470 Q608 360 588 322Z" fill="#0c1a1f"/>
      <path d="M658 312 Q623 340 623 470 L623 620 L638 620 L638 470 Q638 360 658 322Z" fill="#0c1a1f"/>
      <path d="M608 470 L638 470" stroke="${accent}" stroke-opacity="0.16" stroke-width="2"/>
      <text x="623" y="410" text-anchor="middle" font-family="Manrope, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${t.ambient}" opacity="0.16">10</text>
    </g>

    <g>
      <rect x="760" y="300" width="6" height="210" fill="#03070b"/>
      <path d="M714 300 L812 300 L830 322 L696 322Z" fill="#0a1319"/>
      <path d="M728 322 Q763 350 763 460 L763 600 L748 600 L748 460 Q748 360 728 332Z" fill="#0c1a1f"/>
      <path d="M798 322 Q763 350 763 460 L763 600 L778 600 L778 460 Q778 360 798 332Z" fill="#0c1a1f"/>
      <path d="M748 460 L778 460" stroke="${accent}" stroke-opacity="0.16" stroke-width="2"/>
    </g>

    <g>
      <rect x="280" y="660" width="900" height="34" rx="4" fill="#0a1116"/>
      <rect x="280" y="694" width="900" height="8" fill="#050a0e"/>
      <rect x="340" y="702" width="16" height="120" fill="#050a0e"/>
      <rect x="1110" y="702" width="16" height="120" fill="#050a0e"/>
      <rect x="280" y="660" width="900" height="6" fill="${t.window}" opacity="0.06"/>
    </g>

    <g>
      <ellipse cx="1000" cy="822" rx="42" ry="10" fill="#020507"/>
      <circle cx="1000" cy="790" r="32" fill="#0b141a" stroke="${t.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      <path d="M972 780 Q1000 766 1028 780 M982 798 Q1000 806 1018 798" fill="none" stroke="${t.ambient}" stroke-opacity="0.14" stroke-width="2"/>
    </g>

    <g>
      <rect x="180" y="700" width="110" height="84" rx="6" fill="#080f14"/>
      <path d="M204 700 Q235 680 266 700" fill="none" stroke="#080f14" stroke-width="6"/>
      <rect x="200" y="724" width="70" height="4" rx="2" fill="${t.ambient}" opacity="0.12"/>
    </g>

    <g class="scene-dust">${motes(seed + 8, 20)}</g>
  </svg>`;
}

export function fieldScene({ idPrefix = 'field', variant = 'day', seed = 7, accent = '#9fbfae' } = {}) {
  const p = idPrefix.replace(/[^a-zA-Z0-9_-]/g, '');
  const t = timePalette(variant);
  const lights = ['night', 'evening', 'dawn'].includes(variant);

  return `
  <svg class="scene__svg scene__svg--field" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.sky[0]}"/>
        <stop offset="0.44" stop-color="${t.sky[1]}"/>
        <stop offset="0.76" stop-color="${t.sky[2]}"/>
        <stop offset="1" stop-color="${t.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${p}-grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#123028"/>
        <stop offset="0.4" stop-color="#0d241f"/>
        <stop offset="1" stop-color="#04100d"/>
      </linearGradient>
      <linearGradient id="${p}-stripe" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#163a2f" stop-opacity="0.55"/>
        <stop offset="1" stop-color="#163a2f" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${p}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${t.sun}" stop-opacity="0.8"/>
        <stop offset="0.24" stop-color="${t.sun}" stop-opacity="0.26"/>
        <stop offset="1" stop-color="${t.sun}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${p}-flood" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#eaf6ff" stop-opacity="0.55"/>
        <stop offset="1" stop-color="#eaf6ff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${p}-mist" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${t.haze}" stop-opacity="0"/>
        <stop offset="0.6" stop-color="${t.haze}" stop-opacity="0.16"/>
        <stop offset="1" stop-color="${t.haze}" stop-opacity="0"/>
      </linearGradient>
      <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
      <filter id="${p}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${p}-sky)"/>
    ${t.stars ? `<g>${starField(seed + 4)}</g>` : ''}
    <ellipse cx="1180" cy="360" rx="420" ry="330" fill="url(#${p}-sun)" filter="url(#${p}-blur)"/>
    <circle cx="1180" cy="360" r="32" fill="${t.sun}" opacity="0.5"/>
    <ellipse cx="780" cy="470" rx="920" ry="120" fill="${t.haze}" opacity="0.12" filter="url(#${p}-blur)"/>

    <path d="M0 420 L120 400 L260 414 L420 392 L560 410 L720 388 L880 408 L1040 386 L1200 408 L1360 388 L1500 410 L1600 396 L1600 520 L0 520Z" fill="#050d10" opacity="0.82"/>
    <g fill="none" stroke="${t.ambient}" stroke-opacity="0.1" stroke-width="1.4">
      <path d="M0 448 L1600 448"/>
      <path d="M0 474 L1600 474"/>
      <path d="M0 500 L1600 500"/>
    </g>

    <g opacity="0.5">
      <path d="M0 520 L1600 520 L1600 560 L0 560Z" fill="#08120f"/>
      <g stroke="#d8ebf7" stroke-opacity="0.12" stroke-width="1.6">
        <path d="M0 540 L1600 540"/>
        <path d="M80 520 L80 620 M240 520 L240 620 M400 520 L400 620 M560 520 L560 620 M720 520 L720 620 M880 520 L880 620 M1040 520 L1040 620 M1200 520 L1200 620 M1360 520 L1360 620 M1520 520 L1520 620"/>
      </g>
    </g>

    <path d="M0 620 Q400 590 800 596 T1600 620 L1600 1000 L0 1000Z" fill="url(#${p}-grass)"/>
    <g opacity="0.55">
      <path d="M0 680 Q400 650 800 656 T1600 680 L1600 760 Q1180 720 800 724 T0 764Z" fill="url(#${p}-stripe)"/>
      <path d="M0 820 Q400 790 800 796 T1600 820 L1600 900 Q1180 860 800 864 T0 904Z" fill="url(#${p}-stripe)"/>
    </g>

    <g fill="none" stroke="#d4e6f2" stroke-opacity="0.2" stroke-width="2.4">
      <path d="M0 632 Q400 602 800 608 T1600 632"/>
      <path d="M560 610 L500 1000"/>
      <path d="M1080 612 L1180 1000"/>
      <ellipse cx="820" cy="900" rx="250" ry="72"/>
      <path d="M680 610 Q700 720 760 760 Q820 790 880 760 Q940 720 960 610"/>
    </g>
    <g fill="none" stroke="#d4e6f2" stroke-opacity="0.1" stroke-width="1.6">
      <path d="M0 700 Q400 668 800 674 T1600 700"/>
      <path d="M0 800 Q400 768 800 774 T1600 800"/>
    </g>

    <g>
      <rect x="210" y="470" width="8" height="300" fill="#02060a"/>
      <rect x="140" y="420" width="150" height="58" rx="3" fill="#050b12" stroke="${t.ambient}" stroke-opacity="0.14" stroke-width="2"/>
      <g fill="${lights ? '#eaf6ff' : '#8a9aa4'}">
        <rect x="152" y="430" width="22" height="13" rx="1"/>
        <rect x="182" y="430" width="22" height="13" rx="1"/>
        <rect x="212" y="430" width="22" height="13" rx="1"/>
        <rect x="152" y="450" width="22" height="13" rx="1"/>
        <rect x="182" y="450" width="22" height="13" rx="1"/>
        <rect x="212" y="450" width="22" height="13" rx="1"/>
      </g>
      ${lights ? `<ellipse cx="214" cy="450" rx="230" ry="190" fill="url(#${p}-flood)" filter="url(#${p}-blur)"/>` : ''}
    </g>
    <g>
      <rect x="1380" y="462" width="8" height="308" fill="#02060a"/>
      <rect x="1310" y="412" width="150" height="58" rx="3" fill="#050b12" stroke="${t.ambient}" stroke-opacity="0.14" stroke-width="2"/>
      <g fill="${lights ? '#eaf6ff' : '#8a9aa4'}">
        <rect x="1322" y="422" width="22" height="13" rx="1"/>
        <rect x="1352" y="422" width="22" height="13" rx="1"/>
        <rect x="1382" y="422" width="22" height="13" rx="1"/>
        <rect x="1322" y="442" width="22" height="13" rx="1"/>
        <rect x="1352" y="442" width="22" height="13" rx="1"/>
        <rect x="1382" y="442" width="22" height="13" rx="1"/>
      </g>
      ${lights ? `<ellipse cx="1384" cy="442" rx="240" ry="190" fill="url(#${p}-flood)" filter="url(#${p}-blur)" opacity="0.8"/>` : ''}
    </g>

    <g>
      <rect x="132" y="700" width="7" height="70" fill="#02060a"/>
      <rect x="1260" y="700" width="7" height="70" fill="#02060a"/>
      <path d="M80 700 L196 700 L196 720 L80 720Z" fill="#050b12" stroke="${t.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M1200 700 L1316 700 L1316 720 L1200 720Z" fill="#050b12" stroke="${t.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M84 704 L192 704 L192 716 L84 716Z" fill="none" stroke="${t.ambient}" stroke-opacity="0.1"/>
      <path d="M1204 704 L1312 704 L1312 716 L1204 716Z" fill="none" stroke="${t.ambient}" stroke-opacity="0.1"/>
    </g>

    <g fill="${accent}" opacity="0.4">
      <path d="M520 780 L540 750 L560 780Z"/>
      <path d="M1000 800 L1020 770 L1040 800Z"/>
      <path d="M1180 850 L1200 820 L1220 850Z"/>
    </g>
    <circle cx="870" cy="880" r="13" fill="#d8ebf7" opacity="0.5"/>
    <circle cx="870" cy="880" r="13" fill="none" stroke="#02060a" stroke-opacity="0.4" stroke-width="3"/>

    <rect x="0" y="600" width="1600" height="160" fill="url(#${p}-mist)" filter="url(#${p}-blur-sm)"/>
    <g class="scene-dust">${motes(seed + 7, 22)}</g>
  </svg>`;
}

const SCENE_RENDERERS = {
  stadium: stadiumScene,
  tunnel: tunnelScene,
  street: streetScene,
  home: homeScene,
  gate: gateScene,
  locker: lockerScene,
  field: fieldScene,
};

export function sceneBlock({
  kind = 'stadium',
  idPrefix = 'scene',
  variant = 'night',
  seed = 7,
  accent = '#7fb6d9',
  veil = 'left',
  className = '',
} = {}) {
  const render = SCENE_RENDERERS[kind] ?? stadiumScene;
  const svg = render({ idPrefix, variant, seed, accent });

  return `
    <div class="scene ${className}" aria-hidden="true">
      ${svg}
      <div class="scene__veil scene__veil--${veil}"></div>
      <div class="scene__vignette"></div>
      <div class="scene__grain"></div>
    </div>`;
}
