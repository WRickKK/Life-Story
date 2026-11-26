import { escapeHtml, initials } from '../../utils/dom.js';
import { findAccent, findEmblem } from '../../data/character-options.js';
import { iconPath } from './icons.js';

let counter = 0;

export function portraitMarkup({ name = '', accentId = 'azul', emblemId = 'chama', className = '' } = {}) {
  const accent = findAccent(accentId);
  const emblem = findEmblem(emblemId);
  const safeName = escapeHtml(name.trim() || 'Seu personagem');
  const initial = escapeHtml(initials(name));
  const id = `portrait-${++counter}`;

  return `
  <div class="portrait ${className}" style="--accent:${accent.value};--accent-deep:${accent.deep}" role="img" aria-label="Retrato de ${safeName}">
    <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-bg" cx="52%" cy="30%" r="75%">
          <stop offset="0" stop-color="${accent.deep}" stop-opacity="0.8"/>
          <stop offset="0.52" stop-color="#0a1420"/>
          <stop offset="1" stop-color="#03070c"/>
        </radialGradient>
        <linearGradient id="${id}-shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0b131e"/>
          <stop offset="0.55" stop-color="#070d15"/>
          <stop offset="1" stop-color="#03060a"/>
        </linearGradient>
        <linearGradient id="${id}-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${accent.value}" stop-opacity="0"/>
          <stop offset="0.45" stop-color="${accent.value}" stop-opacity="0.85"/>
          <stop offset="1" stop-color="${accent.value}" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="${id}-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="${accent.value}" stop-opacity="0.28"/>
          <stop offset="0.55" stop-color="${accent.value}" stop-opacity="0.08"/>
          <stop offset="1" stop-color="${accent.value}" stop-opacity="0"/>
        </radialGradient>
        <filter id="${id}-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18"/>
        </filter>
        <linearGradient id="${id}-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${accent.value}" stop-opacity="0.16"/>
          <stop offset="1" stop-color="${accent.value}" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <rect width="520" height="640" fill="url(#${id}-bg)"/>
      <path d="M225 0 L295 0 L350 640 L170 640Z" fill="url(#${id}-ray)" opacity="0.55"/>
      <ellipse cx="260" cy="242" rx="218" ry="230" fill="url(#${id}-halo)"/>
      <text x="260" y="360" text-anchor="middle" fill="${accent.value}" opacity="0.055" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="330" font-weight="500">${initial}</text>

      <g opacity="0.7" filter="url(#${id}-blur)">
        <ellipse cx="360" cy="250" rx="130" ry="190" fill="${accent.value}" opacity="0.12"/>
      </g>

      <g>
        <path d="M236 276 L286 276 L294 380 L228 380Z" fill="#080e16"/>
        <path d="M68 640 C76 516 124 434 206 398 L260 374 L314 398 C396 434 444 516 452 640Z" fill="url(#${id}-shirt)"/>
        <path d="M218 360 C238 398 282 398 302 360 L294 344 L260 334 L226 344Z" fill="#04090f"/>
        <path d="M218 360 C238 398 282 398 302 360" fill="none" stroke="${accent.value}" stroke-opacity="0.36" stroke-width="2.2"/>
        <path d="M72 618 C82 514 126 446 198 412" fill="none" stroke="${accent.value}" stroke-opacity="0.2" stroke-width="2"/>
        <path d="M448 618 C438 514 394 446 322 412" fill="none" stroke="${accent.value}" stroke-opacity="0.1" stroke-width="2"/>

        <path d="M259 124 C296 124 323 153 325 193 C326 219 318 242 304 259 C293 273 278 283 260 286 C242 283 227 273 216 259 C202 242 194 219 195 193 C197 153 224 124 259 124Z" fill="#0a111a"/>
        <path d="M195 195 C191 152 222 118 260 118 C299 118 328 151 325 194 C321 169 306 151 284 145 C266 140 244 147 229 160 C216 172 205 185 195 195Z" fill="#02060b"/>
        <path d="M195 195 C198 171 212 153 233 144 C222 158 214 177 212 200 C204 202 199 201 195 195Z" fill="#04090f"/>
        <path d="M324 204 C335 201 340 209 337 222 C334 235 327 241 320 238" fill="#080e16" opacity="0.9"/>
        <path d="M260 286 C280 282 297 269 307 253 C316 237 322 217 322 197 C321 229 308 259 288 275 C279 281 270 284 260 286Z" fill="#04090f" opacity="0.6"/>
        <path d="M197 193 C198 164 214 140 239 129" fill="none" stroke="${accent.value}" stroke-opacity="0.4" stroke-width="2.4"/>
        <path d="M199 205 C202 237 216 260 238 275" fill="none" stroke="${accent.value}" stroke-opacity="0.26" stroke-width="1.8"/>
        <path d="M240 286 C251 291 265 290 276 283" fill="none" stroke="${accent.value}" stroke-opacity="0.18" stroke-width="1.4"/>
        <path d="M205 170 C220 145 244 131 271 132" fill="none" stroke="${accent.value}" stroke-opacity="0.2" stroke-width="1.2"/>
        <path d="M211 322 C233 340 287 340 309 322" fill="none" stroke="${accent.value}" stroke-opacity="0.12" stroke-width="1.4"/>
        <path d="M84 640 C88 534 130 454 200 418" fill="none" stroke="url(#${id}-rim)" stroke-width="2.4" opacity="0.7"/>
      </g>

      <g transform="translate(354 512)">
        <circle r="37" fill="#050a11" stroke="${accent.value}" stroke-opacity="0.4" stroke-width="1.4"/>
        <circle r="30" fill="none" stroke="${accent.value}" stroke-opacity="0.16"/>
        <g transform="translate(-13 -13) scale(1.08)" fill="none" stroke="${accent.value}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">${iconPath(emblem.icon)}</g>
      </g>

      <g fill="${accent.value}" opacity="0.4">
        <circle cx="88" cy="184" r="1.3"/>
        <circle cx="408" cy="128" r="1.7" opacity="0.5"/>
        <circle cx="440" cy="318" r="1.1"/>
        <circle cx="116" cy="392" r="1.5" opacity="0.3"/>
        <circle cx="356" cy="80" r="1.1" opacity="0.35"/>
      </g>
      <path d="M70 640 C80 548 116 468 182 426" fill="none" stroke="#d8e9f5" stroke-opacity="0.045" stroke-width="26"/>
    </svg>
    <div class="portrait__frame"></div>
  </div>`;
}
