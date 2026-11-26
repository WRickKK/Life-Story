import { escapeHtml, initials } from '../../utils/dom.js';

let counter = 0;

const hairPaths = {
  short: `
    <path d="M196 196 C191 151 223 116 261 116 C301 116 330 151 326 196 C321 169 306 150 284 144 C264 139 242 147 226 162 C213 174 203 185 196 196Z" fill="#02060b"/>
    <path d="M196 196 C199 170 213 152 235 143 C223 158 215 178 213 201 C204 203 199 202 196 196Z" fill="#04090f"/>`,
  fade: `
    <path d="M198 190 C197 152 226 121 261 121 C297 121 325 151 324 190 C318 166 304 148 283 143 C261 138 238 146 222 160 C211 170 203 180 198 190Z" fill="#02060b"/>
    <path d="M199 188 C203 162 218 145 240 137 C229 150 221 169 219 194 C210 196 204 194 199 188Z" fill="#04090f"/>`,
  curly: `
    <path d="M194 200 C184 172 195 144 215 132 C218 116 240 105 261 112 C284 104 307 116 310 134 C331 145 341 174 329 200 C322 176 309 158 288 150 C268 143 245 148 227 162 C211 174 201 186 194 200Z" fill="#02060b"/>
    <g fill="#04090f">
      <circle cx="212" cy="138" r="16"/>
      <circle cx="240" cy="123" r="17"/>
      <circle cx="270" cy="121" r="17"/>
      <circle cx="300" cy="136" r="16"/>
      <circle cx="318" cy="160" r="14"/>
    </g>`,
  bun: `
    <path d="M196 196 C191 151 223 116 261 116 C301 116 330 151 326 196 C321 169 306 150 284 144 C264 139 242 147 226 162 C213 174 203 185 196 196Z" fill="#02060b"/>
    <circle cx="261" cy="104" r="26" fill="#02060b"/>
    <path d="M196 196 C199 170 213 152 235 143 C223 158 215 178 213 201 C204 203 199 202 196 196Z" fill="#04090f"/>`,
};

function hairFor(portrait = {}) {
  return hairPaths[portrait.hair] ?? hairPaths.short;
}

function accessoryMarkup(portrait = {}, accent = '#7fb6d9') {
  if (portrait.accessory === 'whistle') {
    return `
      <g transform="translate(214 402)">
        <path d="M0 0 Q-28 18 -22 44" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="2"/>
        <circle cx="-22" cy="48" r="7" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="2"/>
      </g>`;
  }
  if (portrait.accessory === 'notebook') {
    return `
      <g transform="translate(320 432) rotate(-6)">
        <rect width="46" height="62" rx="3" fill="#060d13" stroke="${accent}" stroke-opacity="0.32" stroke-width="1.6"/>
        <path d="M8 12 H38 M8 22 H38 M8 32 H30" stroke="${accent}" stroke-opacity="0.26" stroke-width="1.4"/>
      </g>`;
  }
  if (portrait.accessory === 'headphones') {
    return `
      <g fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="3">
        <path d="M196 214 C196 160 226 132 261 132 C297 132 326 160 326 214"/>
        <rect x="186" y="204" width="18" height="34" rx="7" fill="#050b12"/>
        <rect x="318" y="204" width="18" height="34" rx="7" fill="#050b12"/>
      </g>`;
  }
  if (portrait.accessory === 'apron') {
    return `
      <g>
        <path d="M218 430 L304 430 L316 560 L206 560Z" fill="#0a1116" stroke="${accent}" stroke-opacity="0.18" stroke-width="1.6"/>
        <path d="M236 430 L236 402 M286 430 L286 402" stroke="${accent}" stroke-opacity="0.18" stroke-width="2"/>
      </g>`;
  }
  return '';
}

function glassesMarkup(accent) {
  return `
    <g fill="none" stroke="${accent}" stroke-opacity="0.42" stroke-width="1.8">
      <rect x="222" y="210" width="34" height="24" rx="6"/>
      <rect x="268" y="210" width="34" height="24" rx="6"/>
      <path d="M256 222 H268 M222 218 L208 214 M302 218 L316 214"/>
    </g>`;
}

export function castPortraitMarkup({
  name = '',
  role = '',
  accent = '#7fb6d9',
  deep = '#1c3c55',
  portrait = {},
  className = '',
  caption = true,
} = {}) {
  const id = `cast-${++counter}`;
  const safeName = escapeHtml(name || 'Personagem');
  const initial = escapeHtml(initials(name));

  return `
  <figure class="cast-portrait ${className}" style="--cast-accent:${accent};--cast-deep:${deep}">
    <div class="cast-portrait__frame" role="img" aria-label="Retrato de ${safeName}">
      <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="${id}-bg" cx="50%" cy="26%" r="78%">
            <stop offset="0" stop-color="${deep}" stop-opacity="0.92"/>
            <stop offset="0.55" stop-color="#080f18"/>
            <stop offset="1" stop-color="#02050a"/>
          </radialGradient>
          <linearGradient id="${id}-shirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#0b131e"/>
            <stop offset="0.6" stop-color="#060c13"/>
            <stop offset="1" stop-color="#02060a"/>
          </linearGradient>
          <linearGradient id="${id}-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="${accent}" stop-opacity="0"/>
            <stop offset="0.48" stop-color="${accent}" stop-opacity="0.72"/>
            <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="${id}-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="${accent}" stop-opacity="0.24"/>
            <stop offset="0.55" stop-color="${accent}" stop-opacity="0.06"/>
            <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
          </radialGradient>
          <filter id="${id}-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="20"/>
          </filter>
        </defs>

        <rect width="520" height="640" fill="url(#${id}-bg)"/>
        <ellipse cx="260" cy="250" rx="220" ry="240" fill="url(#${id}-halo)"/>
        <text x="260" y="366" text-anchor="middle" fill="${accent}" opacity="0.05" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="330" font-weight="500">${initial}</text>
        <g opacity="0.7" filter="url(#${id}-blur)">
          <ellipse cx="360" cy="252" rx="120" ry="180" fill="${accent}" opacity="0.1"/>
        </g>

        <g>
          <path d="M236 276 L286 276 L294 380 L228 380Z" fill="#080e16"/>
          <path d="M68 640 C76 516 124 434 206 398 L260 374 L314 398 C396 434 444 516 452 640Z" fill="url(#${id}-shirt)"/>
          <path d="M218 360 C238 398 282 398 302 360 L294 344 L260 334 L226 344Z" fill="#04090f"/>
          <path d="M218 360 C238 398 282 398 302 360" fill="none" stroke="${accent}" stroke-opacity="0.34" stroke-width="2.2"/>
          ${accessoryMarkup(portrait, accent)}

          <path d="M259 124 C296 124 323 153 325 193 C326 219 318 242 304 259 C293 273 278 283 260 286 C242 283 227 273 216 259 C202 242 194 219 195 193 C197 153 224 124 259 124Z" fill="#0a111a"/>
          ${hairFor(portrait)}
          <path d="M324 204 C335 201 340 209 337 222 C334 235 327 241 320 238" fill="#080e16" opacity="0.9"/>
          <path d="M260 286 C280 282 297 269 307 253 C316 237 322 217 322 197 C321 229 308 259 288 275 C279 281 270 284 260 286Z" fill="#04090f" opacity="0.6"/>
          ${portrait.glasses ? glassesMarkup(accent) : ''}
          <path d="M197 193 C198 164 214 140 239 129" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="2.4"/>
          <path d="M199 205 C202 237 216 260 238 275" fill="none" stroke="${accent}" stroke-opacity="0.24" stroke-width="1.8"/>
          <path d="M211 322 C233 340 287 340 309 322" fill="none" stroke="${accent}" stroke-opacity="0.1" stroke-width="1.4"/>
          <path d="M84 640 C88 534 130 454 200 418" fill="none" stroke="url(#${id}-rim)" stroke-width="2.4" opacity="0.65"/>
        </g>

        <g fill="${accent}" opacity="0.36">
          <circle cx="88" cy="184" r="1.3"/>
          <circle cx="408" cy="128" r="1.7" opacity="0.5"/>
          <circle cx="440" cy="318" r="1.1"/>
          <circle cx="116" cy="392" r="1.5" opacity="0.3"/>
        </g>
        <path d="M70 640 C80 548 116 468 182 426" fill="none" stroke="#d8e9f5" stroke-opacity="0.04" stroke-width="26"/>
      </svg>
      <span class="cast-portrait__glow"></span>
    </div>
    ${
      caption
        ? `<figcaption class="cast-portrait__caption">
            ${role ? `<span class="cast-portrait__role">${escapeHtml(role)}</span>` : ''}
            <span class="cast-portrait__name">${safeName}</span>
          </figcaption>`
        : ''
    }
  </figure>`;
}
