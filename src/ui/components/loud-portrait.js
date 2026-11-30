import { escapeHtml } from '../../utils/dom.js';

let counter = 0;

const CLOTHING = {
  moletom: { body: '#1b2a3a', bodyDeep: '#0c1622', trim: '#2c4359' },
  camisa: { body: '#e8eef2', bodyDeep: '#9aaab6', trim: '#19c2b8' },
  jaqueta: { body: '#24384e', bodyDeep: '#101d2b', trim: '#6f8aa3' },
};

function hair(style, color) {
  switch (style) {
    case 'curly':
      return `
        <g fill="${color}">
          <circle cx="143" cy="128" r="30"/><circle cx="177" cy="118" r="32"/>
          <circle cx="211" cy="126" r="29"/><circle cx="126" cy="158" r="21"/>
          <circle cx="228" cy="156" r="21"/><circle cx="151" cy="104" r="20"/>
          <circle cx="196" cy="102" r="22"/>
        </g>`;
    case 'long':
      return `
        <path d="M128 150 C118 206 124 258 141 278 L164 258 C148 222 146 184 150 156Z" fill="${color}"/>
        <path d="M226 150 C236 206 230 258 213 278 L190 258 C206 222 208 184 204 156Z" fill="${color}"/>
        <path d="M130 154 C126 112 150 84 180 84 C210 84 234 112 230 154 Z" fill="${color}"/>`;
    case 'bun':
      return `
        <circle cx="180" cy="74" r="26" fill="${color}"/>
        <path d="M130 152 C126 112 150 86 180 86 C210 86 234 112 230 152 Z" fill="${color}"/>`;
    case 'fade':
      return `
        <path d="M130 148 C132 112 152 88 180 88 C208 88 228 112 230 148 C214 132 146 132 130 148Z" fill="${color}"/>
        <path d="M130 148 C136 158 142 164 148 166 L148 144 C142 144 136 146 130 148Z" fill="${color}" opacity="0.7"/>`;
    default:
      return `
        <path d="M130 152 C126 110 150 82 180 82 C210 82 234 110 230 152 C218 134 204 126 180 124 C156 126 142 134 130 152Z" fill="${color}"/>`;
  }
}

function cap({ color, deep, backwards }) {
  const brim = backwards
    ? `<path d="M104 134 C120 120 150 114 180 116 L180 132 C150 130 124 138 108 152Z" fill="${deep}" opacity="0.95"/>`
    : `<path d="M180 112 C216 112 242 128 252 150 C232 156 206 152 188 142Z" fill="${deep}"/>`;
  return `
    <g>
      ${backwards ? brim : ''}
      <path d="M128 130 C126 96 150 74 182 74 C214 74 238 96 236 130 Z" fill="${color}"/>
      <path d="M128 130 C148 118 216 118 236 130 L234 140 C210 128 154 128 130 140 Z" fill="${deep}" opacity="0.35"/>
      ${backwards ? '' : brim}
      <circle cx="182" cy="74" r="4" fill="${deep}" opacity="0.7"/>
      <path d="M164 104 L182 92 L200 104 L182 112Z" fill="${deep}" opacity="0.55"/>
    </g>`;
}

export function loudPortraitMarkup({
  name = 'Davi',
  look = {},
  accent = '#19c2b8',
  deep = '#0b4f4a',
  clothingId = 'moletom',
  className = '',
  caption = false,
} = {}) {
  const id = `loud-portrait-${++counter}`;
  const skin = look.skin ?? '#9a6541';
  const hairColor = look.hair ?? '#1c1410';
  const style = look.style ?? 'cap';
  const clothes = CLOTHING[clothingId] ?? CLOTHING.moletom;
  const safeName = escapeHtml(name || 'Davi');
  const hasCap = style === 'cap' || style === 'capBack';
  const backwards = style === 'capBack';

  return `
  <div class="loud-portrait ${className}" style="--lp-accent:${accent};--lp-deep:${deep}" role="img" aria-label="Retrato de ${safeName}">
    <svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-bg" cx="50%" cy="28%" r="78%">
          <stop offset="0" stop-color="${deep}" stop-opacity="0.92"/>
          <stop offset="0.55" stop-color="#0a131c"/>
          <stop offset="1" stop-color="#03070b"/>
        </radialGradient>
        <linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${clothes.body}"/>
          <stop offset="1" stop-color="${clothes.bodyDeep}"/>
        </linearGradient>
        <linearGradient id="${id}-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${skin}"/>
          <stop offset="1" stop-color="${skin}" stop-opacity="0.78"/>
        </linearGradient>
        <clipPath id="${id}-clip"><rect width="360" height="440"/></clipPath>
      </defs>

      <g clip-path="url(#${id}-clip)">
        <rect width="360" height="440" fill="url(#${id}-bg)"/>
        <g stroke="${accent}" stroke-opacity="0.13" stroke-width="1">
          <path d="M-20 330 L300 40"/><path d="M20 390 L340 100"/><path d="M-40 250 L250 10"/>
        </g>
        <circle cx="304" cy="86" r="96" fill="${accent}" opacity="0.08"/>
        <circle cx="52" cy="360" r="120" fill="${deep}" opacity="0.34"/>

        <path d="M42 440 C48 352 96 308 180 308 C264 308 312 352 318 440Z" fill="url(#${id}-body)"/>
        <path d="M146 300 L180 348 L214 300 C202 288 158 288 146 300Z" fill="${skin}" opacity="0.9"/>
        <path d="M138 438 L138 366 C138 340 158 326 180 326 C202 326 222 340 222 366 L222 438Z" fill="${clothes.trim}" opacity="0.22"/>

        ${
          clothingId === 'camisa'
            ? `<path d="M126 440 L150 338 L180 360 L210 338 L234 440Z" fill="${clothes.trim}" opacity="0.5"/>
               <path d="M180 360 L180 440" stroke="${deep}" stroke-width="3" opacity="0.5"/>`
            : clothingId === 'jaqueta'
              ? `<path d="M136 330 L180 372 L224 330" fill="none" stroke="${clothes.trim}" stroke-width="5"/>
                 <path d="M180 372 L180 440" stroke="${clothes.trim}" stroke-width="4"/>`
              : `<path d="M152 324 C158 352 202 352 208 324" fill="none" stroke="${clothes.trim}" stroke-width="6" stroke-linecap="round"/>
                 <path d="M168 346 L164 402 M192 346 L196 402" stroke="${clothes.trim}" stroke-width="4" stroke-linecap="round"/>`
        }

        <path d="M154 268 L154 312 C154 330 206 330 206 312 L206 268Z" fill="${skin}"/>
        <path d="M154 284 C168 300 192 300 206 284 L206 268 L154 268Z" fill="#000" opacity="0.18"/>
        <ellipse cx="180" cy="204" rx="66" ry="82" fill="url(#${id}-skin)"/>
        <ellipse cx="116" cy="212" rx="10" ry="18" fill="${skin}"/>
        <ellipse cx="244" cy="212" rx="10" ry="18" fill="${skin}"/>

        ${hasCap ? hair('short', hairColor) : hair(style, hairColor)}
        ${hasCap ? cap({ color: accent, deep, backwards }) : ''}

        <path d="M146 190 C156 182 170 182 178 188" fill="none" stroke="${hairColor}" stroke-width="5" stroke-linecap="round"/>
        <path d="M182 188 C192 182 206 182 214 190" fill="none" stroke="${hairColor}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="156" cy="210" rx="8.5" ry="10" fill="#f4efe8"/>
        <ellipse cx="204" cy="210" rx="8.5" ry="10" fill="#f4efe8"/>
        <circle cx="157" cy="212" r="4.6" fill="#1b1512"/>
        <circle cx="205" cy="212" r="4.6" fill="#1b1512"/>
        <circle cx="158.5" cy="210" r="1.5" fill="#fff" opacity="0.8"/>
        <circle cx="206.5" cy="210" r="1.5" fill="#fff" opacity="0.8"/>
        <path d="M180 216 L176 240 L184 240" fill="none" stroke="${skin}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
        <path d="M166 258 C174 264 186 264 194 258" fill="none" stroke="#6b3a34" stroke-width="4" stroke-linecap="round"/>
        <path d="M146 238 C152 246 160 248 166 246" fill="none" stroke="${skin}" stroke-width="2" opacity="0.35"/>
        <path d="M214 238 C208 246 200 248 194 246" fill="none" stroke="${skin}" stroke-width="2" opacity="0.35"/>

        <path d="M114 440 C110 388 128 352 154 334" fill="none" stroke="${accent}" stroke-width="2" opacity="0.3"/>
        <path d="M246 440 C250 388 232 352 206 334" fill="none" stroke="${accent}" stroke-width="2" opacity="0.3"/>
      </g>

      ${
        caption
          ? `<g>
              <rect x="0" y="362" width="360" height="78" fill="#03070b" opacity="0.72"/>
              <text x="26" y="398" fill="#e9f0f6" font-family="Manrope, sans-serif" font-size="20" font-weight="700">${safeName}</text>
              <text x="26" y="420" fill="${accent}" font-family="Manrope, sans-serif" font-size="11" letter-spacing="3">VIDA · VILA NOVA</text>
            </g>`
          : ''
      }
    </svg>
  </div>`;
}

export default loudPortraitMarkup;
