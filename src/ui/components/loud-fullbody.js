import { escapeHtml } from '../../utils/dom.js';

let counter = 0;

const CLOTHING = {
  moletom: { body: '#1b2a3a', bodyDeep: '#0c1622', trim: '#2c4359', inner: '#101c29' },
  camisa: { body: '#e8eef2', bodyDeep: '#9aaab6', trim: '#19c2b8', inner: '#d7e1e7' },
  jaqueta: { body: '#24384e', bodyDeep: '#101d2b', trim: '#6f8aa3', inner: '#162535' },
};

const PANTS = {
  moletom: { main: '#1d2c3d', deep: '#0e1722' },
  camisa: { main: '#2a3f55', deep: '#152233' },
  jaqueta: { main: '#1b2a3c', deep: '#0d1620' },
};

function hairBehind(style, color) {
  switch (style) {
    case 'curly':
      return `<g fill="${color}">
        <circle cx="119" cy="128" r="30"/><circle cx="151" cy="112" r="34"/>
        <circle cx="193" cy="112" r="34"/><circle cx="221" cy="132" r="28"/>
        <circle cx="108" cy="160" r="20"/><circle cx="232" cy="160" r="20"/>
      </g>`;
    case 'long':
      return `<g fill="${color}">
        <path d="M106 144 C92 226 100 300 124 332 L152 306 C128 258 126 196 132 156Z"/>
        <path d="M214 144 C228 226 220 300 196 332 L168 306 C192 258 194 196 188 156Z"/>
        <path d="M108 150 C104 92 130 62 160 62 C190 62 216 92 212 150 Z"/>
      </g>`;
    case 'bun':
      return `<g fill="${color}">
        <circle cx="160" cy="54" r="26"/>
        <path d="M108 152 C104 94 130 64 160 64 C190 64 216 94 212 152 Z"/>
      </g>`;
    case 'fade':
      return `<g fill="${color}">
        <path d="M110 148 C112 96 134 70 160 70 C186 70 208 96 210 148 C190 128 130 128 110 148Z"/>
        <path d="M108 150 C112 168 120 178 130 182 L130 148 C122 148 114 148 108 150Z" opacity="0.75"/>
      </g>`;
    default:
      return `<g fill="${color}">
        <path d="M108 150 C104 94 130 62 160 62 C190 62 216 94 212 150 C196 128 178 118 160 118 C142 118 124 128 108 150Z"/>
      </g>`;
  }
}

function capMarkup({ color, deep, backwards }) {
  const brim = backwards
    ? `<path d="M84 120 C104 104 134 98 160 100 L160 118 C132 116 108 124 88 140Z" fill="${deep}"/>`
    : `<path d="M160 98 C196 98 226 112 240 136 C216 144 188 140 168 128Z" fill="${deep}"/>`;
  return `<g>
    ${backwards ? brim : ''}
    <path d="M108 122 C108 84 132 64 160 64 C188 64 212 84 212 122 Z" fill="${color}"/>
    <path d="M108 122 C132 112 188 112 212 122 L210 134 C188 122 132 122 110 134 Z" fill="${deep}" opacity="0.38"/>
    ${backwards ? '' : brim}
    <circle cx="160" cy="64" r="4" fill="${deep}" opacity="0.7"/>
    <path d="M142 94 L160 82 L178 94 L160 104Z" fill="${deep}" opacity="0.5"/>
  </g>`;
}

function armPath(shoulder, elbow, hand) {
  return `<path d="M${shoulder[0]} ${shoulder[1]} L${elbow[0]} ${elbow[1]} L${hand[0]} ${hand[1]}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function armMarkup({ side, pose, skin, sleeve, trim }) {
  const shoulder = side === 'left' ? [104, 260] : [216, 260];
  const map = {
    idle: {
      left: { elbow: [86, 360], hand: [78, 456] },
      right: { elbow: [234, 360], hand: [242, 456] },
    },
    talk: {
      left: { elbow: [86, 360], hand: [78, 456] },
      right: { elbow: [238, 336], hand: [276, 288] },
    },
    point: {
      left: { elbow: [86, 360], hand: [78, 456] },
      right: { elbow: [240, 330], hand: [300, 300] },
    },
    aim: {
      left: { elbow: [82, 352], hand: [128, 332] },
      right: { elbow: [238, 352], hand: [192, 332] },
    },
    guard: {
      left: { elbow: [92, 368], hand: [198, 366] },
      right: { elbow: [228, 368], hand: [122, 366] },
    },
    phone: {
      left: { elbow: [86, 360], hand: [112, 436] },
      right: { elbow: [236, 322], hand: [246, 246] },
    },
  };
  const points = (map[pose] ?? map.idle)[side];
  const sleeveEnd = side === 'left' ? [96, 330] : [224, 330];
  const handSize = 10;
  const hand = `<circle cx="${points.hand[0]}" cy="${points.hand[1]}" r="${handSize}" fill="${skin}"/>
    <circle cx="${points.hand[0]}" cy="${points.hand[1]}" r="${handSize}" fill="none" stroke="${skin}" stroke-width="2" opacity="0.55"/>`;
  return `<g>
    ${armPath(shoulder, points.elbow, points.hand)}
    <path d="M${shoulder[0]} ${shoulder[1]} L${points.elbow[0]} ${points.elbow[1]}" fill="none" stroke="${sleeve}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${shoulder[0]} ${shoulder[1]} L${sleeveEnd[0]} ${sleeveEnd[1]}" fill="none" stroke="${trim}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>
    <path d="M${points.elbow[0]} ${points.elbow[1]} L${points.hand[0]} ${points.hand[1]}" fill="none" stroke="${skin}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    ${hand}
    <rect x="${points.hand[0] - 12}" y="${points.hand[1] - 3}" width="24" height="7" rx="3.5" fill="${trim}" opacity="0.45"/>
  </g>`;
}

export function loudFullBodyMarkup({
  name = 'Davi',
  look = {},
  accent = '#19c2b8',
  deep = '#0b4f4a',
  clothingId = 'moletom',
  pose = 'idle',
  flip = false,
  className = '',
  active = false,
  accessory = '',
} = {}) {
  const id = `loud-figure-${++counter}`;
  const skin = look.skin ?? '#8a5a3b';
  const hairColor = look.hair ?? '#1c1410';
  const style = look.style ?? 'cap';
  const clothes = CLOTHING[clothingId] ?? CLOTHING.moletom;
  const pants = PANTS[clothingId] ?? PANTS.moletom;
  const shirt = look.shirt ?? clothes.trim;
  const hasCap = style === 'cap' || style === 'capBack';
  const backwards = style === 'capBack';
  const safeName = escapeHtml(name || 'Davi');
  const transform = flip ? 'translate(320 0) scale(-1 1)' : '';

  return `
  <div class="loud-figure ${className} ${active ? 'is-active' : ''}" style="--lf-accent:${accent};--lf-deep:${deep}" role="img" aria-label="${safeName} em cena">
    <svg viewBox="0 0 320 760" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${clothes.body}"/>
          <stop offset="1" stop-color="${clothes.bodyDeep}"/>
        </linearGradient>
        <linearGradient id="${id}-pants" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${pants.main}"/>
          <stop offset="1" stop-color="${pants.deep}"/>
        </linearGradient>
        <linearGradient id="${id}-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${skin}"/>
          <stop offset="1" stop-color="${skin}" stop-opacity="0.82"/>
        </linearGradient>
        <radialGradient id="${id}-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="${accent}" stop-opacity="0.26"/>
          <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <ellipse cx="160" cy="728" rx="116" ry="24" fill="#000" opacity="0.34"/>
      <ellipse cx="160" cy="420" rx="160" ry="300" fill="url(#${id}-glow)" opacity="0.5"/>

      <g transform="${transform}">
        <!-- pernas -->
        <g>
          <path d="M132 470 L124 602 L120 704" fill="none" stroke="url(#${id}-pants)" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M188 470 L196 602 L200 704" fill="none" stroke="url(#${id}-pants)" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M126 606 L190 606" stroke="${pants.deep}" stroke-width="3" opacity="0.5"/>
          <rect x="92" y="696" width="60" height="34" rx="14" fill="#0a1018"/>
          <rect x="170" y="692" width="62" height="34" rx="14" fill="#0a1018"/>
          <path d="M98 712 L150 712 M174 708 L226 708" stroke="${accent}" stroke-width="3" opacity="0.42"/>
        </g>

        <!-- tronco -->
        <path d="M96 246 C96 224 120 212 160 212 C200 212 224 224 224 246 L216 486 C216 500 194 510 160 510 C126 510 104 500 104 486 Z" fill="url(#${id}-body)"/>
        <path d="M108 486 L212 486 L210 506 C188 514 132 514 110 506 Z" fill="${clothes.bodyDeep}"/>

        ${
          clothingId === 'camisa'
            ? `<path d="M128 222 L160 268 L192 222 L178 210 L160 244 L142 210 Z" fill="${clothes.inner}"/>
               <path d="M160 268 L160 488" stroke="${clothes.trim}" stroke-width="3" opacity="0.35"/>
               <path d="M118 230 L104 262 L122 274Z" fill="${clothes.body}"/>
               <path d="M202 230 L216 262 L198 274Z" fill="${clothes.body}"/>`
            : clothingId === 'jaqueta'
              ? `<path d="M126 218 L160 262 L194 218 L184 208 L160 240 L136 208 Z" fill="${clothes.inner}"/>
                 <path d="M160 262 L160 498" stroke="${clothes.trim}" stroke-width="5"/>
                 <path d="M128 226 L160 262 L192 226" fill="none" stroke="${clothes.trim}" stroke-width="4"/>
                 <circle cx="160" cy="300" r="4" fill="${clothes.trim}"/>
                 <circle cx="160" cy="360" r="4" fill="${clothes.trim}"/>
                 <circle cx="160" cy="420" r="4" fill="${clothes.trim}"/>`
              : `<path d="M116 232 C136 216 184 216 204 232" fill="none" stroke="${clothes.trim}" stroke-width="5" opacity="0.55"/>
                 <path d="M132 224 C138 258 182 258 188 224" fill="none" stroke="${clothes.trim}" stroke-width="6" stroke-linecap="round"/>
                 <path d="M146 246 L140 342 M174 246 L180 342" stroke="${clothes.trim}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
                 <circle cx="140" cy="346" r="4" fill="${clothes.trim}"/>
                 <circle cx="180" cy="346" r="4" fill="${clothes.trim}"/>
                 <path d="M124 430 C124 408 196 408 196 430 L196 466 C180 476 140 476 124 466 Z" fill="${clothes.bodyDeep}" opacity="0.8"/>
                 <path d="M126 432 L194 432" stroke="${clothes.trim}" stroke-width="3" opacity="0.4"/>`
        }

        ${accessory === 'backpack' ? `<path d="M108 250 C88 300 92 390 112 446 L134 440 C116 382 116 300 132 258Z" fill="#1a2a3a" stroke="${clothes.trim}" stroke-width="2" opacity="0.9"/>` : ''}

        <!-- pescoço e cabeça -->
        <path d="M146 190 L146 224 C146 238 174 238 174 224 L174 190 Z" fill="${skin}"/>
        <path d="M146 202 C154 216 166 216 174 202 L174 190 L146 190Z" fill="#000" opacity="0.16"/>
        <ellipse cx="107" cy="152" rx="9" ry="17" fill="${skin}"/>
        <ellipse cx="213" cy="152" rx="9" ry="17" fill="${skin}"/>
        <ellipse cx="160" cy="150" rx="54" ry="62" fill="url(#${id}-skin)"/>

        ${hairBehind(style, hairColor)}
        ${hasCap ? capMarkup({ color: accent, deep, backwards }) : ''}

        <path d="M130 134 C138 126 150 126 158 132" fill="none" stroke="${hairColor}" stroke-width="5" stroke-linecap="round"/>
        <path d="M162 132 C170 126 182 126 190 134" fill="none" stroke="${hairColor}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="141" cy="152" rx="8" ry="9.5" fill="#f4efe8"/>
        <ellipse cx="179" cy="152" rx="8" ry="9.5" fill="#f4efe8"/>
        <circle cx="142" cy="153" r="4.2" fill="#1b1512"/>
        <circle cx="180" cy="153" r="4.2" fill="#1b1512"/>
        <circle cx="143.5" cy="151" r="1.4" fill="#fff" opacity="0.85"/>
        <circle cx="181.5" cy="151" r="1.4" fill="#fff" opacity="0.85"/>
        <path d="M160 158 L157 174 L164 174" fill="none" stroke="${skin}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
        <path d="M147 188 C154 194 166 194 173 188" fill="none" stroke="#6b3a34" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M130 170 C136 176 143 178 149 176" fill="none" stroke="${skin}" stroke-width="2" opacity="0.35"/>
        <path d="M190 170 C184 176 177 178 171 176" fill="none" stroke="${skin}" stroke-width="2" opacity="0.35"/>

        ${armMarkup({ side: 'left', pose, skin, sleeve: clothingId === 'camisa' ? clothes.body : clothes.bodyDeep, trim: clothes.trim })}
        ${armMarkup({ side: 'right', pose, skin, sleeve: clothingId === 'camisa' ? clothes.body : clothes.bodyDeep, trim: clothes.trim })}

        ${pose === 'phone' ? `<g><rect x="236" y="224" width="20" height="36" rx="4" fill="#0a1119" stroke="${accent}" stroke-width="2"/><rect x="240" y="230" width="12" height="22" rx="1" fill="${accent}" opacity="0.5"/></g>` : ''}
        ${pose === 'aim' ? `<g><path d="M122 328 L198 328" stroke="${accent}" stroke-width="4" opacity="0.6"/><rect x="146" y="320" width="28" height="18" rx="6" fill="#0a1119" stroke="${accent}" stroke-width="2"/></g>` : ''}
      </g>
    </svg>
  </div>`;
}

export default loudFullBodyMarkup;
