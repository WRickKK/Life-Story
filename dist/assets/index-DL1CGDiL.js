(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function o(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(t){if(t.ep)return;t.ep=!0;const r=o(t);fetch(t.href,r)}})();const Za="life-your-story:",He=new Map;let Qe=(()=>{try{const a=`${Za}probe`;return window.localStorage.setItem(a,"1"),window.localStorage.removeItem(a),!0}catch{return!1}})();function fa(a,e=null){const o=`${Za}${a}`;try{if(Qe){const i=window.localStorage.getItem(o);return i===null?He.has(o)?He.get(o):e:JSON.parse(i)}}catch{Qe=!1}return He.has(o)?He.get(o):e}function ha(a,e){const o=`${Za}${a}`;if(He.set(o,e),!Qe)return!1;try{return window.localStorage.setItem(o,JSON.stringify(e)),!0}catch{return Qe=!1,!1}}function bo(a){const e=`${Za}${a}`;if(He.delete(e),!Qe)return!1;try{return window.localStorage.removeItem(e),!0}catch{return Qe=!1,!1}}const mt="settings",ui=["slow","normal","fast","instant"],pi=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,ca={textSpeed:"normal",reducedMotion:pi,atmosphere:!0},vo=new Set;function xo(a){const e=a&&typeof a=="object"?a:{};return{textSpeed:ui.includes(e.textSpeed)?e.textSpeed:ca.textSpeed,reducedMotion:typeof e.reducedMotion=="boolean"?e.reducedMotion:ca.reducedMotion,atmosphere:typeof e.atmosphere=="boolean"?e.atmosphere:ca.atmosphere}}let Se=xo(fa(mt,ca));function Oe(){return{...Se}}function Rt(a){return Se=xo({...Se,...a}),ha(mt,Se),ft(),vo.forEach(e=>e(Oe())),Oe()}function mi(){return Se={...ca},bo(mt),ft(),vo.forEach(a=>a(Oe())),Oe()}function ft(){const a=document.documentElement;a.dataset.motion=Se.reducedMotion?"reduced":"full",a.dataset.atmosphere=Se.atmosphere?"on":"off"}function ht(a=Se.textSpeed){return{slow:56,normal:32,fast:16,instant:0}[a]??32}function l(a=""){return String(a).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ke(a,e,o){return Math.min(Math.max(a,e),o)}function $o(a=""){const e=a.trim().split(/\s+/).filter(Boolean);return e.length?e.length===1?e[0].slice(0,2).toUpperCase():`${e[0][0]}${e.at(-1)[0]}`.toUpperCase():"?"}function Vt(a){return new Promise(e=>window.setTimeout(e,a))}function Pt(a){document.title=a?`${a} · LIFE: YOUR STORY`:"LIFE: YOUR STORY"}const Na={arrowRight:'<path d="M4 12h16M14 6l6 6-6 6"/>',arrowLeft:'<path d="M20 12H4M10 6l-6 6 6 6"/>',chevronRight:'<path d="M9 5l7 7-7 7"/>',play:'<path d="M8 5.5v13l11-6.5-11-6.5z"/>',bookmark:'<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5z"/>',stories:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5v-13zM14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14V4z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.64 15a1.7 1.7 0 0 0-1.56-1.03H3v-4h.08A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.64a1.7 1.7 0 0 0 1.03-1.56V3h4v.08A1.7 1.7 0 0 0 15 4.64a1.7 1.7 0 0 0 1.87-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.36 9a1.7 1.7 0 0 0 1.56 1.03H21v4h-.08A1.7 1.7 0 0 0 19.4 15z"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M4.5 12.5l5 5 10-11"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',spark:'<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"/><path d="M18.5 16.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3z"/>',flame:'<path d="M12 21c3.9 0 6.5-2.4 6.5-5.8 0-2.4-1.4-4.5-3.2-6.2-.6 1.3-1.4 2.2-2.4 2.8.3-2.9-.8-5.7-3-7.8.1 3.5-1.6 5.2-3.1 7.4C5.4 13.1 5 14.4 5 15.7 5 18.8 7.9 21 12 21z"/>',mountain:'<path d="M3 20l6.5-12 4 7 2-3L21 20H3z"/><path d="M7.5 12.5l2 3 2-3"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',wave:'<path d="M3 9c2.2 0 2.2 2 4.4 2s2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2"/><path d="M3 15c2.2 0 2.2 2 4.4 2s2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2"/>',user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.4 3.5-5.5 7-5.5s6.2 2.1 7 5.5"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.5l3.5 2"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',refresh:'<path d="M20 11a8 8 0 1 0-.7 4.5"/><path d="M20 4v7h-7"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l.8 13h9.4l.8-13"/><path d="M10 11v5M14 11v5"/>',sound:'<path d="M5 9v6h3l4 3V6L8 9H5z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>',eye:'<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>',clockSmall:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.5"/>'};function _(a,e=""){const o=Na[a]??Na.spark;return`<svg class="icon ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${o}</svg>`}function fi(a){return Na[a]??Na.spark}function hi({href:a="#/menu",compact:e=!1}={}){const o=a?"a":"span",i=a?`href="${a}" aria-label="LIFE: YOUR STORY — ir para o menu principal"`:"";return`
    <${o} class="brand ${e?"brand--compact":""}" ${i}>
      <span class="brand__mark" aria-hidden="true"><span>L</span></span>
      <span class="brand__word">LIFE<span class="brand__colon">:</span> YOUR STORY</span>
    </${o}>`}function Ie({backHref:a="#/menu",backLabel:e="Voltar",meta:o="",brandHref:i="#/menu"}={}){return`
    <header class="topbar">
      <div class="topbar__side topbar__side--start">
        ${a?`<a class="topbar__back" href="${a}" aria-label="${l(e)}">${_("arrowLeft")}<span>${l(e)}</span></a>`:""}
      </div>
      <div class="topbar__brand">${hi({href:i,compact:!0})}</div>
      <div class="topbar__side topbar__side--end">
        ${o?`<span class="topbar__meta">${l(o)}</span>`:""}
      </div>
    </header>`}function wo(a){const e={available:"Disponível","coming-soon":"Em breve",locked:"Bloqueada"};return`<span class="status status--${a.availability}"><span class="status__dot"></span>${e[a.availability]??"Indisponível"}</span>`}function Ga(a){let e=a>>>0;return()=>{e+=1831565813;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function gi(a,e=70){const o=Ga(a);return Array.from({length:e},()=>{const i=90+o()*1420,t=548+o()*104,r=.8+o()*2.4,s=.12+o()*.38,c=o()>.68?"#cfe4f3":"#7fa6c2";return`<circle cx="${i.toFixed(1)}" cy="${t.toFixed(1)}" r="${r.toFixed(2)}" fill="${c}" opacity="${s.toFixed(2)}"/>`}).join("")}function Te(a,e=26){const o=Ga(a);return Array.from({length:e},(i,t)=>{const r=120+o()*1360,s=220+o()*660,c=.6+o()*1.7,d=(o()*14).toFixed(2),m=(12+o()*12).toFixed(2);return`<circle class="scene-mote" cx="${r.toFixed(1)}" cy="${s.toFixed(1)}" r="${c.toFixed(2)}" fill="#d8ebf7" opacity="${(.1+o()*.32).toFixed(2)}" style="animation-delay:-${d}s;animation-duration:${m}s;--drift:${(o()*30-15).toFixed(1)}px"/>`}).join("")}function yi(a,e,o,i,t){return`
    <g transform="translate(${a} ${e}) scale(${o})" opacity="0.97">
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
      <text x="0" y="-132" text-anchor="middle" font-family="Manrope, sans-serif" font-size="17" font-weight="700" letter-spacing="2" fill="${i}" opacity="0.16">10</text>
      <path d="M23 -184 C36 -171 42 -144 39 -114 L36 -96" fill="none" stroke="${i}" stroke-width="2" opacity="0.3"/>
      <path d="M18 -209 C21 -224 15 -235 2 -238" fill="none" stroke="${i}" stroke-width="1.5" opacity="0.32"/>
      <path d="M24 -177 C38 -156 47 -127 50 -97" fill="none" stroke="${i}" stroke-width="1.4" opacity="0.18"/>
      <path d="M15 -70 L18 -38" fill="none" stroke="${i}" stroke-width="1.4" opacity="0.2"/>
      <ellipse cx="0" cy="-211" rx="18" ry="21" fill="none" stroke="${i}" stroke-width="1.2" opacity="0.28"/>
      <g transform="translate(62 2)">
        <circle r="13" fill="#07121c" stroke="#9fc5dd" stroke-opacity="0.26"/>
        <path d="M-8 -3 Q0 3 8 -3 M-4 8 Q1 2 5 8" fill="none" stroke="#9fc5dd" stroke-opacity="0.16" stroke-width="1"/>
      </g>
      <ellipse cx="0" cy="3" rx="28" ry="4.5" fill="#000" opacity="0.36"/>
    </g>`}function ko({idPrefix:a="stadium",variant:e="night",seed:o=7,accent:i="#7fb6d9"}={}){const t=a.replace(/[^a-zA-Z0-9_-]/g,"");return`
  <svg class="scene__svg scene__svg--stadium" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${t}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.48" stop-color="#071424"/>
        <stop offset="0.78" stop-color="#0c2236"/>
        <stop offset="1" stop-color="#0a1a2a"/>
      </linearGradient>
      <radialGradient id="${t}-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#d7ecf9" stop-opacity="0.72"/>
        <stop offset="0.18" stop-color="#8fc4e2" stop-opacity="0.4"/>
        <stop offset="0.5" stop-color="#4a84ab" stop-opacity="0.14"/>
        <stop offset="1" stop-color="#193a54" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${t}-beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d8ecfa" stop-opacity="0.28"/>
        <stop offset="1" stop-color="#7fb6d9" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${t}-field" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#102a2b"/>
        <stop offset="0.45" stop-color="#0a1d21"/>
        <stop offset="1" stop-color="#040b10"/>
      </linearGradient>
      <linearGradient id="${t}-stands" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#08111d"/>
        <stop offset="1" stop-color="#03070d"/>
      </linearGradient>
      <linearGradient id="${t}-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8ab4cf" stop-opacity="0"/>
        <stop offset="0.6" stop-color="#8ab4cf" stop-opacity="0.12"/>
        <stop offset="1" stop-color="#8ab4cf" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${t}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f2f9ff"/>
        <stop offset="0.22" stop-color="#bcdcf0"/>
        <stop offset="1" stop-color="#7fb6d9" stop-opacity="0"/>
      </radialGradient>
      <filter id="${t}-blur-lg" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="38"/>
      </filter>
      <filter id="${t}-blur-md" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
      <filter id="${t}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.4"/>
      </filter>
      <clipPath id="${t}-pitch">
        <path d="M0 668 Q400 610 800 616 T1600 658 L1600 1000 L0 1000Z"/>
      </clipPath>
    </defs>

    <rect width="1600" height="1000" fill="url(#${t}-sky)"/>
    <ellipse cx="${e==="splash"?1050:950}" cy="352" rx="690" ry="455" fill="url(#${t}-glow)"/>
    <ellipse cx="760" cy="560" rx="880" ry="150" fill="#8ab4cf" opacity="${e==="splash"?.16:.1}" filter="url(#${t}-blur-lg)"/>
    <path d="M0 520 L170 492 L220 510 L310 486 L390 508 L520 480 L610 504 L720 478 L840 508 L980 482 L1090 510 L1200 484 L1330 506 L1430 488 L1600 516 L1600 660 L0 660Z" fill="#03080f" opacity="0.72"/>

    <g opacity="0.9">
      <path d="M0 700 Q380 596 800 604 T1600 676 L1600 1000 L0 1000Z" fill="url(#${t}-stands)"/>
      <path d="M0 690 Q380 592 800 600 T1600 668" fill="none" stroke="#8fb6ce" stroke-opacity="0.12" stroke-width="2"/>
      <g filter="url(#${t}-blur-sm)" >${gi(o)}</g>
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
        <ellipse cx="248" cy="227" rx="250" ry="190" fill="url(#${t}-lamp)" opacity="0.32" filter="url(#${t}-blur-lg)"/>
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
        <ellipse cx="1372" cy="221" rx="270" ry="200" fill="url(#${t}-lamp)" opacity="0.3" filter="url(#${t}-blur-lg)"/>
      </g>
      <path class="scene-beam" d="M248 232 L690 690 L900 748 L268 252Z" fill="url(#${t}-beam)"/>
      <path class="scene-beam" d="M1372 226 L1190 718 L930 765 L1350 248Z" fill="url(#${t}-beam)" opacity="0.6"/>
      <path d="M1580 40 L1420 470 L1470 512 L1600 150Z" fill="#a9cee4" opacity="0.03"/>
    </g>

    <g clip-path="url(#${t}-pitch)">
      <path d="M0 668 Q400 610 800 616 T1600 658 L1600 1000 L0 1000Z" fill="url(#${t}-field)"/>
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

    <ellipse cx="760" cy="640" rx="760" ry="86" fill="url(#${t}-haze)"/>
    <ellipse cx="1030" cy="760" rx="220" ry="62" fill="#9bc4dc" opacity="0.05" filter="url(#${t}-blur-md)"/>
    ${yi(e==="splash"?1120:1e3,852,e==="splash"?1.48:1.24,i)}
    <g class="scene-dust">${Te(o+5)}</g>
    <rect width="1600" height="1000" fill="none"/>
  </svg>`}function bi({idPrefix:a="tunnel",seed:e=11,accent:o="#7fb6d9"}={}){const i=a.replace(/[^a-zA-Z0-9_-]/g,"");return`
  <svg class="scene__svg scene__svg--tunnel" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${i}-wall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.72" stop-color="#060e18"/>
        <stop offset="1" stop-color="#0a1826"/>
      </linearGradient>
      <linearGradient id="${i}-wall-r" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.72" stop-color="#060e18"/>
        <stop offset="1" stop-color="#0a1826"/>
      </linearGradient>
      <linearGradient id="${i}-opening" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2b4d63"/>
        <stop offset="0.28" stop-color="#608aa3"/>
        <stop offset="0.48" stop-color="#a7cbdd"/>
        <stop offset="0.57" stop-color="#c5dfee"/>
        <stop offset="0.62" stop-color="#82a9bd"/>
        <stop offset="0.66" stop-color="#274550"/>
        <stop offset="0.76" stop-color="#102a2d"/>
        <stop offset="1" stop-color="#050d10"/>
      </linearGradient>
      <linearGradient id="${i}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#091722"/>
        <stop offset="1" stop-color="#02050a"/>
      </linearGradient>
      <radialGradient id="${i}-halo" cx="50%" cy="52%" r="50%">
        <stop offset="0" stop-color="#d4eaf7" stop-opacity="0.48"/>
        <stop offset="0.42" stop-color="#7cb0cf" stop-opacity="0.16"/>
        <stop offset="1" stop-color="#1c3a54" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${i}-lamp" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#d9eefc" stop-opacity="0"/>
        <stop offset="0.5" stop-color="#eaf6ff" stop-opacity="0.8"/>
        <stop offset="1" stop-color="#d9eefc" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${i}-spill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bcdcee" stop-opacity="0.16"/>
        <stop offset="1" stop-color="#bcdcee" stop-opacity="0"/>
      </linearGradient>
      <filter id="${i}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="34"/>
      </filter>
      <filter id="${i}-blur-small" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <clipPath id="${i}-exit">
        <path d="M646 300 L1002 300 L1070 906 L572 906Z"/>
      </clipPath>
    </defs>

    <rect width="1600" height="1000" fill="#02050a"/>
    <ellipse cx="824" cy="520" rx="560" ry="470" fill="url(#${i}-halo)" opacity="0.5" filter="url(#${i}-blur)"/>

    <g clip-path="url(#${i}-exit)">
      <rect x="560" y="280" width="530" height="650" fill="url(#${i}-opening)"/>
      <ellipse cx="820" cy="636" rx="300" ry="72" fill="#d4eaf7" opacity="0.16" filter="url(#${i}-blur-small)"/>
      <path d="M560 610 L1090 610 L1090 700 L560 700Z" fill="#0b2027" opacity="0.62"/>
      <path d="M560 640 Q700 620 820 624 T1090 638" fill="none" stroke="#cfe7f4" stroke-width="2" opacity="0.2"/>
      <g fill="#061218" opacity="0.88">
        <path d="M560 660 L600 646 L640 656 L690 642 L730 654 L790 640 L840 654 L900 642 L950 656 L1000 640 L1050 654 L1090 646 L1090 720 L560 720Z"/>
      </g>
      <g opacity="0.35" filter="url(#${i}-blur-small)">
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
        <path d="M20 -184 C29 -168 35 -141 31 -110 L39 -22" fill="none" stroke="${o}" stroke-width="1.6" opacity="0.3"/>
        <ellipse cx="0" cy="-203" rx="17" ry="21" fill="none" stroke="${o}" stroke-width="1.2" opacity="0.26"/>
      </g>
      <path d="M560 906 L1070 906 L1090 1000 L540 1000Z" fill="${o}" opacity="0.045"/>
    </g>

    <path d="M0 0 L646 300 L572 906 L0 1000Z" fill="url(#${i}-wall)"/>
    <path d="M1600 0 L1002 300 L1070 906 L1600 1000Z" fill="url(#${i}-wall-r)"/>
    <path d="M0 0 L1600 0 L1002 300 L646 300Z" fill="#02050a"/>
    <path d="M0 1000 L572 906 L1070 906 L1600 1000Z" fill="url(#${i}-floor)"/>

    <g fill="none" stroke="#9fc9e1" opacity="0.07">
      <path d="M0 120 L646 333"/>
      <path d="M0 330 L614 480"/>
      <path d="M1600 120 L1002 333"/>
      <path d="M1600 330 L1034 480"/>
      <path d="M100 1000 L590 906"/>
      <path d="M1500 1000 L1052 906"/>
    </g>

    <path d="M646 300 L1002 300 L1070 906 L572 906Z" fill="none" stroke="#a9d0e6" stroke-opacity="0.16" stroke-width="3"/>
    <path d="M646 300 L572 906" fill="none" stroke="${o}" stroke-opacity="0.12" stroke-width="7"/>
    <path d="M1002 300 L1070 906" fill="none" stroke="#d8ebf7" stroke-opacity="0.06" stroke-width="7"/>

    <g opacity="0.78">
      <g>
        <rect x="246" y="104" width="190" height="5" rx="2" fill="url(#${i}-lamp)"/>
        <ellipse cx="341" cy="108" rx="150" ry="50" fill="#b9daed" opacity="0.09" filter="url(#${i}-blur)"/>
      </g>
      <g>
        <rect x="1164" y="104" width="190" height="5" rx="2" fill="url(#${i}-lamp)"/>
        <ellipse cx="1259" cy="108" rx="150" ry="50" fill="#b9daed" opacity="0.09" filter="url(#${i}-blur)"/>
      </g>
      <g>
        <rect x="120" y="430" width="130" height="3" rx="2" fill="url(#${i}-lamp)" opacity="0.48"/>
        <rect x="1350" y="430" width="130" height="3" rx="2" fill="url(#${i}-lamp)" opacity="0.48"/>
      </g>
      <path d="M590 906 L650 906 L668 1000 L540 1000Z" fill="url(#${i}-spill)"/>
      <path d="M990 906 L1050 906 L1090 1000 L962 1000Z" fill="url(#${i}-spill)" opacity="0.8"/>
    </g>

    <g opacity="0.62">
      <path d="M440 930 L520 930 L532 1000 L414 1000Z" fill="#a9d0e6" opacity="0.05"/>
      <path d="M1090 930 L1170 930 L1196 1000 L1078 1000Z" fill="#a9d0e6" opacity="0.04"/>
    </g>

    <g class="scene-dust">${Te(e+9,26)}</g>
  </svg>`}const Zt={dawn:{sky:["#04070e","#0b1522","#28323d","#8a5a45"],sun:"#e7a36f",sunGlow:.36,haze:"#c58f6b",ground:"#08100f",ambient:"#9db8c9",window:"#e9c48f",stars:!0},morning:{sky:["#061019","#123047","#3f6f8c","#a9cfe2"],sun:"#f6e6c8",sunGlow:.3,haze:"#a8c8d8",ground:"#0a1716",ambient:"#a9cee4",window:"#f1d6a4",stars:!1},day:{sky:["#07131f","#1b4a66","#6ca3bf","#d9edf8"],sun:"#f7f2df",sunGlow:.26,haze:"#cfe6f2",ground:"#0b1a17",ambient:"#cfe6f2",window:"#f2e1b5",stars:!1},afternoon:{sky:["#080f16","#2a3b45","#7c6a58","#d69a63"],sun:"#f2c27f",sunGlow:.32,haze:"#d8a77c",ground:"#0c1714",ambient:"#d8b18a",window:"#f2cf93",stars:!1},evening:{sky:["#06080f","#1a1722","#4a3040","#a05a52"],sun:"#e88f6c",sunGlow:.3,haze:"#b0786c",ground:"#08100f",ambient:"#c99a8c",window:"#f0c08a",stars:!0},night:{sky:["#02050a","#06101d","#0a1c2e","#1c354b"],sun:"#cfe4f3",sunGlow:.22,haze:"#7fa6c2",ground:"#050d10",ambient:"#8fb6c9",window:"#e8c48a",stars:!0},break:{sky:["#071019","#183246","#4c7389","#b9d4e2"],sun:"#e6f2fa",sunGlow:.24,haze:"#b8d2df",ground:"#0a1716",ambient:"#b8d2df",window:"#ecd7a6",stars:!1}};function ga(a){return Zt[a]??Zt.day}function gt(a,e=70){const o=Ga(a);return Array.from({length:e},()=>{const i=o()*1600,t=o()*400,r=.5+o()*1.3,s=.12+o()*.5;return`<circle cx="${i.toFixed(1)}" cy="${t.toFixed(1)}" r="${r.toFixed(2)}" fill="#d8ebf7" opacity="${s.toFixed(2)}"/>`}).join("")}function ra(a,{x:e,y:o,cols:i,rows:t,width:r,height:s,gapX:c,gapY:d,color:m="#e8c48a",opacity:y=.5}){const u=Ga(a);let L="";for(let v=0;v<t;v+=1)for(let k=0;k<i;k+=1){if(u()>.52)continue;const V=e+k*(r+c),ae=o+v*(s+d);L+=`<rect x="${V.toFixed(1)}" y="${ae.toFixed(1)}" width="${r}" height="${s}" rx="1" fill="${m}" opacity="${(y*(.5+u()*.7)).toFixed(2)}"/>`}return L}function Lo(a,e,o,i){return`
    <g transform="translate(${a} ${e}) scale(${o})" opacity="0.9">
      <ellipse cx="3" cy="4" rx="46" ry="9" fill="#000" opacity="0.32"/>
      <g fill="#02060b">
        <ellipse cx="0" cy="-196" rx="16" ry="19"/>
        <path d="M-16 -194 C-19 -214 -8 -223 2 -221 C14 -218 19 -208 17 -194 C9 -202 -7 -203 -16 -194Z"/>
        <path d="M-13 -178 C-22 -160 -25 -132 -21 -102 L-28 -18 L-17 -15 L-5 -82 L-1 3 L11 3 L14 -78 L26 -16 L37 -19 L29 -102 C33 -132 27 -160 18 -178 C10 -170 -6 -170 -13 -178Z"/>
        <path d="M-18 -170 C-30 -150 -38 -118 -40 -86 L-32 -84 C-27 -117 -21 -143 -11 -162Z"/>
        <path d="M18 -170 C31 -149 39 -118 41 -86 L33 -84 C27 -117 21 -142 11 -162Z"/>
      </g>
      <path d="M18 -178 C27 -160 33 -132 29 -102 L37 -19" fill="none" stroke="${i}" stroke-width="1.5" opacity="0.28"/>
      <ellipse cx="0" cy="-196" rx="16" ry="19" fill="none" stroke="${i}" stroke-width="1.1" opacity="0.24"/>
    </g>`}function vi({idPrefix:a="street",variant:e="day",seed:o=7,accent:i="#7fb6d9"}={}){const t=a.replace(/[^a-zA-Z0-9_-]/g,""),r=ga(e);return`
  <svg class="scene__svg scene__svg--street" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${t}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.sky[0]}"/>
        <stop offset="0.4" stop-color="${r.sky[1]}"/>
        <stop offset="0.72" stop-color="${r.sky[2]}"/>
        <stop offset="1" stop-color="${r.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${t}-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.ambient}" stop-opacity="0.28"/>
        <stop offset="1" stop-color="${r.ground}" stop-opacity="0.9"/>
      </linearGradient>
      <linearGradient id="${t}-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a141c"/>
        <stop offset="0.5" stop-color="#060c12"/>
        <stop offset="1" stop-color="#02050a"/>
      </linearGradient>
      <linearGradient id="${t}-house" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0c151d"/>
        <stop offset="1" stop-color="#04080d"/>
      </linearGradient>
      <radialGradient id="${t}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${r.sun}" stop-opacity="0.9"/>
        <stop offset="0.22" stop-color="${r.sun}" stop-opacity="0.35"/>
        <stop offset="1" stop-color="${r.sun}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${t}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${r.window}" stop-opacity="0.55"/>
        <stop offset="1" stop-color="${r.window}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${t}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="26"/>
      </filter>
      <filter id="${t}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${t}-sky)"/>
    ${r.stars?`<g>${gt(o+2)}</g>`:""}
    <ellipse cx="1180" cy="430" rx="420" ry="330" fill="url(#${t}-sun)" filter="url(#${t}-blur)"/>
    <circle cx="1180" cy="430" r="34" fill="${r.sun}" opacity="0.55"/>
    <ellipse cx="760" cy="510" rx="900" ry="120" fill="${r.haze}" opacity="0.12" filter="url(#${t}-blur)"/>

    <rect x="0" y="438" width="1600" height="120" fill="url(#${t}-sea)"/>
    <g fill="none" stroke="${r.ambient}" stroke-opacity="0.16" stroke-width="1.4">
      <path d="M0 470 Q200 462 400 470 T800 468 T1200 472 T1600 466"/>
      <path d="M0 500 Q260 492 520 500 T1040 498 T1600 502"/>
      <path d="M0 530 Q300 522 600 530 T1200 528 T1600 532"/>
    </g>

    <path d="M0 470 L70 452 L130 464 L196 438 L260 458 L340 446 L430 462 L520 440 L620 460 L700 448 L790 462 L880 442 L980 460 L1080 446 L1180 462 L1280 444 L1380 460 L1480 448 L1600 464 L1600 570 L0 570Z" fill="#04090f" opacity="0.88"/>
    <g opacity="0.6">
      ${ra(o+7,{x:100,y:470,cols:5,rows:2,width:9,height:12,gapX:26,gapY:22,color:r.window,opacity:.4})}
      ${ra(o+9,{x:900,y:468,cols:7,rows:2,width:9,height:12,gapX:30,gapY:22,color:r.window,opacity:.34})}
    </g>

    <g>
      <path d="M-60 306 L150 250 L360 306 L360 700 L-60 700Z" fill="url(#${t}-house)"/>
      <path d="M-80 312 L150 238 L382 312 L360 330 L150 266 L-58 330Z" fill="#03070b"/>
      <path d="M-60 306 L150 250 L360 306" fill="none" stroke="${r.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      ${ra(o+12,{x:22,y:360,cols:3,rows:3,width:42,height:54,gapX:26,gapY:30,color:r.window,opacity:.62})}
      <rect x="236" y="430" width="66" height="118" rx="2" fill="#02060a"/>
      <rect x="248" y="444" width="42" height="48" fill="${r.window}" opacity="0.16"/>
      <path d="M-60 690 L360 690 L360 700 L-60 700Z" fill="#010407"/>
    </g>

    <g>
      <path d="M1240 316 L1450 258 L1660 316 L1660 700 L1240 700Z" fill="url(#${t}-house)"/>
      <path d="M1218 322 L1450 246 L1682 322 L1660 340 L1450 274 L1240 340Z" fill="#03070b"/>
      <path d="M1240 316 L1450 258 L1660 316" fill="none" stroke="${r.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      ${ra(o+15,{x:1290,y:370,cols:3,rows:3,width:42,height:54,gapX:28,gapY:30,color:r.window,opacity:.58})}
      <rect x="1270" y="440" width="64" height="112" rx="2" fill="#02060a"/>
      <rect x="1282" y="454" width="40" height="44" fill="${r.window}" opacity="0.14"/>
      <path d="M1240 690 L1660 690 L1660 700 L1240 700Z" fill="#010407"/>
    </g>

    <path d="M0 1000 L610 566 L990 566 L1600 1000Z" fill="url(#${t}-road)"/>
    <path d="M0 1000 L560 620 L610 566 L640 566 L760 1000Z" fill="#0a1118" opacity="0.8"/>
    <path d="M1600 1000 L1040 620 L990 566 L960 566 L840 1000Z" fill="#0a1118" opacity="0.8"/>
    <g stroke="${r.ambient}" stroke-opacity="0.18" stroke-width="2">
      <path d="M0 1000 L610 566"/>
      <path d="M1600 1000 L990 566"/>
      <path d="M400 1000 L640 566" stroke-dasharray="30 26"/>
      <path d="M1200 1000 L960 566" stroke-dasharray="30 26"/>
    </g>

    <g>
      <rect x="416" y="404" width="7" height="258" fill="#02060a"/>
      <path d="M382 404 L457 404 L450 420 L389 420Z" fill="#050b12"/>
      <ellipse cx="419" cy="414" rx="70" ry="58" fill="url(#${t}-lamp)" opacity="0.6"/>
      <circle cx="419" cy="414" r="5" fill="${r.window}" opacity="0.85"/>
    </g>
    <g>
      <rect x="1178" y="420" width="7" height="240" fill="#02060a"/>
      <path d="M1144 420 L1219 420 L1212 436 L1151 436Z" fill="#050b12"/>
      <ellipse cx="1181" cy="430" rx="70" ry="58" fill="url(#${t}-lamp)" opacity="0.55"/>
      <circle cx="1181" cy="430" r="5" fill="${r.window}" opacity="0.8"/>
    </g>

    ${Lo(800,856,1.02,i)}
    <g class="scene-dust">${Te(o+4,22)}</g>
  </svg>`}function xi({idPrefix:a="home",variant:e="morning",seed:o=7,accent:i="#c9aa79"}={}){const t=a.replace(/[^a-zA-Z0-9_-]/g,""),r=ga(e);return`
  <svg class="scene__svg scene__svg--home" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${t}-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1218"/>
        <stop offset="0.62" stop-color="#0a1015"/>
        <stop offset="1" stop-color="#050a0e"/>
      </linearGradient>
      <linearGradient id="${t}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a0d0f"/>
        <stop offset="1" stop-color="#030608"/>
      </linearGradient>
      <linearGradient id="${t}-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.sky[1]}"/>
        <stop offset="0.55" stop-color="${r.sky[2]}"/>
        <stop offset="1" stop-color="${r.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${t}-light" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.window}" stop-opacity="0.2"/>
        <stop offset="1" stop-color="${r.window}" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${t}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${r.window}" stop-opacity="0.5"/>
        <stop offset="1" stop-color="${r.window}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${t}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${t}-wall)"/>
    <rect x="0" y="742" width="1600" height="258" fill="url(#${t}-floor)"/>
    <path d="M0 742 L1600 742" stroke="${r.ambient}" stroke-opacity="0.1" stroke-width="2"/>

    <g>
      <rect x="1036" y="150" width="356" height="404" rx="4" fill="#03070b" stroke="#0d1a22" stroke-width="10"/>
      <rect x="1052" y="166" width="324" height="372" fill="url(#${t}-window)"/>
      <path d="M1052 430 Q1180 404 1376 424 L1376 538 L1052 538Z" fill="${r.ground}" opacity="0.82"/>
      <path d="M1052 420 L1376 404" stroke="${r.ambient}" stroke-opacity="0.24" stroke-width="2"/>
      <circle cx="1280" cy="248" r="30" fill="${r.sun}" opacity="0.35"/>
      <g fill="none" stroke="${r.ambient}" stroke-opacity="0.18" stroke-width="1.5">
        <path d="M1052 458 Q1190 440 1376 452"/>
        <path d="M1052 486 Q1190 468 1376 480"/>
        <path d="M1052 514 Q1190 496 1376 508"/>
      </g>
      <path d="M1214 166 L1214 538 M1052 348 L1376 348" stroke="#03070b" stroke-width="8"/>
      <path d="M1018 150 Q1030 330 1018 560 L1052 540 L1052 170Z" fill="#050a0e"/>
      <path d="M1410 150 Q1398 330 1410 560 L1376 540 L1376 170Z" fill="#050a0e"/>
      <path d="M1046 170 L960 742 L1140 742 L1070 170Z" fill="url(#${t}-light)"/>
      <path d="M1382 170 L1500 742 L1280 742 L1360 170Z" fill="url(#${t}-light)" opacity="0.6"/>
    </g>

    <g>
      <path d="M812 0 L812 44" stroke="#02060a" stroke-width="3"/>
      <path d="M748 44 L876 44 L900 84 L724 84Z" fill="#050b12"/>
      <ellipse cx="812" cy="78" rx="130" ry="90" fill="url(#${t}-lamp)" filter="url(#${t}-blur)"/>
      <ellipse cx="812" cy="78" rx="18" ry="8" fill="${r.window}" opacity="0.75"/>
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
      <g fill="${r.window}" opacity="0.2">
        <rect x="162" y="230" width="4" height="52"/>
        <rect x="206" y="222" width="4" height="60"/>
        <rect x="252" y="234" width="4" height="48"/>
      </g>
      <rect x="330" y="202" width="86" height="84" rx="3" fill="#050b12" stroke="${r.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M344 270 L362 240 L382 258 L398 226" fill="none" stroke="${r.ambient}" stroke-opacity="0.2" stroke-width="2"/>
      <circle cx="356" cy="226" r="6" fill="${r.window}" opacity="0.24"/>
    </g>

    <g>
      <rect x="700" y="664" width="470" height="26" rx="3" fill="#0a1116"/>
      <rect x="720" y="690" width="18" height="170" fill="#060c10"/>
      <rect x="1132" y="690" width="18" height="170" fill="#060c10"/>
      <rect x="700" y="664" width="470" height="8" fill="${r.window}" opacity="0.08"/>
      <g>
        <rect x="792" y="612" width="96" height="52" rx="6" fill="#0c151b"/>
        <rect x="806" y="624" width="68" height="28" rx="3" fill="${r.window}" opacity="0.16"/>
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
        <path d="M-14 28 Q-4 14 8 22" fill="none" stroke="${r.ambient}" stroke-opacity="0.16" stroke-width="2"/>
        <path d="M-14 74 L18 74 L12 100 L-8 100Z" fill="#080f14"/>
      </g>
    </g>

    <g opacity="0.5">
      <rect x="0" y="0" width="1600" height="1000" fill="none"/>
      <path d="M0 742 L1600 742" stroke="${r.window}" stroke-opacity="0.06" stroke-width="40"/>
    </g>
    <g class="scene-dust">${Te(o+6,24)}</g>
  </svg>`}function $i({idPrefix:a="gate",variant:e="morning",seed:o=7,accent:i="#8fb6c9"}={}){const t=a.replace(/[^a-zA-Z0-9_-]/g,""),r=ga(e);return`
  <svg class="scene__svg scene__svg--gate" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${t}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.sky[0]}"/>
        <stop offset="0.46" stop-color="${r.sky[1]}"/>
        <stop offset="0.78" stop-color="${r.sky[2]}"/>
        <stop offset="1" stop-color="${r.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${t}-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1a16"/>
        <stop offset="1" stop-color="#03080a"/>
      </linearGradient>
      <linearGradient id="${t}-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b1218"/>
        <stop offset="1" stop-color="#020509"/>
      </linearGradient>
      <radialGradient id="${t}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${r.sun}" stop-opacity="0.8"/>
        <stop offset="0.24" stop-color="${r.sun}" stop-opacity="0.28"/>
        <stop offset="1" stop-color="${r.sun}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${t}-crest" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${i}" stop-opacity="0.5"/>
        <stop offset="1" stop-color="${i}" stop-opacity="0.08"/>
      </linearGradient>
      <filter id="${t}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
      <filter id="${t}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${t}-sky)"/>
    ${r.stars?`<g>${gt(o+3)}</g>`:""}
    <ellipse cx="480" cy="380" rx="420" ry="320" fill="url(#${t}-sun)" filter="url(#${t}-blur)"/>
    <circle cx="480" cy="380" r="30" fill="${r.sun}" opacity="0.5"/>
    <ellipse cx="800" cy="520" rx="900" ry="130" fill="${r.haze}" opacity="0.14" filter="url(#${t}-blur)"/>

    <path d="M0 500 L180 474 L340 492 L520 468 L700 490 L880 466 L1060 490 L1240 468 L1420 492 L1600 470 L1600 760 L0 760Z" fill="#050c11" opacity="0.85"/>
    <g opacity="0.5">
      ${ra(o+8,{x:120,y:512,cols:8,rows:2,width:10,height:14,gapX:34,gapY:24,color:r.window,opacity:.36})}
    </g>

    <rect x="0" y="640" width="1600" height="360" fill="url(#${t}-ground)"/>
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
      <circle cx="326" cy="278" r="5" fill="${r.window}" opacity="0.5"/>
      <circle cx="1274" cy="278" r="5" fill="${r.window}" opacity="0.5"/>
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
    <g stroke="${i}" stroke-opacity="0.2" stroke-width="1.4">
      <path d="M362 300 L362 742"/>
      <path d="M670 300 L670 742"/>
      <path d="M978 300 L978 742"/>
      <path d="M1198 300 L1198 742"/>
    </g>

    <g>
      <rect x="706" y="220" width="188" height="118" rx="6" fill="#050b10" stroke="${i}" stroke-opacity="0.22" stroke-width="2"/>
      <path d="M800 238 L844 256 L844 296 Q844 320 800 332 Q756 320 756 296 L756 256Z" fill="url(#${t}-crest)" stroke="${i}" stroke-opacity="0.4" stroke-width="1.6"/>
      <text x="800" y="300" text-anchor="middle" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="42" fill="${r.ambient}" opacity="0.8">A</text>
      <text x="800" y="360" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" letter-spacing="4" fill="${r.ambient}" opacity="0.4">CLUBE ATLÂNTICO</text>
    </g>

    <path d="M0 1000 L600 742 L1000 742 L1600 1000Z" fill="url(#${t}-road)"/>
    <g stroke="${r.ambient}" stroke-opacity="0.14" stroke-width="2">
      <path d="M0 1000 L600 742"/>
      <path d="M1600 1000 L1000 742"/>
      <path d="M420 1000 L700 742" stroke-dasharray="26 24"/>
      <path d="M1180 1000 L900 742" stroke-dasharray="26 24"/>
    </g>

    <g opacity="0.8">
      <rect x="1420" y="330" width="6" height="412" fill="#02060a"/>
      <rect x="1388" y="318" width="70" height="26" rx="3" fill="#050b12"/>
      <ellipse cx="1423" cy="332" rx="80" ry="60" fill="${r.window}" opacity="0.08" filter="url(#${t}-blur-sm)"/>
      <circle cx="1423" cy="332" r="4" fill="${r.window}" opacity="0.6"/>
    </g>

    ${Lo(806,892,.86,i)}
    <g class="scene-dust">${Te(o+10,22)}</g>
  </svg>`}function wi({idPrefix:a="locker",variant:e="morning",seed:o=7,accent:i="#8fb6c9"}={}){const t=a.replace(/[^a-zA-Z0-9_-]/g,""),r=ga(e);return`
  <svg class="scene__svg scene__svg--locker" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${t}-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1218"/>
        <stop offset="1" stop-color="#04080c"/>
      </linearGradient>
      <linearGradient id="${t}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#080d10"/>
        <stop offset="1" stop-color="#020507"/>
      </linearGradient>
      <linearGradient id="${t}-locker" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#101b22"/>
        <stop offset="1" stop-color="#060d12"/>
      </linearGradient>
      <linearGradient id="${t}-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.sky[2]}"/>
        <stop offset="1" stop-color="${r.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${t}-shaft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.window}" stop-opacity="0.22"/>
        <stop offset="1" stop-color="${r.window}" stop-opacity="0"/>
      </linearGradient>
      <filter id="${t}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="24"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${t}-wall)"/>
    <rect x="0" y="760" width="1600" height="240" fill="url(#${t}-floor)"/>
    <path d="M0 760 L1600 760" stroke="${r.ambient}" stroke-opacity="0.1" stroke-width="2"/>

    <g>
      <rect x="1160" y="108" width="300" height="196" rx="3" fill="#03070b" stroke="#0d1a22" stroke-width="8"/>
      <rect x="1174" y="122" width="272" height="168" fill="url(#${t}-window)"/>
      <path d="M1174 210 Q1280 190 1446 206 L1446 290 L1174 290Z" fill="${r.ground}" opacity="0.8"/>
      <path d="M1320 122 L1320 290 M1174 206 L1446 206" stroke="#03070b" stroke-width="7"/>
      <path d="M1170 122 L980 760 L1180 760 L1240 122Z" fill="url(#${t}-shaft)"/>
      <path d="M1440 122 L1600 760 L1420 760 L1360 122Z" fill="url(#${t}-shaft)" opacity="0.6"/>
    </g>

    <g>
      ${Array.from({length:7},(s,c)=>{const d=120+c*140,m=String(c+1).padStart(2,"0");return`
          <g>
            <rect x="${d}" y="300" width="124" height="330" rx="3" fill="url(#${t}-locker)" stroke="#0d1a22" stroke-width="2"/>
            <rect x="${d+10}" y="314" width="104" height="302" rx="2" fill="none" stroke="${r.ambient}" stroke-opacity="0.08"/>
            <g fill="${r.ambient}" opacity="0.16">
              <rect x="${d+18}" y="330" width="40" height="4" rx="2"/>
              <rect x="${d+18}" y="342" width="66" height="4" rx="2"/>
              <rect x="${d+18}" y="354" width="30" height="4" rx="2"/>
            </g>
            <text x="${d+62}" y="420" text-anchor="middle" font-family="Manrope, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${r.ambient}" opacity="0.28">${m}</text>
            <circle cx="${d+98}" cy="470" r="4" fill="${r.ambient}" opacity="0.24"/>
            <rect x="${d+18}" y="520" width="88" height="3" rx="1" fill="${r.ambient}" opacity="0.1"/>
          </g>`}).join("")}
    </g>

    <g>
      <rect x="620" y="290" width="6" height="220" fill="#03070b"/>
      <path d="M574 290 L672 290 L690 312 L556 312Z" fill="#0a1319"/>
      <path d="M588 312 Q623 340 623 470 L623 620 L608 620 L608 470 Q608 360 588 322Z" fill="#0c1a1f"/>
      <path d="M658 312 Q623 340 623 470 L623 620 L638 620 L638 470 Q638 360 658 322Z" fill="#0c1a1f"/>
      <path d="M608 470 L638 470" stroke="${i}" stroke-opacity="0.16" stroke-width="2"/>
      <text x="623" y="410" text-anchor="middle" font-family="Manrope, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${r.ambient}" opacity="0.16">10</text>
    </g>

    <g>
      <rect x="760" y="300" width="6" height="210" fill="#03070b"/>
      <path d="M714 300 L812 300 L830 322 L696 322Z" fill="#0a1319"/>
      <path d="M728 322 Q763 350 763 460 L763 600 L748 600 L748 460 Q748 360 728 332Z" fill="#0c1a1f"/>
      <path d="M798 322 Q763 350 763 460 L763 600 L778 600 L778 460 Q778 360 798 332Z" fill="#0c1a1f"/>
      <path d="M748 460 L778 460" stroke="${i}" stroke-opacity="0.16" stroke-width="2"/>
    </g>

    <g>
      <rect x="280" y="660" width="900" height="34" rx="4" fill="#0a1116"/>
      <rect x="280" y="694" width="900" height="8" fill="#050a0e"/>
      <rect x="340" y="702" width="16" height="120" fill="#050a0e"/>
      <rect x="1110" y="702" width="16" height="120" fill="#050a0e"/>
      <rect x="280" y="660" width="900" height="6" fill="${r.window}" opacity="0.06"/>
    </g>

    <g>
      <ellipse cx="1000" cy="822" rx="42" ry="10" fill="#020507"/>
      <circle cx="1000" cy="790" r="32" fill="#0b141a" stroke="${r.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      <path d="M972 780 Q1000 766 1028 780 M982 798 Q1000 806 1018 798" fill="none" stroke="${r.ambient}" stroke-opacity="0.14" stroke-width="2"/>
    </g>

    <g>
      <rect x="180" y="700" width="110" height="84" rx="6" fill="#080f14"/>
      <path d="M204 700 Q235 680 266 700" fill="none" stroke="#080f14" stroke-width="6"/>
      <rect x="200" y="724" width="70" height="4" rx="2" fill="${r.ambient}" opacity="0.12"/>
    </g>

    <g class="scene-dust">${Te(o+8,20)}</g>
  </svg>`}function ki({idPrefix:a="field",variant:e="day",seed:o=7,accent:i="#9fbfae"}={}){const t=a.replace(/[^a-zA-Z0-9_-]/g,""),r=ga(e),s=["night","evening","dawn"].includes(e);return`
  <svg class="scene__svg scene__svg--field" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${t}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.sky[0]}"/>
        <stop offset="0.44" stop-color="${r.sky[1]}"/>
        <stop offset="0.76" stop-color="${r.sky[2]}"/>
        <stop offset="1" stop-color="${r.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${t}-grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#123028"/>
        <stop offset="0.4" stop-color="#0d241f"/>
        <stop offset="1" stop-color="#04100d"/>
      </linearGradient>
      <linearGradient id="${t}-stripe" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#163a2f" stop-opacity="0.55"/>
        <stop offset="1" stop-color="#163a2f" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${t}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${r.sun}" stop-opacity="0.8"/>
        <stop offset="0.24" stop-color="${r.sun}" stop-opacity="0.26"/>
        <stop offset="1" stop-color="${r.sun}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${t}-flood" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#eaf6ff" stop-opacity="0.55"/>
        <stop offset="1" stop-color="#eaf6ff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${t}-mist" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${r.haze}" stop-opacity="0"/>
        <stop offset="0.6" stop-color="${r.haze}" stop-opacity="0.16"/>
        <stop offset="1" stop-color="${r.haze}" stop-opacity="0"/>
      </linearGradient>
      <filter id="${t}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
      <filter id="${t}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${t}-sky)"/>
    ${r.stars?`<g>${gt(o+4)}</g>`:""}
    <ellipse cx="1180" cy="360" rx="420" ry="330" fill="url(#${t}-sun)" filter="url(#${t}-blur)"/>
    <circle cx="1180" cy="360" r="32" fill="${r.sun}" opacity="0.5"/>
    <ellipse cx="780" cy="470" rx="920" ry="120" fill="${r.haze}" opacity="0.12" filter="url(#${t}-blur)"/>

    <path d="M0 420 L120 400 L260 414 L420 392 L560 410 L720 388 L880 408 L1040 386 L1200 408 L1360 388 L1500 410 L1600 396 L1600 520 L0 520Z" fill="#050d10" opacity="0.82"/>
    <g fill="none" stroke="${r.ambient}" stroke-opacity="0.1" stroke-width="1.4">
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

    <path d="M0 620 Q400 590 800 596 T1600 620 L1600 1000 L0 1000Z" fill="url(#${t}-grass)"/>
    <g opacity="0.55">
      <path d="M0 680 Q400 650 800 656 T1600 680 L1600 760 Q1180 720 800 724 T0 764Z" fill="url(#${t}-stripe)"/>
      <path d="M0 820 Q400 790 800 796 T1600 820 L1600 900 Q1180 860 800 864 T0 904Z" fill="url(#${t}-stripe)"/>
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
      <rect x="140" y="420" width="150" height="58" rx="3" fill="#050b12" stroke="${r.ambient}" stroke-opacity="0.14" stroke-width="2"/>
      <g fill="${s?"#eaf6ff":"#8a9aa4"}">
        <rect x="152" y="430" width="22" height="13" rx="1"/>
        <rect x="182" y="430" width="22" height="13" rx="1"/>
        <rect x="212" y="430" width="22" height="13" rx="1"/>
        <rect x="152" y="450" width="22" height="13" rx="1"/>
        <rect x="182" y="450" width="22" height="13" rx="1"/>
        <rect x="212" y="450" width="22" height="13" rx="1"/>
      </g>
      ${s?`<ellipse cx="214" cy="450" rx="230" ry="190" fill="url(#${t}-flood)" filter="url(#${t}-blur)"/>`:""}
    </g>
    <g>
      <rect x="1380" y="462" width="8" height="308" fill="#02060a"/>
      <rect x="1310" y="412" width="150" height="58" rx="3" fill="#050b12" stroke="${r.ambient}" stroke-opacity="0.14" stroke-width="2"/>
      <g fill="${s?"#eaf6ff":"#8a9aa4"}">
        <rect x="1322" y="422" width="22" height="13" rx="1"/>
        <rect x="1352" y="422" width="22" height="13" rx="1"/>
        <rect x="1382" y="422" width="22" height="13" rx="1"/>
        <rect x="1322" y="442" width="22" height="13" rx="1"/>
        <rect x="1352" y="442" width="22" height="13" rx="1"/>
        <rect x="1382" y="442" width="22" height="13" rx="1"/>
      </g>
      ${s?`<ellipse cx="1384" cy="442" rx="240" ry="190" fill="url(#${t}-flood)" filter="url(#${t}-blur)" opacity="0.8"/>`:""}
    </g>

    <g>
      <rect x="132" y="700" width="7" height="70" fill="#02060a"/>
      <rect x="1260" y="700" width="7" height="70" fill="#02060a"/>
      <path d="M80 700 L196 700 L196 720 L80 720Z" fill="#050b12" stroke="${r.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M1200 700 L1316 700 L1316 720 L1200 720Z" fill="#050b12" stroke="${r.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M84 704 L192 704 L192 716 L84 716Z" fill="none" stroke="${r.ambient}" stroke-opacity="0.1"/>
      <path d="M1204 704 L1312 704 L1312 716 L1204 716Z" fill="none" stroke="${r.ambient}" stroke-opacity="0.1"/>
    </g>

    <g fill="${i}" opacity="0.4">
      <path d="M520 780 L540 750 L560 780Z"/>
      <path d="M1000 800 L1020 770 L1040 800Z"/>
      <path d="M1180 850 L1200 820 L1220 850Z"/>
    </g>
    <circle cx="870" cy="880" r="13" fill="#d8ebf7" opacity="0.5"/>
    <circle cx="870" cy="880" r="13" fill="none" stroke="#02060a" stroke-opacity="0.4" stroke-width="3"/>

    <rect x="0" y="600" width="1600" height="160" fill="url(#${t}-mist)" filter="url(#${t}-blur-sm)"/>
    <g class="scene-dust">${Te(o+7,22)}</g>
  </svg>`}const Li={stadium:ko,tunnel:bi,street:vi,home:xi,gate:$i,locker:wi,field:ki};function ya({kind:a="stadium",idPrefix:e="scene",variant:o="night",seed:i=7,accent:t="#7fb6d9",veil:r="left",className:s=""}={}){const d=(Li[a]??ko)({idPrefix:e,variant:o,seed:i,accent:t});return`
    <div class="scene ${s}" aria-hidden="true">
      ${d}
      <div class="scene__veil scene__veil--${r}"></div>
      <div class="scene__vignette"></div>
      <div class="scene__grain"></div>
    </div>`}async function _i(){const a=document.createElement("main");return a.className="screen screen--splash",a.dataset.screen="splash",a.innerHTML=`
    ${ya({kind:"stadium",variant:"splash",idPrefix:"splash",seed:12,veil:"left",className:"scene--splash"})}

    <div class="splash__content">
      <p class="eyebrow reveal" style="--delay:120ms">
        <span class="eyebrow__line"></span>
        Uma história interativa
      </p>

      <h1 class="splash__title reveal" style="--delay:260ms" tabindex="-1" data-autofocus>
        <span class="splash__title-main">LIFE</span><span class="splash__title-punct">:</span>
        <span class="splash__title-sub">YOUR STORY</span>
      </h1>

      <p class="splash__subtitle reveal" style="--delay:420ms">Every choice writes a story.</p>

      <div class="splash__actions reveal" style="--delay:580ms">
        <a class="btn btn--primary btn--large" href="#/menu">
          <span>Iniciar</span>
          ${_("arrowRight")}
        </a>
        <p class="splash__note">Uma escolha por vez. Uma vida inteira.</p>
      </div>
    </div>

    <div class="splash__footer reveal" style="--delay:760ms">
      <div class="splash__footer-left">
        <span class="splash__footer-dot"></span>
        <span>Primeira jornada disponível</span>
      </div>
      <span class="splash__edition">Edição de abertura · v0.1</span>
    </div>
  `,{element:a,title:null,cleanup(){}}}const yt="journey";function Mi(a){return!!(a&&typeof a=="object"&&a.version===1&&typeof a.storyId=="string"&&a.storyId&&a.character&&typeof a.character.name=="string"&&a.character.name&&Number.isInteger(a.character.age))}function ua(){const a=fa(yt,null);return Mi(a)?a:null}function qi(a){const e={...a,version:1,updatedAt:new Date().toISOString()};return{persisted:ha(yt,e),journey:e}}function Ci(){return bo(yt)}const _o="run",Da=1;function Le(a){return Array.isArray(a)?[...new Set(a.filter(e=>typeof e=="string"&&e))]:[]}function Mo(a){return!a||typeof a!="object"||a.version!==Da||typeof a.storyId!="string"||!a.storyId?null:{version:Da,storyId:a.storyId,chapterId:typeof a.chapterId=="string"&&a.chapterId?a.chapterId:"chapter-01",sceneId:typeof a.sceneId=="string"&&a.sceneId?a.sceneId:null,lineIndex:Number.isInteger(a.lineIndex)&&a.lineIndex>=0?a.lineIndex:0,flags:Le(a.flags),choices:Le(a.choices),visitedScenes:Le(a.visitedScenes),completedChapters:Le(a.completedChapters),nextChapterId:typeof a.nextChapterId=="string"&&a.nextChapterId?a.nextChapterId:null,chapterComplete:a.chapterComplete===!0,endingId:typeof a.endingId=="string"&&a.endingId?a.endingId:null,endingComplete:a.endingComplete===!0,startedAt:typeof a.startedAt=="string"?a.startedAt:new Date().toISOString(),updatedAt:typeof a.updatedAt=="string"?a.updatedAt:new Date().toISOString()}}function xe(a=null){const e=Mo(fa(_o,null));return!e||a&&e.storyId!==a?null:e}function ze(a){const e=Mo({...a,version:Da,updatedAt:new Date().toISOString()});return e?(ha(_o,e),e):null}function ut(a,e="chapter-01"){const o=new Date().toISOString();return ze({version:Da,storyId:a,chapterId:e,sceneId:null,lineIndex:0,flags:[],choices:[],visitedScenes:[],completedChapters:[],nextChapterId:null,chapterComplete:!1,endingId:null,endingComplete:!1,startedAt:o,updatedAt:o})}function tt(a,e,o=[]){const i=xe();return i?ze({...i,sceneId:a,lineIndex:e,flags:Le([...i.flags,...o]),visitedScenes:Le([...i.visitedScenes,a])}):null}function Ei(a,e=[]){const o=xe();return o?ze({...o,choices:Le([...o.choices,a]),flags:Le([...o.flags,...e])}):null}function Ai(a,e=null){const o=xe();return o?ze({...o,chapterComplete:!0,completedChapters:Le([...o.completedChapters,a]),nextChapterId:e,sceneId:null,lineIndex:0}):null}function Si(a){const e=xe();return e?ze({...e,chapterId:a,sceneId:null,lineIndex:0,nextChapterId:null,chapterComplete:!1}):null}function Oi(a,e){const o=xe();return o?ze({...o,endingId:a,endingComplete:!1,sceneId:e,lineIndex:0,completedChapters:Le([...o.completedChapters,"chapter-06"]),nextChapterId:null,chapterComplete:!1}):null}function Ii(){const a=xe();return a?ze({...a,endingComplete:!0,sceneId:null,lineIndex:0}):null}const Ke=["aim","reflex","leitura","habilidade"],Ne={aim:"Mira",reflex:"Reflexo",leitura:"Leitura de jogo",habilidade:"Habilidade"},Gt={aim:"Acerte os alvos na ordem que conseguir. Mouse, toque ou as teclas 1–9.",reflex:"Espere o sinal e reaja o mais rápido possível. Tecla espaço, Enter ou toque.",leitura:"Leia a situação e escolha a melhor rota. Teclas 1–3 ou toque.",habilidade:"Escolha a utilidade certa para o momento. Teclas 1–3 ou toque."};function _e(a,e,o){return Math.min(Math.max(a,e),o)}function ge(a,e=0){const o=Number(a);return Number.isFinite(o)?o:e}function Fa(a){let e=a>>>0;return function(){e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function ji(a,e,o=45){return _e(ge(a?.[e],o),1,100)}function _a(a,e,o){const i=_e(ge(e,.5),0,1),t=o.reduce((r,[s,c])=>r+ji(a,s)*c,0);return _e(i+(55-t)/150,0,1)}function Ni(a,e,o){const i=Fa(e),t=[...a];for(let r=t.length-1;r>0;r-=1){const s=Math.floor(i()*(r+1));[t[r],t[s]]=[t[s],t[r]]}return t.slice(0,Math.min(o,t.length))}const Di=[{prompt:"O adversário soltou duas fumaças no corredor e recuou. O bomb está no site A. Qual é a leitura mais útil?",options:["Atravessar a fumaça sozinho para pegar o primeiro contato.","Rodar pelo flanco e plantar no site B enquanto eles vigiam o corredor.","Esperar parado no spawn até a fumaça acabar."],correct:1,tip:"Fumaça sem presença costuma ser convite para mudar de rota, não para atravessar."},{prompt:"O time perdeu o primeiro contato e o dinheiro está curto. Qual é a leitura mais segura para o próximo round?",options:["Comprar tudo sozinho e tentar decidir o round pela mira.","Economizar com o time e preparar uma compra coletiva.","Comprar apenas para um jogador e abandonar os outros."],correct:1,tip:"Economia combinada vale mais que uma compra individual fora de tempo."},{prompt:"Dois adversários apareceram no site B e um foi visto no meio. Onde a rotação deve acontecer?",options:["Site B, mantendo alguém cobrindo o meio.","Site A, ignorando completamente a informação do meio.","No spawn, esperando o adversário aparecer de novo."],correct:0,tip:"Rotação sem cobertura de meio entrega o mapa de graça para o adversário."},{prompt:"O bomb está plantado e restam 20 segundos. O time está espalhado pelo mapa. O que aumenta a chance de retake?",options:["Entrar um por um pelo meio para confundir o adversário.","Reunir o time no mesmo flanco e entrar junto.","Desistir do bomb e guardar as armas para o próximo round."],correct:1,tip:"Retake com tempo curto precisa de entrada conjunta, não de heróis separados."},{prompt:"Você percebe o adversário rotacionando depois de uma troca. Qual é a melhor resposta?",options:["Avisar o time e atrasar a entrada para pegar a rotação no meio.","Entrar sozinho antes de avisar para não perder o timing.","Ficar em silêncio e esperar que o time perceba sozinho."],correct:0,tip:"Informação só vale quando vira decisão coletiva. A call chega antes do tiro."},{prompt:"O time tem vantagem numérica, mas o adversário segura um ângulo forte. O que a leitura pede?",options:["Trocar tiro imediatamente para acabar logo com o round.","Forçar o adversário a se mover com tempo e utilidade.","Recuar para o spawn e deixar o bomb sem pressão."],correct:1,tip:"Com vantagem, o tempo joga a seu favor. Faça o adversário escolher primeiro."}],Ti=[{prompt:"Entrada no site A com dois ângulos abertos. Qual uso de utilidade abre o caminho para o time?",options:["Fumaça no corredor e flash no ângulo alto.","Flash no próprio time para surpreender o adversário.","Guardar toda a utilidade para o retake."],correct:0,tip:"Utilidade de entrada corta visão e cria espaço. O time precisa entrar junto."},{prompt:"O time está em desvantagem numérica no retake. O que fazer com as habilidades?",options:["Gastar tudo sozinho antes do time chegar.","Usar fumaça para cortar a visão e entrar junto com o time.","Esperar sem utilidade até o tempo acabar."],correct:1,tip:"Retake em desvantagem só funciona com utilidade coordenada e entrada conjunta."},{prompt:"Você é o último vivo e o bomb está no chão. Qual uso de habilidade compra mais tempo?",options:["Jogar um flash no chão sem informação.","Correr direto para o bomb sem usar nada.","Fumaça no ângulo de onde vem o som e reposicionar."],correct:2,tip:"Utilidade defensiva serve para negar informação e ganhar tempo, não para correr."},{prompt:"Na defesa, o adversário costuma entrar pelo meio. Como usar a utilidade?",options:["Atrasar o meio com fumaça e manter informação no flanco.","Gastar toda a utilidade no spawn antes do contato.","Guardar tudo para o próximo round sem avisar o time."],correct:0,tip:"Defesa boa atrasa a entrada principal sem abandonar a informação do flanco."},{prompt:"O time combinou uma entrada ensaiada. Quando a utilidade deve sair?",options:["Antes de todos estarem prontos, para pegar o adversário de surpresa.","No tempo combinado, junto com a entrada do time.","Depois que o primeiro jogador morrer, para tentar salvar o round."],correct:1,tip:"Utilidade fora do tempo quebra a entrada. Execução é ritmo coletivo."},{prompt:"O adversário está economizando e joga recuado. Qual utilidade gera informação sem desperdício?",options:["Uma utilidade de informação no corredor e pressão no outro lado.","Todas as habilidades no mesmo canto, sem cobertura.","Nenhuma utilidade, apenas esperar o tempo passar."],correct:0,tip:"Contra economia, informação barata e pressão em dois lados força o erro."}];function Ft(a,e,o){return Ni(a,e,o).map((i,t)=>{const r=Fa(e+t*97+13),s=i.options.map((m,y)=>({id:`o${y+1}`,text:m}));for(let m=s.length-1;m>0;m-=1){const y=Math.floor(r()*(m+1));[s[m],s[y]]=[s[y],s[m]]}const c=i.options[i.correct],d=s.find(m=>m.text===c)?.id??"o1";return{id:`q${t+1}`,prompt:i.prompt,options:s,correctId:d,tip:i.tip}})}function zi(a,e){const o=Fa(a),i=[],t=18;let r=0;for(;i.length<e&&r<120;){r+=1;const s=8+o()*84,c=12+o()*72;i.some(m=>Math.hypot(m.x-s,m.y-c)<t)||i.push({id:`t${i.length+1}`,x:Math.round(s*10)/10,y:Math.round(c*10)/10,label:`Alvo ${i.length+1}`})}return i}function Ri(a,{stats:e={},difficulty:o=.5,seed:i=1}={}){const t=Ke.includes(a)?a:"aim",r=Math.abs(Math.trunc(ge(i,1)))||1,s=_e(ge(o,.5),0,1);if(t==="aim"){const d=_a(e,s,[["mira",.65],["movimentacao",.2],["posicionamento",.15]]),m=3+Math.round(d*2),y=Math.round(11e3-d*3200);return{type:t,seed:r,difficulty:d,targetCount:m,timeLimitMs:y,targetSize:Math.round((8-d*2.4)*10)/10,targets:zi(r,m)}}if(t==="reflex"){const d=_a(e,s,[["movimentacao",.5],["leitura",.3],["comunicacao",.2]]),m=Math.round(600-d*260),y=Fa(r),u=Array.from({length:3},()=>Math.round(850+y()*1200)),L=u.reduce((v,k)=>v+k,0)+3*Math.max(900,m*2)+1600;return{type:t,seed:r,difficulty:d,attempts:3,thresholdMs:m,delays:u,totalTimeMs:L}}if(t==="leitura"){const d=_a(e,s,[["leitura",.55],["conhecimento",.25],["comunicacao",.2]]);return{type:t,seed:r,difficulty:d,totalTimeMs:Math.round(26e3-d*8e3),rounds:Ft(Di,r,2)}}const c=_a(e,s,[["conhecimento",.4],["posicionamento",.3],["trabalhoEquipe",.3]]);return{type:"habilidade",seed:r,difficulty:c,totalTimeMs:Math.round(28e3-c*8e3),rounds:Ft(Ti,r+41,2)}}function ot(a,e,o,i,t={}){const r=_e(ge(o,0),0,1);return{type:a,specSeed:e?.seed??0,score:Math.round(r*100)/100,grade:Math.round(r*100),success:i===!0,...t}}function it(a,e,o={}){const i=Ke.includes(a)?a:"aim";if(i==="aim"){const y=Math.max(1,Math.trunc(ge(e?.targetCount,1))),u=_e(Math.trunc(ge(o.hits,0)),0,y),L=Math.max(0,Math.trunc(ge(o.misses,0))),v=Math.max(0,ge(o.elapsedMs,e?.timeLimitMs??1e4)),k=Math.max(1,ge(e?.timeLimitMs,1e4)),V=u/y,ae=_e(1-v/k,0,1),Y=V*.82+ae*.18;return ot(i,e,Y,u>=Math.ceil(y*.6),{hits:u,misses:L,total:y,accuracy:Math.round(V*100)/100,elapsedMs:Math.round(v),grade:Math.round(Y*100)})}if(i==="reflex"){const y=Math.max(1,Math.trunc(ge(e?.attempts,3))),u=Math.max(120,ge(e?.thresholdMs,420)),v=(Array.isArray(o.times)?o.times.slice(0,y):[]).filter(se=>Number.isFinite(se)&&se>0&&se<=u),k=v.reduce((se,M)=>{const P=_e(1-Math.max(0,M-u*.35)/(u*1.15),0,1);return se+P},0),V=Math.max(0,Math.trunc(ge(o.early,0))),ae=_e(v.length/y,0,1)*.72+k/y*.28,Y=v.length?Math.round(v.reduce((se,M)=>se+M,0)/v.length):null;return ot(i,e,ae,v.length>=Math.ceil(y/2),{hits:v.length,misses:y-v.length,total:y,early:V,averageReactionMs:Y,thresholdMs:Math.round(u),accuracy:Math.round(v.length/y*100)/100,grade:Math.round(ae*100)})}const t=Array.isArray(e?.rounds)?e.rounds:[],r=Array.isArray(o.answers)?o.answers:[],s=Math.max(1,t.length);let c=0;const d=t.map((y,u)=>{const L=r[u]??null,v=L===y.correctId;return v&&(c+=1),{id:y.id,answer:L,correctId:y.correctId,isCorrect:v,tip:y.tip}}),m=c/s;return ot(i,e,m,c>=Math.ceil(s*.6),{hits:c,misses:s-c,total:s,correct:c,accuracy:Math.round(m*100)/100,review:d,grade:Math.round(m*100)})}function Ta(a){const e=_e(ge(a?.score,0),0,1);return Math.round((e*2-1)*100)/100}function ja(a){return a?a.grade>=80?"Execução limpa":a.grade>=55?"Execução razoável":a.grade>=30?"Execução instável":"Execução falhou":"Sem execução"}function Vi(a){return Gt[a?.type]??Gt.aim}const Ue="rumo-a-loud",pt=1,za=5,We=["mira","movimentacao","posicionamento","leitura","comunicacao","trabalhoEquipe","conhecimento"],Je={mira:"Mira",movimentacao:"Movimentação",posicionamento:"Posicionamento",leitura:"Leitura de jogo",comunicacao:"Comunicação",trabalhoEquipe:"Trabalho em equipe",conhecimento:"Conhecimento"},qo=["caio","lucas","mae","rafael","joao","pedro","bia","helena"],Ra={caio:"Caio",lucas:"Lucas",mae:"Mãe",rafael:"Rafael",joao:"João",pedro:"Pedro",bia:"Bia",helena:"Helena"},De={duelista:"Duelista",iniciador:"Iniciador",controlador:"Controlador",sentinela:"Sentinela"},Co={mira:52,movimentacao:44,posicionamento:38,leitura:36,comunicacao:34,trabalhoEquipe:32,conhecimento:28},Eo={caio:42,lucas:64,mae:70,rafael:34,joao:30,pedro:30,bia:48,helena:40};function z(a,e,o){return Math.min(Math.max(a,e),o)}function Z(a,e=0){const o=Number(a);return Number.isFinite(o)?Math.round(o):e}function Xe(a,e=0){const o=Number(a);return Number.isFinite(o)?Math.round(o*10)/10:e}function $e(a){return Array.isArray(a)?[...new Set(a.filter(e=>typeof e=="string"&&e.trim()))]:[]}function Pi(a){const e={};for(const o of We)e[o]=z(Xe(a?.[o],Co[o]),1,99);return e}function Zi(a){const e={};for(const o of qo)e[o]=z(Z(a?.[o],Eo[o]),0,100);return e}function Ao(a){const e=a&&typeof a=="object"?a:{};return{name:typeof e.name=="string"&&e.name.trim()?e.name.trim():"Davi",age:z(Z(e.age,17),12,99),accentId:typeof e.accentId=="string"?e.accentId:"azul",accentName:typeof e.accentName=="string"?e.accentName:"Azul-noite",accentValue:typeof e.accentValue=="string"?e.accentValue:"#19c2b8",accentDeep:typeof e.accentDeep=="string"?e.accentDeep:"#0b4f4a",emblemId:typeof e.emblemId=="string"?e.emblemId:"chama",emblemName:typeof e.emblemName=="string"?e.emblemName:"Chama",emblemIcon:typeof e.emblemIcon=="string"?e.emblemIcon:"flame",originId:typeof e.originId=="string"?e.originId:"",originName:typeof e.originName=="string"?e.originName:"",traitIds:$e(e.traitIds),traitNames:$e(e.traitNames),clothingId:typeof e.clothingId=="string"?e.clothingId:"moletom",clothingName:typeof e.clothingName=="string"?e.clothingName:"Moletom escuro"}}function So(a){return!a||typeof a!="object"||!Ke.includes(a.type)?null:{source:a.source==="match"?"match":"training",type:a.type,sceneId:typeof a.sceneId=="string"?a.sceneId:"",choiceId:typeof a.choiceId=="string"?a.choiceId:"",roundIndex:z(Z(a.roundIndex,0),0,99),specSeed:Math.abs(Z(a.specSeed,1))||1,difficulty:z(Number(a.difficulty)||.5,0,1)}}function Gi(a){return Array.isArray(a)?a.filter(e=>e&&typeof e=="object").slice(-40).map(e=>({id:typeof e.id=="string"?e.id:"",type:Ke.includes(e.type)?e.type:"aim",source:e.source==="match"?"match":"training",sceneId:typeof e.sceneId=="string"?e.sceneId:"",roundIndex:z(Z(e.roundIndex,0),0,99),grade:z(Z(e.grade,0),0,100),score:z(Xe(e.score,0),0,1),success:e.success===!0,at:z(Z(e.at,0),0,1439)})):[]}function Fi(a){return!a||typeof a!="object"||typeof a.id!="string"||!a.id?null:{id:a.id,roundIndex:z(Z(a.roundIndex,0),0,99),us:z(Z(a.us,0),0,99),them:z(Z(a.them,0),0,99),status:a.status==="complete"?"complete":"playing",result:a.result==="win"||a.result==="loss"?a.result:null,log:Array.isArray(a.log)?a.log.filter(e=>e&&typeof e=="object").slice(-24).map(e=>({round:z(Z(e.round,0),0,99),kind:e.kind==="key"?"key":"filler",us:z(Z(e.us,0),0,99),them:z(Z(e.them,0),0,99),won:e.won===!0,text:typeof e.text=="string"?e.text:""})):[],picks:$e(a.picks),pending:So(a.pending),executions:Array.isArray(a.executions)?a.executions.filter(e=>e&&typeof e=="object").slice(-12).map(e=>({roundIndex:z(Z(e.roundIndex,0),0,99),type:Ke.includes(e.type)?e.type:"aim",choiceId:typeof e.choiceId=="string"?e.choiceId:"",grade:z(Z(e.grade,0),0,100),score:z(Xe(e.score,0),0,1),success:e.success===!0})):[]}}function Bi(a={},e=Date.now()){const o=new Date().toISOString(),i=Number.isFinite(Number(e))?Math.abs(Math.trunc(Number(e))):Date.now();return{version:pt,storyId:Ue,seed:i,day:1,dayId:"day-01",sceneId:null,lineIndex:0,clock:400,location:"Quarto de Davi",flags:[],choices:[],visited:[],stats:{...Co},energy:76,money:22,relationships:{...Eo},reputation:10,role:null,history:[],match:null,minigames:[],pendingMinigame:null,daysComplete:[],finished:!1,character:Ao(a),startedAt:o,updatedAt:o}}function Oo(a){if(!a||typeof a!="object"||a.version!==pt||a.storyId!==Ue)return null;const e=z(Z(a.day,1),1,za),o=`day-${String(e).padStart(2,"0")}`,i=new Date().toISOString();return{version:pt,storyId:Ue,seed:Math.abs(Z(a.seed,1))||1,day:e,dayId:o,sceneId:typeof a.sceneId=="string"&&a.sceneId?a.sceneId:null,lineIndex:z(Z(a.lineIndex,0),0,9999),clock:z(Z(a.clock,400),0,1439),location:typeof a.location=="string"?a.location:"",flags:$e(a.flags),choices:$e(a.choices),visited:$e(a.visited),stats:Pi(a.stats),energy:z(Z(a.energy,76),0,100),money:z(Z(a.money,22),0,99999),relationships:Zi(a.relationships),reputation:z(Z(a.reputation,10),0,100),role:typeof a.role=="string"&&De[a.role]?a.role:null,history:Array.isArray(a.history)?a.history.filter(t=>t&&typeof t=="object").slice(-80).map(t=>({day:z(Z(t.day,1),1,za),sceneId:typeof t.sceneId=="string"?t.sceneId:"",choiceId:typeof t.choiceId=="string"?t.choiceId:"",at:z(Z(t.at,0),0,1439),text:typeof t.text=="string"?t.text:""})):[],match:Fi(a.match),minigames:Gi(a.minigames),pendingMinigame:So(a.pendingMinigame),daysComplete:$e(a.daysComplete).filter(t=>/^day-0[1-5]$/.test(t)),finished:a.finished===!0,character:Ao(a.character),startedAt:typeof a.startedAt=="string"?a.startedAt:i,updatedAt:typeof a.updatedAt=="string"?a.updatedAt:i}}function bt(a){if(typeof a=="number"&&Number.isFinite(a))return z(Math.round(a),0,1439);const e=String(a??"").match(/^(\d{1,2}):(\d{2})$/);return e?z(Number(e[1])*60+Number(e[2]),0,1439):null}function Ma(a){const e=z(Z(a,0),0,1439),o=Math.floor(e/60),i=e%60;return`${String(o).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Hi(a){const e=Math.floor(z(Z(a,0),0,1439)/60);return e<6?"Madrugada":e<12?"Manhã":e<18?"Tarde":"Noite"}function Qi(a,e){return Array.isArray(a)?a.every(o=>e.has(o)):!0}function Bt(a,e){return Array.isArray(a)?a.some(o=>e.has(o)):!1}function vt(a,e){if(!a||typeof a!="object")return!0;const o=new Set(e.flags??[]);if(a.flags&&!Qi(a.flags,o)||a.anyFlags&&!Bt(a.anyFlags,o)||a.notFlags&&Bt(a.notFlags,o)||a.role&&e.role!==a.role||a.notRole&&e.role===a.notRole||a.day&&Z(e.day,1)!==Z(a.day,1)||a.minMoney!==void 0&&e.money<a.minMoney||a.maxMoney!==void 0&&e.money>a.maxMoney||a.minEnergy!==void 0&&e.energy<a.minEnergy||a.maxEnergy!==void 0&&e.energy>a.maxEnergy)return!1;if(a.minStats){for(const[i,t]of Object.entries(a.minStats))if((e.stats?.[i]??0)<t)return!1}if(a.maxStats){for(const[i,t]of Object.entries(a.maxStats))if((e.stats?.[i]??0)>t)return!1}if(a.minRelationships){for(const[i,t]of Object.entries(a.minRelationships))if((e.relationships?.[i]??0)<t)return!1}return!0}function Ui(a,e){return(Array.isArray(a?.lines)?a.lines:[]).filter(i=>vt(i.when,e))}function Ji(a,e){return(Array.isArray(a?.choices)?a.choices:[]).filter(i=>vt(i.requires??i.when,e))}function pa(a,e={}){const o={...a,stats:{...a.stats},relationships:{...a.relationships}};if(e.stats&&typeof e.stats=="object")for(const[i,t]of Object.entries(e.stats))We.includes(i)&&(o.stats[i]=z(o.stats[i]+Xe(t,0),1,99));if(e.relationships&&typeof e.relationships=="object")for(const[i,t]of Object.entries(e.relationships))qo.includes(i)&&(o.relationships[i]=z(o.relationships[i]+Z(t,0),0,100));return e.energy!==void 0&&(o.energy=z(o.energy+Z(e.energy,0),0,100)),e.money!==void 0&&(o.money=z(o.money+Z(e.money,0),0,99999)),e.reputation!==void 0&&(o.reputation=z(o.reputation+Z(e.reputation,0),0,100)),e.role&&De[e.role]&&(o.role=e.role),o}function Io(a,e,o=a.sceneId){const i=typeof e?.feedback=="string"?e.feedback:"";if(!e)return{state:a,feedback:""};if(e.id&&Array.isArray(a.choices)&&a.choices.includes(e.id))return{state:a,feedback:i};let t={...a,flags:$e([...a.flags,...Array.isArray(e.effects)?e.effects:[]]),choices:$e([...a.choices,e.id].filter(Boolean))};return t=pa(t,e.changes),t.clock=z(t.clock+Z(e.advance,0),0,1439),t.history=[...t.history,{day:t.day,sceneId:o??"",choiceId:typeof e.id=="string"?e.id:"",at:t.clock,text:typeof e.text=="string"?e.text:""}].slice(-80),{state:t,feedback:i}}function Yi(a){const e=a?.changes?.stats??{};let o=null,i=0;for(const[t,r]of Object.entries(e)){if(!We.includes(t))continue;const s=Number(r);Number.isFinite(s)&&s>i&&(o=t,i=s)}return o}function jo(a,e){if(!e||!Ke.includes(e.type))return a;const o={id:typeof e.id=="string"?e.id:"",type:e.type,source:e.source==="match"?"match":"training",sceneId:typeof e.sceneId=="string"?e.sceneId:"",roundIndex:z(Z(e.roundIndex,0),0,99),grade:z(Z(e.grade,0),0,100),score:z(Xe(e.score,0),0,1),success:e.success===!0,at:z(Z(e.at,a.clock),0,1439)},i=o.id?(a.minigames??[]).filter(t=>t.id!==o.id):a.minigames??[];return{...a,minigames:[...i,o].slice(-40)}}function Ki(a,e){return e?(a.minigames??[]).find(o=>o.id===e)??null:null}function Wi(a,e,o=null,i=a.sceneId){let t=a,r=typeof e?.feedback=="string"?e.feedback:"";if(e&&!(a.choices??[]).includes(e.id)){const y=Io(a,e,i);t=y.state,r=y.feedback||r}if(!o)return{state:t,feedback:r};const s=`training:${i}:${e?.id??"choice"}`;if(Ki(t,s))return{state:t,feedback:r};const c=Yi(e),d=z(Number(o.quality??Ta(o)),-1,1),m=d>=.55?.7:d>=.1?.4:d<=-.35?-.2:0;return c&&m&&(t=pa(t,{stats:{[c]:m}})),d>=.55&&(t=pa(t,{relationships:{caio:1}})),t=jo(t,{id:s,type:o.type??"aim",source:"training",sceneId:i,roundIndex:0,grade:o.grade,score:o.score,success:o.success,at:t.clock}),{state:t,feedback:r}}function Ht(a,e){return{...a,daysComplete:$e([...a.daysComplete,e?.id??a.dayId]),finished:Z(e?.number,a.day)>=za}}function Xi(a){return!a||Z(a.number,0)>=za?null:typeof a.ending?.next=="string"?a.ending.next:null}function Qt(a,e){const o=bt(e.startTime);return{...a,day:Z(e.number,a.day),dayId:e.id,sceneId:null,lineIndex:0,clock:o===null?a.clock:o,match:null,pendingMinigame:null}}function er(a){let e=a>>>0;return function(){e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function ar(a){let e=2166136261;for(const o of String(a??""))e^=o.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}function tr(a,e){return e.length?e.reduce((o,i)=>o+(a.stats?.[i]??0),0)/e.length:0}function or(a){return{id:typeof a?.id=="string"?a.id:"match",roundIndex:0,us:0,them:0,status:"playing",result:null,log:[],picks:[],pending:null,executions:[]}}function ir(a,e){const o=tr(a,["mira","posicionamento","leitura","trabalhoEquipe"]),i=Number(e?.difficulty??.5);return z(.5+(o-45)/260-(i-.5)*.22,.28,.76)}function rr(a,e,o,i){const t=typeof i?.stat=="string"?i.stat:"mira",r=a.stats?.[t]??50,s=z(Z(i?.quality,0),-2,2),c=a.stats?.trabalhoEquipe??40,d=Number(e?.difficulty??.5);let m=.55+(r-50)*.006+(c-45)*.002+s*.13-(d-.5)*.12;return i?.role&&a.role&&i.role!==a.role&&(m-=.04),i?.risk==="alto"&&(m-=.02),a.energy<30&&(m-=.05),z(m,.16,.84)}function No(a,e,o,i,t){const r=a.us+(i?1:0),s=a.them+(i?0:1);return{...a,us:r,them:s,log:[...a.log,{round:r+s,kind:o,us:r,them:s,won:i,text:t}].slice(-24)}}function sa(a,e){return a.us>=e||a.them>=e}function Ut(a,e){return{...a,status:"complete",result:a.us>=e&&a.us>a.them?"win":"loss"}}function Do(a){return er(a)}function Jt(a,e,o,i,t){const r=Z(e?.target,7);let s=o;for(let c=0;c<i&&!sa(s,r);c+=1){const d=Do(t+c*7+s.us*13+s.them*17),m=ir(a,e),y=d()<m,u=y?e?.fillerLines?.win?.[c%(e.fillerLines.win.length||1)]??"A equipe venceu o round.":e?.fillerLines?.loss?.[c%(e.fillerLines.loss.length||1)]??"A equipe perdeu o round.";s=No(s,e,"filler",y,u)}return s}function sr(a,e,o,i=0){const t={stats:{...e?.gain?.stats??{}},relationships:{...e?.gain?.relationships??{}},energy:-2},r=typeof e?.stat=="string"?e.stat:null;if(r&&We.includes(r)){const s=i>.25?.3:0;t.stats[r]=(t.stats[r]??0)+(o?1:.4)+s}return(r==="comunicacao"||r==="trabalhoEquipe")&&(t.stats.comunicacao=(t.stats.comunicacao??0)+(o?.4:.2)),pa(a,t)}function nr(a,e,o,i,t=null){const r=Z(e?.target,7);if(!o||o.status==="complete")return{state:a,progress:o,outcome:null,matchOver:!0};if(sa(o,r)){const u=Ut(o,r);return{state:a,progress:u,outcome:null,matchOver:!0}}const s=e.rounds?.[o.roundIndex];if(!s)return{state:a,progress:o,outcome:null,matchOver:!1};const c=t?z(Number(t.quality??Ta(t)),-1,1):0,d=(a.seed??1)+ar(e?.id)+o.roundIndex*101+o.us*11+o.them*23;let m=Jt(a,e,o,Z(s.filler,1),d),y=a;if(!sa(m,r)){const u=z(rr(a,e,s,i)+c*.16,.12,.9),v=Do(d+999)()<u,k=v?i?.success??s.success:i?.failure??s.failure;m=No(m,e,"key",v,k??(v?"A jogada deu certo.":"A jogada não deu certo.")),m={...m,roundIndex:m.roundIndex+1},y=sr(a,i,v,c),m={...m,picks:$e([...m.picks,i?.id].filter(Boolean))},t&&(m={...m,executions:[...m.executions??[],{roundIndex:o.roundIndex,type:t.type??"aim",choiceId:i?.id??"",grade:z(Z(t.grade,0),0,100),score:z(Xe(t.score,0),0,1),success:t.success===!0}].slice(-12)},y=jo(y,{id:`match:${e?.id??"match"}:${s.id??o.roundIndex}`,type:t.type??"aim",source:"match",sceneId:e?.id??"",roundIndex:o.roundIndex,grade:t.grade,score:t.score,success:t.success,at:y.clock}))}return m={...m,pending:null},m.roundIndex>=(e.rounds?.length??0)&&!sa(m,r)&&(m=Jt(y,e,m,14,d+500)),sa(m,r)&&(m=Ut(m,r),y=pa(y,{reputation:m.result==="win"?1:0,relationships:{caio:m.result==="win"?1:0},energy:-1})),{state:y,progress:m,outcome:m.log[m.log.length-1]??null,matchOver:m.status==="complete"}}const To="loud-journey";function cr(a){return!!(a&&typeof a=="object"&&a.version===1&&a.storyId===Ue&&a.character&&typeof a.character.name=="string"&&a.character.name)}function xt(){const a=fa(To,null);return cr(a)?a:null}function lr(a){const e={...a,version:1,storyId:Ue,updatedAt:new Date().toISOString()};return{persisted:ha(To,e),journey:e}}const zo="loud-run";function Ro(){return Oo(fa(zo,null))}function Vo(a){const e=Oo({...a,version:1,storyId:Ue,updatedAt:new Date().toISOString()});if(!e)return null;const o=ha(zo,e);return{state:e,persisted:o}}function Po(a={}){const e=Bi(a,Date.now());return Vo(e)?.state??e}function Ba(a,e){return a}const b=(a,e)=>Ba({type:"narration",text:a}),G=(a,e)=>Ba({type:"thought",speaker:"player",text:a}),p=(a,e,o)=>Ba({type:"dialogue",speaker:a,text:e}),Be=(a,e,o)=>Ba({type:"message",speaker:a,text:e});function h(a,e,o,i={}){return{id:a,text:e,next:o,...i}}function D({id:a,title:e,location:o,time:i,background:t,lines:r,choices:s,next:c,match:d,redirect:m}){return{id:a,title:e,location:o,time:i,at:bt(i),background:t,lines:r,...s?{choices:s}:{},...c?{next:c}:{},...d?{match:d}:{},...m?{redirect:m}:{}}}const dr={id:"day-01",number:1,title:"O primeiro contato",tagline:"Antes de aprender a jogar, é preciso admitir o que ainda não se sabe.",summary:"A rotina, a escola, o quarto e a conversa que coloca Caio no caminho de Davi.",start:"d1-01",startTime:"06:40",endTime:"22:40",scenes:[D({id:"d1-01",title:"Seis e quarenta",location:"Quarto de Davi · Vila Nova",time:"06:40",background:{kind:"quarto",variant:"manha",accent:"#f2b544"},lines:[b("O despertador toca três vezes antes de Davi encontrar o botão. O quarto ainda está naquela luz laranja de manhã cedo, atravessando a cortina fina e caindo sobre a pilha de roupa da cadeira."),b("O computador dorme ao lado da mesa. A ventoinha liga sozinha de vez em quando, como se estivesse sonhando. Ao lado do monitor, um boné desbotado espera a cabeça de sempre."),G("Hoje tem jogo. Sempre tem jogo."),b("Na parede, um calendário de 2025 com três dias circulados à caneta. O primeiro é hoje. Ninguém escreveu o motivo."),p("mae","Davi! Tá na hora! O pão já saiu."),b("A voz vem da cozinha, junto com o cheiro de café e gás. A casa é pequena: dois quartos, uma cozinha e uma sala onde o sofá aprendeu a dividir espaço com a bicicleta."),G("Cinco minutos. Só cinco.")],choices:[h("d1-01-a","Levantar no primeiro chamado. Hoje vale a pena começar diferente.","d1-02",{advance:8,effects:["d1:cedo"],changes:{energy:2,relationships:{mae:1}},feedback:"Você veste o boné ainda no corredor. Sua mãe ouve o barulho e sorri sem se virar."}),h("d1-01-b","Conferir o celular antes de sair. Só uma olhada.","d1-02",{advance:22,effects:["d1:atrasado"],changes:{energy:-1,stats:{leitura:1}},feedback:"A tela acende com vídeos de jogadas impossíveis. Quando você percebe, já são quase sete."})]}),D({id:"d1-02",title:"O pão e o troco",location:"Cozinha de casa",time:"07:04",background:{kind:"cozinha",variant:"manha",accent:"#f7a072"},lines:[b("A cozinha é quente. A TV pequena passa o jornal sem som. Sua mãe divide o pão com manteiga enquanto confere uma mensagem no celular."),p("mae","Deixei dez reais na sua mochila. É pro lanche e pro ônibus."),p("player","E a senhora almoça?"),p("mae","Almoço no trabalho. Fica quieto."),b("Ela diz isso do jeito que diz tudo: resolvendo o problema antes que ele vire conversa."),G("Todo dia é assim. Ela faz parecer que não é nada."),p("mae","Depois da aula você volta direto?"),p("player","Acho que sim."),p("mae","Acho não. Me avisa. Vou fazer bife acebolado se você chegar antes das oito.")],choices:[h("d1-02-a","Aceitar os dez reais e agradecer.","d1-03",{advance:14,changes:{money:10,relationships:{mae:2}},feedback:"Você guarda o dinheiro com cuidado. Ela finge que não vê e volta para a pia."}),h("d1-02-b","Deixar o dinheiro na mesa e dizer que já comeu.","d1-03",{advance:12,effects:["d1:sem_lanche"],changes:{money:0,energy:-5,relationships:{mae:3}},feedback:"Sua mãe olha o dinheiro parado na mesa por um segundo. Não devolve. Só aperta seu ombro."}),h("d1-02-c","Aceitar e perguntar se ela precisa de algo no mercado.","d1-03",{advance:18,changes:{money:10,energy:-2,relationships:{mae:4}},effects:["d1:ajuda_mae"],feedback:"Ela pensa. “Se der, traz um sabão em pó. Mas só se sobrar, entendeu?” Você anota no celular."})]}),D({id:"d1-03",title:"O ponto não espera",location:"Ponto de ônibus · Avenida Central",time:"07:26",background:{kind:"rua",variant:"manha",accent:"#57c785"},lines:[b("O sol já bate no concreto quando Davi chega ao ponto. O ônibus está atrasado, como sempre. Em volta, gente com crachá, gente com mochila, gente que parece saber exatamente onde está indo."),b("O celular vibra. Lucas, três mensagens de uma vez."),Be("lucas","cara"),Be("lucas","VOCÊ VIU O VÍDEO QUE EU TE MANDEI"),Be("lucas","o cara fala de posicionamento como se fosse aula de matemática"),G("Já vi metade. Dormi no final."),b("O ônibus aparece no fim da avenida, lotado. Ainda dá tempo de responder.")],choices:[h("d1-03-a","Responder que viu e que quer entender aquilo melhor.","d1-04",{advance:6,effects:["d1:interesse"],changes:{stats:{conhecimento:1},relationships:{lucas:1}},feedback:"Lucas manda um áudio de quarenta segundos. Você ouve inteiro, mesmo com o ônibus chegando."}),h("d1-03-b","Responder que depois fala. Agora é correr.","d1-04",{advance:3,changes:{energy:-1},feedback:"Você guarda o celular e sobe no ônibus. Lucas manda um “tá bom então” que parece maior do que deveria."})]}),D({id:"d1-04",title:"Corredor B",location:"Escola Estadual Vila Nova · corredor",time:"07:52",background:{kind:"escola",variant:"corredor",accent:"#6ea8ff"},lines:[b("O corredor da escola cheira a tinta e a tênis molhado. As paredes são azuis até a altura do ombro e brancas acima, como se alguém tivesse desistido no meio."),p("lucas","Atrasou de novo?"),p("player","O ônibus atrasou."),p("lucas","O ônibus atrasa todo dia na mesma hora. Já é tradição."),b("Lucas anda de lado, do jeito que quem fala sem parar aprendeu a fazer. Rafael passa ao longe, com o time do vôlei, rindo de algo que Davi não ouve."),p("lucas","Então. Aquele vídeo. Era o Caio, mano. Caio Mendes. Ele jogou semi-pro, agora analisa. Mora aqui perto."),p("player","E daí?"),p("lucas","E daí que ele abriu um espaço pra galera que quer aprender. Só entra quem ele chamar.")],choices:[h("d1-04-a","Admitir que não conhece Caio e pedir para o Lucas explicar.","d1-05",{advance:4,changes:{stats:{conhecimento:1},relationships:{lucas:2}},feedback:"Lucas para de andar de lado. “Aí sim. Melhor perguntar do que fingir que sabe.”"}),h("d1-04-b","Dizer que já ouviu falar, mesmo sem saber direito quem é.","d1-05",{advance:3,effects:["d1:orgulho"],changes:{relationships:{lucas:-1}},feedback:"Lucas estreita os olhos, mas deixa passar. Você sente o peso de uma resposta que não convenceu."})]}),D({id:"d1-05",title:"Trabalho em grupo",location:"Sala 12 · aula de Português",time:"08:16",background:{kind:"escola",variant:"sala",accent:"#8b7cf6"},lines:[b("A professora Helena escreve no quadro com uma calma que faz a sala inteira baixar o volume. O trabalho está na lousa: análise de um conto, entrega na quarta-feira, em grupo de três."),p("helena","Não quero resumo. Quero interpretação. Se o grupo não concordar, melhor ainda: escrevam o desacordo."),b("Bia já está com o caderno aberto. Lucas desenha um campo de futebol na margem. Davi abre o celular escondido debaixo da carteira."),Be("lucas","a gente faz hoje? minha casa ou a sua"),Be("bia","hoje eu trabalho. amanhã depois da aula eu consigo."),G("Se eu ficar estudando, perco o treino. Se eu treinar, perco o grupo."),b("Helena passa perto da carteira. O celular desce. O olhar dela demora um segundo a mais do que o necessário.")],choices:[h("d1-05-a","Prestar atenção na explicação e anotar o combinado do grupo.","d1-06",{advance:42,effects:["d1:projeto_ciente"],changes:{stats:{conhecimento:1,trabalhoEquipe:1}},feedback:"Você anota a data e o que cada um vai fazer. Pela primeira vez no dia, o futuro parece ter forma."}),h("d1-05-b","Deixar o grupo se organizar e usar o tempo para pensar em jogadas.","d1-06",{advance:42,effects:["d1:projeto_solto"],changes:{stats:{leitura:1},relationships:{bia:-1}},feedback:"Quando a aula termina, você percebe que não sabe quem ficou com qual parte. Bia fecha o caderno sem olhar."})]}),D({id:"d1-06",title:"O vídeo do Caio",location:"Pátio da escola · intervalo",time:"09:46",background:{kind:"escola",variant:"patio",accent:"#57c785"},lines:[b("No intervalo, o pátio vira uma feira de vozes. Lucas encosta o celular no rosto de Davi, sem cerimônia. Na tela, um homem de boné escuro pausa uma jogada e desenha setas."),p("caio","O erro não foi a mira. Foi a linha. Ele entrou por onde o time não podia dar cobertura."),p("lucas","Viu? Ele explica como se a gente pudesse entender."),b("O vídeo termina. Lucas desliza para outro: um convite para um grupo de estudo de VALORANT, com encontros online. “Vagas limitadas”, o texto diz."),p("lucas","Eu mandei mensagem. Ele respondeu. Falou que queria ver quem realmente quer aprender."),p("player","E ele vai ver como?"),p("lucas","Não sei. Conversando, eu acho.")],choices:[h("d1-06-a","Pedir para entrar no grupo agora. A empolgação vence a vergonha.","d1-07",{advance:6,effects:["d1:empolgado"],changes:{energy:3,relationships:{lucas:2}},feedback:"Lucas te adiciona na hora. O ícone do grupo aparece com um número pequeno: 14 participantes."}),h("d1-06-b","Perguntar o que Caio ganha com isso antes de entrar.","d1-07",{advance:5,effects:["d1:desconfiado"],changes:{stats:{leitura:1}},feedback:"Lucas dá de ombros. “Nada, eu acho. Talvez ele goste de ensinar.” A resposta não parece completa."}),h("d1-06-c","Dizer que vai entrar, mas não falar nada no grupo.","d1-07",{advance:5,effects:["d1:calado"],changes:{relationships:{lucas:1}},feedback:"Você entra e silencia as notificações. O grupo continua falando sem você."})]}),D({id:"d1-07",title:"Aquecimento",location:"Quarto de Davi · tarde",time:"14:32",background:{kind:"quarto",variant:"tarde",accent:"#f2b544"},lines:[b("À tarde, o quarto fica quente. Davi abre a janela, pendura o boné na cadeira e liga o computador. O jogo abre depois de dois minutos. A mira do mouse falha no primeiro clique."),G("Outra vez isso."),b("Ele entra no aquecimento. Durante alguns minutos, só o som dos tiros e o barulho do ventilador. Nas primeiras rodadas, acerta. Depois começa a antecipar demais, mexer o pulso antes da hora."),b("No canto da tela, o grupo do Lucas pisca. Caio publicou uma mensagem fixada: “Quem quer aprender, apareça hoje às oito. Vamos conversar antes de jogar.”"),G("Oito. Até lá dá tempo.")],choices:[h("d1-07-a","Fazer uma rotina curta de aquecimento antes de entrar em partida.","d1-08",{advance:55,effects:["d1:rotina"],changes:{stats:{mira:2,movimentacao:1},energy:-4},feedback:"Você para quando o pulso começa a doer. É estranho terminar um treino sem ter vencido nada."}),h("d1-07-b","Entrar direto em partidas para “aquecer jogando”.","d1-08",{advance:70,effects:["d1:sem_rotina"],changes:{stats:{mira:1},energy:-8,relationships:{}},feedback:"Duas partidas depois, você perdeu mais confrontos do que ganhou. O corpo está cansado antes da conversa começar."})]}),D({id:"d1-08",title:"Oito da noite",location:"Discord · canal “primeiros passos”",time:"20:08",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[b("O canal tem dez pessoas. Nove estão mudas. Caio fala com a calma de quem já repetiu aquilo muitas vezes."),p("caio","Boa noite. Antes de qualquer coisa: eu não vou prometer vaga, time nem contrato. Isso aqui é um diagnóstico."),p("caio","Quero entender o que vocês já sabem e o que acham que sabem. Davi, você chegou agora. Me conta: o que você joga?"),G("Todo mundo está ouvindo."),b("Caio espera. Não preenche o silêncio."),p("player","Jogo VALORANT. Consigo jogar de tudo um pouco."),p("caio","Isso eu vi no seu perfil. Quero saber outra coisa: quando você perde um round, você sabe por quê?"),b("A pergunta fica no ar. Davi pensa em várias respostas. Nenhuma parece inteira.")],choices:[h("d1-08-a","Ser honesto: “Sei mirar, mas não entendo de competitivo.”","d1-08a",{advance:2,effects:["caio:honesto"],changes:{relationships:{caio:3},stats:{conhecimento:1}},feedback:"Você fala rápido, com medo de se arrepender no meio."}),h("d1-08-b","Mostrar confiança: “Eu carrego lobby. O problema é o time.”","d1-08b",{advance:2,effects:["caio:confiante"],changes:{relationships:{caio:-1},stats:{mira:1}},feedback:"A frase sai maior do que você. Caio não ri. Isso é pior."}),h("d1-08-c","Responder com outra pergunta: “Por que você quer saber?”","d1-08c",{advance:2,effects:["caio:desconfiado"],changes:{relationships:{caio:1},stats:{leitura:1}},feedback:"Caio inclina a cabeça, como se tivesse encontrado algo interessante."})]}),D({id:"d1-08a",title:"A resposta honesta",location:"Discord · canal “primeiros passos”",time:"20:10",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[p("caio","Boa. Essa é a resposta mais difícil de dar em voz alta."),b("Alguém ri do outro lado, sem maldade. Caio continua."),p("caio","Então a gente começa do começo. Funções, mapas, economia, comunicação. Não é aula de faculdade. É o básico que ninguém ensina porque todo mundo acha que já sabe."),p("player","E se eu não for bom o suficiente?"),p("caio","Aí você vai descobrir com treino, não com medo. Amanhã, duas da tarde, aqui. Traz um caderno."),b("Você olha para o caderno em cima da mesa. Nunca pensou em usar aquele caderno para isso.")],next:"d1-09"}),D({id:"d1-08b",title:"A resposta confiante",location:"Discord · canal “primeiros passos”",time:"20:10",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[p("caio","Interessante. Então você já sabe o que é criar espaço?"),p("player","Sei entrar."),p("caio","Entrar não é criar espaço. Criar espaço é fazer o time conseguir entrar depois de você."),b("A frase fica no ar. Você quer responder alguma coisa, mas não sabe o quê."),p("caio","Olha, confiança ajuda. Mas ela precisa de base. Amanhã, duas da tarde. Vou te fazer a mesma pergunta."),p("player","E se eu errar?"),p("caio","Aí a gente corrige. É para isso que serve treino.")],next:"d1-09"}),D({id:"d1-08c",title:"A resposta desconfiada",location:"Discord · canal “primeiros passos”",time:"20:10",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[b("Caio demora a responder. Quando fala, a voz perde um pouco da formalidade."),p("caio","Justo. Já vi gente prometendo carreira e vendendo curso. Não é o meu caso. Eu ganho nada com isso além de passar raiva vendo jogador bom tomar decisão ruim."),p("player","Então por que faz?"),p("caio","Porque alguém fez por mim. E porque eu queria ter conhecido essas coisas aos dezessete, não aos vinte e três."),b("Você não sabe se acredita. Mas a resposta tem um peso que as outras não tinham."),p("caio","Amanhã, duas da tarde. Se não quiser, não vem. Sem ressentimento.")],next:"d1-09"}),D({id:"d1-09",title:"A porta entreaberta",location:"Quarto de Davi · noite",time:"22:05",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[b("Depois da call, o quarto parece menor. O ventilador continua girando torto. No grupo, Caio fixou a mensagem: “Amanhã, 14h. Fundamentos. Não precisa saber nada além do básico.”"),p("mae","Tá acordado ainda?"),b("Ela aparece na porta com uma caneca. O cabelo preso, a blusa do trabalho ainda por lavar."),p("mae","Amanhã eu pego o turno da tarde. Se você quiser, a gente janta junto antes."),p("player","Acho que vou treinar com um pessoal."),p("mae","Então treina. Só não esquece de comer."),b("Ela deixa a caneca na mesa e some no corredor. Você abre o caderno na primeira página em branco."),G("Fundamentos."),b("A caneta fica parada por um tempo. Depois, você escreve: “o que eu ainda não sei?”")]})],ending:{eyebrow:"Fim do dia 01",title:"Uma porta entreaberta",text:"Ninguém prometeu uma vaga. Ninguém falou em LOUD. Mas, pela primeira vez, alguém perguntou o que Davi sabia — e esperou pela resposta.",notes:[{when:{flags:["caio:honesto"]},text:"Caio anotou seu nome ao lado de “começar do zero”. A honestidade abriu mais espaço do que a confiança fingida."},{when:{flags:["caio:confiante"]},text:"Caio vai testar sua confiança antes de ensinar qualquer coisa. Talvez isso doa um pouco."},{when:{flags:["caio:desconfiado"]},text:"Caio não pareceu ofendido com a desconfiança. Pareceu reconhecer."},{when:{flags:["d1:projeto_solto"]},text:"O trabalho de Português continua esperando. Quarta-feira parece longe. Não é."},{when:{flags:["d1:sem_lanche"]},text:"Você economizou alguns reais e perdeu um pouco de energia. A fome aparece nos detalhes."}],next:"day-02"}},ur={id:"day-02",number:2,title:"Onde você se encaixa?",tagline:"Cada função cria espaço para alguém. Nenhuma vence sozinha.",summary:"As funções do jogo, a escolha inicial de Davi e a primeira partida de verdade.",start:"d2-01",startTime:"07:10",endTime:"22:20",scenes:[D({id:"d2-01",title:"O dia seguinte",location:"Escola Estadual Vila Nova · corredor",time:"07:10",background:{kind:"escola",variant:"corredor",accent:"#6ea8ff"},lines:[b("Davi chega antes do sinal. O corredor ainda está pela metade, e o barulho de tênis no piso vem em ondas. Bia está encostada no bebedouro, com o caderno aberto contra o peito."),p("bia","Você sumiu ontem depois da aula."),p("player","Tive uma coisa."),p("bia","Todo mundo tem uma coisa. O trabalho é hoje."),b("Ela não fala com raiva. Fala como quem já fez a conta e sabe quanto falta."),p("bia","Eu fiz a introdução. Lucas disse que fazia a conclusão. Você ficou com a análise."),G("A análise. A parte que eu não li."),p("bia","A gente apresenta depois do intervalo. Se você não trouxer nada, eu preciso saber agora.")],choices:[h("d2-01-a","Assumir que não fiz e pedir quinze minutos para resolver com ela.","d2-02",{advance:4,effects:["d2:honesto"],changes:{stats:{trabalhoEquipe:1},relationships:{bia:2}},feedback:"Bia respira fundo. “Menos mal. Eu prefiro ouvir isso agora do que na frente da sala.”"}),h("d2-01-b","Dizer que está pronto e correr para montar alguma coisa.","d2-02",{advance:3,effects:["d2:blefe"],changes:{stats:{leitura:1},relationships:{bia:-1}},feedback:"A mentira sai fácil. O problema é que Bia conhece o seu rosto quando ele está mentindo."}),h("d2-01-c","Chamar Lucas e dividir o que cada um ainda precisa fazer.","d2-02",{advance:5,effects:["d2:organizou"],changes:{stats:{trabalhoEquipe:1},relationships:{lucas:2}},feedback:"Lucas abre o caderno no meio. Tem um campo de futebol desenhado, mas também tem três tópicos escritos."})]}),D({id:"d2-02",title:"A parte que faltava",location:"Sala 12 · antes da aula",time:"07:26",background:{kind:"escola",variant:"sala",accent:"#8b7cf6"},lines:[b("A sala está vazia. O quadro ainda guarda a última conta de matemática. Bia abre o caderno no meio e aponta a análise com a caneta."),p("bia","O conto fala de alguém que volta para casa e não reconhece mais o lugar. A gente precisa dizer o que isso significa, não só o que aconteceu."),Be("lucas","eu posso falar da parte do rio. eu entendi o rio"),p("player","O rio é o tempo?"),p("bia","Pode ser. Mas precisa de prova no texto."),b("O relógio da parede marca sete e trinta e três. A primeira aula começa em sete minutos. O treino com Caio é às duas."),G("Se eu ficar, perco o ônibus das duas. Se eu sair, ela fica sozinha outra vez.")],choices:[h("d2-02-a","Ficar e terminar a análise junto com Bia.","d2-03",{advance:42,effects:["d2:projeto_ok"],changes:{stats:{conhecimento:1,trabalhoEquipe:1.5},relationships:{bia:3},energy:-4},feedback:"Vocês escrevem rápido, corrigindo um ao outro. Quando o sinal toca, o texto tem forma — e você sabe o que ele diz."}),h("d2-02-b","Sair na hora certa e deixar a conclusão com Bia.","d2-03",{advance:18,effects:["d2:projeto_incompleto"],changes:{stats:{posicionamento:.5},relationships:{bia:-2,lucas:-1},energy:2},feedback:"Você entrega sua parte pela metade. Bia lê, dobra o papel e guarda sem dizer nada."}),h("d2-02-c","Pedir que Bia mande os tópicos e prometer terminar à noite.","d2-03",{advance:24,effects:["d2:promessa"],changes:{stats:{comunicacao:1},relationships:{bia:1}},feedback:"Ela manda os tópicos na hora. “Se você não mandar até as nove, eu escrevo sozinha e coloco meu nome só.”"})]}),D({id:"d2-03",title:"O almoço e o ônibus",location:"Cozinha de casa",time:"12:26",background:{kind:"cozinha",variant:"tarde",accent:"#f7a072"},lines:[b("O arroz da panela ainda está morno. Na porta da geladeira, um bilhete na letra da sua mãe: “Chego tarde. Tem comida. Não deixa a louça.”"),b("A carteira tem vinte e três reais. O ônibus até a lan house custa quatro. A entrada do treino é gratuita hoje, porque Caio conseguiu a sala emprestada. Só hoje."),G("Se eu almoçar aqui, dá tempo. Se eu quiser chegar cedo, preciso sair agora."),b("O celular vibra com uma mensagem do grupo: “Quem chegar primeiro escolhe PC. Os ruins ficam com o teclado que gruda.”")],choices:[h("d2-03-a","Almoçar em casa e pegar o ônibus depois.","d2-04",{advance:52,changes:{energy:14,money:-4},feedback:"Você come com calma, lava o prato e sai. O ônibus chega às 13h32. Ainda dá tempo."}),h("d2-03-b","Comprar um lanche na padaria e ir andando para economizar o ônibus.","d2-04",{advance:38,effects:["d2:andou"],changes:{energy:4,money:-7,stats:{movimentacao:.5}},feedback:"O sol castiga o asfalto. Você chega suado, mas chega antes de todo mundo."}),h("d2-03-c","Não almoçar e guardar o dinheiro para a semana.","d2-04",{advance:30,effects:["d2:fome"],changes:{energy:-9,money:0},feedback:"Você bebe água, veste o boné e sai. O estômago reclama no meio do caminho."})]}),D({id:"d2-04",title:"Cinco cadeiras, cinco funções",location:"Lan house Nova Era · sala de treino",time:"13:44",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[b("A sala tem seis computadores enfileirados e um ar-condicionado que não decide se funciona ou não. Caio está de pé, com um caderno na mão. Ao lado dele, três rostos que Davi conhece de comentários e vídeos."),p("caio","Essa é a formação de hoje. Rafael, João, Pedro e Davi. A ideia não é montar o melhor time da cidade. É montar um time que saiba por que está perdendo."),p("rafael","E eu jogo de quê?"),p("caio","Você já sabe. Duelista."),b("Rafael olha para Davi. Não é hostil. É só a avaliação de quem também quer o mesmo espaço."),p("joao","Eu fico de controlador. Já estudo as linhas de Costa."),p("pedro","Iniciador. Vou errar metade das entradas e você vai fingir que não viu."),p("caio","Davi. A gente conversou ontem. Você disse que joga de tudo. Aqui, “de tudo” não ajuda. O que você quer ser?")],choices:[h("d2-04-a","“Duelista. É onde eu consigo decidir o round.”","d2-05",{advance:6,effects:["role:duelista"],changes:{role:"duelista",stats:{mira:1,posicionamento:.5},relationships:{caio:2,rafael:-1}},feedback:"Caio escreve uma palavra no caderno. Rafael cruza os braços, mas não discute."}),h("d2-04-b","“Duelista, mas quero aprender a jogar com o time antes de entrar sozinho.”","d2-05",{advance:6,effects:["role:duelista","postura:equipe"],changes:{role:"duelista",stats:{trabalhoEquipe:1.5,mira:.5},relationships:{caio:3,pedro:1,rafael:1}},feedback:"Pedro bate a mão na mesa. “Aí sim. Duelista que espera o flash é outro jogo.”"}),h("d2-04-c","“Quero ser duelista, mas preciso saber o que vocês esperam de mim.”","d2-05",{advance:7,effects:["role:duelista","postura:perguntou"],changes:{role:"duelista",stats:{leitura:1.5,comunicacao:.5},relationships:{caio:2,joao:1}},feedback:"João responde antes de Caio: “Que você morra primeiro, mas morra na entrada certa.” É quase uma piada. Quase."})]}),D({id:"d2-05",title:"O primeiro plano",location:"Lan house Nova Era · antessala",time:"14:18",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[b("Caio desenha o mapa de Costa no verso de uma folha. Três caixas, duas escadas, um corredor estreito que ele chama de “a rua da morte”."),p("caio","Ataque. A gente vai jogar quatro rounds assim, depois troca. Quero ver decisão, não só tiro."),p("rafael","Eu entro primeiro."),p("pedro","Eu tenho o flash. Se você entrar antes, o flash chega depois de você morrer."),b("Rafael não responde. Caio olha para Davi."),p("caio","Davi. Como você quer entrar no primeiro contato?")],choices:[h("d2-05-a","Esperar o flash do Pedro e entrar atrás do time.","d2-06",{advance:8,minigame:"habilidade",effects:["entrada:equipe"],changes:{stats:{trabalhoEquipe:1.5,posicionamento:1},relationships:{pedro:2,caio:1}},feedback:"Pedro ensaia a contagem com você duas vezes. “Três, dois, um. Quando eu soltar, você já está andando.”"}),h("d2-05-b","Entrar primeiro e abrir espaço para o Rafael vir atrás.","d2-06",{advance:8,minigame:"habilidade",effects:["entrada:solo"],changes:{stats:{mira:1.5,posicionamento:-.5},relationships:{rafael:1}},feedback:"Rafael aprova com a cabeça. Caio não diz nada, mas escreve alguma coisa no caderno."}),h("d2-05-c","Jogar mais recuado e trocar tiro com quem aparecer.","d2-06",{advance:8,minigame:"habilidade",effects:["entrada:passivo"],changes:{stats:{leitura:1,posicionamento:.5}},feedback:"“Isso não é duelista”, Rafael diz. Caio responde por você: “É uma escolha. Vamos ver se funciona.”"})]}),D({id:"d2-06",title:"Scrim · Costa",location:"Servidor privado · Costa",time:"14:34",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[b("O primeiro round começa com o som metálico do spray e o barulho do ar-condicionado. Do outro lado, cinco jogadores com mais horas de treino do que Davi tem de escola."),G("É só um treino. É só um treino."),b("Caio fica atrás das cadeiras, sem falar. Quando o primeiro round termina, ele anota o placar no caderno como se fosse uma prova.")],match:{id:"scrim-costa-01",title:"Scrim · Costa",map:"Costa",side:"Ataque",agent:"Vetor",target:5,difficulty:.44,intro:"Primeiro contato competitivo. A equipe ainda está aprendendo a falar.",fillerLines:{win:["João fecha a linha e a equipe troca dois por nenhum.","Pedro acerta o flash e a entrada vira uma procissão.","Rafael segura o bomb no chão e o outro time recua."],loss:["A equipe entra em fila e o outro time só espera.","O bomb fica sem cobertura e cai no chão do corredor.","João pede recuo, mas ninguém recua."]},rounds:[{id:"r1",filler:1,context:"Round 2 · o time tenta entrar no site A, mas o corredor está fechado por fumaça.",success:"Você espera a fumaça baixar, entra pelo canto e força o adversário a se mover. A equipe entra atrás.",failure:"Você atravessa a fumaça sem info. O primeiro tiro vem de onde você não estava olhando.",choices:[h("d2-06-a1","Pedir uma fumaça no corredor e entrar pelo canto com o Pedro.","d2-06",{stat:"trabalhoEquipe",quality:1,risk:"baixo",success:"A entrada funciona. Vocês trocam o corredor por espaço e plantam.",failure:"A fumaça cai torta. Você entra no espaço errado e o Pedro fica sem ângulo.",gain:{stats:{trabalhoEquipe:1,posicionamento:.6},relationships:{pedro:1}}}),h("d2-06-a2","Entrar sozinho antes de todo mundo, confiando na mira.","d2-06",{stat:"mira",quality:-1,risk:"alto",success:"A aposta funciona. Você pega dois ângulos antes do time chegar.",failure:"Você entra sozinho e morre sem troca. O time fica olhando o corredor vazio.",gain:{stats:{mira:1,comunicacao:-.4},relationships:{rafael:.5,caio:-.5}}}),h("d2-06-a3","Recuar e pedir que o time jogue pelo outro lado.","d2-06",{stat:"leitura",quality:1,risk:"baixo",success:"A rotação pega o outro time desprevenido. O site B cai quase sem tiro.",failure:"O time demora a rotacionar e perde o tempo. O plant é forçado no último segundo.",gain:{stats:{leitura:1,comunicacao:.5}}})]},{id:"r2",filler:1,minigame:"aim",context:"Round 4 · o dinheiro acabou. É round de pistola contra fuzil e o time precisa segurar o espaço.",success:"Você usa a caixa como cobertura, força o adversário a gastar bala e entrega o espaço para o Rafael.",failure:"O primeiro tiro passa perto. Você tenta corrigir e o segundo não passa.",choices:[h("d2-06-b1","Jogar perto do time e trocar tiro junto.","d2-06",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"A troca sai igual, mas o Rafael limpa o resto. O round vira.",failure:"Vocês morrem no mesmo ângulo. O outro time nem precisa trocar de posição.",gain:{stats:{trabalhoEquipe:1,posicionamento:.5},relationships:{rafael:1}}}),h("d2-06-b2","Tentar um flanco sozinho para pegar alguém desprevenido.","d2-06",{stat:"movimentacao",quality:0,risk:"alto",success:"O flanco funciona. Você pega um jogador e abre o mapa.",failure:"O flanco é previsível. Você encontra dois jogadores esperando.",gain:{stats:{movimentacao:1,leitura:.4}}})]},{id:"r3",filler:0,context:"Último round do ataque · o time precisa plantar para virar o lado com vantagem.",success:"Você segura o ângulo mais próximo do bomb, deixa o time plantar e só então se move. O round fecha.",failure:"Você se move antes da hora. O adversário lê o som e entra no site no tempo certo.",choices:[h("d2-06-c1","Cobrir o plant de perto, mesmo sabendo que vai morrer primeiro.","d2-06",{stat:"posicionamento",quality:1,risk:"médio",success:"Você morre, mas o bomb está plantado e o time segura a retomada.",failure:"Você morre sem troca e o bomb fica exposto. O time não consegue plantar.",gain:{stats:{posicionamento:1.2,trabalhoEquipe:.5}}}),h("d2-06-c2","Pedir que o time plante e recuar para o retake.","d2-06",{stat:"leitura",quality:0,risk:"baixo",success:"O time planta e vocês seguram de longe. O outro time não tem tempo.",failure:"O plant atrasa. O outro time chega junto e a troca vira moeda.",gain:{stats:{leitura:.8,comunicacao:.5}}}),h("d2-06-c3","Tentar matar o último adversário antes do plant para abrir espaço.","d2-06",{stat:"mira",quality:-1,risk:"alto",success:"O tiro entra. O site fica livre e o plant acontece sem pressão.",failure:"O tiro não entra. O time perde o único jogador que estava segurando o ângulo.",gain:{stats:{mira:.8}}})]}],next:"d2-07"}}),D({id:"d2-07",title:"O placar não explica tudo",location:"Lan house Nova Era · sala de treino",time:"15:36",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[b("O placar final fica na tela até alguém fechar o jogo. Caio espera todo mundo tirar o fone antes de falar."),p("caio","Antes de qualquer coisa: quem perdeu o round 6?"),b("Ninguém responde. O ar-condicionado faz mais barulho do que a sala."),p("caio","A resposta é “o time”. Sempre é o time. Mas dentro do time, alguém tomou a decisão que abriu o buraco."),b("Rafael olha para Davi. Pedro olha para a mesa. João continua olhando o monitor desligado."),G("Se eu falar agora, posso perder o grupo. Se eu não falar, perco a chance de aprender.")],choices:[h("d2-07-a","Assumir a decisão ruim e explicar o que faria diferente.","d2-08",{advance:12,effects:["d2:responsavel"],changes:{stats:{leitura:1,comunicacao:1},relationships:{caio:3,rafael:1}},feedback:"Caio não elogia. Só pergunta: “E se o time não tivesse te acompanhado?” Você pensa antes de responder."}),h("d2-07-b","Apontar que o Rafael entrou atrasado e deixou você sozinho.","d2-08",{advance:10,effects:["d2:culpou"],changes:{relationships:{rafael:-3,caio:-1},stats:{comunicacao:-.5}},feedback:"Rafael levanta a mão. “Eu entrei atrasado porque você pediu para esperar.” A sala fica menor."}),h("d2-07-c","Perguntar a Caio o que ele teria feito naquela situação.","d2-08",{advance:11,effects:["d2:perguntou"],changes:{stats:{conhecimento:1,leitura:.5},relationships:{caio:2}},feedback:"Caio senta. Pela primeira vez, a conversa parece uma aula e não um julgamento."})]}),D({id:"d2-08",title:"A casa às cinco",location:"Cozinha de casa",time:"17:08",background:{kind:"cozinha",variant:"tarde",accent:"#f7a072"},lines:[b("A casa está silenciosa do jeito que fica quando sua mãe ainda não chegou. Na pia, a louça do café. Na mesa, o bilhete de sempre."),b("No celular, o grupo do trabalho de Português tem três mensagens não lidas. Bia mandou os tópicos. Lucas mandou um áudio de quarenta segundos que começa com “cara”."),G("Tenho duas horas antes da call. Duas horas e três coisas para fazer."),b("A cadeira do computador está virada para a janela. O boné pendurado nela parece esperar uma decisão.")],choices:[h("d2-08-a","Lavar a louça, organizar a cozinha e deixar o jantar adiantado.","d2-09",{advance:46,effects:["casa:ajudou"],changes:{energy:-4,relationships:{mae:3}},feedback:"Quando sua mãe chega, a cozinha está limpa. Ela para na porta por um segundo, como se tivesse entrado na casa errada."}),h("d2-08-b","Treinar mira por quarenta minutos antes de qualquer outra coisa.","d2-09",{advance:40,effects:["d2:treinou"],changes:{stats:{mira:1.5,movimentacao:.5},energy:-6},feedback:"Você termina com o pulso quente e a sensação de que melhorou. Não sabe se melhorou de verdade."}),h("d2-08-c","Adiantar o trabalho de Português e mandar para Bia.","d2-09",{advance:55,effects:["d2:estudou"],changes:{stats:{conhecimento:1.5,trabalhoEquipe:.5},relationships:{bia:2},energy:-3},feedback:"Bia responde com um “ok” seco. Depois manda outro: “ficou bom”. É o elogio mais longo que você já recebeu dela."})]}),D({id:"d2-09",title:"O grupo às nove",location:"Quarto de Davi · noite",time:"21:04",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[b("A call tem cinco pessoas e um silêncio que ninguém quer quebrar. Rafael compartilha a tela com o clipe do round 6."),p("rafael","Olha isso. Eu falei que ia entrar. Ele entrou antes."),p("pedro","Você falou depois do barulho do flash."),p("rafael","Falei antes."),b("A discussão começa a girar sem sair do lugar. Caio está no canal, mas não fala. Está esperando."),G("Se eu ficar quieto, eles resolvem. Ou não.")],choices:[h("d2-09-a","Pedir para ver o clipe de novo e apontar o tempo exato da call.","d2-09a",{advance:6,effects:["d2:mediou"],changes:{stats:{comunicacao:1.5,leitura:.5},relationships:{rafael:2,pedro:2,caio:2}},feedback:"Você pausa o vídeo no segundo certo. Rafael fica quieto. “Tá. Eu atrasei.” A call respira."}),h("d2-09-b","Responder com ironia para aliviar o clima.","d2-09a",{advance:5,effects:["d2:ironia"],changes:{stats:{comunicacao:-.5},relationships:{rafael:-2,pedro:1}},feedback:"Pedro ri. Rafael não. A piada vira mais uma coisa para ele carregar."}),h("d2-09-c","Chamar Caio no privado e deixar o grupo resolver sozinho.","d2-09a",{advance:8,effects:["d2:privado"],changes:{stats:{leitura:.5},relationships:{caio:2,rafael:-1}},feedback:"Caio responde: “Você viu o problema. Por que não falou?” Você não tem uma boa resposta."})]}),D({id:"d2-09a",title:"Depois da call",location:"Quarto de Davi · noite",time:"22:02",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[b("A call termina sem um “boa noite” coletivo. Cada um sai do canal no seu tempo. O ícone de Caio fica verde por mais um minuto."),b("No caderno, Davi escreve três linhas: “esperar o flash”, “não entrar sem info”, “falar antes do round, não depois”."),p("mae","Amanhã eu saio cedo. Deixei seu lanche na geladeira."),p("player","Mãe."),p("mae","Hm?"),p("player","Nada. Boa noite."),b("Ela demora na porta. Talvez espere outra coisa. Depois vai.")],next:"d2-10"}),D({id:"d2-10",title:"O segundo dia",location:"Quarto de Davi · noite",time:"22:20",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[b("Antes de dormir, Davi abre o grupo de treino. Caio fixou uma mensagem: “Amanhã, 14h. Mecânica e rotina. Quem chegar atrasado aquece duas vezes.”"),b("Ao lado do monitor, o boné espera. Amanhã tem escola, tem trabalho, tem treino. E tem a sensação estranha de que o jogo começou a ocupar mais espaço do que o quarto."),G("Duelista."),G("Agora eu preciso descobrir o que isso significa quando o time não está olhando.")]})],ending:{eyebrow:"Fim do dia 02",title:"Um lugar no mapa",text:"Davi ainda não é bom. Mas já tem uma função, um time e um lugar onde a derrota pode virar conversa em vez de vergonha.",notes:[{when:{flags:["match:scrim-costa-01:win"]},text:"A primeira scrim terminou em vitória. Caio anotou que o time venceu apesar de duas decisões ruins — e isso também conta."},{when:{flags:["match:scrim-costa-01:loss"]},text:"A primeira scrim terminou em derrota. Ninguém foi embora mais cedo. Caio disse que isso era o mais importante."},{when:{flags:["entrada:equipe"]},text:"Você escolheu esperar o setup do Pedro. A primeira entrada não foi sua; foi do time."},{when:{flags:["entrada:solo"]},text:"Você escolheu entrar primeiro. Funcionou algumas vezes. Nas outras, o time ficou sem saber o que fazer com o espaço."},{when:{flags:["d2:fome"]},text:"Você economizou o almoço. A fome não aparece no placar, mas aparece na mão."},{when:{flags:["d2:projeto_incompleto"]},text:"Bia entregou o trabalho com o seu nome na capa. Não mencionou a parte que faltava. Ainda."},{when:{flags:["role:duelista"]},text:"Duelista. Não é uma promoção. É uma responsabilidade que começa antes do primeiro tiro."}],next:"day-03"}},pr={id:"day-03",number:3,title:"Mecânica e rotina",tagline:"A mira abre a porta. O posicionamento decide se você entra.",summary:"Treino, trabalho escolar, família e a descoberta de que tempo também é recurso.",start:"d3-01",startTime:"06:42",endTime:"22:30",scenes:[D({id:"d3-01",title:"Seis e quarenta e dois",location:"Quarto de Davi · manhã",time:"06:42",background:{kind:"quarto",variant:"manha",accent:"#f2b544"},lines:[b("O despertador toca e Davi desliga sem abrir os olhos. A cabeça ainda está na call da noite anterior, girando as mesmas frases."),b("Na mesa, o caderno aberto. A análise de Português tem três parágrafos e uma conclusão que parece escrita por outra pessoa."),G("Se eu levantar agora, consigo ler uma vez."),b("O corpo discorda. O travesseiro está exatamente na temperatura certa. O celular mostra uma mensagem de Caio: “Mecânica é hábito. Hábito não nasce em um dia.”"),p("mae","Davi, o café tá na mesa. Vou sair."),b("A porta do quarto abre um palmo. Sua mãe não entra. Só deixa a voz.")],choices:[h("d3-01-a","Levantar e revisar a análise antes de sair.","d3-02",{advance:26,effects:["d3:revisou"],changes:{stats:{conhecimento:1,leitura:.5},energy:-3},feedback:"Você lê em voz baixa. Uma frase não faz sentido. Você corrige. Agora faz."}),h("d3-01-b","Dormir mais dez minutos e sair correndo.","d3-02",{advance:12,effects:["d3:correu"],changes:{energy:4,relationships:{mae:-1}},feedback:"Os dez minutos viram quinze. Você veste o uniforme no corredor e pega o boné sem parar."}),h("d3-01-c","Tomar café com sua mãe antes que ela saia.","d3-02",{advance:22,effects:["d3:conversou"],changes:{energy:6,relationships:{mae:3}},feedback:"Ela fala do turno, do ônibus, de uma colega. Você escuta. Quando ela sai, a casa parece menos vazia."})]}),D({id:"d3-02",title:"O texto do Lucas",location:"Ônibus · Avenida Central",time:"07:36",background:{kind:"onibus",variant:"manha",accent:"#57c785"},lines:[b("O ônibus está cheio do jeito habitual. Davi vai em pé, segurando o caderno contra o peito. Lucas aparece duas paradas depois, com o cabelo ainda molhado."),p("lucas","Mano. Me manda seu texto."),p("player","Por quê?"),p("lucas","Porque eu não escrevi o meu. Vou copiar e mudar umas palavras."),p("player","A Helena vai perceber."),p("lucas","Ela não lê tudo. Ela lê o começo e o fim."),b("Lucas sorri do jeito que faz quando sabe que está pedindo algo errado. O ônibus balança. O caderno pesa."),G("Se eu não emprestar, ele se ferra. Se eu emprestar, os dois se ferram.")],choices:[h("d3-02-a","Explicar a análise para ele em vez de entregar o texto.","d3-03",{advance:10,effects:["d3:ajudou_lucas"],changes:{stats:{conhecimento:1,comunicacao:1},relationships:{lucas:2}},feedback:"Você fala do rio, do tempo, da casa que muda. Lucas escuta e escreve. “Pô. Isso eu consigo falar.”"}),h("d3-02-b","Emprestar o texto e pedir para ele mudar bastante.","d3-03",{advance:6,effects:["d3:emprestou"],changes:{relationships:{lucas:2}},feedback:"Ele manda um “valeu, irmão” e começa a digitar no celular. Você sente que fez uma coisa errada e não sabe exatamente qual."}),h("d3-02-c","Recusar e dizer que cada um precisa entregar o seu.","d3-03",{advance:7,effects:["d3:recusou"],changes:{stats:{comunicacao:.5},relationships:{lucas:-2}},feedback:"Lucas fica sério. “Beleza. Cada um com o seu.” Ele senta no fundo e não fala mais até o ponto final."})]}),D({id:"d3-03",title:"A entrega",location:"Sala 12 · aula de Português",time:"08:12",background:{kind:"escola",variant:"sala",accent:"#8b7cf6"},lines:[b("Helena recolhe os trabalhos carteira por carteira. Quando chega na de Davi, ela não pega o papel imediatamente."),p("helena","Bia me disse que o grupo passou por um imprevisto."),p("player","Passou."),p("helena","E você resolveu?"),b("A pergunta é simples. A resposta não."),p("helena","Não quero saber se ficou perfeito. Quero saber se é seu."),G("Ela sabe. Não sei como, mas sabe.")],choices:[h("d3-03-a","Entregar e assumir que a parte final foi escrita às pressas.","d3-04",{advance:10,effects:["d3:entregou_honesto"],changes:{stats:{conhecimento:.5,comunicacao:1},relationships:{helena:3}},feedback:"Helena lê o parágrafo final, faz uma marca na margem e entrega o papel de volta. “Corrige isso e me mostra amanhã.”"}),h("d3-03-b","Pedir mais prazo e explicar o que aconteceu sem inventar desculpa.","d3-04",{advance:8,effects:["d3:prazo"],changes:{stats:{comunicacao:.5},relationships:{helena:1}},feedback:"“Até amanhã, no começo da aula. Depois disso, não recebo.” Ela diz isso sem raiva. É pior."}),h("d3-03-c","Entregar o texto do Lucas como se fosse o seu.","d3-04",{advance:5,effects:["d3:plagio"],changes:{stats:{leitura:.5},relationships:{helena:-2,lucas:-2}},feedback:"Helena lê a primeira linha. Depois a segunda. Você vê o momento exato em que ela reconhece a escrita."})]}),D({id:"d3-04",title:"Vinte reais e uma escolha",location:"Cozinha de casa",time:"12:18",background:{kind:"cozinha",variant:"tarde",accent:"#f7a072"},lines:[b("Na mesa, dois bilhetes. Um diz: “20 pro mercado. Sabão, arroz, leite.” O outro diz: “Se sobrar, é seu.”"),b("A entrada da lan house custa oito reais por dia. Caio conseguiu desconto para o grupo, mas não de graça."),G("O mercado precisa de quase tudo. Se eu pagar o treino, não sobra para o sabão."),b("A geladeira tem meia dúzia de ovos e um resto de feijão. Sua mãe chega às oito. O treino é às duas.")],choices:[h("d3-04-a","Comprar o básico, pagar o treino e levar o troco certo para casa.","d3-05",{advance:54,effects:["d3:contas_em_dia"],changes:{money:-18,energy:2,relationships:{mae:2}},feedback:"Você confere o troco duas vezes. O sabão, o arroz e o leite cabem na sacola. O treino cabe no dia."}),h("d3-04-b","Comprar tudo o que a casa precisa e faltar ao treino.","d3-05",{advance:48,effects:["d3:faltou_treino"],changes:{money:-20,energy:4,relationships:{mae:3,caio:-2}},feedback:"A sacola fica pesada. Você manda mensagem para Caio. Ele responde: “Casa primeiro. Depois você corre atrás.”"}),h("d3-04-c","Pagar o treino, comprar só o essencial e deixar o sabão para depois.","d3-05",{advance:44,effects:["d3:divida"],changes:{money:-8,energy:1,relationships:{mae:-1}},feedback:"O mercado fica sem sabão. Você diz a si mesmo que resolve amanhã. A frase soa familiar."})]}),D({id:"d3-05",title:"Mecânica não é talento",location:"Lan house Nova Era · sala de treino",time:"13:52",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[b("Caio coloca três exercícios no quadro branco. Nada de partida. Nada de placar."),p("caio","Mira é o mais fácil de treinar e o mais fácil de superestimar. Vocês vão passar quarenta minutos em uma coisa só."),p("rafael","Só isso?"),p("caio","Só isso. Quem cansar pode ir embora."),b("Rafael fica. João já está com o mouse na mão. Pedro gira o fone no dedo. Davi sente o pulso frio."),p("caio","Escolhe um fundamento. Um. E faz até o corpo entender.")],choices:[h("d3-05-a","Treinar flicks curtos e parar antes de cansar.","d3-06",{advance:46,minigame:"aim",effects:["d3:treino_mira"],changes:{stats:{mira:2,movimentacao:.5},energy:-7},feedback:"Você acerta os primeiros, erra os do meio e acerta os últimos. Caio anota a diferença entre o começo e o fim."}),h("d3-05-b","Treinar counter-strafe e parada antes do tiro.","d3-06",{advance:46,minigame:"reflex",effects:["d3:treino_movimento"],changes:{stats:{movimentacao:2,mira:.5},energy:-8},feedback:"O primeiro movimento parece errado. O décimo parece natural. Você para de pensar na tecla e começa a pensar no ângulo."}),h("d3-05-c","Treinar pré-mira e posicionamento de crosshair nos cantos.","d3-06",{advance:46,minigame:"leitura",effects:["d3:treino_posicionamento"],changes:{stats:{posicionamento:2,leitura:.5},energy:-5},feedback:"Você desenha o caminho do olhar no mapa. Caio passa por trás e corrige a altura do seu mouse uma vez."})]}),D({id:"d3-06",title:"O corpo entende antes da cabeça",location:"Lan house Nova Era · sala de treino",time:"14:40",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[b("O exercício termina com a mão dolorida e uma sensação estranha de que nada mudou. Caio pede para cada um dizer o que sentiu."),p("rafael","Que eu já sabia fazer isso."),p("joao","Que eu estava mirando no lugar errado."),p("pedro","Que meu pulso cansa antes da mira."),p("caio","Davi?"),G("O que eu senti?"),b("Você pensa em dizer “nada”. Mas lembra da quinta tentativa, quando a mira parou de tremer porque você parou de apertar o mouse.")],choices:[h("d3-06-a","“Senti que eu estava corrigindo com o pulso em vez de com o corpo.”","d3-07",{advance:8,changes:{stats:{movimentacao:1,conhecimento:1},relationships:{caio:2}},feedback:"Caio aponta para você. “Isso. Guarda essa frase. Ela vale mais que o exercício.”"}),h("d3-06-b","“Que eu preciso treinar mais. Muito mais.”","d3-07",{advance:6,changes:{stats:{mira:.5,trabalhoEquipe:.5},energy:-2},feedback:"Caio concorda com a cabeça, mas não parece satisfeito. “Quantidade sem direção é só cansaço.”"}),h("d3-06-c","Perguntar ao João como ele estuda os ângulos.","d3-07",{advance:9,changes:{stats:{leitura:1,posicionamento:1},relationships:{joao:2}},feedback:"João abre um caderno cheio de mapas desenhados à mão. “Eu desenho o que eu não quero esquecer.”"})]}),D({id:"d3-07",title:"Scrim · Estaleiro",location:"Servidor privado · Estaleiro",time:"15:28",background:{kind:"lanhouse",variant:"tarde",accent:"#6ea8ff"},lines:[b("Estaleiro é um mapa de corredores largos e caixas empilhadas. Caio escolhe o lado de defesa de propósito."),p("caio","Defender é aprender a esperar. Vocês vão querer correr. Não corram."),b("No primeiro round, o outro time planta em três segundos. A equipe inteira olha para o mesmo corredor."),G("Se eu correr agora, chego atrasado. Se eu esperar, eles plantam de novo.")],match:{id:"scrim-estaleiro-01",title:"Scrim · Estaleiro",map:"Estaleiro",side:"Defesa",agent:"Vetor",target:5,difficulty:.5,intro:"Defesa exige paciência. A equipe ainda confunde esperar com não fazer nada.",fillerLines:{win:["João segura o corredor sozinho e o time roda em silêncio.","Pedro escuta o plant e a retomada acontece no tempo certo.","O outro time gasta o tempo e entra sem utilidade."],loss:["A equipe roda tarde e encontra o site vazio.","O plant cai no chão e ninguém está perto para contestar.","Rafael corre sozinho e o resto do time fica olhando."]},rounds:[{id:"r1",filler:1,context:"Round 1 · o outro time planta no site A. A equipe tem 32 segundos para retomar.",success:"Você entra atrás do flash, limpa o canto e sobra tempo para desarmar.",failure:"Você entra na frente do time e morre no primeiro ângulo. A retomada perde o fôlego.",choices:[h("d3-07-a1","Esperar o flash do Pedro e entrar junto com o time.","d3-07",{stat:"trabalhoEquipe",quality:1,risk:"baixo",success:"A entrada é limpa. O time troca um por dois e desarma com folga.",failure:"O flash sai cedo. Você entra com a visão ainda clara e encontra dois ângulos.",gain:{stats:{trabalhoEquipe:1.2,posicionamento:.5},relationships:{pedro:1}}}),h("d3-07-a2","Entrar sozinho pelo flanco e pegar quem estiver atrás.","d3-07",{stat:"movimentacao",quality:0,risk:"alto",success:"O flanco está aberto. Você pega um jogador e o time entra pelo outro lado.",failure:"O flanco está coberto. Você morre sem troca e o time fica sem tempo.",gain:{stats:{movimentacao:1}}}),h("d3-07-a3","Jogar o tempo e forçar o outro time a sair do site.","d3-07",{stat:"leitura",quality:0,risk:"médio",success:"O outro time se move primeiro. Você espera o erro e desarma.",failure:"O tempo acaba. Você entra atrasado e o desarme não acontece.",gain:{stats:{leitura:1,posicionamento:.5}}})]},{id:"r2",filler:1,context:"Round 3 · o time perdeu o primeiro contato e precisa decidir se compra ou economiza.",success:"Você segura a economia, o time compra junto no round seguinte e vira a sequência.",failure:"Você força a compra sozinho. O time fica sem dinheiro por dois rounds.",choices:[h("d3-07-b1","Economizar com o time e preparar o próximo round.","d3-07",{stat:"trabalhoEquipe",quality:1,risk:"baixo",success:"A economia vira compra cheia. O time entra junto e ganha o próximo com equipamento.",failure:"O time economiza, mas entra separado no round seguinte e desperdiça a compra.",gain:{stats:{trabalhoEquipe:1,leitura:.5}}}),h("d3-07-b2","Comprar só a pistola e tentar um flanco barato.","d3-07",{stat:"movimentacao",quality:-1,risk:"alto",success:"O flanco barato funciona e você entrega uma arma para o time.",failure:"Você gasta o dinheiro e morre no primeiro contato. O time fica sem economia.",gain:{stats:{movimentacao:.8}}})]},{id:"r3",filler:0,minigame:"reflex",context:"Round decisivo · você é o último vivo contra dois. O bomb está no chão, perto do site B.",success:"Você usa o som do bomb para atrair um, mata o outro no ângulo e desarma.",failure:"Você tenta desarmar cedo. O primeiro adversário aparece e o segundo só espera o som.",choices:[h("d3-07-c1","Fingir o desarme e esperar um deles aparecer.","d3-07",{stat:"leitura",quality:1,risk:"médio",success:"O som do desarme atrai o primeiro. Você mata e o segundo recua. O round é seu.",failure:"O primeiro não aparece. Você perde tempo e o segundo chega por trás.",gain:{stats:{leitura:1.2,comunicacao:.5}}}),h("d3-07-c2","Jogar pelo tempo e obrigar os dois a entrar juntos.","d3-07",{stat:"posicionamento",quality:0,risk:"baixo",success:"Você segura o ângulo certo. Eles entram em fila e o segundo não tem tempo de desarmar.",failure:"Você recua demais. Eles plantam e o tempo vira contra você.",gain:{stats:{posicionamento:1}}}),h("d3-07-c3","Dar um peek seco no primeiro e confiar na mira.","d3-07",{stat:"mira",quality:-1,risk:"alto",success:"O peek acerta. O segundo jogador hesita e você ganha o tempo do desarme.",failure:"O primeiro tiro passa. O segundo não.",gain:{stats:{mira:.8}}})]}],next:"d3-08"}}),D({id:"d3-08",title:"A discussão",location:"Lan house Nova Era · sala de treino",time:"16:52",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[b("Rafael tira o fone antes de todo mundo e o coloca na mesa com força suficiente para chamar atenção."),p("rafael","A gente não vai ganhar nada jogando assim."),p("caio","Assim como?"),p("rafael","Esperando. Todo mundo com medo de entrar. Eu não jogo para ficar atrás de caixa."),p("joao","Você entrou sozinho três vezes."),p("rafael","E peguei duas."),p("joao","E morreu nas duas seguintes."),b("Os dois se olham. Pedro começa a girar o fone de novo. Caio não interrompe."),G("Se eu falar agora, escolho um lado. Se eu não falar, o time escolhe por mim.")],choices:[h("d3-08-a","Intermediar: separar o que funcionou do que não funcionou, sem culpar ninguém.","d3-09",{advance:14,effects:["d3:mediou"],changes:{stats:{comunicacao:1.5,trabalhoEquipe:1},relationships:{rafael:1,joao:1,caio:2}},feedback:"Você fala por dois minutos. Rafael escuta até o fim. É a primeira vez que ele faz isso."}),h("d3-08-b","Concordar com Rafael e dizer que o time está jogando com medo.","d3-09",{advance:10,effects:["d3:concordou_rafael"],changes:{stats:{mira:.5},relationships:{rafael:3,joao:-2,caio:-1}},feedback:"Rafael bate a mão no seu ombro. João fecha o caderno e não olha mais para você."}),h("d3-08-c","Dizer que o problema não é esperar, é esperar sem informação.","d3-09",{advance:12,effects:["d3:diagnostico"],changes:{stats:{leitura:1.5,comunicacao:1},relationships:{joao:2,caio:2,rafael:-1}},feedback:"Caio aponta para você. “Exato. Quem dá a informação? Quem escuta? Quem decide?” Ninguém responde."})]}),D({id:"d3-09",title:"A janta",location:"Cozinha de casa",time:"18:36",background:{kind:"cozinha",variant:"noite",accent:"#f7a072"},lines:[b("Sua mãe chega com o uniforme amassado e uma sacola de mercado que não é a sua. Ela vê a sacola de Davi na bancada e para."),p("mae","Comprou o sabão?"),b("Você pensa na resposta. A sacola tem arroz, leite e nenhum sabão."),p("mae","Tudo bem. Amanhã eu compro."),b("Ela não fala com raiva. É pior: fala como quem já contava com aquilo."),p("mae","Senta. Vamos comer."),G("Eu podia ter comprado. Podia ter faltado ao treino. Podia ter dito a verdade antes.")],choices:[h("d3-09-a","Contar a verdade sobre o dinheiro e o treino.","d3-10",{advance:52,effects:["d3:verdade"],changes:{relationships:{mae:3,caio:1},energy:2},feedback:"Ela ouve sem interromper. Depois diz: “Eu só queria que você me contasse antes. Não depois.”"}),h("d3-09-b","Mudar de assunto e perguntar do trabalho dela.","d3-10",{advance:50,effects:["d3:desviou"],changes:{relationships:{mae:1},energy:1},feedback:"Ela responde com frases curtas. O jantar termina antes da conversa."}),h("d3-09-c","Levantar e lavar a louça enquanto ela come.","d3-10",{advance:58,effects:["casa:ajudou"],changes:{relationships:{mae:2},energy:-3},feedback:"Você lava tudo devagar. Ela come em silêncio, mas quando termina, deixa o prato na pia e passa a mão no seu ombro."})]}),D({id:"d3-10",title:"Trinta segundos de call",location:"Quarto de Davi · noite",time:"21:28",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[b("Caio abre o canal e compartilha um cronômetro. Trinta segundos no relógio."),p("caio","Cada um vai dar um call de round. Não quero grito. Quero informação: onde, quantos, o que muda."),p("rafael","Isso é coisa de time profissional."),p("caio","É coisa de time que quer ganhar."),b("Rafael é o primeiro. Ele fala rápido, atropela as palavras e termina antes do tempo. João fala baixo e completo. Pedro usa metade do tempo para rir."),p("caio","Davi."),G("Trinta segundos. O que eu falo?")],choices:[h("d3-10-a","Dar um call simples: “dois no corredor, um recuando, espera meu contato”.","d3-11",{advance:10,effects:["d3:call_simples"],changes:{stats:{comunicacao:2,trabalhoEquipe:1},relationships:{caio:2,joao:1}},feedback:"Você termina em nove segundos. Caio assente. “Informação. É disso que eu estou falando.”"}),h("d3-10-b","Tentar dar o call completo, com rotação, economia e tempo.","d3-11",{advance:12,effects:["d3:call_longo"],changes:{stats:{leitura:1,comunicacao:.5},energy:-2},feedback:"Você fala por trinta e quatro segundos. Caio deixa terminar. “Informação demais também é barulho.”"}),h("d3-10-c","Passar a vez e pedir para ouvir os outros primeiro.","d3-11",{advance:8,effects:["d3:calou"],changes:{stats:{leitura:1},relationships:{caio:-1,rafael:-1}},feedback:"Caio espera. Depois chama o próximo. Você aprende alguma coisa ouvindo, mas não é a mesma coisa."})]}),D({id:"d3-11",title:"O que fica do dia",location:"Quarto de Davi · noite",time:"22:30",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[b("O caderno tem agora duas páginas de anotações. A letra piora no final, quando o sono começa a pesar."),b("“Mira não é tudo.” “Esperar sem informação é perder.” “O dinheiro é parte do jogo, mesmo quando ninguém fala disso.”"),b("No grupo, Caio manda um áudio curto. “Amanhã a gente fala do campeonato interescolar. Antes disso, quero saber quem vai estar inteiro.”"),G("Inteiro."),b("Você olha para o boné na cadeira e entende que a palavra tem mais de um significado.")]})],ending:{eyebrow:"Fim do dia 03",title:"O preço da rotina",text:"Treinar é fácil quando tudo cabe no dia. Difícil é quando a casa, o dinheiro e a escola também querem um pedaço do mesmo tempo.",notes:[{when:{flags:["match:scrim-estaleiro-01:win"]},text:"A defesa funcionou por alguns rounds. Caio anotou que o time venceu quando esperou com informação, não quando esperou por medo."},{when:{flags:["match:scrim-estaleiro-01:loss"]},text:"A defesa caiu. Mas o time terminou a scrim falando — e isso foi diferente do primeiro dia."},{when:{flags:["d3:faltou_treino"]},text:"Você faltou ao treino para resolver a casa. Caio não cobrou. O time sentiu sua falta nos calls."},{when:{flags:["d3:divida"]},text:"O sabão em pó continua faltando. Sua mãe não cobrou. A ausência ficou no armário."},{when:{flags:["d3:plagio"]},text:"Helena ainda não falou sobre o texto. Ela vai falar. Professores sempre falam."},{when:{flags:["d3:call_simples"]},text:"Seu primeiro call de round foi curto e útil. É pouco. É um começo."}],next:"day-04"}},mr={id:"day-04",number:4,title:"Aprender a jogar em equipe",tagline:"Cinco pessoas falando não são uma equipe. Cinco pessoas ouvindo, talvez.",summary:"Comunicação, conflito e o convite para um campeonato interescolar.",start:"d4-01",startTime:"07:28",endTime:"22:10",scenes:[D({id:"d4-01",title:"O cartaz no pátio",location:"Escola Estadual Vila Nova · pátio",time:"07:28",background:{kind:"escola",variant:"patio",accent:"#57c785"},lines:[b("O cartaz está preso com fita crepe no pilar do pátio. Letras grandes, um controle desenhado e a palavra “INTERESCOLAR” em amarelo."),b("Bia está ao lado dele, com uma caneta e uma prancheta. Não parece surpresa quando Davi se aproxima."),p("bia","Copa Interescolar de Jogos Eletrônicos. Cinco contra cinco. Precisa de professor responsável e inscrição até hoje às seis."),p("player","Hoje?"),p("bia","Eu ia te mandar mensagem."),b("O cartaz explica o resto: fase de grupos online, final na escola-sede, premiação simbólica. Nada de contrato. Nada de LOUD. Só a chance de jogar com nome, camisa e plateia."),G("É pequeno. Mas é real."),p("bia","Você tem time?")],choices:[h("d4-01-a","Dizer que sim e pedir para Bia ser a organizadora do time.","d4-02",{advance:5,effects:["torneio:compromisso"],changes:{stats:{trabalhoEquipe:1,comunicacao:1},relationships:{bia:3}},feedback:"Bia anota seu nome na prancha. “Organizadora, não. Eu vou jogar também. A gente precisa de cinco.”"}),h("d4-01-b","Dizer que precisa falar com o time antes de confirmar.","d4-02",{advance:4,effects:["torneio:consultar"],changes:{stats:{trabalhoEquipe:1.5},relationships:{bia:1}},feedback:"“Melhor assim”, ela diz. “Time que descobre no dia que está inscrito já começa perdendo.”"}),h("d4-01-c","Perguntar se eles têm chance real de competir.","d4-02",{advance:6,effects:["torneio:duvida"],changes:{stats:{leitura:1},relationships:{bia:-1}},feedback:"Bia dá de ombros. “Só tem chance quem se inscreve. O resto é conversa.”"})]}),D({id:"d4-02",title:"A assinatura",location:"Escola Estadual Vila Nova · coordenação",time:"09:12",background:{kind:"escola",variant:"corredor",accent:"#8b7cf6"},lines:[b("A coordenação cheira a café e a papel. Helena está sentada com uma pilha de provas e uma caneta vermelha."),p("helena","Se for sobre o trabalho de sexta, eu já disse que não recebo depois do prazo."),p("player","É sobre outra coisa."),b("Você coloca o cartaz na mesa. Ela lê inteiro antes de falar. É uma coisa que Helena faz com tudo."),p("helena","Cinco alunos, frequência regular, notas em dia. E eu preciso acompanhar os jogos."),p("player","A gente treina."),p("helena","Treinar para jogar e treinar para representar a escola são coisas diferentes."),b("Ela olha para a pilha de provas. Depois para você."),p("helena","Quem mais está nesse time?")],choices:[h("d4-02-a","Apresentar o time pelo nome e pedir a assinatura agora.","d4-03",{advance:12,effects:["torneio:helena","torneio:inscrito"],changes:{stats:{comunicacao:1.5},relationships:{helena:3}},feedback:"Você fala de Rafael, João, Pedro, Lucas e Bia. Helena assina no espaço indicado. “Notas em dia. Eu vou conferir.”"}),h("d4-02-b","Explicar o que o time aprendeu e pedir que ela pense até o fim do dia.","d4-03",{advance:10,effects:["torneio:helena","torneio:pendente"],changes:{stats:{leitura:1},relationships:{helena:2}},feedback:"Ela guarda o cartaz na gaveta. “Me traz a lista completa depois da aula. Se estiver tudo certo, eu assino.”"}),h("d4-02-c","Deixar Bia falar pelo time e apoiar de longe.","d4-03",{advance:14,effects:["torneio:helena","torneio:bia_falou"],changes:{stats:{trabalhoEquipe:.5},relationships:{bia:2,helena:1}},feedback:"Bia fala com uma segurança que você não sabia que ela tinha. Helena assente duas vezes. A assinatura fica para depois."})]}),D({id:"d4-03",title:"Cinco cadeiras",location:"Lan house Nova Era · sala de treino",time:"12:24",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[b("O time está completo pela primeira vez. Lucas chegou com uma mochila cheia de salgadinho e uma disposição estranha para jogar de sentinela."),p("lucas","Eu já vi vídeo. A sentinela não pode morrer primeiro."),p("rafael","A sentinela não pode morrer. Ponto."),p("joao","A gente tem dois duelistas para uma função."),b("A frase cai no meio da sala. Rafael olha para Davi."),p("rafael","Eu treino essa função desde antes de vocês saberem o que era setup."),p("pedro","E eu treino com os dois. Não dá para flashar dois duelistas ao mesmo tempo."),G("Se eu ceder agora, perco o lugar. Se eu brigar, perco o time.")],choices:[h("d4-03-a","Propor dividir: um duelista no ataque, outro na defesa, dependendo do mapa.","d4-04",{advance:15,effects:["torneio:dividiu_role"],changes:{stats:{trabalhoEquipe:2,comunicacao:1.5},relationships:{rafael:3,caio:1}},feedback:"Rafael demora a responder. “Funciona se a gente treinar os dois lados.” Caio escreve a ideia no quadro sem comentar."}),h("d4-03-b","Resolver no 1v1: quem ganhar fica com a função.","d4-04",{advance:18,effects:["torneio:disputou_role"],changes:{stats:{mira:1.5},relationships:{rafael:-1,lucas:1}},feedback:"O 1v1 dura quatro rounds. Você ganha dois, perde dois. Ninguém sai satisfeito, mas todos assistem."}),h("d4-03-c","Ceder a função principal e jogar como segundo duelista, focado em entrada.","d4-04",{advance:12,effects:["torneio:cedeu_role"],changes:{stats:{trabalhoEquipe:2.5,mira:.5},relationships:{rafael:4,caio:2,joao:1}},feedback:"Rafael não comemora. Só diz: “Valeu.” Caio espera ele sair e fala baixo: “Ceder não é desistir. Mas não vira hábito.”"})]}),D({id:"d4-04",title:"Informação não é barulho",location:"Lan house Nova Era · sala de treino",time:"14:06",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[b("Caio projeta uma gravação da scrim anterior. O vídeo não tem som. Em cima da tela, ele desenha um retângulo na cabeça de cada jogador."),p("caio","Isso aqui é o que vocês viram. Agora eu quero saber o que vocês disseram."),b("Ele dá play com áudio. A call é um amontoado de “lá”, “cuidado”, “ele tá ali”, “vai vai vai”."),p("caio","Nenhuma dessas frases diz onde, quantos ou o que fazer."),p("joao","Eu falei que tinha dois no corredor."),p("caio","Falou depois de morrer."),b("João não responde. Pedro segura o riso. Rafael olha para a tela."),p("caio","Escolham um exercício. A gente vai repetir até virar hábito.")],choices:[h("d4-04-a","Treinar calls curtos: onde, quantos, o que muda.","d4-05",{advance:38,effects:["d4:call_curto"],changes:{stats:{comunicacao:2,trabalhoEquipe:1.5},energy:-4,relationships:{caio:2,joao:1}},feedback:"Vocês repetem a mesma entrada até a call sair em quatro palavras. Na última, Caio não precisa corrigir ninguém."}),h("d4-04-b","Treinar ajuste no meio do round, quando o plano quebra.","d4-05",{advance:40,effects:["d4:ajuste"],changes:{stats:{leitura:2,comunicacao:1},energy:-5,relationships:{caio:1,rafael:1}},feedback:"Caio muda a posição dos adversários no meio do exercício. Vocês precisam reagir sem parar o jogo. É desconfortável. É o ponto."}),h("d4-04-c","Revisar a gravação e anotar os erros de posicionamento.","d4-05",{advance:42,effects:["d4:vod"],changes:{stats:{conhecimento:2,posicionamento:1},energy:-3},feedback:"O caderno enche de setas. Você entende uma coisa que não conseguia explicar: o time não estava perdendo o tiro. Estava perdendo o ângulo."})]}),D({id:"d4-05",title:"Scrim · Vale",location:"Servidor privado · Vale",time:"15:32",background:{kind:"lanhouse",variant:"tarde",accent:"#57c785"},lines:[b("Vale é um mapa de três caminhos e muita fumaça. Caio escolhe ataque e avisa que o time vai jogar como se o campeonato fosse amanhã."),p("caio","Cinco pessoas. Cinco calls. Se eu ouvir “ele tá ali” sem nome de lugar, a gente para e recomeça."),b("Rafael estala o pescoço. Lucas ajusta o fone. João já está olhando o mapa como se fosse uma prova."),G("Agora não é só minha mira. É o que eu falo e o que eu ouço.")],match:{id:"scrim-vale-01",title:"Scrim · Vale",map:"Vale",side:"Ataque",agent:"Vetor",target:5,difficulty:.56,intro:"A equipe está completa. A comunicação ainda é o ponto fraco.",fillerLines:{win:["A call sai limpa e o time entra junto pela primeira vez.","João fecha a fumaça e o Pedro encontra o espaço.","Lucas segura o flanco e avisa antes de morrer."],loss:["A call atrasa. O time entra em três tempos diferentes.","Rafael pede para entrar e ninguém confirma.","O flanco fica aberto e o outro time aparece por trás."]},rounds:[{id:"r1",filler:1,context:"Round 2 · o time precisa do meio para abrir os dois sites.",success:"Você chama a rotação, o João fecha a passagem e o time atravessa sem perder ninguém.",failure:"Você chama, mas metade do time já está no site. O meio fica vazio e o outro time toma o controle.",choices:[h("d4-05-a1","Chamar a rotação em voz alta e esperar confirmação de cada um.","d4-05",{stat:"comunicacao",quality:1,risk:"baixo",success:"Um por um confirma. O time inteiro se move junto. Parece simples. Nunca foi.",failure:"Lucas confirma atrasado. A rotação perde o timing e o meio fica pela metade.",gain:{stats:{comunicacao:1.5,trabalhoEquipe:1},relationships:{joao:1,lucas:1}}}),h("d4-05-a2","Entrar primeiro e pedir que o time confie no seu contato.","d4-05",{stat:"mira",quality:0,risk:"médio",success:"Você pega o primeiro contato. O time entra atrás e o meio abre.",failure:"Você morre antes de dar a informação. O time fica sem saber o que você viu.",gain:{stats:{mira:1},relationships:{rafael:1,caio:-.5}}}),h("d4-05-a3","Esperar o Pedro dar info antes de qualquer movimento.","d4-05",{stat:"leitura",quality:0,risk:"baixo",success:"Pedro encontra dois no meio. O time troca de rota antes de perder tempo.",failure:"Pedro demora. O outro time fecha o mapa e o ataque vira corrida.",gain:{stats:{leitura:1,comunicacao:.5}}})]},{id:"r2",filler:1,minigame:"leitura",context:"Round 4 · o bomb está plantado no site B, mas o time está espalhado. Restam 25 segundos.",success:"Você reúne o time pelo flanco, segura o ângulo e força o retake a acontecer no tempo certo.",failure:"Você tenta segurar sozinho. O time chega em pedaços e o bomb fica sem cobertura.",choices:[h("d4-05-b1","Chamar todo mundo para o mesmo flanco e entrar junto.","d4-05",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"O time se junta em cinco segundos. A entrada é feia, mas funciona.",failure:"Um jogador não escuta. A entrada perde o tempo e o bomb é desarmado.",gain:{stats:{trabalhoEquipe:1.5,comunicacao:1}}}),h("d4-05-b2","Ficar no bomb e pedir que os outros cortem a rotação.","d4-05",{stat:"posicionamento",quality:1,risk:"baixo",success:"Você segura o ângulo certo. O time corta a rotação e o bomb resiste.",failure:"Você escolhe o ângulo errado. O adversário entra por onde você não está olhando.",gain:{stats:{posicionamento:1.2,leitura:.5}}})]},{id:"r3",filler:0,context:"Último round · o time tem uma entrada ensaiada e um flanco que nunca testou.",success:"Você usa a entrada ensaiada para puxar a rotação e o flanco aparece livre. O round fecha.",failure:"A entrada ensaiada é lida. O flanco chega tarde. O outro time segura o site com dois jogadores.",choices:[h("d4-05-c1","Confiar na entrada ensaiada e usar o flanco como surpresa.","d4-05",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"A entrada puxa dois. O flanco entra limpo. O time inteiro grita junto.",failure:"A entrada não puxa ninguém. O flanco chega atrasado e o bomb fica no meio do caminho.",gain:{stats:{trabalhoEquipe:1.5,leitura:1},relationships:{rafael:1,lucas:1}}}),h("d4-05-c2","Mudar tudo na hora e entrar pelo caminho mais direto.","d4-05",{stat:"mira",quality:-1,risk:"alto",success:"A mudança pega o outro time no meio da rotação. Você abre o site com dois tiros.",failure:"O caminho direto está coberto. O time morre em fila e o campeonato fica para depois.",gain:{stats:{mira:1,comunicacao:-.5}}}),h("d4-05-c3","Pedir calma, gastar o tempo e forçar o erro deles.","d4-05",{stat:"leitura",quality:1,risk:"baixo",success:"O outro time se move primeiro. Vocês esperam, trocam e plantam no último segundo.",failure:"O tempo acaba antes do erro. O round termina sem tiro e sem plant.",gain:{stats:{leitura:1.5,posicionamento:.5}}})]}],next:"d4-06"}}),D({id:"d4-06",title:"A ligação",location:"Lan house Nova Era · corredor",time:"16:44",background:{kind:"lanhouse",variant:"tarde",accent:"#f7a072"},lines:[b("O telefone vibra no bolso. Sua mãe. Ela nunca liga no meio da tarde."),p("mae","Davi. A dona Cida passou mal e eu precisei cobrir o turno dela. Vou chegar depois das dez."),p("player","Tá."),p("mae","Tem um remédio na farmácia. A receita está na gaveta. Se você puder buscar antes das sete..."),b("A voz dela está cansada de um jeito que não aparece no rosto."),p("mae","Se não der, eu vejo depois. Não precisa largar o que você está fazendo."),b("No fundo do corredor, Caio chama o time para o próximo bloco. Rafael já está de pé."),G("Ela disse que não precisa. Ela sempre diz isso.")],choices:[h("d4-06-a","Sair na hora e buscar o remédio.","d4-07",{advance:40,effects:["familia:presente"],changes:{relationships:{mae:4,caio:-1,rafael:-1},energy:-4},feedback:"Caio entende. Rafael não esconde a irritação. Você pega o ônibus pensando no round que não vai jogar."}),h("d4-06-b","Terminar o bloco e sair vinte minutos depois.","d4-07",{advance:26,effects:["familia:depois"],changes:{relationships:{mae:1,caio:1},stats:{trabalhoEquipe:.5}},feedback:"Você avisa sua mãe que vai chegar um pouco depois. Ela responde “tudo bem” com um ponto final que parece maior que a frase."}),h("d4-06-c","Pedir para Lucas buscar o remédio e continuar treinando.","d4-07",{advance:18,effects:["familia:delegou"],changes:{relationships:{lucas:2,mae:-2},stats:{trabalhoEquipe:1},energy:-2},feedback:"Lucas pega o endereço e sai sem reclamar. Você fica. A culpa fica com você."})]}),D({id:"d4-07",title:"A janta das nove",location:"Cozinha de casa",time:"18:42",background:{kind:"cozinha",variant:"noite",accent:"#f7a072"},lines:[b("A casa está escura quando você chega, mas a luz da cozinha está acesa. Sua mãe chegou antes do que disse. O uniforme está na cadeira e ela está sentada com uma caneca."),p("mae","Conseguiu o remédio?"),p("player","Consegui."),p("mae","Obrigada."),b("Ela bebe um gole. O silêncio não é ruim, mas tem peso."),p("mae","Esse campeonato. É importante para você?"),G("É a primeira vez que ela pergunta.")],choices:[h("d4-07-a","Contar tudo: o time, o treino, o medo de não ser bom o suficiente.","d4-08",{advance:48,effects:["sonho:contou"],changes:{relationships:{mae:4},energy:2,stats:{comunicacao:1}},feedback:"Ela escuta até o fim. Depois pergunta quanto custa a inscrição. Você diz que é de graça. Ela ri — um riso curto, mas sincero."}),h("d4-07-b","Dizer que é só um campeonato da escola e mudar de assunto.","d4-08",{advance:36,effects:["sonho:desviou"],changes:{relationships:{mae:1},energy:1},feedback:"Ela aceita a mudança de assunto. “Tá bom. Só não deixa a escola de lado.” A conversa termina antes de começar."}),h("d4-07-c","Perguntar se ela já teve um sonho que precisou deixar de lado.","d4-08",{advance:52,effects:["sonho:conversou"],changes:{relationships:{mae:3},stats:{leitura:1},energy:2},feedback:"Ela pensa por um tempo. “Eu queria ser professora. Fiz magistério. A vida veio antes.” Você não sabe o que dizer. Ela também não espera."})]}),D({id:"d4-08",title:"A lista",location:"Quarto de Davi · noite",time:"21:06",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[b("No grupo, Bia manda a lista de inscrição com quatro nomes confirmados e um espaço em branco. O prazo termina às seis da manhã do sistema."),b("Caio manda uma mensagem separada: “Amanhã, dez da manhã, quero falar com você antes do treino. Não é sobre o campeonato.”"),G("Não é sobre o campeonato."),b("A frase fica aberta na tela. Você abre o caderno, fecha. Abre de novo.")],choices:[h("d4-08-a","Fechar a inscrição com Helena e confirmar os cinco nomes.","d4-09",{advance:34,effects:["torneio:inscrito"],changes:{stats:{trabalhoEquipe:1,comunicacao:1},relationships:{bia:2,helena:1},energy:-2},feedback:"Bia responde com uma sequência de mensagens. A última é só: “agora é real”.",requires:{notFlags:["torneio:inscrito"]}}),h("d4-08-b","Montar anotações de estratégia para o time.","d4-09",{advance:42,effects:["d4:estrategia"],changes:{stats:{conhecimento:2,leitura:1},energy:-4},feedback:"Você desenha Vale três vezes. No fim, a página parece um mapa de verdade."}),h("d4-08-c","Dormir cedo. Amanhã tem conversa com Caio.","d4-09",{advance:16,effects:["d4:dormiu"],changes:{energy:8},feedback:"Você deita sem rolar o feed. O quarto fica escuro. O sono vem mais rápido do que o normal."}),h("d4-08-d","Revisar a lista e avisar o time sobre o horário de amanhã.","d4-09",{advance:26,effects:["torneio:confirmado"],changes:{stats:{comunicacao:.5},relationships:{bia:1}},feedback:"A lista está completa. Você manda o horário para todos. Rafael responde com um “ok” que parece quase entusiasmo.",requires:{flags:["torneio:inscrito"]}})]}),D({id:"d4-09",title:"Véspera",location:"Quarto de Davi · noite",time:"22:10",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[b("Antes de dormir, Davi olha o grupo do time. Cinco nomes, um professor responsável, uma data. Pela primeira vez, o sonho tem uma planilha."),b("Na mesa, o boné. Na parede, o calendário com os dias circulados. O de amanhã está marcado com um círculo mais escuro, feito e refeito com a caneta."),G("Não é a LOUD."),G("Mas é a primeira vez que alguém vai assistir.")]})],ending:{eyebrow:"Fim do dia 04",title:"Um time com nome",text:"Davi ainda não sabe se é bom o suficiente. Mas agora existe um time, uma inscrição e uma responsabilidade que não cabe só na mira.",notes:[{when:{flags:["match:scrim-vale-01:win"]},text:"A scrim de Vale terminou em vitória. Caio anotou uma frase no quadro: “a call chegou antes do tiro”."},{when:{flags:["match:scrim-vale-01:loss"]},text:"A scrim de Vale terminou em derrota. O time discutiu, mas ninguém saiu da call. Caio considerou isso um avanço."},{when:{flags:["torneio:inscrito"]},text:"A inscrição está feita. O campeonato interescolar deixou de ser uma conversa e virou uma data."},{when:{flags:["torneio:pendente"]},text:"A inscrição ainda depende de uma assinatura. O prazo não desaparece porque você parou de olhar para ele."},{when:{flags:["familia:delegou"]},text:"Lucas buscou o remédio por você. Ele não cobrou. Sua mãe também não. As duas coisas ficaram no ar."},{when:{flags:["sonho:contou"]},text:"Sua mãe sabe do campeonato. Ela não prometeu estar lá. Mas perguntou o horário."},{when:{flags:["torneio:cedeu_role"]},text:"Você cedeu a função principal. Rafael assumiu. A equipe ficou mais forte. Você ainda precisa descobrir o que isso significa para você."}],next:"day-05"}},fr={id:"day-05",number:5,title:"Uma possibilidade real",tagline:"Ainda não é a LOUD. Mas é o primeiro lugar em que o sonho tem nome.",summary:"A equipe se conhece, as funções se chocam e a primeira sessão coletiva acontece.",start:"d5-01",startTime:"07:18",endTime:"21:00",scenes:[D({id:"d5-01",title:"A lista de manhã",location:"Escola Estadual Vila Nova · pátio",time:"07:18",background:{kind:"escola",variant:"patio",accent:"#f2b544"},lines:[b("O pátio ainda está vazio. Bia está sentada no banco com o celular na mão, atualizando uma tela que não muda."),p("bia","A lista fecha às oito. O sistema travou duas vezes."),b("Ela vira o celular para você. Cinco nomes. Um espaço ao lado do nome do professor responsável."),p("bia","Se a assinatura não estiver lá até as oito, a gente não entra."),G("Hoje é o dia."),b("No corredor, Helena passa com uma pasta debaixo do braço. O relógio acima da porta marca sete e dezenove.")],choices:[h("d5-01-a","Correr atrás da Helena e garantir a assinatura antes do sinal.","d5-02",{advance:16,effects:["torneio:inscrito"],changes:{stats:{comunicacao:1},relationships:{helena:2,bia:1},energy:-2},feedback:"Helena assina de pé, apoiando a pasta na parede. “Eu disse que ia conferir as notas. Conferi.”",requires:{notFlags:["torneio:inscrito"]}}),h("d5-01-b","Conferir a lista com Bia e avisar o time do horário.","d5-02",{advance:12,effects:["torneio:conferido"],changes:{stats:{trabalhoEquipe:1},relationships:{bia:2},energy:-1},feedback:"Você lê os cinco nomes em voz alta. Bia corrige a ordem. “Time titular primeiro. Você é titular.”"}),h("d5-01-c","Deixar a lista como está e guardar a energia para o treino.","d5-02",{advance:8,effects:["torneio:deixou"],changes:{energy:3},feedback:"Você fecha o celular. A lista continua aberta no sistema, esperando uma decisão que não é sua."}),h("d5-01-d","Agradecer Bia e assumir a organização dos horários do time.","d5-02",{advance:14,effects:["torneio:organizou"],changes:{stats:{trabalhoEquipe:1,comunicacao:.5},relationships:{bia:3}},feedback:"Bia passa a prancheta para você. “Então organiza. Eu já fiz a parte chata.”",requires:{flags:["torneio:inscrito"]}})]}),D({id:"d5-02",title:"A conversa das dez",location:"Praça da Vila Nova · banco perto da lan house",time:"10:04",background:{kind:"praca",variant:"manha",accent:"#57c785"},lines:[b("Caio está sentado no banco com dois cafés. Um é para ele. O outro ele empurra na direção de Davi sem perguntar."),p("caio","Você já ouviu falar do Observatório?"),p("player","Não."),p("caio","É um programa de base. Não é a LOUD. Não é contrato. É uma peneira que olha jogadores novos, principalmente de escola pública."),b("Ele deixa a frase respirar."),p("caio","Eu mandei seu nome. E o do Rafael. E o do João. Vocês três têm algo que não se ensina em duas semanas."),G("Ele mandou meu nome."),p("caio","Isso não significa que vocês vão passar. Significa que alguém vai olhar. O campeonato interescolar é uma das portas de entrada."),p("player","E se eu não estiver pronto?"),p("caio","Aí você vai descobrir na frente de todo mundo. É assim que funciona.")],choices:[h("d5-02-a","Perguntar exatamente o que falta no seu jogo.","d5-03",{advance:22,effects:["loud:humilde"],changes:{stats:{conhecimento:1.5,leitura:1},relationships:{caio:3}},feedback:"Caio lista três coisas sem pensar: consistência, comunicação e a mania de resolver tudo sozinho. “O resto a gente treina.”"}),h("d5-02-b","Dizer que está pronto e que não vai desperdiçar a chance.","d5-03",{advance:18,effects:["loud:pronto"],changes:{stats:{mira:.5,comunicacao:.5},relationships:{caio:1}},feedback:"Caio assente devagar. “Talvez. Prontidão não se declara. Se demonstra quando o round está 6 a 6.”"}),h("d5-02-c","Admitir que tem medo de decepcionar o time.","d5-03",{advance:20,effects:["loud:medo"],changes:{stats:{comunicacao:1},relationships:{caio:4,rafael:1}},feedback:"Caio bebe o café antes de responder. “Eu também tinha. A diferença é que eu escondia. Você acabou de fazer melhor do que eu.”"})]}),D({id:"d5-03",title:"A última scrim",location:"Lan house Nova Era · sala de treino",time:"13:24",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[b("O time está completo. Bia trouxe uma garrafa de água para cada um. Lucas está usando uma camisa que diz “sentinela não morre”."),p("caio","Última scrim antes do campeonato. Depois disso, a gente para de treinar e começa a competir."),p("rafael","Qual é o plano?"),p("caio","Essa é a pergunta certa. E a resposta é de vocês."),b("Ele se afasta do quadro. O giz fica na mesa. Cinco pares de olhos se viram para Davi."),G("Todo mundo espera que eu fale primeiro.")],choices:[h("d5-03-a","Propor um plano estruturado, com calls curtas e função definida para cada um.","d5-04",{advance:26,effects:["final:plano"],changes:{stats:{trabalhoEquipe:2,comunicacao:1.5},relationships:{caio:2,joao:1,lucas:1}},feedback:"Você desenha o plano no quadro. Caio corrige duas posições. João acrescenta uma linha. O time inteiro participa."}),h("d5-03-b","Propor um plano adaptável, que muda conforme o adversário responde.","d5-04",{advance:24,effects:["final:adaptavel"],changes:{stats:{leitura:2,comunicacao:1},relationships:{caio:2,rafael:2}},feedback:"Rafael gosta da ideia. “Se eles fecharem o meio, a gente muda na hora.” Caio avisa: “Mudar sem info é só correr.”"}),h("d5-03-c","Dar mais espaço para Rafael entrar primeiro e jogar em cima do contato dele.","d5-04",{advance:22,effects:["final:rafael"],changes:{stats:{trabalhoEquipe:1.5,mira:1},relationships:{rafael:4,caio:1}},feedback:"Rafael bate a mão na mesa. “Agora sim.” Você sente o peso de ter escolhido o time em vez do seu próprio destaque."})]}),D({id:"d5-04",title:"Scrim final · Costa",location:"Servidor privado · Costa",time:"14:02",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[b("A scrim começa com o time mais organizado do que nunca. As calls são curtas. As entradas têm nome. O adversário é mais forte do que o de terça."),p("caio","Essa é a última. Joga como se fosse a primeira vez que alguém está vendo."),b("Do outro lado, cinco jogadores com o dobro de horas. Do seu lado, quatro pessoas que aprenderam a confiar em você em cinco dias."),G("Não é sobre ser perfeito. É sobre não desaparecer.")],match:{id:"scrim-final-costa",title:"Scrim final · Costa",map:"Costa",side:"Ataque",agent:"Vetor",target:5,difficulty:.6,intro:"A scrim mais difícil até aqui. O time está pronto para competir — ou para descobrir o quanto falta.",fillerLines:{win:["A entrada sai como ensaiado. O time troca e planta sem perder o controle.","Lucas segura o flanco e a call chega antes do primeiro tiro.","João fecha o corredor e o outro time fica sem resposta."],loss:["O adversário lê a entrada e recua. O time entra num site vazio.","A call chega atrasada. O time se divide em três decisões diferentes.","O flanco abre e o outro time entra por trás sem ser visto."]},rounds:[{id:"r1",filler:1,context:"Round 2 · o bomb está plantado. O time tem vantagem numérica, mas o adversário está no seu melhor ângulo.",success:"Você segura a cruz com Rafael, força o primeiro tiro e o segundo jogador não tem como trocar.",failure:"Você abandona o cruz para buscar o tiro. O adversário mata um, recua e o bomb fica exposto.",choices:[h("d5-04-a1","Manter o cruz com Rafael e esperar o adversário entrar.","d5-04",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"O cruz funciona. Um atira, o outro cobre. O round termina sem susto.",failure:"Rafael avança sem avisar. O cruz abre e o adversário encontra o espaço.",gain:{stats:{trabalhoEquipe:1.5,posicionamento:1},relationships:{rafael:1}}}),h("d5-04-a2","Pedir que o time recue e jogue pelo tempo do bomb.","d5-04",{stat:"leitura",quality:1,risk:"baixo",success:"O tempo passa. O adversário é obrigado a entrar e encontra o time esperando.",failure:"O time recua demais. O adversário planta de novo e o tempo vira contra vocês.",gain:{stats:{leitura:1.5,comunicacao:.5}}}),h("d5-04-a3","Buscar o tiro sozinho para acabar logo com o round.","d5-04",{stat:"mira",quality:-1,risk:"alto",success:"O tiro entra. O round acaba antes do tempo e o time nem precisa rotacionar.",failure:"O tiro não entra. O adversário tem tempo, espaço e um bomb para desarmar.",gain:{stats:{mira:1}}})]},{id:"r2",filler:1,context:"Round 4 · o time tem vantagem, mas o dinheiro está curto para o próximo round.",success:"Você organiza a compra, mantém a economia e o time entra no round seguinte com equipamento completo.",failure:"Você força a compra. O time vence o round, mas entra no próximo sem condições.",choices:[h("d5-04-b1","Fazer a compra coletiva e guardar o que sobrar para o próximo round.","d5-04",{stat:"trabalhoEquipe",quality:1,risk:"baixo",success:"Todo mundo compra na mesma hora. A economia fica saudável e o time continua inteiro.",failure:"Um jogador compra antes. A economia quebra e o próximo round fica mais difícil.",gain:{stats:{trabalhoEquipe:1.2,leitura:.8},relationships:{joao:1}}}),h("d5-04-b2","Dividir o time em dois pressões para confundir a rotação.","d5-04",{stat:"leitura",quality:0,risk:"alto",success:"A pressão dividida funciona. O outro time manda reforços para o lado errado.",failure:"A divisão deixa os dois lados fracos. O outro time escolhe um e limpa a entrada.",gain:{stats:{leitura:1.2,posicionamento:.5}}})]},{id:"r3",filler:0,minigame:"habilidade",context:"Último round · a call precisa ser curta, clara e verdadeira.",success:"Você chama a jogada, o time confia e a execução acontece no tempo certo. O campeonato deixa de ser uma possibilidade.",failure:"A jogada é lida. O time tenta corrigir no meio do round, mas cada um corrige para um lado diferente.",choices:[h("d5-04-c1","Chamar a jogada ensaiada e confiar na execução do time.","d5-04",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"A jogada sai limpa. O time entra junto, troca junto e planta junto.",failure:"Um jogador não ouve. A execução quebra no primeiro contato e o round vira individual.",gain:{stats:{trabalhoEquipe:2,comunicacao:1.5},relationships:{caio:2,rafael:1,lucas:1}}}),h("d5-04-c2","Confiar na leitura do João e mudar o alvo no último segundo.","d5-04",{stat:"leitura",quality:1,risk:"alto",success:"João leu certo. O time muda de site e pega o adversário no meio da rotação.",failure:"A leitura estava errada. O time muda tarde e entra no site com o tempo acabando.",gain:{stats:{leitura:2,comunicacao:1},relationships:{joao:3}}}),h("d5-04-c3","Dar o round para a mira do Rafael e jogar em cima do contato dele.","d5-04",{stat:"mira",quality:0,risk:"alto",success:"Rafael abre dois ângulos. Você entra atrás e o time completa. Funciona.",failure:"Rafael erra o primeiro tiro. O time fica sem plano e o round escorre.",gain:{stats:{mira:1.5,trabalhoEquipe:.5},relationships:{rafael:2}}})]}],next:"d5-05"}}),D({id:"d5-05",title:"O que o placar não mostra",location:"Lan house Nova Era · sala de treino",time:"15:58",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[b("A última scrim termina e ninguém fecha o jogo imediatamente. O placar fica ali, mas a sala está olhando para outra coisa: Caio, de pé, com o caderno fechado."),p("caio","Vocês querem saber se estão prontos."),b("Ele espera. Rafael responde antes de todo mundo."),p("rafael","A gente jogou melhor hoje do que na primeira scrim."),p("caio","Sim. E perdeu rounds que não deveria. Isso também é parte."),p("joao","A gente tem cinco dias de treino."),p("caio","E dois meses de campeonato pela frente, se vocês continuarem."),b("A frase muda o peso da sala. Continuar. Ninguém tinha pensado no depois do campeonato."),p("caio","Davi. O que você quer fazer com isso?")],choices:[h("d5-05-a","Dizer que quer continuar, independente do resultado.","d5-06",{advance:18,effects:["final:compromisso"],changes:{stats:{trabalhoEquipe:1.5,comunicacao:1},relationships:{caio:3,rafael:1,joao:1,pedro:1,lucas:1},energy:-2},feedback:"Caio assente. “Então a gente marca o próximo treino. Com ou sem campeonato.”"}),h("d5-05-b","Pedir um tempo para pensar antes de prometer qualquer coisa.","d5-06",{advance:12,effects:["final:tempo"],changes:{stats:{leitura:1},relationships:{caio:1}},feedback:"“Justo”, ele diz. “Prometer sem pensar é pior do que não prometer.” Rafael olha para você, mas não comenta."}),h("d5-05-c","Agradecer ao time pelo que fizeram em cinco dias.","d5-06",{advance:15,effects:["final:time"],changes:{stats:{comunicacao:1.5},relationships:{caio:2,rafael:2,joao:2,pedro:2,lucas:2,bia:2}},feedback:"Pedro faz uma piada para disfarçar. Lucas bate no seu ombro. Rafael diz “a gente continua” como se fosse uma ameaça e uma promessa ao mesmo tempo."})]}),D({id:"d5-06",title:"A caminhada",location:"Rua da Vila Nova · fim de tarde",time:"19:22",background:{kind:"rua",variant:"noite",accent:"#f7a072"},lines:[b("O sol já caiu e as ruas estão naquele azul de fim de tarde. Davi volta a pé, com o boné na mão. O celular vibra no bolso."),p("mae","Já tá voltando?"),p("player","Tô chegando."),p("mae","Fiz macarrão. Tem bastante."),b("Ela não pergunta do campeonato. Talvez esteja esperando você falar."),b("No grupo do time, Bia mandou a tabela da fase de grupos. O primeiro jogo é sábado. Daqui a dois dias."),G("Sábado."),b("Você para no meio da calçada, olha a tela e sente o peso de uma data que existe de verdade.")],choices:[h("d5-06-a","Contar para sua mãe sobre o Observatório e o campeonato.","d5-07",{advance:24,effects:["final:contou"],changes:{relationships:{mae:4},energy:2},feedback:"Ela para de mexer a panela. “Observatório. Isso é grande?” Você diz que talvez. Ela diz: “Então sábado eu troco o turno.”"}),h("d5-06-b","Guardar a novidade para você até ter certeza.","d5-07",{advance:18,effects:["final:guardou"],changes:{energy:2,stats:{leitura:.5}},feedback:"Você guarda o celular. A casa cheira a macarrão. A notícia fica no bolso, dividindo espaço com as chaves."}),h("d5-06-c","Mandar mensagem para o Lucas e contar tudo primeiro.","d5-07",{advance:20,effects:["final:lucas"],changes:{relationships:{lucas:3},energy:1},feedback:"Lucas responde com sete áudios seguidos. O último é só ele gritando. Você ri no meio da rua."})]}),D({id:"d5-07",title:"A primeira página",location:"Quarto de Davi · noite",time:"21:00",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[b("O quarto está do mesmo jeito: a cadeira, o monitor, o calendário na parede. Só que agora existe uma mochila com o nome do time na etiqueta e uma tabela de jogos salva no celular."),b("Davi abre o caderno na primeira página, onde escreveu “o que eu ainda não sei?”. A resposta de cinco dias atrás não cabe mais."),b("Ele vira a página. No topo, escreve: “o que eu quero aprender agora?”."),p("mae","Davi. O macarrão tá na mesa."),p("player","Já vou."),b("O boné fica na cadeira. O computador desliga. Amanhã tem treino. Sábado tem jogo. Depois disso, ninguém sabe."),G("Ainda não é a LOUD."),G("Mas é o começo de uma história que agora tem testemunhas.")]})],ending:{eyebrow:"Fim do dia 05",title:"O primeiro passo tem testemunhas",text:"Cinco dias não fazem um jogador profissional. Fazem algo mais raro: um começo que outras pessoas viram e decidiram acompanhar.",notes:[{when:{flags:["match:scrim-final-costa:win"]},text:"A última scrim terminou em vitória. Não foi a mira que virou o jogo. Foi a call."},{when:{flags:["match:scrim-final-costa:loss"]},text:"A última scrim terminou em derrota. O time saiu da sala falando do próximo treino, não do placar."},{when:{flags:["torneio:inscrito"]},text:"A inscrição está confirmada. Sábado, o time joga com nome, camisa e alguém na plateia."},{when:{flags:["torneio:deixou"]},text:"A inscrição não foi confirmada. O time vai treinar mesmo assim. A porta continua ali, mas não para sempre."},{when:{flags:["loud:humilde"]},text:"Caio listou o que falta. Você ouviu sem discutir. Isso, no fim, foi o treino mais importante da semana."},{when:{flags:["final:contou"]},text:"Sua mãe sabe do Observatório. Ela não prometeu nada. Só disse que troca o turno no sábado."}],final:{heading:"MAIS HISTÓRIA A SER ADICIONADA",message:"Aguarde a atualização.",note:"O caminho de Davi até a LOUD continua depois do primeiro campeonato. Novos dias, novos treinos e novas escolhas serão adicionados em breve."}}},Va=[dr,ur,pr,mr,fr];function ia(a){return Va.find(e=>e.id===a)??null}function hr(a){return Va.find(e=>e.number===Number(a))??null}function qa(a,e){return a?a.scenes.find(o=>o.id===e)??null:null}let Ca=null,gr=0;function yr(a){return[...a.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(e=>e.offsetParent!==null||e===document.activeElement)}function Zo({title:a,eyebrow:e="",body:o="",actions:i=[],dismissible:t=!0,onClose:r=null,tone:s="default"}={}){Ca?.close({silent:!0});const c=document.getElementById("overlay-root"),d=document.activeElement,y=`${`modal-${++gr}`}-title`,u=document.createElement("div");u.className="modal-backdrop",u.dataset.modalBackdrop="";const L=i.map((M,P)=>`
      <button
        class="btn ${M.variant==="primary"?"btn--primary":M.variant==="danger"?"btn--danger":"btn--ghost"}"
        type="button"
        data-modal-action="${P}"
      >${M.icon?_(M.icon):""}${l(M.label)}</button>`).join("");u.innerHTML=`
    <div class="modal modal--${s}" role="dialog" aria-modal="true" aria-labelledby="${y}" tabindex="-1">
      <button class="modal__close" type="button" data-modal-close aria-label="Fechar">${_("close")}</button>
      ${e?`<p class="eyebrow">${l(e)}</p>`:""}
      <h2 id="${y}">${l(a)}</h2>
      <div class="modal__body">${o}</div>
      ${L?`<div class="modal__actions">${L}</div>`:""}
    </div>`,c.append(u),document.body.classList.add("has-modal");const v=u.querySelector(".modal"),k=u.querySelector("[data-modal-close]");let V=!1;function ae(){V||(V=!0,u.classList.remove("is-visible"),document.body.classList.remove("has-modal"),window.removeEventListener("keydown",se),window.setTimeout(()=>{u.remove(),d instanceof HTMLElement&&d.focus({preventScroll:!0})},200))}function Y({silent:M=!1}={}){V||(Ca?.element===u&&(Ca=null),ae(),M||r?.())}function se(M){if(M.key==="Escape"&&t){M.preventDefault(),Y();return}if(M.key!=="Tab")return;const P=yr(v);if(!P.length){M.preventDefault(),v.focus();return}const O=P[0],W=P.at(-1);M.shiftKey&&document.activeElement===O?(M.preventDefault(),W.focus()):!M.shiftKey&&document.activeElement===W&&(M.preventDefault(),O.focus())}return u.addEventListener("click",M=>{M.target===u&&t&&Y()}),k.addEventListener("click",()=>Y()),k.hidden=!t,u.querySelectorAll("[data-modal-action]").forEach(M=>{M.addEventListener("click",()=>{i[Number(M.dataset.modalAction)]?.onClick?.()!==!1&&Y()})}),window.addEventListener("keydown",se),Ca={element:u,close:Y},requestAnimationFrame(()=>{u.classList.add("is-visible"),(u.querySelector(".btn--primary")??k??v).focus({preventScroll:!0})}),{close:Y}}function Ea({index:a,href:e,action:o,title:i,description:t,iconName:r,muted:s=!1}){const c=e?"a":"button",d=e?`href="${e}"`:`type="button" data-action="${o}"`;return`
    <${c} class="menu-item ${s?"menu-item--muted":""}" ${d}>
      <span class="menu-item__index">${a}</span>
      <span class="menu-item__content">
        <span class="menu-item__title">${l(i)}</span>
        <span class="menu-item__description">${l(t)}</span>
      </span>
      <span class="menu-item__icon">${_(r)}</span>
    </${c}>`}function br(a){if(!a)return"Capítulo I · pronto para começar";if(a.endingComplete)return"Final concluído";if(a.endingId)return"Final em andamento";const e=Number(String(a.chapterId??"").split("-").pop())||1,o=["","I","II","III","IV","V","VI"][e]??e;return a.chapterComplete?`Fim do Capítulo ${o}`:`Capítulo ${o} em andamento`}function vr(a){if(!a)return"Dia 01 · pronto para começar";if(a.finished)return"Fim da versão atual";const e=Number(a.day)||1,i=hr(e)?.title??"em andamento";return`Dia ${String(e).padStart(2,"0")} · ${i}`}function Yt(){const a=ua(),e=a?xe(a.storyId):null,o=xt(),i=o?Ro():null,t=[];return a&&t.push({kind:"base",journey:a,run:e,updatedAt:e?.updatedAt??a.updatedAt??""}),o&&t.push({kind:"loud",journey:o,run:i,updatedAt:i?.updatedAt??o.updatedAt??""}),t.sort((r,s)=>String(s.updatedAt).localeCompare(String(r.updatedAt))),t[0]??null}function Kt(a){return a?.kind==="loud"?"#/loud":"#/journey"}function Wt(a){return a?.kind==="loud"?vr(a.run):br(a?.run)}async function xr(){const a=Yt(),e=!!a,o=e?`${a.journey.character.name} · ${Wt(a)}`:"Nenhuma jornada salva",i=document.createElement("main");i.className="screen screen--menu",i.dataset.screen="menu";const t=e?`
      <div class="resume-panel">
        <p class="eyebrow">Em andamento</p>
        <p class="resume-panel__story">${l(a.journey.storyTitle)}</p>
        <p class="resume-panel__name">${l(a.journey.character.name)}, ${a.journey.character.age} anos</p>
        <p class="resume-panel__stage">${l(Wt(a))}</p>
        <a class="text-link" href="${Kt(a)}">Retomar jornada ${_("arrowRight")}</a>
      </div>`:`
      <div class="resume-panel resume-panel--empty">
        <p class="eyebrow">Antes de começar</p>
        <p class="resume-panel__quote">“Nenhuma história começa no primeiro capítulo. Ela começa quando você decide vivê-la.”</p>
        <a class="text-link" href="#/stories">Descobrir histórias ${_("arrowRight")}</a>
      </div>`;return i.innerHTML=`
    ${ya({kind:"tunnel",idPrefix:"menu",seed:21,veil:"left",className:"scene--menu"})}

    <div class="menu__shell">
      ${Ie({backHref:"#/",backLabel:"Tela inicial",meta:"Menu principal"})}

      <div class="menu__layout">
        <section class="menu__main" aria-labelledby="menu-title">
          <p class="eyebrow reveal" style="--delay:60ms">
            <span class="eyebrow__line"></span>
            Sua história começa aqui
          </p>
          <h1 class="menu__title reveal" style="--delay:140ms" id="menu-title" tabindex="-1" data-autofocus>
            Quem você<br /><em>será?</em>
          </h1>
          <p class="menu__lead reveal" style="--delay:220ms">
            Escolha um mundo, construa uma identidade e descubra até onde suas decisões podem levar você.
          </p>

          <nav class="menu__nav" aria-label="Menu principal">
            ${Ea({index:"01",href:"#/stories",title:"Nova jornada",description:"Encontre a história que vai viver",iconName:"plus"})}
            ${Ea({index:"02",action:"continue",title:"Continuar",description:o,iconName:"bookmark",muted:!e})}
            ${Ea({index:"03",href:"#/stories",title:"Histórias",description:"Explore o catálogo de jornadas",iconName:"stories"})}
            ${Ea({index:"04",href:"#/settings",title:"Configurações",description:"Ajuste a experiência ao seu ritmo",iconName:"settings"})}
          </nav>
        </section>

        <aside class="menu__aside reveal" style="--delay:360ms" aria-label="Estado da jornada">
          ${t}
          <div class="menu__aside-foot">
            <span class="menu__aside-line"></span>
            <p>LIFE: YOUR STORY</p>
          </div>
        </aside>
      </div>
    </div>
  `,i.querySelector('[data-action="continue"]').addEventListener("click",()=>{const r=Yt();if(!r){Zo({title:"Nenhuma jornada encontrada",eyebrow:"Continuar",body:"<p>Você ainda não preparou um personagem. Comece uma nova jornada para que seu progresso apareça aqui.</p>",actions:[{label:"Explorar histórias",variant:"primary",icon:"stories",onClick:()=>{window.location.hash="#/stories"}},{label:"Agora não",variant:"ghost"}]});return}window.location.hash=Kt(r)}),{element:i,title:"Menu principal",cleanup(){}}}const $r="modulepreload",wr=function(a,e){return new URL(a,e).href},Xt={},ve=function(e,o,i){let t=Promise.resolve();if(o&&o.length>0){let m=function(y){return Promise.all(y.map(u=>Promise.resolve(u).then(L=>({status:"fulfilled",value:L}),L=>({status:"rejected",reason:L}))))};const s=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),d=c?.nonce||c?.getAttribute("nonce");t=m(o.map(y=>{if(y=wr(y,i),y in Xt)return;Xt[y]=!0;const u=y.endsWith(".css"),L=u?'[rel="stylesheet"]':"";if(i)for(let k=s.length-1;k>=0;k--){const V=s[k];if(V.href===y&&(!u||V.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${y}"]${L}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":$r,u||(v.as="script"),v.crossOrigin="",v.href=y,d&&v.setAttribute("nonce",d),document.head.appendChild(v),u)return new Promise((k,V)=>{v.addEventListener("load",k),v.addEventListener("error",()=>V(new Error(`Unable to preload CSS for ${y}`)))})}))}function r(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return t.then(s=>{for(const c of s||[])c.status==="rejected"&&r(c.reason);return e().catch(r)})},kr=Object.assign({"../data/stories/rumo-a-base/story.json":()=>ve(()=>import("./story-CHzmNvq0.js"),[],import.meta.url),"../data/stories/rumo-a-loud/story.json":()=>ve(()=>import("./story-BIiPpXjZ.js"),[],import.meta.url)}),Lr=["id","title","category","description","objective","duration","availability","cover","intro","origins","traits","ageRange"];let Aa=null;function _r(a){if(!a||typeof a!="object")throw new Error("Uma história foi carregada em formato inválido.");const e=Lr.filter(t=>{const r=a[t];return Array.isArray(r)?r.length===0:r==null||r===""});if(e.length)throw new Error(`A história "${a.id??"sem id"}" está incompleta: ${e.join(", ")}.`);if(!["available","coming-soon","locked"].includes(a.availability))throw new Error(`A história "${a.id}" tem um status de disponibilidade inválido.`);if(!Array.isArray(a.intro)||a.intro.some(t=>typeof t!="string"))throw new Error(`A história "${a.id}" precisa ter uma introdução em parágrafos.`);const{min:o,max:i}=a.ageRange;if(!Number.isInteger(o)||!Number.isInteger(i)||o<1||o>i)throw new Error(`A história "${a.id}" tem um intervalo de idade inválido.`);return a}async function Mr(){return(await Promise.all(Object.entries(kr).map(async([e,o])=>{try{const i=await o();return _r(i.default)}catch(i){return console.error(`Não foi possível carregar ${e}:`,i),null}}))).filter(Boolean).sort((e,o)=>(e.order??99)-(o.order??99))}async function Go(){return Aa||(Aa=Mr().catch(a=>{throw Aa=null,a})),Aa}async function Ha(a){return(await Go()).find(o=>o.id===a)??null}function Qa(a){let e=(Number(a)||1)>>>0;return()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function Fo(a,e,o,i="#d8ebf7"){const t=Qa(a);let r="";for(let s=0;s<e;s+=1){const c=Math.round(t()*1600),d=Math.round(t()*o),m=Math.round(1+t()*2);r+=`<circle cx="${c}" cy="${d}" r="${m}" fill="${i}" opacity="${(.18+t()*.5).toFixed(2)}"/>`}return r}function ea(a,e,o,{opacity:i=1,scale:t=1}={}){const r=Qa(o);let s=`<g opacity="${i}">`,c=-40;for(;c<1660;){const d=Math.round((50+r()*100)*t),m=Math.round((70+r()*180)*t);s+=`<rect x="${c}" y="${a-m}" width="${d}" height="${m}" fill="${e}"/>`;const y=Math.max(1,Math.floor(d/24));for(let u=0;u<y;u+=1)for(let L=0;L<Math.floor(m/28);L+=1)r()>.55&&(s+=`<rect x="${c+8+u*22}" y="${a-m+12+L*26}" width="8" height="10" fill="#f2b544" opacity="${(.2+r()*.5).toFixed(2)}"/>`);c+=d+Math.round(r()*18)}return`${s}</g>`}function aa(a,e,o,i,t,r=1){const s=Qa(a);let c="";for(let d=0;d<e;d+=1){const m=60+s()*1480,y=(.75+s()*.6)*r,u=d%3===0?t:i;c+=`
      <g transform="translate(${m.toFixed(0)} ${o}) scale(${y.toFixed(2)})" fill="${u}" opacity="${(.35+s()*.35).toFixed(2)}">
        <circle cx="0" cy="-58" r="12"/>
        <path d="M-14 -44 C-18 -22 -18 -6 -14 10 L14 10 C18 -6 18 -22 14 -44Z"/>
      </g>`}return c}function we(a,e,o,i=760){const t=Qa(a);let r="";for(let s=0;s<e;s+=1)r+=`<circle cx="${Math.round(t()*1600)}" cy="${Math.round(180+t()*i)}" r="${Math.round(1+t()*3)}" fill="${o}" opacity="${(.08+t()*.25).toFixed(2)}"/>`;return r}function $t(a){return a==="noite"?{top:"#04070d",mid:"#0a1725",low:"#183146",sun:"#d8ebf7",star:!0}:a==="tarde"?{top:"#3d4f7a",mid:"#c46a5a",low:"#f2b544",sun:"#ffe0a3",star:!1}:a==="manha"?{top:"#3b6f92",mid:"#7fb6d9",low:"#f7d9a0",sun:"#ffe7b0",star:!1}:{top:"#2c5f7d",mid:"#7fb6d9",low:"#d8ebf7",sun:"#ffe7b0",star:!1}}function Me(a,e,o,i=""){return`<svg class="loud-scene__svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="${a}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#04070d"/>
        <stop offset="0.55" stop-color="#0a1725"/>
        <stop offset="1" stop-color="#183146"/>
      </linearGradient>
      <radialGradient id="${a}-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${o}" stop-opacity="0.75"/>
        <stop offset="1" stop-color="${o}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${a}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0c1520"/>
        <stop offset="1" stop-color="#03070b"/>
      </linearGradient>
      <radialGradient id="${a}-vig" cx="50%" cy="48%" r="72%">
        <stop offset="0.5" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity="0.55"/>
      </radialGradient>
      <filter id="${a}-blur"><feGaussianBlur stdDeviation="18"/></filter>
      <filter id="${a}-soft"><feGaussianBlur stdDeviation="5"/></filter>
      ${i}
    </defs>
    <rect width="1600" height="900" fill="url(#${a}-sky)"/>
    ${e}
    <rect width="1600" height="900" fill="url(#${a}-vig)"/>
  </svg>`}function Bo({idPrefix:a,variant:e="manha",seed:o=7,accent:i="#19c2b8"}){const t=`${a}-q`,r=$t(e),s=e==="noite",c=e==="tarde"||e==="manha",d=`
    <g>
      <rect x="122" y="150" width="420" height="330" rx="6" fill="#06101a"/>
      <rect x="132" y="160" width="400" height="310" rx="3" fill="url(#${t}-sky)"/>
      ${r.star?Fo(o+3,36,300,"#d8ebf7"):""}
      <circle cx="${s?430:380}" cy="${s?220:250}" r="${s?30:44}" fill="${r.sun}" opacity="${s?.55:.85}"/>
      ${ea(430,s?"#02060a":"#1b3348",o+11,{scale:.7,opacity:.9})}
      <path d="M132 470 L132 160 L532 160 L532 470" fill="none" stroke="#0b1622" stroke-width="12"/>
      <path d="M332 160 L332 470 M132 315 L532 315" stroke="#0b1622" stroke-width="10"/>
      <rect x="120" y="144" width="424" height="16" rx="4" fill="#182838"/>
      <path d="M96 160 C88 260 100 360 112 470 L140 470 C126 360 122 260 130 160Z" fill="${s?"#0b1826":"#20364a"}" opacity="0.9"/>
    </g>`,m=`
    <g transform="translate(660 160) rotate(-2)">
      <rect width="170" height="220" rx="4" fill="#0c1a26" stroke="${i}" stroke-opacity="0.35"/>
      <path d="M18 178 L62 62 L106 178Z" fill="${i}" opacity="0.35"/>
      <circle cx="120" cy="70" r="22" fill="#f2b544" opacity="0.5"/>
      <path d="M18 196 L150 196" stroke="#d8ebf7" stroke-opacity="0.18" stroke-width="3"/>
    </g>`,y=`
    <g transform="translate(860 190) rotate(2)">
      <rect width="130" height="170" rx="4" fill="#0b1622" stroke="#d8ebf7" stroke-opacity="0.12"/>
      <g stroke="${i}" stroke-opacity="0.5" stroke-width="2">
        <path d="M20 40 L110 40 M20 60 L90 60 M20 80 L104 80 M20 100 L74 100"/>
      </g>
      <rect x="20" y="122" width="90" height="28" rx="3" fill="${i}" opacity="0.22"/>
    </g>`;return Me(t,`
    <rect width="1600" height="900" fill="${s?"#07111b":c?"#122131":"#0c1722"}"/>
    <rect x="0" y="620" width="1600" height="280" fill="#0a1119"/>
    <path d="M0 620 L1600 620" stroke="#1e3245" stroke-width="2"/>
    <g opacity="0.5" stroke="#183044" stroke-width="1">
      <path d="M0 700 L1600 700 M0 800 L1600 800"/>
      <path d="M180 620 L80 900 M420 620 L380 900 M1050 620 L1110 900 M1320 620 L1410 900"/>
    </g>
    ${d}
    ${m}
    ${y}

    <g>
      <rect x="1010" y="430" width="480" height="28" rx="4" fill="#1c2d3e"/>
      <rect x="1030" y="458" width="18" height="250" fill="#12202c"/>
      <rect x="1452" y="458" width="18" height="250" fill="#12202c"/>
      <rect x="1090" y="286" width="310" height="176" rx="8" fill="#050b12" stroke="${i}" stroke-opacity="0.3" stroke-width="2"/>
      <rect x="1104" y="300" width="282" height="148" rx="4" fill="#071722"/>
      <g opacity="${s?.95:.7}">
        <path d="M1130 420 L1180 352 L1230 400 L1280 330 L1340 404 L1362 380 L1362 430 L1130 430Z" fill="${i}" opacity="0.22"/>
        <circle cx="1204" cy="342" r="8" fill="${i}"/>
        <g stroke="${i}" stroke-width="2" opacity="0.65">
          <path d="M1140 326 L1236 326 M1140 344 L1210 344"/>
        </g>
      </g>
      <rect x="1224" y="462" width="42" height="22" fill="#0b141d"/>
      <rect x="1190" y="482" width="110" height="10" rx="4" fill="#162839"/>
      <rect x="1110" y="510" width="270" height="10" rx="4" fill="#0a1620" opacity="0.8"/>
      <ellipse cx="1245" cy="520" rx="180" ry="28" fill="${i}" opacity="${s?.16:.08}" filter="url(#${t}-soft)"/>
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
      <rect x="0" y="0" width="390" height="110" rx="10" fill="${s?"#132435":"#1b3145"}"/>
      <rect x="18" y="-40" width="354" height="70" rx="14" fill="#213d54"/>
      <rect x="24" y="-34" width="342" height="58" rx="10" fill="${s?"#0f2030":"#162b3d"}"/>
      <path d="M36 -6 C120 -18 260 -18 354 -6" stroke="${i}" stroke-width="3" opacity="0.4"/>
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
      <rect x="0" y="0" width="120" height="220" rx="8" fill="${s?"#0d1d2b":"#1b3145"}"/>
      <path d="M60 0 L60 120" stroke="#2c4a63" stroke-width="4"/>
      <circle cx="60" cy="130" r="22" fill="${i}" opacity="0.25"/>
      <path d="M16 190 C26 150 94 150 104 190Z" fill="#0b1622"/>
    </g>

    <g transform="translate(1280 560)">
      <rect x="0" y="0" width="24" height="260" rx="8" fill="#14222f"/>
      <path d="M-18 60 L42 60 L28 34 L-4 34Z" fill="#1b3145"/>
      <path d="M-8 160 L32 160 L24 130 L0 130Z" fill="#1b3145"/>
      <g transform="translate(-8 214)">
        <ellipse cx="20" cy="0" rx="50" ry="14" fill="${i}" opacity="0.2"/>
        <path d="M-10 -6 C-12 -30 8 -44 20 -44 C34 -44 52 -30 50 -6Z" fill="${i}" opacity="0.5"/>
        <path d="M-12 -6 L52 -6 L46 4 L-6 4Z" fill="${i}" opacity="0.3"/>
      </g>
    </g>

    <rect x="0" y="760" width="1600" height="140" fill="url(#${t}-floor)"/>
    <ellipse cx="1240" cy="770" rx="300" ry="60" fill="${i}" opacity="0.06" filter="url(#${t}-blur)"/>
    ${we(o,18,i,240)}
    `,i)}function qr({idPrefix:a,variant:e="manha",seed:o=7,accent:i="#f7a072"}){const t=`${a}-c`,r=e==="noite",s=e==="manha"?"#ffe0a3":e==="tarde"?"#ffb26b":"#8fb6d9";return Me(t,`
    <rect width="1600" height="900" fill="${r?"#141b24":"#223240"}"/>
    <rect x="0" y="0" width="1600" height="520" fill="${r?"#111820":"#2a3c4c"}"/>
    <path d="M0 520 L1600 520" stroke="#0c141c" stroke-width="8"/>
    <rect x="0" y="520" width="1600" height="380" fill="#1b2732"/>
    <g stroke="#2e4558" stroke-width="2" opacity="0.5">
      <path d="M0 620 L1600 620 M0 720 L1600 720 M0 820 L1600 820"/>
      <path d="M260 520 L200 900 M700 520 L660 900 M1080 520 L1120 900 M1440 520 L1500 900"/>
    </g>

    <g>
      <rect x="80" y="120" width="360" height="230" rx="6" fill="#0b141d" stroke="#345065" stroke-width="6"/>
      <rect x="94" y="134" width="332" height="202" fill="url(#${t}-sky)"/>
      <circle cx="330" cy="200" r="38" fill="${s}" opacity="0.8"/>
      ${ea(380,r?"#02060a":"#2b4558",o+6,{scale:.6})}
      <path d="M260 134 L260 336 M94 236 L426 236" stroke="#20384a" stroke-width="8"/>
      <path d="M250 270 C210 300 190 360 196 430 L330 430 C330 360 310 300 270 270Z" fill="${r?"#20344a":"#f2b544"}" opacity="0.28"/>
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
      <rect x="14" y="74" width="302" height="52" rx="6" fill="${r?"#0a141d":"#162839"}"/>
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
      <ellipse cx="70" cy="150" rx="42" ry="8" fill="${i}" opacity="0.18"/>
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
      <ellipse cx="0" cy="180" rx="90" ry="24" fill="${i}" opacity="0.12" filter="url(#${t}-soft)"/>
      <rect x="-44" y="150" width="88" height="18" rx="8" fill="${s}" opacity="0.5"/>
    </g>

    <ellipse cx="800" cy="600" rx="700" ry="300" fill="${i}" opacity="${r?.06:.09}" filter="url(#${t}-blur)"/>
    ${we(o+2,16,i,300)}
    `,i)}function Cr({idPrefix:a,variant:e="manha",seed:o=7,accent:i="#57c785"}){const t=`${a}-r`,r=$t(e),s=e==="noite";return Me(t,`
    <rect width="1600" height="900" fill="url(#${t}-sky)"/>
    <g>
      <rect x="0" y="170" width="1600" height="360" fill="url(#${t}-sky)"/>
      ${r.star?Fo(o,60,360):""}
      <circle cx="1260" cy="190" r="${s?34:50}" fill="${r.sun}" opacity="${s?.5:.8}"/>
      ${ea(470,s?"#040a11":"#203b4e",o+5,{scale:1.2})}
    </g>

    <g>
      <rect x="0" y="470" width="1600" height="430" fill="#0d1722"/>
      <path d="M0 470 L1600 470" stroke="#23384a" stroke-width="4"/>
      <path d="M0 520 L1600 520" stroke="#2c4a5e" stroke-width="3" opacity="0.5"/>
      <rect x="0" y="690" width="1600" height="210" fill="#0a121b"/>
      <path d="M0 720 L1600 720 M0 820 L1600 820" stroke="#21384a" stroke-width="2" opacity="0.4"/>
    </g>

    <g>
      <rect x="90" y="330" width="360" height="260" fill="${s?"#101d29":"#244052"}"/>
      <path d="M70 330 L270 250 L470 330Z" fill="#182c3c"/>
      <g fill="${s?"#0a141d":"#31536a"}">
        <rect x="130" y="370" width="70" height="90" rx="3"/>
        <rect x="230" y="370" width="70" height="90" rx="3"/>
        <rect x="330" y="370" width="80" height="90" rx="3"/>
      </g>
      <g fill="${s?"#f2b544":"#1a2c3a"}" opacity="${s?.55:.7}">
        <rect x="142" y="382" width="46" height="56"/>
        <rect x="242" y="382" width="46" height="56"/>
        <rect x="342" y="382" width="56" height="56"/>
      </g>
      <rect x="250" y="480" width="46" height="110" fill="#1a2c3a"/>
      <path d="M90 590 L450 590" stroke="#2c4a5e" stroke-width="6"/>
    </g>

    <g>
      <rect x="570" y="300" width="300" height="290" fill="${s?"#0f1c28":"#294a5e"}"/>
      <path d="M550 300 L720 220 L890 300Z" fill="#172b3a"/>
      <rect x="610" y="350" width="80" height="80" fill="${s?"#f2b544":"#1a2c3a"}" opacity="${s?.4:.6}"/>
      <rect x="730" y="350" width="80" height="80" fill="#1a2c3a"/>
      <rect x="610" y="480" width="60" height="110" fill="#1a2c3a"/>
      <rect x="770" y="470" width="60" height="120" fill="#1a2c3a"/>
    </g>

    <g>
      <rect x="1000" y="360" width="420" height="230" fill="${s?"#111d29":"#254458"}"/>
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
      <circle cx="1492" cy="280" r="34" fill="${i}" opacity="0.25" filter="url(#${t}-soft)"/>
      <circle cx="1492" cy="280" r="14" fill="${i}" opacity="0.6"/>
    </g>

    <g transform="translate(520 470)">
      <rect width="20" height="220" fill="#16303f"/>
      <rect x="-58" y="190" width="136" height="30" rx="4" fill="#0d1a24"/>
      <rect x="-52" y="0" width="108" height="70" rx="8" fill="${i}" opacity="0.55"/>
      <path d="M-36 22 L36 22 M-36 44 L18 44" stroke="#04101a" stroke-width="6"/>
      <circle cx="10" cy="150" r="22" fill="${i}" opacity="0.16" filter="url(#${t}-soft)"/>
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

    ${aa(o+5,9,680,"#050b11",i,.9)}
    <ellipse cx="820" cy="700" rx="760" ry="150" fill="${i}" opacity="0.04" filter="url(#${t}-blur)"/>
    ${we(o+9,20,s?"#f2b544":"#d8ebf7",260)}
    `,i)}function Er({idPrefix:a,variant:e="manha",seed:o=7,accent:i="#57c785"}){const t=`${a}-o`;return Me(t,`
    <rect width="1600" height="900" fill="#16222d"/>
    <path d="M0 0 L1600 0 L1320 900 L280 900Z" fill="#1d2d3a"/>
    <path d="M180 80 L1420 80 L1180 760 L420 760Z" fill="#101b25"/>

    <g>
      <path d="M240 120 L560 120 L500 360 L300 360Z" fill="url(#${t}-sky)"/>
      <path d="M620 120 L940 120 L880 360 L680 360Z" fill="url(#${t}-sky)"/>
      <path d="M990 120 L1300 120 L1240 360 L1050 360Z" fill="url(#${t}-sky)"/>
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
      <path d="M64 200 L316 200" stroke="${i}" stroke-width="3" opacity="0.4"/>
    </g>

    <g transform="translate(1160 330)">
      <rect width="380" height="60" rx="18" fill="#243a4c"/>
      <rect x="20" y="20" width="340" height="20" rx="8" fill="#0d1924"/>
      <path d="M30 100 C30 68 130 60 190 60 C250 60 350 68 350 100 L350 250 C350 280 30 280 30 250Z" fill="#2a4356"/>
      <path d="M64 110 C64 82 156 76 190 76 C224 76 316 82 316 110 L316 200 C316 222 64 222 64 200Z" fill="#162636"/>
      <path d="M64 200 L316 200" stroke="${i}" stroke-width="3" opacity="0.4"/>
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
      <ellipse cx="800" cy="800" rx="360" ry="60" fill="${i}" opacity="0.06" filter="url(#${t}-blur)"/>
    </g>

    <g transform="translate(740 40)">
      <rect width="120" height="20" rx="8" fill="#2c4a5e"/>
      <rect x="18" y="20" width="84" height="8" rx="4" fill="${i}" opacity="0.5"/>
      <ellipse cx="60" cy="40" rx="70" ry="20" fill="${i}" opacity="0.08" filter="url(#${t}-soft)"/>
    </g>

    ${aa(o+4,5,640,"#050b11",i,.7)}
    ${we(o+7,14,i,240)}
    `,i)}function Ar(a,e,o){return`
    <rect width="1600" height="900" fill="#1a2937"/>
    <path d="M0 0 L1600 0 L1600 620 L0 620Z" fill="#22384a"/>
    <rect x="0" y="250" width="1600" height="180" fill="#1f3a50"/>
    <rect x="0" y="430" width="1600" height="190" fill="#2d4b60"/>
    <path d="M0 620 L1600 620" stroke="#0c151e" stroke-width="6"/>
    <rect x="0" y="620" width="1600" height="280" fill="#0d1924"/>

    <g>
      <rect x="60" y="120" width="1500" height="26" fill="#142433"/>
      ${Array.from({length:10}).map((i,t)=>`
        <g transform="translate(${80+t*150} 146)">
          <rect width="120" height="230" rx="4" fill="#1c3346" stroke="#35556c" stroke-width="2"/>
          <rect x="14" y="18" width="92" height="18" rx="4" fill="#0e1b26"/>
          <circle cx="60" cy="70" r="10" fill="#0e1b26"/>
          <path d="M30 120 L90 120 M30 150 L90 150 M30 180 L72 180" stroke="#7f9ab0" stroke-width="2" opacity="0.25"/>
        </g>`).join("")}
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
      <rect x="0" y="0" width="1600" height="900" fill="url(#${a}-vig)"/>
      <path d="M0 340 L1600 340" stroke="#7fb6d9" stroke-width="3" opacity="0.12"/>
    </g>

    ${aa(e+3,7,640,"#06101a",o,1)}
    ${we(e+8,16,"#d8ebf7",300)}
  `}function Sr(a,e,o){return`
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
      <rect x="1054" y="124" width="392" height="272" fill="url(#${a}-sky)"/>
      <circle cx="1250" cy="190" r="34" fill="#ffe0a3" opacity="0.8"/>
      ${ea(396,"#233d50",e+4,{scale:.7})}
      <path d="M1250 124 L1250 396 M1054 260 L1446 260" stroke="#20384a" stroke-width="6"/>
    </g>

    <g>
      ${Array.from({length:4}).map((i,t)=>`
        <g transform="translate(${140+t*20} ${560+t*70})">
          ${Array.from({length:3}).map((r,s)=>`
            <g transform="translate(${s*260} 0) scale(${1-t*.05})">
              <rect width="180" height="18" rx="4" fill="#2f4a5e"/>
              <rect x="14" y="18" width="12" height="90" fill="#1a2c3a"/>
              <rect x="154" y="18" width="12" height="90" fill="#1a2c3a"/>
              <rect x="10" y="18" width="160" height="8" fill="#0e1a25"/>
            </g>`).join("")}
        </g>`).join("")}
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

    ${aa(e+6,6,700,"#07121c",o,.85)}
    ${we(e+9,14,"#d8ebf7",260)}
  `}function Or(a,e,o){return`
    <rect width="1600" height="900" fill="url(#${a}-sky)"/>
    <circle cx="1280" cy="170" r="54" fill="#ffe0a3" opacity="0.8"/>
    ${ea(430,"#294a5e",e+3,{scale:1.1})}

    <rect x="0" y="430" width="1600" height="470" fill="#1d3040"/>
    <path d="M0 430 L1600 430" stroke="#2c4a5e" stroke-width="4"/>

    <g>
      <rect x="120" y="190" width="1360" height="260" fill="#22384a"/>
      <path d="M100 190 L1600 190 L1600 214 L120 214Z" fill="#2d4b60"/>
      <g fill="#0f1d29">
        ${Array.from({length:8}).map((i,t)=>`<rect x="${160+t*160}" y="250" width="90" height="120" rx="3"/>`).join("")}
      </g>
      <g fill="#f2b544" opacity="0.25">
        ${Array.from({length:5}).map((i,t)=>`<rect x="${190+t*230}" y="270" width="40" height="60"/>`).join("")}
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
      <circle cx="108" cy="180" r="18" fill="${o}" opacity="0.7"/>
    </g>

    ${aa(e+7,12,700,"#07121c",o,.9)}
    ${we(e+2,18,"#ffe7b0",260)}
  `}function Ir({idPrefix:a,variant:e="corredor",seed:o=7,accent:i="#6ea8ff"}){const t=`${a}-e`,r=e==="sala"?Sr(t,o,i):e==="patio"?Or(t,o,i):Ar(t,o,i);return Me(t,r,i)}function jr({idPrefix:a,variant:e="tarde",seed:o=7,accent:i="#19c2b8"}){const t=`${a}-l`;return Me(t,`
    <rect width="1600" height="900" fill="#07111a"/>
    <rect x="0" y="0" width="1600" height="560" fill="#0b1822"/>
    <rect x="0" y="560" width="1600" height="340" fill="#050b11"/>

    <g stroke="#163244" stroke-width="2" opacity="0.6">
      <path d="M0 640 L1600 640 M0 740 L1600 740 M0 840 L1600 840"/>
      <path d="M200 560 L120 900 M600 560 L560 900 M1000 560 L1040 900 M1400 560 L1480 900"/>
    </g>

    <g>
      <rect x="80" y="80" width="1440" height="30" rx="10" fill="#102434"/>
      <g stroke="${i}" stroke-width="4" opacity="0.6" stroke-linecap="round">
        <path d="M110 95 L220 95 M260 95 L340 95 M380 95 L500 95"/>
      </g>
      <rect x="110" y="120" width="360" height="120" rx="8" fill="#0a1722" stroke="${i}" stroke-opacity="0.3"/>
      <text x="130" y="176" fill="${i}" font-family="Manrope, sans-serif" font-size="34" font-weight="800" letter-spacing="8">NOVA ERA</text>
      <text x="132" y="206" fill="#7f9ab0" font-family="Manrope, sans-serif" font-size="13" letter-spacing="4">TREINO · COMPETIÇÃO · CAFÉ</text>
    </g>

    <g>
      ${Array.from({length:3}).map((r,s)=>`
        <g transform="translate(0 ${250+s*190}) scale(${1-s*.16})" transform-origin="800 0">
          ${Array.from({length:4}).map((c,d)=>`
            <g transform="translate(${150+d*340} 0)">
              <rect width="250" height="18" rx="4" fill="#20384a"/>
              <rect x="10" y="18" width="230" height="10" fill="#0d1c28"/>
              <rect x="34" y="-118" width="182" height="118" rx="8" fill="#040a10" stroke="#2c4a5e" stroke-width="2"/>
              <rect x="44" y="-108" width="162" height="96" rx="4" fill="#0a2230"/>
              <g stroke="${i}" stroke-width="2" opacity="${.25+s*.1}">
                <path d="M58 -92 L120 -92 M58 -76 L150 -76 M58 -60 L100 -60"/>
                <circle cx="176" cy="-70" r="12" fill="${i}" opacity="0.3" stroke="none"/>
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
              <ellipse cx="124" cy="-122" rx="110" ry="26" fill="${i}" opacity="0.1" filter="url(#${t}-soft)"/>
            </g>`).join("")}
        </g>`).join("")}
    </g>

    <g>
      <rect x="1320" y="180" width="200" height="120" rx="6" fill="#0a1722" stroke="#2c4a5e"/>
      <path d="M1340 220 L1500 220 M1340 250 L1460 250 M1340 280 L1490 280" stroke="${i}" stroke-width="4" opacity="0.35"/>
      <rect x="1320" y="330" width="200" height="70" rx="6" fill="#0a1722" stroke="#2c4a5e"/>
      <g fill="${i}" opacity="0.35">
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
      <text x="82" y="770" fill="${i}" font-family="Manrope, sans-serif" font-size="12" letter-spacing="3">ÁGUA</text>
    </g>

    <ellipse cx="800" cy="520" rx="700" ry="240" fill="${i}" opacity="0.06" filter="url(#${t}-blur)"/>
    <ellipse cx="800" cy="760" rx="620" ry="90" fill="${i}" opacity="0.05" filter="url(#${t}-blur)"/>
    ${we(o+6,22,i,380)}
    `,i)}function Nr({idPrefix:a,variant:e="noite",seed:o=7,accent:i="#8b7cf6"}){const t=`${a}-d`;return Me(t,`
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
      <g fill="${i}" opacity="0.25">
        <rect x="268" y="250" width="160" height="8" rx="4"/>
        <rect x="268" y="272" width="110" height="8" rx="4"/>
      </g>
      <g>
        <rect x="530" y="120" width="520" height="54" rx="10" fill="#0e1d2b"/>
        <circle cx="558" cy="147" r="16" fill="${i}" opacity="0.4"/>
        <rect x="584" y="132" width="180" height="10" rx="5" fill="#7f9ab0" opacity="0.4"/>
        <rect x="584" y="150" width="300" height="8" rx="4" fill="#7f9ab0" opacity="0.2"/>
        <rect x="530" y="200" width="360" height="48" rx="10" fill="${i}" opacity="0.14"/>
        <rect x="556" y="216" width="250" height="8" rx="4" fill="${i}" opacity="0.5"/>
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
        <g stroke="${i}" stroke-width="2" opacity="0.4">
          <circle cx="1128" cy="150" r="7"/>
          <circle cx="1128" cy="192" r="7"/>
        </g>
      </g>
      <rect x="500" y="520" width="620" height="10" rx="5" fill="#20384a"/>
    </g>

    <g>
      <rect x="150" y="600" width="1300" height="26" rx="8" fill="#0e1a24"/>
      <g>
        ${Array.from({length:13}).map((r,s)=>`
          <g transform="translate(${180+s*96} 626)">
            <rect width="80" height="54" rx="6" fill="#0a141d" stroke="#20384a" stroke-width="2"/>
            <g fill="#7f9ab0" opacity="0.25">
              <rect x="10" y="12" width="14" height="14" rx="2"/>
              <rect x="30" y="12" width="14" height="14" rx="2"/>
              <rect x="50" y="12" width="14" height="14" rx="2"/>
              <rect x="10" y="32" width="54" height="8" rx="4"/>
            </g>
          </g>`).join("")}
      </g>
      <rect x="1460" y="626" width="60" height="54" rx="8" fill="#0a141d" stroke="${i}" stroke-opacity="0.3"/>
      <circle cx="1490" cy="653" r="12" fill="${i}" opacity="0.4"/>
    </g>

    <g transform="translate(250 610)">
      <rect x="0" y="10" width="70" height="26" rx="10" fill="#0e1a24"/>
      <path d="M20 10 C20 -10 50 -10 50 10" fill="none" stroke="#2c4a5e" stroke-width="6"/>
      <rect x="14" y="30" width="42" height="8" rx="4" fill="${i}" opacity="0.3"/>
    </g>

    <g>
      <rect x="1260" y="120" width="34" height="480" fill="#0a141d"/>
      <path d="M1260 120 L1260 600" stroke="${i}" stroke-width="6" opacity="0.35"/>
      <rect x="1240" y="90" width="74" height="20" rx="8" fill="#0e1a24"/>
    </g>

    <g transform="translate(1180 600)">
      <ellipse cx="40" cy="20" rx="60" ry="12" fill="#0a141d"/>
      <rect x="4" y="-76" width="72" height="96" rx="14" fill="#1a2c3a"/>
      <rect x="16" y="-64" width="48" height="58" rx="8" fill="${i}" opacity="0.22"/>
      <path d="M40 -76 L40 -92" stroke="#2c4a5e" stroke-width="4"/>
      <circle cx="40" cy="-96" r="8" fill="${i}" opacity="0.4"/>
    </g>

    <ellipse cx="800" cy="540" rx="720" ry="260" fill="${i}" opacity="0.05" filter="url(#${t}-blur)"/>
    ${we(o+5,18,i,300)}
    `,i)}function Dr({idPrefix:a,variant:e="manha",seed:o=7,accent:i="#57c785"}){const t=`${a}-p`,r=$t(e);return Me(t,`
    <rect width="1600" height="900" fill="url(#${t}-sky)"/>
    <circle cx="1200" cy="170" r="52" fill="${r.sun}" opacity="0.8"/>
    ${ea(420,"#294a5e",o+4,{scale:1,opacity:.9})}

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
      <circle cx="569" cy="392" r="28" fill="${i}" opacity="0.2" filter="url(#${t}-soft)"/>
      <circle cx="569" cy="392" r="12" fill="${i}" opacity="0.55"/>
      <rect x="1010" y="440" width="18" height="210" fill="#12212e"/>
      <rect x="980" y="430" width="80" height="16" rx="6" fill="#1c3244"/>
      <circle cx="1019" cy="412" r="28" fill="${i}" opacity="0.2" filter="url(#${t}-soft)"/>
      <circle cx="1019" cy="412" r="12" fill="${i}" opacity="0.55"/>
    </g>

    <g transform="translate(680 250)">
      <rect width="240" height="130" rx="8" fill="#0f1d29" stroke="#2c4a5e"/>
      <rect x="14" y="14" width="212" height="102" rx="4" fill="${i}" opacity="0.18"/>
      <path d="M34 50 L100 50 M34 74 L140 74 M34 98 L86 98" stroke="${i}" stroke-width="5" opacity="0.5"/>
    </g>

    ${aa(o+8,8,640,"#07121c",i,.85)}
    ${we(o+3,24,"#ffe7b0",320)}
    `,i)}function Tr({idPrefix:a,variant:e="day",seed:o=7,accent:i="#19c2b8"}){const t=`${a}-a`;return Me(t,`
    <rect width="1600" height="900" fill="#03080d"/>
    <rect x="0" y="0" width="1600" height="620" fill="#06121b"/>
    <rect x="0" y="620" width="1600" height="280" fill="#020609"/>

    <g opacity="0.5">
      ${Array.from({length:9}).map((r,s)=>`
        <path d="M${800+s*20} 0 L${300+s*120} 620" stroke="${i}" stroke-width="2" opacity="0.18"/>`).join("")}
    </g>

    <g>
      <rect x="260" y="90" width="1080" height="430" rx="12" fill="#02070b" stroke="${i}" stroke-opacity="0.4" stroke-width="4"/>
      <rect x="286" y="116" width="1028" height="378" rx="6" fill="#071822"/>
      <g opacity="0.85">
        <circle cx="800" cy="300" r="120" fill="none" stroke="${i}" stroke-width="3" opacity="0.35"/>
        <circle cx="800" cy="300" r="80" fill="none" stroke="${i}" stroke-width="2" opacity="0.25"/>
        <path d="M680 300 L740 240 L800 300 L860 240 L920 300" fill="none" stroke="${i}" stroke-width="7" opacity="0.65"/>
        <path d="M680 300 L740 360 L800 300 L860 360 L920 300" fill="none" stroke="${i}" stroke-width="7" opacity="0.35"/>
        <text x="800" y="480" fill="${i}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="22" letter-spacing="12" opacity="0.6">O PRÓXIMO PASSO</text>
      </g>
      <ellipse cx="800" cy="300" rx="460" ry="180" fill="${i}" opacity="0.06" filter="url(#${t}-blur)"/>
    </g>

    <g>
      <path d="M220 620 L520 520 L1080 520 L1380 620Z" fill="#071822"/>
      <path d="M320 620 L560 560 L1040 560 L1280 620Z" fill="#0a2130"/>
      <path d="M400 620 L600 588 L1000 588 L1200 620Z" fill="${i}" opacity="0.12"/>
      <g stroke="${i}" stroke-width="3" opacity="0.4">
        <path d="M440 620 L440 570 M520 620 L520 560 M1080 620 L1080 560 M1160 620 L1160 570"/>
      </g>
    </g>

    <g>
      <g fill="#050b11">
        ${Array.from({length:26}).map((r,s)=>{const c=40+s*62,d=660+s%3*26;return`<circle cx="${c}" cy="${d}" r="${16+s%4*2}"/><path d="M${c-26} ${d+80} C${c-30} ${d+24} ${c+30} ${d+24} ${c+26} ${d+80}Z"/>`}).join("")}
      </g>
      <g fill="${i}" opacity="0.18">
        ${Array.from({length:40}).map((r,s)=>`<circle cx="${30+s*40}" cy="${720+s%4*18}" r="3"/>`).join("")}
      </g>
    </g>

    <g>
      <rect x="60" y="120" width="30" height="320" rx="8" fill="#0b1b26"/>
      <rect x="1510" y="120" width="30" height="320" rx="8" fill="#0b1b26"/>
      <g fill="${i}" opacity="0.5">
        <rect x="66" y="150" width="18" height="60" rx="4"/>
        <rect x="66" y="240" width="18" height="60" rx="4"/>
        <rect x="1516" y="150" width="18" height="60" rx="4"/>
        <rect x="1516" y="240" width="18" height="60" rx="4"/>
      </g>
      <ellipse cx="800" cy="180" rx="520" ry="120" fill="${i}" opacity="0.08" filter="url(#${t}-blur)"/>
    </g>

    <g>
      <path d="M760 620 L800 560 L840 620Z" fill="${i}" opacity="0.25"/>
      <circle cx="800" cy="600" r="6" fill="${i}" opacity="0.8"/>
    </g>

    ${we(o+6,30,i,380)}
    `,i)}const zr={quarto:Bo,cozinha:qr,rua:Cr,onibus:Er,escola:Ir,lanhouse:jr,discord:Nr,praca:Dr,loud:Tr};function Pa({kind:a="quarto",idPrefix:e="loud-scene",variant:o="manha",seed:i=7,accent:t="#19c2b8",className:r="",veil:s="bottom"}={}){const d=(zr[a]??Bo)({idPrefix:e,variant:o,seed:i,accent:t});return`<div class="loud-scene loud-scene--${eo(a)} loud-scene--veil-${s} ${r}" data-scene-kind="${eo(a)}">
    ${d}
    <div class="loud-scene__veil" aria-hidden="true"></div>
    <div class="loud-scene__grain" aria-hidden="true"></div>
  </div>`}function eo(a){return String(a).replace(/[^a-z0-9-]/gi,"")}function Rr(a,e){const o=a.availability==="available",i=o?`#/story/${a.id}`:null,t=i?"a":"div",r=i?`href="${i}" aria-label="Explorar ${l(a.title)}"`:'aria-hidden="true"',s=a.id==="rumo-a-loud",c=s?Pa({kind:a.cover.scene??"loud",idPrefix:`cover-${a.id}`,variant:a.cover.variant??"day",seed:a.cover.seed??7,accent:a.cover.accent,veil:"bottom",className:"loud-scene--card"}):ya({kind:a.cover.scene??"stadium",idPrefix:`cover-${a.id}`,variant:a.cover.variant??"night",seed:a.cover.seed??7,accent:a.cover.accent,veil:"bottom"});return`
    <article class="story-card ${o?"":"story-card--locked"} reveal" style="--delay:${120+e*80}ms">
      <${t} class="story-card__cover ${s?"story-card__cover--loud":""}" ${r}>
        ${c}
        <div class="story-card__cover-top">
          ${wo(a)}
          <span class="story-card__index">Jornada ${String(e+1).padStart(2,"0")}</span>
        </div>
        <div class="story-card__cover-bottom">
          <span class="story-card__category">${l(a.category)}</span>
          <span class="story-card__cover-cue">${o?"Explorar história":"Em preparação"} ${_("arrowRight")}</span>
        </div>
      </${t}>

      <div class="story-card__body">
        <p class="eyebrow">${l(a.category)}</p>
        <h2>
          ${i?`<a href="${i}">${l(a.title)}</a>`:l(a.title)}
        </h2>
        <p class="story-card__tagline">${l(a.tagline??"")}</p>
        <p class="story-card__description">${l(a.description)}</p>

        <div class="story-card__meta">
          <div class="story-card__meta-item">
            <span class="story-card__meta-label">${_("target")} Objetivo</span>
            <span class="story-card__meta-value">${l(a.objective)}</span>
          </div>
          <div class="story-card__meta-item">
            <span class="story-card__meta-label">${_("clock")} Duração do desafio</span>
            <span class="story-card__meta-value">${l(a.duration)}</span>
          </div>
        </div>

        <div class="story-card__actions">
          ${o?`<a class="btn btn--primary" href="${i}">Explorar história ${_("arrowRight")}</a>`:`<span class="btn btn--disabled">${_("lock")} Em breve</span>`}
          <span class="story-card__note">${o?"Personagem em 3 etapas":"Ainda em produção"}</span>
        </div>
      </div>
    </article>`}async function Vr(){const a=await Go(),e=a.filter(i=>i.availability==="available").length,o=document.createElement("main");return o.className="screen screen--library",o.dataset.screen="library",o.innerHTML=`
    <div class="page-shell">
      ${Ie({backHref:"#/menu",backLabel:"Menu",meta:"Catálogo de histórias"})}

      <header class="page-head reveal">
        <div class="page-head__main">
          <p class="eyebrow"><span class="eyebrow__line"></span> Catálogo</p>
          <h1 tabindex="-1" data-autofocus>Histórias</h1>
          <p class="page-head__lead">
            Cada jornada tem seu próprio mundo, seus personagens e o peso de suas consequências. Escolha por onde começar.
          </p>
        </div>
        <div class="page-head__count" aria-label="${e} histórias disponíveis">
          <span class="page-head__count-number">${String(e).padStart(2,"0")}</span>
          <span class="page-head__count-label">${e===1?"disponível":"disponíveis"}</span>
        </div>
      </header>

      ${a.length?`<section class="catalog ${a.length===1?"catalog--single":""}" aria-label="Histórias disponíveis">
              ${a.map(Rr).join("")}
             </section>`:`<div class="state-panel">
              <span class="state-panel__icon">${_("stories")}</span>
              <h2>Nenhuma história no catálogo</h2>
              <p>Novas jornadas serão adicionadas em breve.</p>
              <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
            </div>`}

      <footer class="catalog-footer reveal" style="--delay:260ms">
        <span class="catalog-footer__icon">${_("spark")}</span>
        <p>O catálogo cresce com o tempo. Novas histórias ocuparão este espaço sem apagar as que já existem.</p>
        <span class="catalog-footer__line"></span>
      </footer>
    </div>
  `,{element:o,title:"Histórias",cleanup(){}}}function Pr(){const a=document.createElement("main");return a.className="screen screen--centered",a.dataset.screen="story",a.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${_("stories")}</span>
      <h2>História não encontrada</h2>
      <p>Esta jornada não existe no catálogo ou ainda não está disponível.</p>
      <a class="btn btn--primary" href="#/stories">Voltar ao catálogo</a>
    </div>`,{element:a,title:"História não encontrada",cleanup(){}}}async function Zr({params:a}){const e=await Ha(a.id);if(!e)return Pr();const o=e.availability==="available",i=e.id==="rumo-a-loud",t=i?xt()?.storyId===e.id:ua()?.storyId===e.id,r=i?"#/loud":"#/journey",s=e.intro.map(y=>`<p>${l(y)}</p>`).join(""),c=e.ageRange?`${e.ageRange.min} a ${e.ageRange.max} anos`:"—",d=i?Pa({kind:e.cover.scene??"loud",idPrefix:`hero-${e.id}`,variant:e.cover.variant??"day",seed:e.cover.seed??7,accent:e.cover.accent,veil:"bottom",className:"loud-scene--story-hero"}):ya({kind:e.cover.scene??"stadium",idPrefix:`hero-${e.id}`,variant:e.cover.variant??"night",seed:e.cover.seed??7,accent:e.cover.accent,veil:"bottom",className:"scene--story-hero"}),m=document.createElement("main");return m.className="screen screen--story",m.dataset.screen="story",m.innerHTML=`
    <section class="story-hero" aria-labelledby="story-title">
      ${d}

      <div class="page-shell story-hero__shell">
        ${Ie({backHref:"#/stories",backLabel:"Histórias",meta:e.category})}

        <div class="story-hero__content reveal">
          <div class="story-hero__badges">
            ${wo(e)}
            <span class="story-hero__category">${l(e.category)}</span>
          </div>
          <h1 id="story-title" tabindex="-1" data-autofocus>${l(e.title)}</h1>
          <p class="story-hero__tagline">${l(e.tagline??"")}</p>
          <p class="story-hero__description">${l(e.description)}</p>

          <div class="story-hero__meta">
            <div class="story-hero__meta-item">
              <span>${_("clock")} Duração</span>
              <strong>${l(e.duration)}</strong>
            </div>
            <div class="story-hero__meta-item">
              <span>${_("user")} Idade do personagem</span>
              <strong>${l(c)}</strong>
            </div>
            <div class="story-hero__meta-item">
              <span>${_("stories")} Estrutura</span>
              <strong>${e.journey?.chapters??1} ${l(e.journey?.unitLabel??"capítulos")}</strong>
            </div>
          </div>

          <div class="story-hero__actions">
            ${o?t?`<a class="btn btn--primary btn--large" href="${r}">Continuar jornada ${_("arrowRight")}</a>
                     <a class="btn btn--quiet" href="#/create/${e.id}">Recomeçar do início</a>`:`<a class="btn btn--primary btn--large" href="#/create/${e.id}">Começar jornada ${_("arrowRight")}</a>
                     <a class="btn btn--quiet" href="#/stories">Voltar ao catálogo</a>`:`<span class="btn btn--disabled btn--large">${_("lock")} ${l(e.availabilityLabel??"Em breve")}</span>`}
          </div>
        </div>
      </div>
    </section>

    <section class="story-content page-shell">
      <div class="story-content__main reveal">
        <p class="eyebrow">A história</p>
        <div class="story-prose">${s}</div>

        <blockquote class="story-quote">
          <span class="story-quote__mark">“</span>
          <p>${l(e.journey?.opening??"")}</p>
        </blockquote>

        <div class="story-context">
          <p class="eyebrow">Contexto do personagem</p>
          <p>${l(e.context??e.characterBrief??"")}</p>
        </div>
      </div>

      <aside class="story-aside reveal" style="--delay:160ms" aria-label="Detalhes da jornada">
        <div class="story-aside__block">
          <p class="eyebrow">Objetivo principal</p>
          <p class="story-aside__objective">${l(e.objective)}</p>
        </div>

        <div class="story-aside__block">
          <p class="eyebrow">O que espera por você</p>
          <dl class="detail-list">
            <div><dt>Duração do desafio</dt><dd>${l(e.duration)}</dd></div>
            <div><dt>Cenário</dt><dd>${l(e.journey?.setting??"A definir")}</dd></div>
            <div><dt>Tom da jornada</dt><dd>${l(e.journey?.tone??"A definir")}</dd></div>
            <div><dt>Disponibilidade</dt><dd>${l(e.availabilityLabel??"Indisponível")}</dd></div>
          </dl>
        </div>

        <div class="story-aside__block story-aside__block--quote">
          <p>${l(e.journey?.promise??"")}</p>
        </div>

        ${o?t?`<a class="btn btn--primary btn--wide" href="${r}">Continuar jornada ${_("arrowRight")}</a>
                 <p class="story-aside__footnote">Sua jornada está salva neste dispositivo.</p>`:`<a class="btn btn--primary btn--wide" href="#/create/${e.id}">Preparar personagem ${_("arrowRight")}</a>
                 <p class="story-aside__footnote">Nenhum caminho é definitivo até você escolher.</p>`:`<span class="btn btn--disabled btn--wide">${_("lock")} Em preparação</span>`}
      </aside>
    </section>
  `,{element:m,title:e.title,cleanup(){}}}const la=[{id:"azul",name:"Azul-noite",value:"#7fb6d9",deep:"#1c3c55",note:"Silencioso e constante."},{id:"dourado",name:"Dourado",value:"#c9aa79",deep:"#4a3a23",note:"Feito para os refletores."},{id:"prata",name:"Prata",value:"#b7c6d4",deep:"#333f4b",note:"Discreto, mas impossível de ignorar."},{id:"vinho",name:"Vinho",value:"#bc7c83",deep:"#482a2f",note:"Tudo o que não se diz em voz alta."}],da=[{id:"chama",name:"Chama",icon:"flame",note:"Intensidade"},{id:"montanha",name:"Montanha",icon:"mountain",note:"Persistência"},{id:"estrela",name:"Estrela",icon:"star",note:"Ambição"},{id:"onda",name:"Onda",icon:"wave",note:"Adaptação"}];function Ho(a){return la.find(e=>e.id===a)??la[0]}function Qo(a){return da.find(e=>e.id===a)??da[0]}const Gr=/^[\p{L}][\p{L}\p{M}' -]*$/u;function Uo(a,e){const o={},i=String(a.name??"").trim().replace(/\s+/g," "),t=Number(a.age),r=e?.ageRange?.min??16,s=e?.ageRange?.max??21;i?i.length<2?o.name="Use pelo menos 2 caracteres.":i.length>24?o.name="Use no máximo 24 caracteres.":Gr.test(i)||(o.name="Use apenas letras, espaços, apóstrofos e hífens."):o.name="Digite o nome do seu personagem.",a.age===""||a.age===null||a.age===void 0?o.age="Informe a idade.":Number.isInteger(t)?(t<r||t>s)&&(o.age=`Para esta história, a idade deve estar entre ${r} e ${s} anos.`):o.age="A idade deve ser um número inteiro.",(!a.originId||!e.origins.some(d=>d.id===a.originId))&&(o.origin="Escolha uma origem.");const c=(a.traitIds??[]).filter(d=>e.traits.some(m=>m.id===d));return c.length!==2&&(o.traits="Escolha exatamente 2 traços."),{valid:Object.keys(o).length===0,errors:o,normalized:{...a,name:i,age:t,traitIds:c}}}const Fr=[{id:"player",name:"Davi",role:"Você",age:17,accent:"#19c2b8",deep:"#0b4f4a",look:{skin:"#8a5a3b",hair:"#1c1410",shirt:"#f2b544",hoodie:"#20344a",style:"cap"},brief:"Dezessete anos, mira razoável e um sonho maior do que o quarto onde ele cabe."},{id:"caio",name:"Caio",role:"Analista e treinador",age:23,accent:"#f2b544",deep:"#6b4a12",look:{skin:"#c98d63",hair:"#241c17",shirt:"#131c2b",hoodie:"#2b3d52",style:"short"},brief:"Fala pouco e explica bem. Já viu talento demais se perder por pressa."},{id:"lucas",name:"Lucas",role:"Amigo de escola",age:17,accent:"#ff6b6b",deep:"#6d1f27",look:{skin:"#7a4a2d",hair:"#17110d",shirt:"#e4573f",hoodie:"#26384a",style:"curly"},brief:"Organiza tudo no grito e esquece metade. Não larga um amigo no meio do caminho."},{id:"mae",name:"Márcia",role:"Mãe de Davi",age:41,accent:"#f7a072",deep:"#6b3a24",look:{skin:"#8f5c3d",hair:"#2a1a13",shirt:"#b45f4c",hoodie:"#3f4b5a",style:"bun"},brief:"Trabalha cedo, volta tarde e ainda encontra tempo para perguntar do dia."},{id:"helena",name:"Helena",role:"Professora de Português",age:38,accent:"#8b7cf6",deep:"#342c72",look:{skin:"#d6a17b",hair:"#3a2418",shirt:"#6d5bd0",hoodie:"#2b2f4a",style:"bun"},brief:"Não acredita em desculpa bonita. Acredita em trabalho entregue."},{id:"bia",name:"Bia",role:"Colega de escola",age:17,accent:"#57c785",deep:"#1f5a3a",look:{skin:"#6f4329",hair:"#1d1410",shirt:"#3aa76d",hoodie:"#243a34",style:"long"},brief:"Fala o necessário, cobra o combinado e tem paciência curta para enrolação."},{id:"rafael",name:"Rafael",role:"Duelista",age:17,accent:"#ff8a3d",deep:"#71320f",look:{skin:"#b97a52",hair:"#15100d",shirt:"#ef6a33",hoodie:"#2a2f3c",style:"fade"},brief:"Confia na própria mira, gosta de decidir rápido e ainda está aprendendo a ouvir."},{id:"joao",name:"João",role:"Controlador",age:17,accent:"#6ea8ff",deep:"#1d3f78",look:{skin:"#d2a078",hair:"#2b1b12",shirt:"#3d6fbd",hoodie:"#1f2a3d",style:"short"},brief:"Estuda linha de visão como quem estuda matemática. Odeia barulho sem informação."},{id:"pedro",name:"Pedro",role:"Iniciador",age:16,accent:"#c7f464",deep:"#4a5c14",look:{skin:"#9a6541",hair:"#24170f",shirt:"#93b53c",hoodie:"#2b3324",style:"capBack"},brief:"Faz piada antes de admitir nervoso. Quando acerta uma leitura, não deixa ninguém esquecer."}];function na(a){return Fr.find(e=>e.id===a)??null}let Br=0;function ao({name:a="",accentId:e="azul",emblemId:o="chama",className:i=""}={}){const t=Ho(e),r=Qo(o),s=l(a.trim()||"Seu personagem"),c=l($o(a)),d=`portrait-${++Br}`;return`
  <div class="portrait ${i}" style="--accent:${t.value};--accent-deep:${t.deep}" role="img" aria-label="Retrato de ${s}">
    <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${d}-bg" cx="52%" cy="30%" r="75%">
          <stop offset="0" stop-color="${t.deep}" stop-opacity="0.8"/>
          <stop offset="0.52" stop-color="#0a1420"/>
          <stop offset="1" stop-color="#03070c"/>
        </radialGradient>
        <linearGradient id="${d}-shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0b131e"/>
          <stop offset="0.55" stop-color="#070d15"/>
          <stop offset="1" stop-color="#03060a"/>
        </linearGradient>
        <linearGradient id="${d}-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${t.value}" stop-opacity="0"/>
          <stop offset="0.45" stop-color="${t.value}" stop-opacity="0.85"/>
          <stop offset="1" stop-color="${t.value}" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="${d}-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="${t.value}" stop-opacity="0.28"/>
          <stop offset="0.55" stop-color="${t.value}" stop-opacity="0.08"/>
          <stop offset="1" stop-color="${t.value}" stop-opacity="0"/>
        </radialGradient>
        <filter id="${d}-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18"/>
        </filter>
        <linearGradient id="${d}-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${t.value}" stop-opacity="0.16"/>
          <stop offset="1" stop-color="${t.value}" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <rect width="520" height="640" fill="url(#${d}-bg)"/>
      <path d="M225 0 L295 0 L350 640 L170 640Z" fill="url(#${d}-ray)" opacity="0.55"/>
      <ellipse cx="260" cy="242" rx="218" ry="230" fill="url(#${d}-halo)"/>
      <text x="260" y="360" text-anchor="middle" fill="${t.value}" opacity="0.055" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="330" font-weight="500">${c}</text>

      <g opacity="0.7" filter="url(#${d}-blur)">
        <ellipse cx="360" cy="250" rx="130" ry="190" fill="${t.value}" opacity="0.12"/>
      </g>

      <g>
        <path d="M236 276 L286 276 L294 380 L228 380Z" fill="#080e16"/>
        <path d="M68 640 C76 516 124 434 206 398 L260 374 L314 398 C396 434 444 516 452 640Z" fill="url(#${d}-shirt)"/>
        <path d="M218 360 C238 398 282 398 302 360 L294 344 L260 334 L226 344Z" fill="#04090f"/>
        <path d="M218 360 C238 398 282 398 302 360" fill="none" stroke="${t.value}" stroke-opacity="0.36" stroke-width="2.2"/>
        <path d="M72 618 C82 514 126 446 198 412" fill="none" stroke="${t.value}" stroke-opacity="0.2" stroke-width="2"/>
        <path d="M448 618 C438 514 394 446 322 412" fill="none" stroke="${t.value}" stroke-opacity="0.1" stroke-width="2"/>

        <path d="M259 124 C296 124 323 153 325 193 C326 219 318 242 304 259 C293 273 278 283 260 286 C242 283 227 273 216 259 C202 242 194 219 195 193 C197 153 224 124 259 124Z" fill="#0a111a"/>
        <path d="M195 195 C191 152 222 118 260 118 C299 118 328 151 325 194 C321 169 306 151 284 145 C266 140 244 147 229 160 C216 172 205 185 195 195Z" fill="#02060b"/>
        <path d="M195 195 C198 171 212 153 233 144 C222 158 214 177 212 200 C204 202 199 201 195 195Z" fill="#04090f"/>
        <path d="M324 204 C335 201 340 209 337 222 C334 235 327 241 320 238" fill="#080e16" opacity="0.9"/>
        <path d="M260 286 C280 282 297 269 307 253 C316 237 322 217 322 197 C321 229 308 259 288 275 C279 281 270 284 260 286Z" fill="#04090f" opacity="0.6"/>
        <path d="M197 193 C198 164 214 140 239 129" fill="none" stroke="${t.value}" stroke-opacity="0.4" stroke-width="2.4"/>
        <path d="M199 205 C202 237 216 260 238 275" fill="none" stroke="${t.value}" stroke-opacity="0.26" stroke-width="1.8"/>
        <path d="M240 286 C251 291 265 290 276 283" fill="none" stroke="${t.value}" stroke-opacity="0.18" stroke-width="1.4"/>
        <path d="M205 170 C220 145 244 131 271 132" fill="none" stroke="${t.value}" stroke-opacity="0.2" stroke-width="1.2"/>
        <path d="M211 322 C233 340 287 340 309 322" fill="none" stroke="${t.value}" stroke-opacity="0.12" stroke-width="1.4"/>
        <path d="M84 640 C88 534 130 454 200 418" fill="none" stroke="url(#${d}-rim)" stroke-width="2.4" opacity="0.7"/>
      </g>

      <g transform="translate(354 512)">
        <circle r="37" fill="#050a11" stroke="${t.value}" stroke-opacity="0.4" stroke-width="1.4"/>
        <circle r="30" fill="none" stroke="${t.value}" stroke-opacity="0.16"/>
        <g transform="translate(-13 -13) scale(1.08)" fill="none" stroke="${t.value}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">${fi(r.icon)}</g>
      </g>

      <g fill="${t.value}" opacity="0.4">
        <circle cx="88" cy="184" r="1.3"/>
        <circle cx="408" cy="128" r="1.7" opacity="0.5"/>
        <circle cx="440" cy="318" r="1.1"/>
        <circle cx="116" cy="392" r="1.5" opacity="0.3"/>
        <circle cx="356" cy="80" r="1.1" opacity="0.35"/>
      </g>
      <path d="M70 640 C80 548 116 468 182 426" fill="none" stroke="#d8e9f5" stroke-opacity="0.045" stroke-width="26"/>
    </svg>
    <div class="portrait__frame"></div>
  </div>`}let Hr=0;const to={moletom:{body:"#1b2a3a",bodyDeep:"#0c1622",trim:"#2c4359"},camisa:{body:"#e8eef2",bodyDeep:"#9aaab6",trim:"#19c2b8"},jaqueta:{body:"#24384e",bodyDeep:"#101d2b",trim:"#6f8aa3"}};function oo(a,e){switch(a){case"curly":return`
        <g fill="${e}">
          <circle cx="143" cy="128" r="30"/><circle cx="177" cy="118" r="32"/>
          <circle cx="211" cy="126" r="29"/><circle cx="126" cy="158" r="21"/>
          <circle cx="228" cy="156" r="21"/><circle cx="151" cy="104" r="20"/>
          <circle cx="196" cy="102" r="22"/>
        </g>`;case"long":return`
        <path d="M128 150 C118 206 124 258 141 278 L164 258 C148 222 146 184 150 156Z" fill="${e}"/>
        <path d="M226 150 C236 206 230 258 213 278 L190 258 C206 222 208 184 204 156Z" fill="${e}"/>
        <path d="M130 154 C126 112 150 84 180 84 C210 84 234 112 230 154 Z" fill="${e}"/>`;case"bun":return`
        <circle cx="180" cy="74" r="26" fill="${e}"/>
        <path d="M130 152 C126 112 150 86 180 86 C210 86 234 112 230 152 Z" fill="${e}"/>`;case"fade":return`
        <path d="M130 148 C132 112 152 88 180 88 C208 88 228 112 230 148 C214 132 146 132 130 148Z" fill="${e}"/>
        <path d="M130 148 C136 158 142 164 148 166 L148 144 C142 144 136 146 130 148Z" fill="${e}" opacity="0.7"/>`;default:return`
        <path d="M130 152 C126 110 150 82 180 82 C210 82 234 110 230 152 C218 134 204 126 180 124 C156 126 142 134 130 152Z" fill="${e}"/>`}}function Qr({color:a,deep:e,backwards:o}){const i=o?`<path d="M104 134 C120 120 150 114 180 116 L180 132 C150 130 124 138 108 152Z" fill="${e}" opacity="0.95"/>`:`<path d="M180 112 C216 112 242 128 252 150 C232 156 206 152 188 142Z" fill="${e}"/>`;return`
    <g>
      ${o?i:""}
      <path d="M128 130 C126 96 150 74 182 74 C214 74 238 96 236 130 Z" fill="${a}"/>
      <path d="M128 130 C148 118 216 118 236 130 L234 140 C210 128 154 128 130 140 Z" fill="${e}" opacity="0.35"/>
      ${o?"":i}
      <circle cx="182" cy="74" r="4" fill="${e}" opacity="0.7"/>
      <path d="M164 104 L182 92 L200 104 L182 112Z" fill="${e}" opacity="0.55"/>
    </g>`}function Jo({name:a="Davi",look:e={},accent:o="#19c2b8",deep:i="#0b4f4a",clothingId:t="moletom",className:r="",caption:s=!1}={}){const c=`loud-portrait-${++Hr}`,d=e.skin??"#9a6541",m=e.hair??"#1c1410",y=e.style??"cap",u=to[t]??to.moletom,L=l(a||"Davi"),v=y==="cap"||y==="capBack",k=y==="capBack";return`
  <div class="loud-portrait ${r}" style="--lp-accent:${o};--lp-deep:${i}" role="img" aria-label="Retrato de ${L}">
    <svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${c}-bg" cx="50%" cy="28%" r="78%">
          <stop offset="0" stop-color="${i}" stop-opacity="0.92"/>
          <stop offset="0.55" stop-color="#0a131c"/>
          <stop offset="1" stop-color="#03070b"/>
        </radialGradient>
        <linearGradient id="${c}-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${u.body}"/>
          <stop offset="1" stop-color="${u.bodyDeep}"/>
        </linearGradient>
        <linearGradient id="${c}-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${d}"/>
          <stop offset="1" stop-color="${d}" stop-opacity="0.78"/>
        </linearGradient>
        <clipPath id="${c}-clip"><rect width="360" height="440"/></clipPath>
      </defs>

      <g clip-path="url(#${c}-clip)">
        <rect width="360" height="440" fill="url(#${c}-bg)"/>
        <g stroke="${o}" stroke-opacity="0.13" stroke-width="1">
          <path d="M-20 330 L300 40"/><path d="M20 390 L340 100"/><path d="M-40 250 L250 10"/>
        </g>
        <circle cx="304" cy="86" r="96" fill="${o}" opacity="0.08"/>
        <circle cx="52" cy="360" r="120" fill="${i}" opacity="0.34"/>

        <path d="M42 440 C48 352 96 308 180 308 C264 308 312 352 318 440Z" fill="url(#${c}-body)"/>
        <path d="M146 300 L180 348 L214 300 C202 288 158 288 146 300Z" fill="${d}" opacity="0.9"/>
        <path d="M138 438 L138 366 C138 340 158 326 180 326 C202 326 222 340 222 366 L222 438Z" fill="${u.trim}" opacity="0.22"/>

        ${t==="camisa"?`<path d="M126 440 L150 338 L180 360 L210 338 L234 440Z" fill="${u.trim}" opacity="0.5"/>
               <path d="M180 360 L180 440" stroke="${i}" stroke-width="3" opacity="0.5"/>`:t==="jaqueta"?`<path d="M136 330 L180 372 L224 330" fill="none" stroke="${u.trim}" stroke-width="5"/>
                 <path d="M180 372 L180 440" stroke="${u.trim}" stroke-width="4"/>`:`<path d="M152 324 C158 352 202 352 208 324" fill="none" stroke="${u.trim}" stroke-width="6" stroke-linecap="round"/>
                 <path d="M168 346 L164 402 M192 346 L196 402" stroke="${u.trim}" stroke-width="4" stroke-linecap="round"/>`}

        <path d="M154 268 L154 312 C154 330 206 330 206 312 L206 268Z" fill="${d}"/>
        <path d="M154 284 C168 300 192 300 206 284 L206 268 L154 268Z" fill="#000" opacity="0.18"/>
        <ellipse cx="180" cy="204" rx="66" ry="82" fill="url(#${c}-skin)"/>
        <ellipse cx="116" cy="212" rx="10" ry="18" fill="${d}"/>
        <ellipse cx="244" cy="212" rx="10" ry="18" fill="${d}"/>

        ${oo(v?"short":y,m)}
        ${v?Qr({color:o,deep:i,backwards:k}):""}

        <path d="M146 190 C156 182 170 182 178 188" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round"/>
        <path d="M182 188 C192 182 206 182 214 190" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="156" cy="210" rx="8.5" ry="10" fill="#f4efe8"/>
        <ellipse cx="204" cy="210" rx="8.5" ry="10" fill="#f4efe8"/>
        <circle cx="157" cy="212" r="4.6" fill="#1b1512"/>
        <circle cx="205" cy="212" r="4.6" fill="#1b1512"/>
        <circle cx="158.5" cy="210" r="1.5" fill="#fff" opacity="0.8"/>
        <circle cx="206.5" cy="210" r="1.5" fill="#fff" opacity="0.8"/>
        <path d="M180 216 L176 240 L184 240" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
        <path d="M166 258 C174 264 186 264 194 258" fill="none" stroke="#6b3a34" stroke-width="4" stroke-linecap="round"/>
        <path d="M146 238 C152 246 160 248 166 246" fill="none" stroke="${d}" stroke-width="2" opacity="0.35"/>
        <path d="M214 238 C208 246 200 248 194 246" fill="none" stroke="${d}" stroke-width="2" opacity="0.35"/>

        <path d="M114 440 C110 388 128 352 154 334" fill="none" stroke="${o}" stroke-width="2" opacity="0.3"/>
        <path d="M246 440 C250 388 232 352 206 334" fill="none" stroke="${o}" stroke-width="2" opacity="0.3"/>
      </g>

      ${s?`<g>
              <rect x="0" y="362" width="360" height="78" fill="#03070b" opacity="0.72"/>
              <text x="26" y="398" fill="#e9f0f6" font-family="Manrope, sans-serif" font-size="20" font-weight="700">${L}</text>
              <text x="26" y="420" fill="${o}" font-family="Manrope, sans-serif" font-size="11" letter-spacing="3">VIDA · VILA NOVA</text>
            </g>`:""}
    </svg>
  </div>`}let Ae=null;function Ur(){return Ae||(Ae=document.createElement("div"),Ae.className="toast-stack",Ae.setAttribute("role","status"),Ae.setAttribute("aria-live","polite"),document.getElementById("overlay-root")?.append(Ae),Ae)}function Ye(a,{tone:e="info",duration:o=4200}={}){const i=Ur(),t=document.createElement("div"),r=e==="success"?"check":e==="error"?"close":"spark";t.className=`toast toast--${e}`,t.innerHTML=`${_(r)}<span>${l(a)}</span>`,i.append(t),requestAnimationFrame(()=>t.classList.add("is-visible"));const s=window.setTimeout(()=>{t.classList.remove("is-visible"),window.setTimeout(()=>t.remove(),320)},o);t.addEventListener("click",()=>{window.clearTimeout(s),t.classList.remove("is-visible"),window.setTimeout(()=>t.remove(),320)})}function io(a="Esta história ainda não está pronta para receber um personagem."){const e=document.createElement("main");return e.className="screen screen--centered",e.dataset.screen="create",e.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${_("lock")}</span>
      <h2>Criação indisponível</h2>
      <p>${l(a)}</p>
      <a class="btn btn--primary" href="#/stories">Voltar ao catálogo</a>
    </div>`,{element:e,title:"Criação indisponível",cleanup(){}}}async function Jr({params:a}){const e=await Ha(a.id);if(!e)return io("A história informada não foi encontrada no catálogo.");if(e.availability!=="available")return io();if(e.id==="rumo-a-loud")return Yr(e);const o=Math.round((e.ageRange.min+e.ageRange.max)/2),i={accentId:la[0].id,emblemId:da[0].id},t=document.createElement("main");t.className="screen screen--create",t.dataset.screen="create",t.innerHTML=`
    <div class="page-shell">
      ${Ie({backHref:`#/story/${e.id}`,backLabel:"História",meta:`Criação de personagem · ${e.title}`})}

      <div class="create-layout">
        <aside class="identity-preview reveal" aria-label="Prévia do personagem">
          <div class="identity-preview__portrait" data-preview-portrait>
            ${ao({name:"",accentId:i.accentId,emblemId:i.emblemId})}
          </div>
          <div class="identity-preview__caption">
            <p class="eyebrow">Prévia do personagem</p>
            <h2 data-preview-name>Seu nome</h2>
            <p class="identity-preview__meta" data-preview-meta>${o} anos · Origem a definir</p>
            <div class="identity-preview__traits" data-preview-traits>
              <span class="trait-chip trait-chip--empty">Escolha dois traços</span>
            </div>
            <p class="identity-preview__story">${l(e.title)}</p>
          </div>
        </aside>

        <div class="create-main">
          <header class="create-head reveal" style="--delay:80ms">
            <p class="eyebrow"><span class="eyebrow__line"></span> Preparação · ${l(e.title)}</p>
            <h1 tabindex="-1" data-autofocus>Quem está entrando em campo?</h1>
            <p class="create-head__lead">
              Antes da primeira escolha, defina quem você é. Apenas o essencial — o resto será escrito pela jornada.
            </p>
          </header>

          <form class="character-form" id="character-form" novalidate>
            <div class="form-alert" id="form-alert" role="alert" hidden></div>

            <section class="form-section reveal" style="--delay:140ms" aria-labelledby="identity-heading">
              <div class="form-section__head">
                <span class="form-section__index">01</span>
                <div>
                  <h2 id="identity-heading">Identidade</h2>
                  <p>O nome que será lembrado — e a idade com que essa história começa.</p>
                </div>
              </div>

              <div class="form-grid">
                <div class="field" data-field="name">
                  <label class="field__label" for="char-name">Nome do personagem</label>
                  <input
                    class="input"
                    id="char-name"
                    name="name"
                    type="text"
                    maxlength="24"
                    placeholder="Ex.: Davi"
                    autocomplete="off"
                    spellcheck="false"
                    aria-describedby="name-hint name-error"
                  />
                  <p class="field__hint" id="name-hint">De 2 a 24 caracteres.</p>
                  <p class="field__error" id="name-error" data-error-for="name"></p>
                </div>

                <div class="field" data-field="age">
                  <label class="field__label" for="char-age">Idade</label>
                  <div class="stepper">
                    <button class="stepper__button" type="button" data-age-step="-1" aria-label="Diminuir idade">−</button>
                    <input
                      class="stepper__input"
                      id="char-age"
                      name="age"
                      type="number"
                      inputmode="numeric"
                      min="${e.ageRange.min}"
                      max="${e.ageRange.max}"
                      value="${o}"
                      aria-describedby="age-hint age-error"
                    />
                    <button class="stepper__button" type="button" data-age-step="1" aria-label="Aumentar idade">+</button>
                  </div>
                  <p class="field__hint" id="age-hint">Nesta história, entre ${e.ageRange.min} e ${e.ageRange.max} anos.</p>
                  <p class="field__error" id="age-error" data-error-for="age"></p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="origin">
                <legend class="field__label">Origem</legend>
                <p class="field__hint">De onde vem sua relação com o futebol?</p>
                <div class="origin-grid">
                  ${e.origins.map(q=>`
                      <label class="origin-card">
                        <input type="radio" name="origin" value="${q.id}" />
                        <span class="origin-card__marker" aria-hidden="true"></span>
                        <span class="origin-card__content">
                          <span class="origin-card__name">${l(q.name)}</span>
                          <span class="origin-card__description">${l(q.description)}</span>
                          <span class="origin-card__note">${l(q.note)}</span>
                        </span>
                      </label>`).join("")}
                </div>
                <p class="field__error" data-error-for="origin"></p>
              </fieldset>
            </section>

            <section class="form-section reveal" style="--delay:200ms" aria-labelledby="traits-heading">
              <div class="form-section__head">
                <span class="form-section__index">02</span>
                <div>
                  <h2 id="traits-heading">Características pessoais</h2>
                  <p>Escolha exatamente dois traços. Eles definem sua presença, não seus atributos.</p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="traits">
                <legend class="sr-only">Traços pessoais</legend>
                <div class="trait-grid">
                  ${e.traits.map(q=>`
                      <button class="trait-card" type="button" data-trait="${q.id}" aria-pressed="false">
                        <span class="trait-card__icon">${_(q.icon??"spark")}</span>
                        <span class="trait-card__name">${l(q.name)}</span>
                        <span class="trait-card__description">${l(q.description)}</span>
                        <span class="trait-card__check" aria-hidden="true">${_("check")}</span>
                      </button>`).join("")}
                </div>
                <div class="trait-footer">
                  <p class="field__counter" data-trait-count>0 / 2 selecionados</p>
                  <p class="field__error" data-error-for="traits" role="status" aria-live="polite"></p>
                </div>
              </fieldset>
            </section>

            <section class="form-section reveal" style="--delay:260ms" aria-labelledby="presence-heading">
              <div class="form-section__head">
                <span class="form-section__index">03</span>
                <div>
                  <h2 id="presence-heading">Presença</h2>
                  <p>Um detalhe de identidade para reconhecer sua história à primeira vista.</p>
                </div>
              </div>

              <div class="field">
                <span class="field__label">Tom pessoal</span>
                <div class="accent-grid" role="radiogroup" aria-label="Tom pessoal">
                  ${la.map(q=>`
                      <label class="accent-choice" title="${l(q.note)}">
                        <input type="radio" name="accent" value="${q.id}" ${q.id===i.accentId?"checked":""} />
                        <span class="accent-choice__swatch" style="--swatch:${q.value};--swatch-deep:${q.deep}"></span>
                        <span class="accent-choice__name">${l(q.name)}</span>
                      </label>`).join("")}
                </div>
              </div>

              <div class="field">
                <span class="field__label">Emblema</span>
                <div class="emblem-grid" role="radiogroup" aria-label="Emblema pessoal">
                  ${da.map(q=>`
                      <label class="emblem-choice">
                        <input type="radio" name="emblem" value="${q.id}" ${q.id===i.emblemId?"checked":""} />
                        <span class="emblem-choice__icon">${_(q.icon)}</span>
                        <span class="emblem-choice__text">
                          <span>${l(q.name)}</span>
                          <small>${l(q.note)}</small>
                        </span>
                      </label>`).join("")}
                </div>
              </div>
            </section>

            <div class="create-actions reveal" style="--delay:320ms">
              <button class="btn btn--primary btn--large" type="submit">
                Iniciar jornada
                ${_("arrowRight")}
              </button>
              <a class="btn btn--quiet" href="#/story/${e.id}">Rever a história</a>
            </div>
            <p class="create-footnote">Personagem e ponto de partida ficam salvos neste dispositivo.</p>
          </form>
        </div>
      </div>
    </div>
  `;const r=t.querySelector("#character-form"),s=r.elements.name,c=r.elements.age,d=[...t.querySelectorAll("[data-trait]")],m=t.querySelector("[data-trait-count]"),y=t.querySelector("[data-preview-portrait]"),u=t.querySelector("[data-preview-name]"),L=t.querySelector("[data-preview-meta]"),v=t.querySelector("[data-preview-traits]"),k=t.querySelector("#form-alert"),V=r.querySelector('[type="submit"]'),ae=new Set;let Y="";function se(){return{name:s.value,age:c.value,originId:r.querySelector('input[name="origin"]:checked')?.value??"",traitIds:[...ae],accentId:r.querySelector('input[name="accent"]:checked')?.value??la[0].id,emblemId:r.querySelector('input[name="emblem"]:checked')?.value??da[0].id}}function M(){const q=se(),T=e.origins.find(j=>j.id===q.originId),R=e.traits.filter(j=>ae.has(j.id)).map(j=>j.name);s.value=s.value.replace(/\s{2,}/g," "),u.textContent=q.name.trim()||"Seu nome",L.textContent=`${q.age||"—"} anos · ${T?.name??"Origem a definir"}`,v.innerHTML=R.length?R.map(j=>`<span class="trait-chip">${l(j)}</span>`).join(""):'<span class="trait-chip trait-chip--empty">Escolha dois traços</span>';const f=`${q.name}|${q.accentId}|${q.emblemId}`;f!==Y&&(Y=f,y.innerHTML=ao({name:q.name,accentId:q.accentId,emblemId:q.emblemId})),m.textContent=`${ae.size} / 2 selecionados`}function P(){if(![...t.querySelectorAll(".field__error")].some(T=>T.textContent.trim())){k.hidden=!0,k.innerHTML="";return}k.hidden&&(k.innerHTML=`${_("spark")} <span>Revise os campos destacados antes de continuar.</span>`,k.hidden=!1)}function O(q,T=""){const R=t.querySelector(`[data-error-for="${q}"]`);R&&(R.textContent=T),t.querySelector(`[data-field="${q}"]`)?.classList.toggle("has-error",!!T),q==="name"&&s.setAttribute("aria-invalid",T?"true":"false"),q==="age"&&c.setAttribute("aria-invalid",T?"true":"false"),q==="origin"&&t.querySelectorAll('input[name="origin"]').forEach(j=>j.setAttribute("aria-invalid",T?"true":"false")),P()}function W(q){["name","age","origin","traits"].forEach(T=>O(T,q[T]??"")),Object.keys(q).length?(k.innerHTML=`${_("spark")} <span>Revise os campos destacados antes de continuar.</span>`,k.hidden=!1):k.hidden=!0}function H(q){if(ae.has(q))ae.delete(q),O("traits","");else if(ae.size>=2){Ye("Você já escolheu 2 traços. Remova um para trocar.",{tone:"info",duration:2600});const T=d.find(R=>R.dataset.trait===q);T?.classList.add("is-denied"),window.setTimeout(()=>T?.classList.remove("is-denied"),360);return}else ae.add(q),O("traits","");d.forEach(T=>{const R=ae.has(T.dataset.trait);T.classList.toggle("is-selected",R),T.setAttribute("aria-pressed",String(R))}),M()}return s.addEventListener("input",()=>{O("name",""),M()}),c.addEventListener("input",()=>{O("age",""),M()}),c.addEventListener("blur",()=>{if(c.value==="")return;const q=Number(c.value);Number.isFinite(q)&&(c.value=String(Math.min(Math.max(Math.round(q),e.ageRange.min),e.ageRange.max)),M())}),t.querySelectorAll("[data-age-step]").forEach(q=>{q.addEventListener("click",()=>{const T=Number(q.dataset.ageStep),R=Number(c.value),f=Number.isFinite(R)?R:o,j=Math.min(Math.max(f+T,e.ageRange.min),e.ageRange.max);c.value=String(j),O("age",""),M()})}),r.querySelectorAll('input[name="origin"]').forEach(q=>{q.addEventListener("change",()=>{O("origin",""),M()})}),d.forEach(q=>{q.addEventListener("click",()=>H(q.dataset.trait))}),r.querySelectorAll('input[name="accent"], input[name="emblem"]').forEach(q=>{q.addEventListener("change",M)}),r.addEventListener("submit",q=>{q.preventDefault();const T=se(),{valid:R,errors:f,normalized:j}=Uo(T,e);if(W(f),!R){const F=["name","age","origin","traits"].find(ie=>f[ie]);F==="name"?s.focus():F==="age"?c.focus():F==="origin"?r.querySelector('input[name="origin"]')?.focus():F==="traits"&&d[0]?.focus();return}const ne=e.origins.find(F=>F.id===j.originId),oe=e.traits.filter(F=>j.traitIds.includes(F.id)),$=Ho(j.accentId),A=Qo(j.emblemId),S=new Date().toISOString();V.disabled=!0,V.innerHTML=`${_("refresh")} Preparando jornada…`;const{persisted:U}=qi({storyId:e.id,storyTitle:e.title,stage:"prologue",createdAt:S,character:{name:j.name,age:j.age,originId:ne.id,originName:ne.name,traitIds:oe.map(F=>F.id),traitNames:oe.map(F=>F.name),accentId:$.id,accentName:$.name,accentValue:$.value,emblemId:A.id,emblemName:A.name,emblemIcon:A.icon}});U||Ye("O ponto de partida não pôde ser salvo permanentemente neste navegador.",{tone:"error",duration:6e3}),ut(e.id,"chapter-01"),window.location.hash="#/journey"}),M(),{element:t,title:"Criação de personagem",cleanup(){}}}function Yr(a){const e=a.creation??{},o=Number(e.defaultAge)||Math.round((a.ageRange.min+a.ageRange.max)/2),i=Array.isArray(e.capColors)&&e.capColors.length?e.capColors:[{id:"turquesa",name:"Turquesa",value:"#19c2b8",deep:"#0b4f4a",note:""}],t=Array.isArray(e.clothing)&&e.clothing.length?e.clothing:[{id:"moletom",name:"Moletom escuro",note:""}],r=i[0],s=t[0],d=na("player")?.look??{skin:"#8a5a3b",hair:"#1c1410",style:"cap"},m=e.defaultName??"Davi",y=document.createElement("main");y.className="screen screen--create screen--create-loud",y.dataset.screen="create",y.innerHTML=`
    <div class="page-shell">
      ${Ie({backHref:`#/story/${a.id}`,backLabel:"História",meta:`Criação de personagem · ${a.title}`})}

      <div class="create-layout create-layout--loud">
        <aside class="identity-preview reveal create-loud__preview" aria-label="Prévia de Davi">
          <div class="identity-preview__portrait create-loud__portrait" data-preview-portrait></div>
          <div class="identity-preview__caption">
            <p class="eyebrow">Quem vai jogar</p>
            <h2 data-preview-name>${l(m)}</h2>
            <p class="identity-preview__meta" data-preview-meta>${o} anos · Origem a definir</p>
            <div class="identity-preview__traits" data-preview-traits>
              <span class="trait-chip trait-chip--empty">Escolha dois traços</span>
            </div>
            <p class="identity-preview__story" data-preview-style>${l(`${r.name} · ${s.name}`)}</p>
          </div>
        </aside>

        <div class="create-main">
          <header class="create-head reveal" style="--delay:80ms">
            <p class="eyebrow"><span class="eyebrow__line"></span> Rumo à LOUD · Dias 01–05</p>
            <h1 tabindex="-1" data-autofocus>${l(e.heading??"Quem vai encarar essa?")}</h1>
            <p class="create-head__lead">${l(e.lead??"")}</p>
            <ul class="loud-create__notes">
              <li>${_("clock")} Cinco dias</li>
              <li>${_("target")} Duelista em formação</li>
              <li>${_("spark")} Escolhas com consequência</li>
            </ul>
          </header>

          <form class="character-form" id="loud-character-form" novalidate>
            <div class="form-alert" id="form-alert" role="alert" hidden></div>

            <section class="form-section reveal" style="--delay:140ms" aria-labelledby="identity-heading">
              <div class="form-section__head">
                <span class="form-section__index">01</span>
                <div>
                  <h2 id="identity-heading">Identidade</h2>
                  <p>${l(e.nameHint??"Davi é o protagonista desta história. Você pode manter ou ajustar o nome.")}</p>
                </div>
              </div>

              <div class="form-grid">
                <div class="field" data-field="name">
                  <label class="field__label" for="char-name">Nome do personagem</label>
                  <input
                    class="input"
                    id="char-name"
                    name="name"
                    type="text"
                    maxlength="24"
                    placeholder="${l(m)}"
                    autocomplete="off"
                    spellcheck="false"
                    value="${l(m)}"
                    aria-describedby="name-hint name-error"
                  />
                  <p class="field__hint" id="name-hint">De 2 a 24 caracteres. Davi é o nome canônico.</p>
                  <p class="field__error" id="name-error" data-error-for="name"></p>
                </div>

                <div class="field" data-field="age">
                  <label class="field__label" for="char-age">Idade</label>
                  <div class="stepper">
                    <button class="stepper__button" type="button" data-age-step="-1" aria-label="Diminuir idade">−</button>
                    <input
                      class="stepper__input"
                      id="char-age"
                      name="age"
                      type="number"
                      inputmode="numeric"
                      min="${a.ageRange.min}"
                      max="${a.ageRange.max}"
                      value="${o}"
                      aria-describedby="age-hint age-error"
                    />
                    <button class="stepper__button" type="button" data-age-step="1" aria-label="Aumentar idade">+</button>
                  </div>
                  <p class="field__hint" id="age-hint">Nesta história, entre ${a.ageRange.min} e ${a.ageRange.max} anos.</p>
                  <p class="field__error" id="age-error" data-error-for="age"></p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="origin">
                <legend class="field__label">${l(e.originLabel??"De onde vem seu jogo?")}</legend>
                <p class="field__hint">${l(e.originHint??"Escolha o começo que mais parece com a sua história.")}</p>
                <div class="origin-grid">
                  ${a.origins.map($=>`
                      <label class="origin-card">
                        <input type="radio" name="origin" value="${$.id}" />
                        <span class="origin-card__marker" aria-hidden="true"></span>
                        <span class="origin-card__content">
                          <span class="origin-card__name">${l($.name)}</span>
                          <span class="origin-card__description">${l($.description)}</span>
                          <span class="origin-card__note">${l($.note)}</span>
                        </span>
                      </label>`).join("")}
                </div>
                <p class="field__error" data-error-for="origin"></p>
              </fieldset>
            </section>

            <section class="form-section reveal" style="--delay:200ms" aria-labelledby="traits-heading">
              <div class="form-section__head">
                <span class="form-section__index">02</span>
                <div>
                  <h2 id="traits-heading">Características pessoais</h2>
                  <p>Escolha exatamente dois traços. Eles definem a postura de Davi, não seus atributos.</p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="traits">
                <legend class="sr-only">Traços pessoais</legend>
                <div class="trait-grid">
                  ${a.traits.map($=>`
                      <button class="trait-card" type="button" data-trait="${$.id}" aria-pressed="false">
                        <span class="trait-card__icon">${_($.icon??"spark")}</span>
                        <span class="trait-card__name">${l($.name)}</span>
                        <span class="trait-card__description">${l($.description)}</span>
                        <span class="trait-card__check" aria-hidden="true">${_("check")}</span>
                      </button>`).join("")}
                </div>
                <div class="trait-footer">
                  <p class="field__counter" data-trait-count>0 / 2 selecionados</p>
                  <p class="field__error" data-error-for="traits" role="status" aria-live="polite"></p>
                </div>
              </fieldset>
            </section>

            <section class="form-section reveal" style="--delay:260ms" aria-labelledby="style-heading">
              <div class="form-section__head">
                <span class="form-section__index">03</span>
                <div>
                  <h2 id="style-heading">Estilo</h2>
                  <p>Davi já existe. Você escolhe como ele aparece — e o que carrega até o fim dos cinco dias.</p>
                </div>
              </div>

              <div class="field">
                <span class="field__label">${l(e.accentLabel??"Cor do boné")}</span>
                <p class="field__hint">${l(e.accentHint??"Essa cor aparece no boné de Davi durante toda a jornada.")}</p>
                <div class="accent-grid loud-cap-grid" role="radiogroup" aria-label="Cor do boné">
                  ${i.map(($,A)=>`
                      <label class="accent-choice loud-cap-choice" title="${l($.note??"")}">
                        <input type="radio" name="cap" value="${$.id}" ${A===0?"checked":""} />
                        <span class="accent-choice__swatch" style="--swatch:${$.value};--swatch-deep:${$.deep}"></span>
                        <span class="accent-choice__name">${l($.name)}</span>
                      </label>`).join("")}
                </div>
              </div>

              <div class="field">
                <span class="field__label">${l(e.clothingLabel??"Roupa do dia a dia")}</span>
                <p class="field__hint">${l(e.clothingHint??"A roupa aparece no retrato de Davi durante a história.")}</p>
                <div class="loud-clothing-grid" role="radiogroup" aria-label="Roupa do dia a dia">
                  ${t.map(($,A)=>`
                      <label class="loud-clothing">
                        <input type="radio" name="clothing" value="${$.id}" ${A===0?"checked":""} />
                        <span class="loud-clothing__tick" aria-hidden="true">${_("check")}</span>
                        <span class="loud-clothing__text">
                          <span class="loud-clothing__name">${l($.name)}</span>
                          <small>${l($.note??"")}</small>
                        </span>
                      </label>`).join("")}
                </div>
              </div>
            </section>

            <div class="create-actions reveal" style="--delay:320ms">
              <button class="btn btn--primary btn--large" type="submit">
                Entrar na jornada
                ${_("arrowRight")}
              </button>
              <a class="btn btn--quiet" href="#/story/${a.id}">Rever a história</a>
            </div>
            <p class="create-footnote">Personagem e ponto de partida ficam salvos neste dispositivo. O jogo retoma de onde você parou.</p>
          </form>
        </div>
      </div>
    </div>
  `;const u=y.querySelector("#loud-character-form"),L=u.elements.name,v=u.elements.age,k=[...y.querySelectorAll("[data-trait]")],V=y.querySelector("[data-trait-count]"),ae=y.querySelector("[data-preview-portrait]"),Y=y.querySelector("[data-preview-name]"),se=y.querySelector("[data-preview-meta]"),M=y.querySelector("[data-preview-style]"),P=y.querySelector("[data-preview-traits]"),O=y.querySelector("#form-alert"),W=u.querySelector('[type="submit"]'),H=new Set;let q="";function T(){return{name:L.value,age:v.value,originId:u.querySelector('input[name="origin"]:checked')?.value??"",traitIds:[...H],capId:u.querySelector('input[name="cap"]:checked')?.value??r.id,clothingId:u.querySelector('input[name="clothing"]:checked')?.value??s.id}}function R(){const $=T(),A=a.origins.find(ee=>ee.id===$.originId),S=i.find(ee=>ee.id===$.capId)??r,U=t.find(ee=>ee.id===$.clothingId)??s,F=a.traits.filter(ee=>H.has(ee.id)).map(ee=>ee.name);L.value=L.value.replace(/\s{2,}/g," "),Y.textContent=$.name.trim()||"Davi",se.textContent=`${$.age||"—"} anos · ${A?.name??"Origem a definir"}`,M.textContent=`${S.name} · ${U.name}`,P.innerHTML=F.length?F.map(ee=>`<span class="trait-chip">${l(ee)}</span>`).join(""):'<span class="trait-chip trait-chip--empty">Escolha dois traços</span>';const ie=`${$.name}|${$.capId}|${$.clothingId}`;ie!==q&&(q=ie,ae.innerHTML=Jo({name:$.name.trim()||"Davi",look:d,accent:S.value,deep:S.deep,clothingId:U.id,caption:!1,className:"loud-portrait--create"})),V.textContent=`${H.size} / 2 selecionados`}function f(){if(![...y.querySelectorAll(".field__error")].some(A=>A.textContent.trim())){O.hidden=!0,O.innerHTML="";return}O.hidden&&(O.innerHTML=`${_("spark")} <span>Revise os campos destacados antes de continuar.</span>`,O.hidden=!1)}function j($,A=""){const S=y.querySelector(`[data-error-for="${$}"]`);S&&(S.textContent=A),y.querySelector(`[data-field="${$}"]`)?.classList.toggle("has-error",!!A),$==="name"&&L.setAttribute("aria-invalid",A?"true":"false"),$==="age"&&v.setAttribute("aria-invalid",A?"true":"false"),$==="origin"&&y.querySelectorAll('input[name="origin"]').forEach(F=>F.setAttribute("aria-invalid",A?"true":"false")),f()}function ne($){["name","age","origin","traits"].forEach(A=>j(A,$[A]??"")),Object.keys($).length?(O.innerHTML=`${_("spark")} <span>Revise os campos destacados antes de continuar.</span>`,O.hidden=!1):O.hidden=!0}function oe($){if(H.has($))H.delete($),j("traits","");else if(H.size>=2){Ye("Você já escolheu 2 traços. Remova um para trocar.",{tone:"info",duration:2600});const A=k.find(S=>S.dataset.trait===$);A?.classList.add("is-denied"),window.setTimeout(()=>A?.classList.remove("is-denied"),360);return}else H.add($),j("traits","");k.forEach(A=>{const S=H.has(A.dataset.trait);A.classList.toggle("is-selected",S),A.setAttribute("aria-pressed",String(S))}),R()}return L.addEventListener("input",()=>{j("name",""),R()}),v.addEventListener("input",()=>{j("age",""),R()}),v.addEventListener("blur",()=>{if(v.value==="")return;const $=Number(v.value);Number.isFinite($)&&(v.value=String(Math.min(Math.max(Math.round($),a.ageRange.min),a.ageRange.max)),R())}),y.querySelectorAll("[data-age-step]").forEach($=>{$.addEventListener("click",()=>{const A=Number($.dataset.ageStep),S=Number(v.value),U=Number.isFinite(S)?S:o,F=Math.min(Math.max(U+A,a.ageRange.min),a.ageRange.max);v.value=String(F),j("age",""),R()})}),u.querySelectorAll('input[name="origin"]').forEach($=>{$.addEventListener("change",()=>{j("origin",""),R()})}),k.forEach($=>{$.addEventListener("click",()=>oe($.dataset.trait))}),u.querySelectorAll('input[name="cap"], input[name="clothing"]').forEach($=>{$.addEventListener("change",R)}),u.addEventListener("submit",$=>{$.preventDefault();const A=T(),{valid:S,errors:U,normalized:F}=Uo(A,a);if(ne(U),!S){const ce=["name","age","origin","traits"].find(qe=>U[qe]);ce==="name"?L.focus():ce==="age"?v.focus():ce==="origin"?u.querySelector('input[name="origin"]')?.focus():ce==="traits"&&k[0]?.focus();return}const ie=a.origins.find(ce=>ce.id===F.originId),ee=a.traits.filter(ce=>F.traitIds.includes(ce.id)),de=i.find(ce=>ce.id===A.capId)??r,he=t.find(ce=>ce.id===A.clothingId)??s,pe=new Date().toISOString();W.disabled=!0,W.innerHTML=`${_("refresh")} Preparando os cinco dias…`;const J={name:F.name,age:F.age,originId:ie.id,originName:ie.name,traitIds:ee.map(ce=>ce.id),traitNames:ee.map(ce=>ce.name),accentId:de.id,accentName:de.name,accentValue:de.value,accentDeep:de.deep,emblemId:"chama",emblemName:"Chama",emblemIcon:"flame",clothingId:he.id,clothingName:he.name},{persisted:Q}=lr({storyId:a.id,storyTitle:a.title,stage:"loud",createdAt:pe,character:J});Po(J),Q||Ye("O ponto de partida não pôde ser salvo permanentemente neste navegador.",{tone:"error",duration:6e3}),window.location.hash="#/loud"}),R(),{element:y,title:"Criação de personagem · Rumo à LOUD",cleanup(){}}}const Kr=["stadium","tunnel","street","home","gate","locker","field"],Wr=["narration","dialogue","thought"];function Xr(a,e){return Array.isArray(a)?a.every(o=>e.has(o)):!0}function ro(a,e){return Array.isArray(a)?a.some(o=>e.has(o)):!1}function es(a,e){return Array.isArray(a)?a.includes(e):!1}function wt(a,e={}){if(!a||typeof a!="object")return!0;const o=new Set(e.flags??[]),i=e.originId??"",t=e.traitIds??[];return!(a.flags&&!Xr(a.flags,o)||a.anyFlags&&!ro(a.anyFlags,o)||a.notFlags&&ro(a.notFlags,o)||a.origins&&!es(a.origins,i)||a.traits&&!a.traits.some(r=>t.includes(r)))}function Fe(a,e={}){const o=String(e.name??e.first??"você"),t={first:String(e.first??o.split(/\s+/).filter(Boolean)[0]??"você"),name:o,age:String(e.age??""),origin:String(e.originName??"")};return String(a??"").replace(/\{\{(\w+)\}\}/g,(r,s)=>Object.prototype.hasOwnProperty.call(t,s)?t[s]:r)}function as(a,e={}){return(Array.isArray(a?.lines)?a.lines:[]).filter(i=>wt(i.when,e))}function ts(a,e={}){return(Array.isArray(a?.choices)?a.choices:[]).filter(i=>wt(i.when,e))}function os(a,e={}){return(Array.isArray(a?.echoes)?a.echoes:[]).filter(i=>wt(i.when,e))}function B(a){throw new Error(`Estrutura narrativa inválida: ${a}`)}function is(a,e,o){(!a||typeof a!="object")&&B(`cena "${e}" tem uma linha inválida.`),Wr.includes(a.type)||B(`cena "${e}" tem linha com tipo inválido: ${a.type}.`),(typeof a.text!="string"||!a.text.trim())&&B(`cena "${e}" tem uma linha sem texto.`),(a.type==="dialogue"||a.type==="thought")&&(!a.speaker||!o.has(a.speaker))&&B(`cena "${e}" fala de um personagem desconhecido: ${a.speaker??"sem speaker"}.`)}function so(a,e,o,i){(typeof a!="string"||!e.has(a))&&B(`${i} da cena "${o}" aponta para uma cena inexistente: ${a}.`)}function Yo(a,{characterIds:e=[],title:o="conteúdo"}={}){(!a||typeof a!="object")&&B(`${o} não é um objeto.`),(typeof a.id!="string"||!a.id.trim())&&B(`${o} sem id.`),(typeof a.title!="string"||!a.title.trim())&&B(`${o} sem título.`),(!Array.isArray(a.scenes)||a.scenes.length===0)&&B(`${o} não possui cenas.`);const i=new Set(e),t=a.scenes,r=new Set,s=new Map;for(const u of t)(!u||typeof u!="object")&&B(`${o} tem uma cena inválida.`),(typeof u.id!="string"||!u.id.trim())&&B(`${o} tem uma cena sem id.`),r.has(u.id)&&B(`${o} repete a cena "${u.id}".`),r.add(u.id),s.set(u.id,u),(typeof u.title!="string"||!u.title.trim())&&B(`cena "${u.id}" sem título.`),(typeof u.location!="string"||!u.location.trim())&&B(`cena "${u.id}" sem localização.`),(typeof u.time!="string"||!u.time.trim())&&B(`cena "${u.id}" sem horário.`),(!u.background||typeof u.background!="object")&&B(`cena "${u.id}" sem cenário.`),Kr.includes(u.background.kind)||B(`cena "${u.id}" usa cenário desconhecido: ${u.background.kind}.`),(!Array.isArray(u.lines)||u.lines.length===0)&&B(`cena "${u.id}" não possui texto narrativo.`),u.lines.forEach(L=>is(L,u.id,i));for(const u of t)if(u.next!==void 0&&so(u.next,r,u.id,"O próximo passo"),u.choices!==void 0){(!Array.isArray(u.choices)||u.choices.length<2)&&B(`cena "${u.id}" precisa ter pelo menos duas escolhas.`);const L=new Set;for(const v of u.choices)(!v||typeof v!="object")&&B(`cena "${u.id}" tem escolha inválida.`),(typeof v.id!="string"||!v.id.trim())&&B(`cena "${u.id}" tem escolha sem id.`),L.has(v.id)&&B(`cena "${u.id}" repete a escolha "${v.id}".`),L.add(v.id),(typeof v.text!="string"||!v.text.trim())&&B(`cena "${u.id}" tem escolha sem texto.`),so(v.next,r,u.id,`A escolha "${v.id}"`),(!Array.isArray(v.effects)||v.effects.some(k=>typeof k!="string"))&&B(`cena "${u.id}" tem escolha "${v.id}" com efeitos inválidos.`)}(typeof a.start!="string"||!r.has(a.start))&&B(`${o} tem cena inicial inexistente: ${a.start}.`);const c=new Set,d=[a.start];for(;d.length;){const u=d.shift();if(c.has(u))continue;c.add(u);const L=s.get(u);L&&(L.next&&d.push(L.next),Array.isArray(L.choices)&&L.choices.forEach(v=>d.push(v.next)))}const m=[...r].filter(u=>!c.has(u));return m.length&&B(`${o} tem cenas inalcançáveis: ${m.join(", ")}.`),t.some(u=>!u.next&&!u.choices)||B(`${o} não possui uma cena de encerramento.`),!a.ending&&!a.final&&B(`${o} não possui um painel de encerramento.`),!0}function rs(a,{characterIds:e=[],flagIds:o=[]}={}){(!a||typeof a!="object")&&B("O arquivo de finais não é um objeto."),(!Array.isArray(a.endings)||a.endings.length<5)&&B("É necessário registrar pelo menos cinco finais.");const i=new Set(o),t=new Set,r=new Set;for(const s of a.endings){(!s||typeof s!="object")&&B("Há um final inválido."),(typeof s.id!="string"||!s.id.trim())&&B("Há um final sem id."),t.has(s.id)&&B(`O final "${s.id}" está repetido.`),t.add(s.id),(typeof s.letter!="string"||!s.letter.trim())&&B(`O final "${s.id}" não possui letra.`),r.has(s.letter)&&B(`A letra de final "${s.letter}" está repetida.`),r.add(s.letter),Yo(s,{characterIds:e,title:`final ${s.letter}`}),(!s.weights||typeof s.weights!="object"||Array.isArray(s.weights))&&B(`O final "${s.id}" não possui pesos de trajetória.`);for(const[c,d]of Object.entries(s.weights))Number.isFinite(d)||B(`O final "${s.id}" tem peso inválido para "${c}".`),i.size&&!i.has(c)&&B(`O final "${s.id}" usa uma flag não registrada: "${c}".`);(!s.final||typeof s.final!="object")&&B(`O final "${s.id}" não possui painel final.`)}return a.fallback&&!t.has(a.fallback)&&B(`O final de reserva "${a.fallback}" não existe.`),!0}function ss(a,e){const o=e?.endings;if(!Array.isArray(o)||o.length===0)throw new Error("Não há finais disponíveis para resolver esta jornada.");const i=new Set(a??[]),t=e.fallback??o[0].id,r=o.map((d,m)=>{const u=Object.entries(d.weights??{}).reduce((L,[v,k])=>L+(i.has(v)?k:0),0);return{ending:d,score:u,index:m,priority:d.priority??m}}).sort((d,m)=>m.score-d.score||d.priority-m.priority||d.index-m.index),s=r[0],c=r.find(d=>d.ending.id===t)??r[0];return s.score<=0?{ending:c.ending,score:c.score,scores:r}:{ending:s.ending,score:s.score,scores:r}}const ns=Object.assign({"../data/stories/rumo-a-base/chapters/chapter-01.json":()=>ve(()=>import("./chapter-01-VdlSOrZO.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-02.json":()=>ve(()=>import("./chapter-02-CVpgobrO.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-03.json":()=>ve(()=>import("./chapter-03-iBJUxmHM.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-04.json":()=>ve(()=>import("./chapter-04-jc3OBM9-.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-05.json":()=>ve(()=>import("./chapter-05-XtOwJuFv.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-06.json":()=>ve(()=>import("./chapter-06-BimhpMMg.js"),[],import.meta.url)}),cs=Object.assign({"../data/stories/rumo-a-base/characters.json":()=>ve(()=>import("./characters-CtMd3iYx.js"),[],import.meta.url)}),ls=Object.assign({"../data/stories/rumo-a-base/endings/endings.json":()=>ve(()=>import("./endings-D8cs5FPR.js"),[],import.meta.url)}),ds=Object.assign({"../data/stories/rumo-a-base/consequences.json":()=>ve(()=>import("./consequences-C7XnY6Ta.js"),[],import.meta.url)}),Sa=new Map;function Ua(a,e){if(!Sa.has(a)){const o=e().catch(i=>{throw Sa.delete(a),i});Sa.set(a,o)}return Sa.get(a)}function us(a,e){return`../data/stories/${a}/chapters/${e}.json`}function ps(a){return`../data/stories/${a}/characters.json`}function ms(a){return`../data/stories/${a}/endings/endings.json`}function fs(a){return`../data/stories/${a}/consequences.json`}async function kt(a){return Ua(`characters:${a}`,async()=>{const e=cs[ps(a)];if(!e)throw new Error(`Os personagens da história "${a}" não foram encontrados.`);const i=(await e()).default;if(!i||!Array.isArray(i.characters)||i.characters.length===0)throw new Error(`Os personagens da história "${a}" estão em formato inválido.`);for(const t of i.characters)if(!t?.id||!t?.name)throw new Error(`Há um personagem sem id ou nome na história "${a}".`);return i.characters})}async function no(a,e){return Ua(`chapter:${a}:${e}`,async()=>{const o=ns[us(a,e)];if(!o)return null;const t=(await o()).default,r=await kt(a);return Yo(t,{characterIds:r.map(s=>s.id),title:`capítulo ${t?.number??e}`}),t})}async function hs(a){return Ua(`consequences:${a}`,async()=>{const e=ds[fs(a)];return e?(await e()).default:null})}async function rt(a){return Ua(`endings:${a}`,async()=>{const e=ls[ms(a)];if(!e)throw new Error(`Os finais da história "${a}" não foram encontrados.`);const i=(await e()).default,t=await kt(a),r=await hs(a),s=r?.flags?Object.keys(r.flags):[];return rs(i,{characterIds:t.map(c=>c.id),flagIds:s}),i})}let gs=0;const co={short:`
    <path d="M196 196 C191 151 223 116 261 116 C301 116 330 151 326 196 C321 169 306 150 284 144 C264 139 242 147 226 162 C213 174 203 185 196 196Z" fill="#02060b"/>
    <path d="M196 196 C199 170 213 152 235 143 C223 158 215 178 213 201 C204 203 199 202 196 196Z" fill="#04090f"/>`,fade:`
    <path d="M198 190 C197 152 226 121 261 121 C297 121 325 151 324 190 C318 166 304 148 283 143 C261 138 238 146 222 160 C211 170 203 180 198 190Z" fill="#02060b"/>
    <path d="M199 188 C203 162 218 145 240 137 C229 150 221 169 219 194 C210 196 204 194 199 188Z" fill="#04090f"/>`,curly:`
    <path d="M194 200 C184 172 195 144 215 132 C218 116 240 105 261 112 C284 104 307 116 310 134 C331 145 341 174 329 200 C322 176 309 158 288 150 C268 143 245 148 227 162 C211 174 201 186 194 200Z" fill="#02060b"/>
    <g fill="#04090f">
      <circle cx="212" cy="138" r="16"/>
      <circle cx="240" cy="123" r="17"/>
      <circle cx="270" cy="121" r="17"/>
      <circle cx="300" cy="136" r="16"/>
      <circle cx="318" cy="160" r="14"/>
    </g>`,bun:`
    <path d="M196 196 C191 151 223 116 261 116 C301 116 330 151 326 196 C321 169 306 150 284 144 C264 139 242 147 226 162 C213 174 203 185 196 196Z" fill="#02060b"/>
    <circle cx="261" cy="104" r="26" fill="#02060b"/>
    <path d="M196 196 C199 170 213 152 235 143 C223 158 215 178 213 201 C204 203 199 202 196 196Z" fill="#04090f"/>`};function ys(a={}){return co[a.hair]??co.short}function bs(a={},e="#7fb6d9"){return a.accessory==="whistle"?`
      <g transform="translate(214 402)">
        <path d="M0 0 Q-28 18 -22 44" fill="none" stroke="${e}" stroke-opacity="0.4" stroke-width="2"/>
        <circle cx="-22" cy="48" r="7" fill="none" stroke="${e}" stroke-opacity="0.5" stroke-width="2"/>
      </g>`:a.accessory==="notebook"?`
      <g transform="translate(320 432) rotate(-6)">
        <rect width="46" height="62" rx="3" fill="#060d13" stroke="${e}" stroke-opacity="0.32" stroke-width="1.6"/>
        <path d="M8 12 H38 M8 22 H38 M8 32 H30" stroke="${e}" stroke-opacity="0.26" stroke-width="1.4"/>
      </g>`:a.accessory==="headphones"?`
      <g fill="none" stroke="${e}" stroke-opacity="0.45" stroke-width="3">
        <path d="M196 214 C196 160 226 132 261 132 C297 132 326 160 326 214"/>
        <rect x="186" y="204" width="18" height="34" rx="7" fill="#050b12"/>
        <rect x="318" y="204" width="18" height="34" rx="7" fill="#050b12"/>
      </g>`:a.accessory==="apron"?`
      <g>
        <path d="M218 430 L304 430 L316 560 L206 560Z" fill="#0a1116" stroke="${e}" stroke-opacity="0.18" stroke-width="1.6"/>
        <path d="M236 430 L236 402 M286 430 L286 402" stroke="${e}" stroke-opacity="0.18" stroke-width="2"/>
      </g>`:""}function vs(a){return`
    <g fill="none" stroke="${a}" stroke-opacity="0.42" stroke-width="1.8">
      <rect x="222" y="210" width="34" height="24" rx="6"/>
      <rect x="268" y="210" width="34" height="24" rx="6"/>
      <path d="M256 222 H268 M222 218 L208 214 M302 218 L316 214"/>
    </g>`}function xs({name:a="",role:e="",accent:o="#7fb6d9",deep:i="#1c3c55",portrait:t={},className:r="",caption:s=!0}={}){const c=`cast-${++gs}`,d=l(a||"Personagem"),m=l($o(a));return`
  <figure class="cast-portrait ${r}" style="--cast-accent:${o};--cast-deep:${i}">
    <div class="cast-portrait__frame" role="img" aria-label="Retrato de ${d}">
      <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="${c}-bg" cx="50%" cy="26%" r="78%">
            <stop offset="0" stop-color="${i}" stop-opacity="0.92"/>
            <stop offset="0.55" stop-color="#080f18"/>
            <stop offset="1" stop-color="#02050a"/>
          </radialGradient>
          <linearGradient id="${c}-shirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#0b131e"/>
            <stop offset="0.6" stop-color="#060c13"/>
            <stop offset="1" stop-color="#02060a"/>
          </linearGradient>
          <linearGradient id="${c}-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="${o}" stop-opacity="0"/>
            <stop offset="0.48" stop-color="${o}" stop-opacity="0.72"/>
            <stop offset="1" stop-color="${o}" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="${c}-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="${o}" stop-opacity="0.24"/>
            <stop offset="0.55" stop-color="${o}" stop-opacity="0.06"/>
            <stop offset="1" stop-color="${o}" stop-opacity="0"/>
          </radialGradient>
          <filter id="${c}-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="20"/>
          </filter>
        </defs>

        <rect width="520" height="640" fill="url(#${c}-bg)"/>
        <ellipse cx="260" cy="250" rx="220" ry="240" fill="url(#${c}-halo)"/>
        <text x="260" y="366" text-anchor="middle" fill="${o}" opacity="0.05" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="330" font-weight="500">${m}</text>
        <g opacity="0.7" filter="url(#${c}-blur)">
          <ellipse cx="360" cy="252" rx="120" ry="180" fill="${o}" opacity="0.1"/>
        </g>

        <g>
          <path d="M236 276 L286 276 L294 380 L228 380Z" fill="#080e16"/>
          <path d="M68 640 C76 516 124 434 206 398 L260 374 L314 398 C396 434 444 516 452 640Z" fill="url(#${c}-shirt)"/>
          <path d="M218 360 C238 398 282 398 302 360 L294 344 L260 334 L226 344Z" fill="#04090f"/>
          <path d="M218 360 C238 398 282 398 302 360" fill="none" stroke="${o}" stroke-opacity="0.34" stroke-width="2.2"/>
          ${bs(t,o)}

          <path d="M259 124 C296 124 323 153 325 193 C326 219 318 242 304 259 C293 273 278 283 260 286 C242 283 227 273 216 259 C202 242 194 219 195 193 C197 153 224 124 259 124Z" fill="#0a111a"/>
          ${ys(t)}
          <path d="M324 204 C335 201 340 209 337 222 C334 235 327 241 320 238" fill="#080e16" opacity="0.9"/>
          <path d="M260 286 C280 282 297 269 307 253 C316 237 322 217 322 197 C321 229 308 259 288 275 C279 281 270 284 260 286Z" fill="#04090f" opacity="0.6"/>
          ${t.glasses?vs(o):""}
          <path d="M197 193 C198 164 214 140 239 129" fill="none" stroke="${o}" stroke-opacity="0.38" stroke-width="2.4"/>
          <path d="M199 205 C202 237 216 260 238 275" fill="none" stroke="${o}" stroke-opacity="0.24" stroke-width="1.8"/>
          <path d="M211 322 C233 340 287 340 309 322" fill="none" stroke="${o}" stroke-opacity="0.1" stroke-width="1.4"/>
          <path d="M84 640 C88 534 130 454 200 418" fill="none" stroke="url(#${c}-rim)" stroke-width="2.4" opacity="0.65"/>
        </g>

        <g fill="${o}" opacity="0.36">
          <circle cx="88" cy="184" r="1.3"/>
          <circle cx="408" cy="128" r="1.7" opacity="0.5"/>
          <circle cx="440" cy="318" r="1.1"/>
          <circle cx="116" cy="392" r="1.5" opacity="0.3"/>
        </g>
        <path d="M70 640 C80 548 116 468 182 426" fill="none" stroke="#d8e9f5" stroke-opacity="0.04" stroke-width="26"/>
      </svg>
      <span class="cast-portrait__glow"></span>
    </div>
    ${s?`<figcaption class="cast-portrait__caption">
            ${e?`<span class="cast-portrait__role">${l(e)}</span>`:""}
            <span class="cast-portrait__name">${d}</span>
          </figcaption>`:""}
  </figure>`}function Lt(a,e,{speedMs:o=32,onDone:i}={}){if(!a)return{stop(){},restart(){}};const t=Array.from(e);let r=0,s=null,c=!1;a.classList.add("typewriter"),a.innerHTML='<span class="typewriter__text"></span><span class="typewriter__caret" aria-hidden="true"></span>';const d=a.querySelector(".typewriter__text");function m(){window.clearTimeout(s),s=null,d.textContent=e,c=!0,a.classList.add("is-complete"),i?.()}function y(){if(c)return;if(r>=t.length){m();return}d.textContent+=t[r];const L=t[r];r+=1;const v=".!?".includes(L)?o*6:",;:".includes(L)?o*3:o;s=window.setTimeout(y,v)}function u(){if(window.clearTimeout(s),s=null,r=0,c=!1,a.classList.remove("is-complete"),d.textContent="",!o){m();return}s=window.setTimeout(y,240)}return u(),{stop(){window.clearTimeout(s),s=null,c=!0},restart:u,complete:m}}const st=["","I","II","III","IV","V","VI"],$s={street:"Rua",home:"Casa",gate:"Portão",locker:"Vestiário",field:"Campo",stadium:"Estádio",tunnel:"Túnel"},ws={street:"target",home:"user",gate:"lock",locker:"bookmark",field:"target",stadium:"star",tunnel:"arrowRight"};function ks(){const a=document.createElement("main");return a.className="screen screen--centered",a.dataset.screen="journey",a.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${_("bookmark")}</span>
      <h2>Nenhuma jornada preparada</h2>
      <p>Escolha uma história e crie seu personagem para começar o Capítulo I.</p>
      <a class="btn btn--primary" href="#/stories">Explorar histórias</a>
    </div>`,{element:a,title:"Jornada",cleanup(){}}}function lo(a){const e=document.createElement("main");return e.className="screen screen--centered",e.dataset.screen="journey",e.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${_("lock")}</span>
      <h2>Não foi possível retomar</h2>
      <p>${l(a)}</p>
      <a class="btn btn--primary" href="#/stories">Ver histórias disponíveis</a>
    </div>`,{element:e,title:"Jornada indisponível",cleanup(){}}}async function Ls(){const a=ua();if(!a)return ks();const e=await Ha(a.storyId);if(!e)return lo("A história vinculada a esta jornada não está mais no catálogo.");if(e.availability!=="available")return lo("A história vinculada a esta jornada está temporariamente indisponível.");const o=await kt(e.id),i=Oe(),t=a.character,r=o.find(x=>x.id==="player")??{},s=new Map(o.map(x=>[x.id,{id:x.id,name:x.id==="player"?t.name:x.name,role:x.role??"",accent:x.id==="player"?t.accentValue??x.accent:x.accent,deep:x.deep??"#1c3c55",portrait:x.id==="player"?r.portrait??{}:x.portrait??{}}]));s.set("player",{...s.get("player")??{},name:t.name,role:"Você",accent:t.accentValue??"#7fb6d9",deep:"#1c3c55",portrait:r.portrait??{}});const c=document.createElement("main");c.className="screen screen--reader",c.dataset.screen="reader",c.innerHTML=`
    <div class="reader" data-reader>
      <div class="reader__backdrop" data-backdrop></div>
      <div class="reader__atmosphere" aria-hidden="true"></div>

      <header class="reader__top">
        <a class="reader__exit" href="#/menu" aria-label="Voltar ao menu">
          ${_("arrowLeft")}<span>Menu</span>
        </a>
        <div class="reader__heading">
          <span class="reader__chapter" data-chapter-label></span>
          <span class="reader__chapter-title" data-chapter-title></span>
        </div>
        <div
          class="reader__progress"
          role="progressbar"
          aria-label="Progresso da jornada"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
          data-progress-wrap
        >
          <span data-progress></span>
        </div>
      </header>

      <div class="reader__scene-meta" data-scene-meta>
        <span class="reader__scene-location" data-location></span>
        <span class="reader__scene-sep" aria-hidden="true"></span>
        <span class="reader__scene-time" data-time></span>
      </div>

      <div class="reader__portrait" data-portrait></div>

      <section class="reader__panel" data-panel aria-label="Narrativa">
        <div class="reader__panel-head">
          <span class="reader__speaker" data-speaker></span>
          <span class="reader__counter" data-counter></span>
        </div>
        <div class="reader__text" data-text aria-live="polite"></div>
        <div class="reader__actions" data-actions hidden></div>
        <div class="reader__foot">
          <span class="reader__hint" data-hint>
            <span class="reader__pulse" aria-hidden="true"></span>
            Clique ou pressione espaço para continuar
          </span>
          <button class="reader__next" type="button" data-next>
            Continuar ${_("arrowRight")}
          </button>
        </div>
      </section>

      <div class="reader__overlay" data-overlay hidden>
        <div class="reader__overlay-inner" data-overlay-inner></div>
      </div>
    </div>
  `;const d=c.querySelector("[data-reader]"),m=c.querySelector("[data-backdrop]"),y=c.querySelector("[data-chapter-label]"),u=c.querySelector("[data-chapter-title]"),L=c.querySelector("[data-progress-wrap]"),v=c.querySelector("[data-progress]"),k=c.querySelector("[data-scene-meta]"),V=c.querySelector("[data-location]"),ae=c.querySelector("[data-time]"),Y=c.querySelector("[data-portrait]"),se=c.querySelector("[data-panel]"),M=c.querySelector("[data-speaker]"),P=c.querySelector("[data-counter]"),O=c.querySelector("[data-text]"),W=c.querySelector("[data-actions]"),H=c.querySelector("[data-hint]"),q=c.querySelector("[data-next]"),T=c.querySelector("[data-overlay]"),R=c.querySelector("[data-overlay-inner]"),f={story:e,journey:a,character:t,castById:s,container:null,chapter:null,ending:null,isEnding:!1,scene:null,sceneId:null,lines:[],lineIndex:0,mode:"loading",typewriter:null,typed:!1,busy:!1,flags:new Set};let j=xe(e.id)??ut(e.id,"chapter-01");function ne(){return j=xe(e.id)??j,f.flags=new Set(j.flags),j}function oe(){return{name:t.name,first:t.name.split(/\s+/).filter(Boolean)[0]??t.name,age:t.age,originId:t.originId,originName:t.originName,traitIds:t.traitIds??[],flags:f.flags}}function $(){if(f.isEnding&&f.ending){y.textContent=`Final ${f.ending.letter}`,u.textContent=f.ending.title;return}f.chapter&&(y.textContent=`Capítulo ${st[f.chapter.number]??f.chapter.number}`,u.textContent=f.chapter.title)}function A(){if(!f.container)return;const x=f.container.scenes??[],C=Math.max(0,x.findIndex(ye=>ye.id===f.scene?.id)),X=f.lines.length?(f.lineIndex+1)/f.lines.length:1,te=f.mode==="final"?100:Math.round(ke((C+X)/Math.max(x.length,1),0,1)*100);v.style.width=`${te}%`,L.setAttribute("aria-valuenow",String(te))}function S(){if(!f.lines.length){P.textContent="";return}P.textContent=`${String(f.lineIndex+1).padStart(2,"0")} / ${String(f.lines.length).padStart(2,"0")}`}function U(x){const C=x.background?.kind??"field";return`
      <div class="reader-sigil">
        <span class="reader-sigil__icon">${_(ws[C]??"spark")}</span>
        <span class="reader-sigil__kind">${l($s[C]??"Cena")}</span>
        <span class="reader-sigil__location">${l(x.location)}</span>
      </div>`}function F(x){if(x.type==="narration")return{label:"Narração",tone:"narration",cast:null};if(x.type==="thought")return{label:t.name,tone:"thought",cast:f.castById.get("player")};const C=f.castById.get(x.speaker)??{name:x.speaker??"Alguém",role:"",accent:"#8fb6c9",deep:"#233d4a",portrait:{}};return{label:C.name,tone:"dialogue",cast:C}}function ie(){const x=f.scene;if(!x||!f.lines.length){ta();return}const C=f.lines[f.lineIndex],X=Fe(C.text,oe()),te=F(C);M.className=`reader__speaker reader__speaker--${te.tone}`,M.textContent=te.label,O.className=`reader__text reader__text--${te.tone}`,te.cast?Y.innerHTML=xs({...te.cast,caption:!0,className:"cast-portrait--reader"}):Y.innerHTML=U(x),W.hidden=!0,W.innerHTML="",H.hidden=!1,q.hidden=!1,f.mode="scene",f.typed=!1,f.typewriter?.stop(),f.typewriter=Lt(O,X,{speedMs:i.reducedMotion?0:ht(i.textSpeed),onDone:()=>{f.typed=!0,q.classList.add("is-ready")}}),q.classList.remove("is-ready"),S(),A(),tt(x.id,f.lineIndex),ne()}function ee(x){V.textContent=x.location,ae.textContent=x.time,k.hidden=!1,d.style.setProperty("--reader-accent",x.background?.accent??"#7fb6d9")}function de(x){m.innerHTML=ya({kind:x.background?.kind??"field",idPrefix:`reader-${x.id}`,variant:x.background?.variant??"day",seed:x.background?.seed??7,accent:x.background?.accent??"#7fb6d9",veil:"bottom",className:"scene--reader"})}function he(x){const C=f.container?.scenes??[],X=C.find(te=>te.id===x)??C[0];X&&(f.scene=X,f.sceneId=X.id,f.lines=as(X,oe()),f.lineIndex=ke(f.lineIndex,0,Math.max(f.lines.length-1,0)),de(X),ee(X),ie())}function pe(x){f.sceneId=x,f.lineIndex=0,f.mode="scene",tt(x,0),ne(),he(x)}function J(x){f.mode="choice",W.hidden=!1,W.innerHTML=`
      <p class="reader__prompt">${_("spark")} O que você faz?</p>
      <div class="reader__choices">
        ${x.map((C,X)=>`
            <button class="reader-choice" type="button" data-choice="${l(C.id)}">
              <span class="reader-choice__index">${String(X+1).padStart(2,"0")}</span>
              <span class="reader-choice__text">${l(Fe(C.text,oe()))}</span>
              <span class="reader-choice__icon">${_("arrowRight")}</span>
            </button>`).join("")}
      </div>`,H.hidden=!0,q.hidden=!0,W.querySelectorAll("[data-choice]").forEach(C=>{C.addEventListener("click",X=>{X.stopPropagation();const te=x.find(ye=>ye.id===C.dataset.choice);te&&(Ei(te.id,te.effects??[]),ne(),pe(te.next))})})}function Q(x,C=""){R.innerHTML=x,T.hidden=!1,d.classList.add("is-overlay"),C&&d.classList.add(`is-${C}`)}function ce(){T.hidden=!0,R.innerHTML="",d.classList.remove("is-overlay","is-interlude","is-final","is-loading")}function qe(x="Abrindo o próximo capítulo…"){Q(`<div class="reader-loading">
        <span class="reader-loading__ring" aria-hidden="true"></span>
        <p>${l(x)}</p>
      </div>`,"loading")}function E(){const x=f.container,C=x.ending;if(!C)return;Ai(x.id,C.next??null),ne(),f.mode="interlude";const X=os(C,oe()),ye=f.story.chapters?.find(Pe=>Pe.id===C.next)?.number??"";Q(`<div class="reader-interlude">
        <div class="reader-interlude__body">
          <p class="eyebrow"><span class="eyebrow__line"></span> ${l(C.eyebrow??"Fim do capítulo")}</p>
          <h2>${l(C.title??x.title)}</h2>
          <p class="reader-interlude__text">${l(Fe(C.text??"",oe()))}</p>
          ${X.length?`<ul class="reader-echoes">
                  ${X.map(Pe=>`<li>${_("spark")}<span>${l(Fe(Pe.text,oe()))}</span></li>`).join("")}
                </ul>`:""}
          ${C.nextTease?`<p class="reader-interlude__tease">${l(Fe(C.nextTease,oe()))}</p>`:""}
          <div class="reader-interlude__actions">
            ${C.resolveEnding?`<button class="btn btn--primary btn--large" type="button" data-resolve>
                    Ver o resultado ${_("arrowRight")}
                  </button>`:`<button class="btn btn--primary btn--large" type="button" data-advance-chapter>
                    Continuar para o Capítulo ${l(String(ye))} ${_("arrowRight")}
                  </button>`}
            <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
          </div>
        </div>
      </div>`,"interlude"),R.querySelector("[data-advance-chapter]")?.addEventListener("click",()=>ue(C.next)),R.querySelector("[data-resolve]")?.addEventListener("click",()=>ba())}function me(x){Ii(),ne(),f.mode="final",A();const C=t.name,X=f.ending?.letter??x.letter??"?";Q(`<div class="reader-final">
        <p class="reader-final__letter" aria-hidden="true">${l(X)}</p>
        <div class="reader-final__body">
          <p class="eyebrow"><span class="eyebrow__line"></span> ${l(x.eyebrow??"Final")}</p>
          <h2>${l(x.title??"O nome na lista")}</h2>
          <p class="reader-final__text">${l(Fe(x.text??"",oe()))}</p>
          <p class="reader-final__tone">${l(x.tone??"")}</p>
          <div class="reader-final__summary">
            <span>${l(C)}</span>
            <span aria-hidden="true">·</span>
            <span>${t.age} anos</span>
            <span aria-hidden="true">·</span>
            <span>${l(f.story.title)}</span>
          </div>
          <div class="reader-final__actions">
            <button class="btn btn--primary btn--large" type="button" data-replay>
              Jogar novamente ${_("refresh")}
            </button>
            <a class="btn btn--quiet" href="#/story/${l(f.story.id)}">Rever a história</a>
            <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
          </div>
        </div>
      </div>`,"final"),document.title=`Final ${X} · ${x.title??"Final"} · LIFE: YOUR STORY`,R.querySelector("[data-replay]")?.addEventListener("click",()=>je())}async function Ce(x){const C=await no(e.id,x);if(!C)throw new Error(`Capítulo "${x}" não encontrado.`);xe(e.id)?.chapterId!==x&&Si(x),ne(),f.container=C,f.chapter=C,f.ending=null,f.isEnding=!1,f.sceneId=C.start,f.lineIndex=0,f.mode="scene",tt(C.start,0),ne(),$(),he(C.start)}async function be(x,C=null){const te=(await rt(e.id)).endings.find(ye=>ye.id===x);if(!te)throw new Error("O final desta jornada não foi encontrado.");f.container=te,f.ending=te,f.isEnding=!0,f.mode="ending",f.sceneId=C&&te.scenes.some(ye=>ye.id===C)?C:te.start,f.lineIndex=xe(e.id)?.lineIndex??0,$(),he(f.sceneId)}async function Ja(x){const X=(await rt(e.id)).endings.find(te=>te.id===x);if(!X)throw new Error("O final desta jornada não foi encontrado.");f.ending=X,f.container=X,f.isEnding=!0,$(),me(X.final)}async function ue(x){if(!(f.busy||!x)){f.busy=!0,qe(`Abrindo o Capítulo ${st[f.story.chapters?.find(C=>C.id===x)?.number]??""}…`);try{await Ce(x),ce(),document.title=`${f.chapter.title} · LIFE: YOUR STORY`}catch(C){console.error(C),Q(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível abrir o próximo capítulo.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{f.busy=!1}}}async function ba(){if(!f.busy){f.busy=!0,qe("Lendo a lista…");try{const x=await rt(e.id),{ending:C}=ss([...f.flags],x);Oi(C.id,C.start),ne(),f.container=C,f.ending=C,f.isEnding=!0,f.sceneId=C.start,f.lineIndex=0,f.mode="ending",ce(),$(),he(C.start),document.title=`${C.title} · LIFE: YOUR STORY`}catch(x){console.error(x),Q(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível abrir o resultado.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{f.busy=!1}}}async function je(){if(!f.busy){f.busy=!0,qe("Voltando ao primeiro apito…");try{ut(e.id,"chapter-01"),ne(),f.isEnding=!1,f.ending=null,ce(),await Ce("chapter-01"),document.title=`${f.chapter.title} · LIFE: YOUR STORY`}catch(x){console.error(x),Q(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível reiniciar a jornada.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{f.busy=!1}}}function ta(){const x=f.scene;if(!x)return;const C=ts(x,oe());if(C.length){J(C);return}if(x.next){pe(x.next);return}if(f.isEnding){me(f.container.final);return}E()}function Re(){if(f.mode==="scene"){if(!f.lines.length){ta();return}if(!f.typed){f.typewriter?.complete();return}if(f.lineIndex<f.lines.length-1){f.lineIndex+=1,ie();return}ta()}}async function va(){if(ne(),j.endingComplete&&j.endingId){await Ja(j.endingId);return}if(j.endingId){await be(j.endingId,j.sceneId);return}const x=j.chapterId??"chapter-01",C=await no(e.id,x);if(!C)throw new Error(`Capítulo "${x}" não encontrado.`);if(f.container=C,f.chapter=C,f.isEnding=!1,$(),j.chapterComplete){f.sceneId=C.scenes[0]?.id??C.start,E();return}const X=j.sceneId&&C.scenes.some(te=>te.id===j.sceneId)?j.sceneId:C.start;f.sceneId=X,f.lineIndex=j.lineIndex??0,he(X)}se.addEventListener("click",x=>{x.target.closest("button, a, [data-actions]")||Re()}),d.addEventListener("click",x=>{x.target.closest("a, button, [data-overlay], .reader__top, .reader__scene-meta, .reader__portrait")||Re()}),q.addEventListener("click",x=>{if(x.stopPropagation(),!f.typed){f.typewriter?.complete();return}Re()});function Ve(x){x.defaultPrevented||x.target?.closest?.('input, textarea, select, [contenteditable="true"], button, a')||f.mode==="scene"&&(x.key===" "||x.key==="Enter"||x.key==="ArrowRight")&&(x.preventDefault(),Re())}window.addEventListener("keydown",Ve);try{await va()}catch(x){console.error(x),Q(`<div class="reader-loading reader-loading--error">
        <p>Não foi possível carregar esta parte da história.</p>
        <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
      </div>`,"loading")}const Ya=f.chapter?`Capítulo ${st[f.chapter.number]??f.chapter.number} · ${f.chapter.title}`:f.ending?`Final ${f.ending.letter} · ${f.ending.title}`:e.title;return{element:c,title:Ya,cleanup(){f.typewriter?.stop(),window.removeEventListener("keydown",Ve)}}}let _s=0;const uo={moletom:{body:"#1b2a3a",bodyDeep:"#0c1622",trim:"#2c4359",inner:"#101c29"},camisa:{body:"#e8eef2",bodyDeep:"#9aaab6",trim:"#19c2b8",inner:"#d7e1e7"},jaqueta:{body:"#24384e",bodyDeep:"#101d2b",trim:"#6f8aa3",inner:"#162535"}},po={moletom:{main:"#1d2c3d",deep:"#0e1722"},camisa:{main:"#2a3f55",deep:"#152233"},jaqueta:{main:"#1b2a3c",deep:"#0d1620"}};function Ms(a,e){switch(a){case"curly":return`<g fill="${e}">
        <circle cx="119" cy="128" r="30"/><circle cx="151" cy="112" r="34"/>
        <circle cx="193" cy="112" r="34"/><circle cx="221" cy="132" r="28"/>
        <circle cx="108" cy="160" r="20"/><circle cx="232" cy="160" r="20"/>
      </g>`;case"long":return`<g fill="${e}">
        <path d="M106 144 C92 226 100 300 124 332 L152 306 C128 258 126 196 132 156Z"/>
        <path d="M214 144 C228 226 220 300 196 332 L168 306 C192 258 194 196 188 156Z"/>
        <path d="M108 150 C104 92 130 62 160 62 C190 62 216 92 212 150 Z"/>
      </g>`;case"bun":return`<g fill="${e}">
        <circle cx="160" cy="54" r="26"/>
        <path d="M108 152 C104 94 130 64 160 64 C190 64 216 94 212 152 Z"/>
      </g>`;case"fade":return`<g fill="${e}">
        <path d="M110 148 C112 96 134 70 160 70 C186 70 208 96 210 148 C190 128 130 128 110 148Z"/>
        <path d="M108 150 C112 168 120 178 130 182 L130 148 C122 148 114 148 108 150Z" opacity="0.75"/>
      </g>`;default:return`<g fill="${e}">
        <path d="M108 150 C104 94 130 62 160 62 C190 62 216 94 212 150 C196 128 178 118 160 118 C142 118 124 128 108 150Z"/>
      </g>`}}function qs({color:a,deep:e,backwards:o}){const i=o?`<path d="M84 120 C104 104 134 98 160 100 L160 118 C132 116 108 124 88 140Z" fill="${e}"/>`:`<path d="M160 98 C196 98 226 112 240 136 C216 144 188 140 168 128Z" fill="${e}"/>`;return`<g>
    ${o?i:""}
    <path d="M108 122 C108 84 132 64 160 64 C188 64 212 84 212 122 Z" fill="${a}"/>
    <path d="M108 122 C132 112 188 112 212 122 L210 134 C188 122 132 122 110 134 Z" fill="${e}" opacity="0.38"/>
    ${o?"":i}
    <circle cx="160" cy="64" r="4" fill="${e}" opacity="0.7"/>
    <path d="M142 94 L160 82 L178 94 L160 104Z" fill="${e}" opacity="0.5"/>
  </g>`}function Cs(a,e,o){return`<path d="M${a[0]} ${a[1]} L${e[0]} ${e[1]} L${o[0]} ${o[1]}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}function mo({side:a,pose:e,skin:o,sleeve:i,trim:t}){const r=a==="left"?[104,260]:[216,260],s={idle:{left:{elbow:[86,360],hand:[78,456]},right:{elbow:[234,360],hand:[242,456]}},talk:{left:{elbow:[86,360],hand:[78,456]},right:{elbow:[238,336],hand:[276,288]}},point:{left:{elbow:[86,360],hand:[78,456]},right:{elbow:[240,330],hand:[300,300]}},aim:{left:{elbow:[82,352],hand:[128,332]},right:{elbow:[238,352],hand:[192,332]}},guard:{left:{elbow:[92,368],hand:[198,366]},right:{elbow:[228,368],hand:[122,366]}},phone:{left:{elbow:[86,360],hand:[112,436]},right:{elbow:[236,322],hand:[246,246]}}},c=(s[e]??s.idle)[a],d=a==="left"?[96,330]:[224,330],m=10,y=`<circle cx="${c.hand[0]}" cy="${c.hand[1]}" r="${m}" fill="${o}"/>
    <circle cx="${c.hand[0]}" cy="${c.hand[1]}" r="${m}" fill="none" stroke="${o}" stroke-width="2" opacity="0.55"/>`;return`<g>
    ${Cs(r,c.elbow,c.hand)}
    <path d="M${r[0]} ${r[1]} L${c.elbow[0]} ${c.elbow[1]}" fill="none" stroke="${i}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${r[0]} ${r[1]} L${d[0]} ${d[1]}" fill="none" stroke="${t}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>
    <path d="M${c.elbow[0]} ${c.elbow[1]} L${c.hand[0]} ${c.hand[1]}" fill="none" stroke="${o}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    ${y}
    <rect x="${c.hand[0]-12}" y="${c.hand[1]-3}" width="24" height="7" rx="3.5" fill="${t}" opacity="0.45"/>
  </g>`}function Es({name:a="Davi",look:e={},accent:o="#19c2b8",deep:i="#0b4f4a",clothingId:t="moletom",pose:r="idle",flip:s=!1,className:c="",active:d=!1,accessory:m=""}={}){const y=`loud-figure-${++_s}`,u=e.skin??"#8a5a3b",L=e.hair??"#1c1410",v=e.style??"cap",k=uo[t]??uo.moletom,V=po[t]??po.moletom;e.shirt??k.trim;const ae=v==="cap"||v==="capBack",Y=v==="capBack",se=l(a||"Davi"),M=s?"translate(320 0) scale(-1 1)":"";return`
  <div class="loud-figure ${c} ${d?"is-active":""}" style="--lf-accent:${o};--lf-deep:${i}" role="img" aria-label="${se} em cena">
    <svg viewBox="0 0 320 760" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="${y}-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${k.body}"/>
          <stop offset="1" stop-color="${k.bodyDeep}"/>
        </linearGradient>
        <linearGradient id="${y}-pants" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${V.main}"/>
          <stop offset="1" stop-color="${V.deep}"/>
        </linearGradient>
        <linearGradient id="${y}-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${u}"/>
          <stop offset="1" stop-color="${u}" stop-opacity="0.82"/>
        </linearGradient>
        <radialGradient id="${y}-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="${o}" stop-opacity="0.26"/>
          <stop offset="1" stop-color="${o}" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <ellipse cx="160" cy="728" rx="116" ry="24" fill="#000" opacity="0.34"/>
      <ellipse cx="160" cy="420" rx="160" ry="300" fill="url(#${y}-glow)" opacity="0.5"/>

      <g transform="${M}">
        <!-- pernas -->
        <g>
          <path d="M132 470 L124 602 L120 704" fill="none" stroke="url(#${y}-pants)" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M188 470 L196 602 L200 704" fill="none" stroke="url(#${y}-pants)" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M126 606 L190 606" stroke="${V.deep}" stroke-width="3" opacity="0.5"/>
          <rect x="92" y="696" width="60" height="34" rx="14" fill="#0a1018"/>
          <rect x="170" y="692" width="62" height="34" rx="14" fill="#0a1018"/>
          <path d="M98 712 L150 712 M174 708 L226 708" stroke="${o}" stroke-width="3" opacity="0.42"/>
        </g>

        <!-- tronco -->
        <path d="M96 246 C96 224 120 212 160 212 C200 212 224 224 224 246 L216 486 C216 500 194 510 160 510 C126 510 104 500 104 486 Z" fill="url(#${y}-body)"/>
        <path d="M108 486 L212 486 L210 506 C188 514 132 514 110 506 Z" fill="${k.bodyDeep}"/>

        ${t==="camisa"?`<path d="M128 222 L160 268 L192 222 L178 210 L160 244 L142 210 Z" fill="${k.inner}"/>
               <path d="M160 268 L160 488" stroke="${k.trim}" stroke-width="3" opacity="0.35"/>
               <path d="M118 230 L104 262 L122 274Z" fill="${k.body}"/>
               <path d="M202 230 L216 262 L198 274Z" fill="${k.body}"/>`:t==="jaqueta"?`<path d="M126 218 L160 262 L194 218 L184 208 L160 240 L136 208 Z" fill="${k.inner}"/>
                 <path d="M160 262 L160 498" stroke="${k.trim}" stroke-width="5"/>
                 <path d="M128 226 L160 262 L192 226" fill="none" stroke="${k.trim}" stroke-width="4"/>
                 <circle cx="160" cy="300" r="4" fill="${k.trim}"/>
                 <circle cx="160" cy="360" r="4" fill="${k.trim}"/>
                 <circle cx="160" cy="420" r="4" fill="${k.trim}"/>`:`<path d="M116 232 C136 216 184 216 204 232" fill="none" stroke="${k.trim}" stroke-width="5" opacity="0.55"/>
                 <path d="M132 224 C138 258 182 258 188 224" fill="none" stroke="${k.trim}" stroke-width="6" stroke-linecap="round"/>
                 <path d="M146 246 L140 342 M174 246 L180 342" stroke="${k.trim}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
                 <circle cx="140" cy="346" r="4" fill="${k.trim}"/>
                 <circle cx="180" cy="346" r="4" fill="${k.trim}"/>
                 <path d="M124 430 C124 408 196 408 196 430 L196 466 C180 476 140 476 124 466 Z" fill="${k.bodyDeep}" opacity="0.8"/>
                 <path d="M126 432 L194 432" stroke="${k.trim}" stroke-width="3" opacity="0.4"/>`}

        ${m==="backpack"?`<path d="M108 250 C88 300 92 390 112 446 L134 440 C116 382 116 300 132 258Z" fill="#1a2a3a" stroke="${k.trim}" stroke-width="2" opacity="0.9"/>`:""}

        <!-- pescoço e cabeça -->
        <path d="M146 190 L146 224 C146 238 174 238 174 224 L174 190 Z" fill="${u}"/>
        <path d="M146 202 C154 216 166 216 174 202 L174 190 L146 190Z" fill="#000" opacity="0.16"/>
        <ellipse cx="107" cy="152" rx="9" ry="17" fill="${u}"/>
        <ellipse cx="213" cy="152" rx="9" ry="17" fill="${u}"/>
        <ellipse cx="160" cy="150" rx="54" ry="62" fill="url(#${y}-skin)"/>

        ${Ms(v,L)}
        ${ae?qs({color:o,deep:i,backwards:Y}):""}

        <path d="M130 134 C138 126 150 126 158 132" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/>
        <path d="M162 132 C170 126 182 126 190 134" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="141" cy="152" rx="8" ry="9.5" fill="#f4efe8"/>
        <ellipse cx="179" cy="152" rx="8" ry="9.5" fill="#f4efe8"/>
        <circle cx="142" cy="153" r="4.2" fill="#1b1512"/>
        <circle cx="180" cy="153" r="4.2" fill="#1b1512"/>
        <circle cx="143.5" cy="151" r="1.4" fill="#fff" opacity="0.85"/>
        <circle cx="181.5" cy="151" r="1.4" fill="#fff" opacity="0.85"/>
        <path d="M160 158 L157 174 L164 174" fill="none" stroke="${u}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
        <path d="M147 188 C154 194 166 194 173 188" fill="none" stroke="#6b3a34" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M130 170 C136 176 143 178 149 176" fill="none" stroke="${u}" stroke-width="2" opacity="0.35"/>
        <path d="M190 170 C184 176 177 178 171 176" fill="none" stroke="${u}" stroke-width="2" opacity="0.35"/>

        ${mo({side:"left",pose:r,skin:u,sleeve:t==="camisa"?k.body:k.bodyDeep,trim:k.trim})}
        ${mo({side:"right",pose:r,skin:u,sleeve:t==="camisa"?k.body:k.bodyDeep,trim:k.trim})}

        ${r==="phone"?`<g><rect x="236" y="224" width="20" height="36" rx="4" fill="#0a1119" stroke="${o}" stroke-width="2"/><rect x="240" y="230" width="12" height="22" rx="1" fill="${o}" opacity="0.5"/></g>`:""}
        ${r==="aim"?`<g><path d="M122 328 L198 328" stroke="${o}" stroke-width="4" opacity="0.6"/><rect x="146" y="320" width="28" height="18" rx="6" fill="#0a1119" stroke="${o}" stroke-width="2"/></g>`:""}
      </g>
    </svg>
  </div>`}function As(a){const e=Math.max(0,Math.ceil(a/1e3));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function nt(a,e){const o=Ne[a.type]??"Treino";return`
    <div class="loud-game" data-minigame="${l(a.type)}">
      <header class="loud-game__head">
        <div>
          <p class="loud-game__eyebrow">${_("target")} Execução · ${l(o)}</p>
          <h2>${l(o)}</h2>
          <p class="loud-game__instructions">${l(Vi(a))}</p>
        </div>
        <div class="loud-game__meter">
          <span class="loud-game__meter-label">${_("clock")} Tempo</span>
          <strong data-game-timer>00:00</strong>
          <small data-game-progress></small>
        </div>
      </header>
      <div class="loud-game__body" data-game-body>${e}</div>
    </div>`}function Ss(a,e){const o=Ne[a.type]??"Treino",i=e.success,t=[];return a.type==="aim"?(t.push(`${e.hits} de ${e.total} alvos`),t.push(`${Math.round(e.accuracy*100)}% de precisão`)):a.type==="reflex"?(t.push(`${e.hits} de ${e.total} reações`),e.averageReactionMs&&t.push(`média de ${e.averageReactionMs} ms`),e.early&&t.push(`${e.early} saída(s) antecipada(s)`)):t.push(`${e.correct} de ${e.total} leituras certas`),`
    <div class="loud-game loud-game--result ${i?"is-success":"is-failure"}">
      <p class="loud-game__eyebrow">${_(i?"check":"spark")} Execução registrada</p>
      <h2>${l(ja(e))}</h2>
      <div class="loud-game__grade" role="img" aria-label="Execução de ${e.grade} de 100">
        <strong>${e.grade}</strong><span>/ 100</span>
      </div>
      <ul class="loud-game__result-list">
        ${t.map(r=>`<li>${l(r)}</li>`).join("")}
      </ul>
      <p class="loud-game__result-note">${l(i?"A execução ajudou o round, mas a decisão continua sendo avaliada separadamente.":"A execução falhou. O round continua: a decisão ainda pode sustentar o resultado.")}</p>
      <p class="loud-game__result-type">${l(o)} · dificuldade ${Math.round(a.difficulty*100)}%</p>
      <div class="loud-game__actions">
        <button class="loud-btn loud-btn--primary" type="button" data-game-continue>
          Continuar ${_("arrowRight")}
        </button>
      </div>
    </div>`}function Os(a,{spec:e,reducedMotion:o=!1,actorName:i="Davi",onComplete:t}={}){if(!a||!e)return()=>{};const r=new Set,s=new Set;let c=null,d=!1,m=!1;function y(M,P){const O=window.setTimeout(()=>{r.delete(O),m||M()},P);return r.add(O),O}function u(M,P){const O=window.setInterval(()=>{m||M()},P);return s.add(O),O}function L(){r.forEach(M=>window.clearTimeout(M)),r.clear(),s.forEach(M=>window.clearInterval(M)),s.clear(),c!==null&&window.cancelAnimationFrame(c),c=null}function v(M){if(d||m)return;d=!0,L(),a.innerHTML=Ss(e,M);const P=a.querySelector("[data-game-continue]");P?.addEventListener("click",()=>{m||t?.(M)}),P?.focus({preventScroll:!0})}function k(M){const P=a.querySelector("[data-game-timer]");P&&(P.textContent=As(M))}function V(M){const P=a.querySelector("[data-game-progress]");P&&(P.textContent=M)}e.type==="aim"?ae():e.type==="reflex"?Y():se();function ae(){const M=e.timeLimitMs,P=performance.now();let O=0,W=0,H=!1;a.innerHTML=nt(e,`<div class="loud-game__arena" data-game-arena tabindex="0" aria-label="Arena de mira. Use o mouse, toque ou as teclas de 1 a ${e.targetCount}.">
        <div class="loud-game__arena-grid" aria-hidden="true"></div>
        <div class="loud-game__arena-hint">${_("target")} Acerte os ${e.targetCount} alvos antes do tempo acabar.</div>
        <div class="loud-game__targets" data-game-targets></div>
      </div>`);const q=a.querySelector("[data-game-arena]"),T=a.querySelector("[data-game-targets]"),R=[];e.targets.forEach(($,A)=>{const S=document.createElement("button");S.type="button",S.className="loud-game__target",S.dataset.target=$.id,S.style.left=`${$.x}%`,S.style.top=`${$.y}%`,S.style.width=`${e.targetSize}%`,S.setAttribute("aria-label",`${$.label}, tecla ${A+1}`),S.innerHTML=`<span class="loud-game__target-ring" aria-hidden="true"></span><span class="loud-game__target-label">${A+1}</span>`,S.addEventListener("click",U=>{U.stopPropagation(),f(A)}),T.append(S),R.push(S)});function f($){if(H)return;const A=R[$];!A||A.classList.contains("is-hit")||(A.classList.add("is-hit"),A.setAttribute("aria-disabled","true"),O+=1,V(`${O} / ${e.targetCount}`),O>=e.targetCount&&oe())}q.addEventListener("pointerdown",$=>{H||$.target.closest("[data-target]")||(W+=1,q.classList.add("is-miss"),y(()=>q.classList.remove("is-miss"),180))});function j($){if(!H&&/^[1-9]$/.test($.key)){const A=Number($.key)-1;A<e.targets.length&&($.preventDefault(),f(A))}}q.addEventListener("keydown",j),q.focus({preventScroll:!0});const ne=()=>{if(H||m)return;const $=performance.now()-P,A=Math.max(0,M-$);if(k(A),A<=0){oe();return}c=window.requestAnimationFrame(ne)};c=window.requestAnimationFrame(ne),V(`0 / ${e.targetCount}`);function oe(){if(H)return;H=!0,L();const $=Math.min(M,performance.now()-P);v(it(e.type,e,{hits:O,misses:W,elapsedMs:$}))}return()=>{q.removeEventListener("keydown",j)}}function Y(){const M=[];let P=0,O=0,W=null,H=!1,q=!1,T=!1,R=0,f=null,j=null,ne=null;function oe(J){J!==null&&(window.clearTimeout(J),r.delete(J))}a.innerHTML=nt(e,`<div class="loud-game__reflex">
        <div class="loud-game__reflex-copy">
          <p>O sinal aparece depois de um tempo imprevisível. Reaja com espaço, Enter ou toque.</p>
          <p class="loud-game__muted">${e.attempts} tentativas · reação ideal abaixo de ${e.thresholdMs} ms.</p>
        </div>
        <button class="loud-game__reflex-pad is-idle" type="button" data-reflex-pad aria-live="polite">
          <span class="loud-game__reflex-signal" aria-hidden="true">${_("play")}</span>
          <span data-reflex-label>Começar teste</span>
        </button>
        <ol class="loud-game__reflex-log" data-reflex-log></ol>
      </div>`);const $=a.querySelector("[data-reflex-pad]"),A=a.querySelector("[data-reflex-label]"),S=a.querySelector("[data-reflex-log]");k(e.totalTimeMs??2e4),V(`0 / ${e.attempts}`);function U(){if(q||T)return;q=!0,R=performance.now();const J=e.totalTimeMs??2e4;y(he,J+1200),ne=u(()=>{T||k(Math.max(0,J-(performance.now()-R)))},200),F()}function F(){if(T)return;if(O>=e.attempts){he();return}W=null,H=!0,$.className="loud-game__reflex-pad is-waiting",$.querySelector(".loud-game__reflex-signal").innerHTML=_("clock"),A.textContent="Aguarde o sinal…";const J=e.delays[O]??1e3;f=y(()=>{if(f=null,T)return;H=!1,W=performance.now(),$.className="loud-game__reflex-pad is-ready",$.querySelector(".loud-game__reflex-signal").innerHTML=_("spark"),A.textContent="AGORA!",V(`${O} / ${e.attempts}`);const Q=Math.max(700,e.thresholdMs*2);j=y(()=>{j=null,!(T||W===null)&&(M.push(null),ee(`Tentativa ${O+1}: sem reação.`,!1),de())},Q)},o?J*1.15:J)}function ie(){if(!T){if(!q){U();return}if(H){P+=1,M.push(null),oe(f),f=null,ee(`Antecipou a ${O+1}ª tentativa.`,!1),de();return}if(W!==null){const J=performance.now()-W;M.push(J),oe(j),j=null,ee(`Tentativa ${O+1}: ${Math.round(J)} ms`,J<=e.thresholdMs),de()}}}function ee(J,Q){const ce=document.createElement("li");ce.className=Q?"is-good":"is-off",ce.textContent=`${Q?"✓":"·"} ${J}`,S.append(ce)}function de(){if(O+=1,W=null,H=!1,oe(f),oe(j),f=null,j=null,V(`${Math.min(O,e.attempts)} / ${e.attempts}`),O>=e.attempts){he();return}$.className="loud-game__reflex-pad is-idle",$.querySelector(".loud-game__reflex-signal").innerHTML=_("clock"),A.textContent=`Tentativa ${O+1}`,y(F,520)}function he(){T||(T=!0,L(),ne!==null&&window.clearInterval(ne),v(it(e.type,e,{times:M,early:P})))}$.addEventListener("click",ie);function pe(J){(J.key===" "||J.key==="Enter")&&(J.preventDefault(),ie())}return $.addEventListener("keydown",pe),$.focus({preventScroll:!0}),()=>{$.removeEventListener("keydown",pe)}}function se(){const M=e.rounds??[],P=[];let O=0,W=!1,H=!1;const q=e.totalTimeMs??24e3,T=performance.now();a.innerHTML=nt(e,'<div class="loud-game__decision" data-decision-body></div>');const R=a.querySelector("[data-decision-body]");k(q);const f=()=>{if(W||m)return;const S=Math.max(0,q-(performance.now()-T));k(S),S<=0?A():c=window.requestAnimationFrame(f)};c=window.requestAnimationFrame(f);function j(){if(W)return;const S=M[O];if(!S){A();return}H=!1,V(`Pergunta ${O+1} / ${M.length}`),R.innerHTML=`
        <div class="loud-game__question">
          <p class="loud-game__question-index">Situação ${O+1} de ${M.length}</p>
          <h3>${l(S.prompt)}</h3>
          <div class="loud-game__options" role="group" aria-label="Escolha a melhor leitura">
            ${S.options.map((F,ie)=>`
                <button class="loud-game__option" type="button" data-option="${F.id}">
                  <span class="loud-game__option-key">${ie+1}</span>
                  <span class="loud-game__option-text">${l(F.text)}</span>
                  <span class="loud-game__option-shape" aria-hidden="true"></span>
                </button>`).join("")}
          </div>
          <div class="loud-game__feedback" data-decision-feedback hidden></div>
        </div>`,R.querySelector("[data-option]")?.focus({preventScroll:!0})}function ne(S){if(H||W)return;H=!0;const U=M[O];P[O]=S;const F=S===U.correctId;R.querySelectorAll("[data-option]").forEach(ee=>{ee.disabled=!0,ee.dataset.option===U.correctId?ee.classList.add("is-correct"):ee.dataset.option===S&&ee.classList.add("is-wrong")});const ie=R.querySelector("[data-decision-feedback]");ie&&(ie.hidden=!1,ie.className=`loud-game__feedback ${F?"is-good":"is-off"}`,ie.innerHTML=`
          <p class="loud-game__feedback-title">${_(F?"check":"spark")} ${F?"Leitura certa.":"A leitura precisava de outro caminho."}</p>
          <p>${l(U.tip)}</p>
          <button class="loud-btn loud-btn--primary" type="button" data-decision-next>
            ${O>=M.length-1?"Ver execução":"Próxima situação"} ${_("arrowRight")}
          </button>`,ie.querySelector("[data-decision-next]")?.addEventListener("click",oe),ie.querySelector("[data-decision-next]")?.focus({preventScroll:!0}))}function oe(){W||(O+=1,O>=M.length?A():j())}R.addEventListener("click",S=>{const U=S.target.closest("[data-option]");U&&ne(U.dataset.option)});function $(S){if(!W){if(/^[1-9]$/.test(S.key)&&!H){const U=R.querySelectorAll("[data-option]")[Number(S.key)-1];U&&(S.preventDefault(),ne(U.dataset.option));return}(S.key==="Enter"||S.key===" ")&&H&&(S.preventDefault(),oe())}}R.addEventListener("keydown",$);function A(){if(W)return;W=!0,L();const S=M.map((U,F)=>P[F]??null);v(it(e.type,e,{answers:S}))}return j(),()=>{R.removeEventListener("keydown",$)}}return function(){m=!0,L()}}const ma="rumo-a-loud",Ko=5;function fe(a){return String(a).padStart(2,"0")}function Oa(a,e=0){const o=10**e,i=Math.round(Number(a)*o)/o;return`${i>0?"+":""}${i}`}function Wo(a){return Math.round(Number(a)*10)/10}function Is(){const a=document.createElement("main");return a.className="screen screen--centered",a.dataset.screen="loud",a.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${_("stories")}</span>
      <h2>Nenhuma jornada em andamento</h2>
      <p>Rumo à LOUD começa com a criação de Davi. A história ocupa cinco dias e continua de onde você parou.</p>
      <div class="state-panel__actions">
        <a class="btn btn--primary" href="#/create/${ma}">Começar jornada ${_("arrowRight")}</a>
        <a class="btn btn--quiet" href="#/story/${ma}">Rever a história</a>
      </div>
    </div>`,{element:a,title:"Rumo à LOUD",cleanup(){}}}function Ia(a){const e=document.createElement("main");return e.className="screen screen--centered",e.dataset.screen="loud",e.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${_("lock")}</span>
      <h2>Não foi possível abrir a jornada</h2>
      <p>${l(a)}</p>
      <div class="state-panel__actions">
        <a class="btn btn--primary" href="#/story/${ma}">Ver a história</a>
        <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
      </div>
    </div>`,{element:e,title:"Rumo à LOUD",cleanup(){}}}function ct(a){return a.length?`<ul class="loud-chips">${a.map(e=>`<li class="loud-chip loud-chip--${e.tone}"><span>${l(e.label)}</span><strong>${l(e.value)}</strong></li>`).join("")}</ul>`:""}function fo(a,e){const o=[];for(const s of We){const c=Number(e.stats?.[s]??0)-Number(a.stats?.[s]??0);Math.abs(c)>1e-4&&o.push({label:Je[s],value:Oa(c,1),tone:c>0?"good":"bad"})}for(const s of Object.keys(Ra)){const c=Number(e.relationships?.[s]??0)-Number(a.relationships?.[s]??0);c&&o.push({label:Ra[s],value:Oa(c),tone:c>0?"good":"bad"})}const i=Number(e.energy??0)-Number(a.energy??0);i&&o.push({label:"Energia",value:Oa(i),tone:i>0?"good":"bad"});const t=Number(e.money??0)-Number(a.money??0);t&&o.push({label:"Dinheiro",value:Oa(t),tone:t>0?"good":"bad"});const r=Number(e.clock??0)-Number(a.clock??0);return r>0&&o.push({label:"Tempo",value:`+${r} min`,tone:"neutral"}),e.role!==a.role&&e.role&&o.push({label:"Função",value:De[e.role],tone:"good"}),o}function js(a){if(typeof a?.detail=="string"&&a.detail.trim())return a.detail.trim();if(a?.minigame)return`Execução: ${Ne[a.minigame]??"treino"} · decisão e execução contam separado`;if(a?.risk)return`Risco ${a.risk} · o resultado não é garantido`;const e=Object.keys(a?.changes?.stats??{}).find(o=>Je[o]);return e?`Foco em ${Je[e]} · sem resultado garantido`:Number(a?.advance)>0?`${a.advance} min · escolha com consequência`:"Escolha de Davi · sem resultado garantido"}function ho(a,{compact:e=!1}={}){return`<div class="loud-bars ${e?"loud-bars--compact":""}">${We.map(o=>{const i=ke(Number(a?.[o]??0),0,100);return`<div class="loud-bar">
      <div class="loud-bar__top"><span>${Je[o]}</span><strong>${Wo(i)}</strong></div>
      <div class="loud-bar__track"><span style="width:${Math.max(2,i)}%"></span></div>
    </div>`}).join("")}</div>`}function Ns(a){return`<div class="loud-bars loud-bars--compact">${Object.keys(Ra).map(e=>{const o=ke(Number(a?.[e]??0),0,100);return`<div class="loud-bar loud-bar--relation">
        <div class="loud-bar__top"><span>${Ra[e]}</span><strong>${Math.round(o)}</strong></div>
        <div class="loud-bar__track"><span style="width:${Math.max(2,o)}%"></span></div>
      </div>`}).join("")}</div>`}function go(a,e,o){return Array.from({length:e},(i,t)=>`<span class="loud-score__dot ${t<a?`is-filled is-${o}`:""}" aria-hidden="true"></span>`).join("")}function lt(a,e){const o=Number(e.target)||Ko,i=Number(a.us)||0,t=Number(a.them)||0;return`<div class="loud-score">
    <div class="loud-score__side loud-score__side--us">
      <span class="loud-score__name">Vila Nova</span>
      <strong class="loud-score__number">${i}</strong>
      <div class="loud-score__dots">${go(i,o,"us")}</div>
    </div>
    <div class="loud-score__middle">
      <span class="loud-score__x">×</span>
      <span class="loud-score__target">Primeiro a ${o}</span>
    </div>
    <div class="loud-score__side loud-score__side--them">
      <span class="loud-score__name">Adversário</span>
      <strong class="loud-score__number">${t}</strong>
      <div class="loud-score__dots">${go(t,o,"them")}</div>
    </div>
  </div>`}function dt(a,{emptyLabel:e="Nenhum round registrado ainda."}={}){return a.length?`<ol class="loud-log">${a.map(o=>`<li class="loud-log__item ${o.won?"is-win":"is-loss"} ${o.kind==="key"?"is-key":""}">
        <span class="loud-log__round">R${fe(o.round)}</span>
        <p>${l(o.text)}</p>
        <span class="loud-log__score">${o.us}–${o.them}</span>
      </li>`).join("")}</ol>`:`<p class="loud-log__empty">${l(e)}</p>`}async function Ds(){const a=xt();let e=Ro();if(!e&&!a)return Is();if(e||(e=Po(a.character)),!e)return Ia("O ponto de partida salvo não pôde ser lido neste navegador.");const o=await Ha(ma);if(!o)return Ia("A história vinculada a esta jornada não está mais no catálogo.");const i=Oe(),t=document.createElement("main");t.className="screen screen--loud",t.dataset.screen="loud",t.innerHTML=`
    <div class="loud" data-loud>
      <div class="loud__backdrop" data-backdrop></div>
      <div class="loud__atmosphere" aria-hidden="true"></div>
      <div class="loud__grain" aria-hidden="true"></div>

      <div class="loud__shell">
        <header class="loud__top">
          <a class="loud__exit" href="#/menu" aria-label="Voltar ao menu">
            ${_("arrowLeft")}<span>Menu</span>
          </a>
          <div class="loud__heading">
            <span class="loud__day-label" data-day-label></span>
            <span class="loud__day-title" data-day-title></span>
          </div>
          <button class="loud__stats-toggle" type="button" data-stats-toggle aria-expanded="false" aria-controls="loud-stats">
            ${_("user")}<span>Status</span>
          </button>
        </header>

        <section class="loud__hud" aria-label="Estado de Davi no dia">
          <div class="loud-hud loud-hud--time">
            <span class="loud-hud__label">${_("clock")} Horário</span>
            <strong data-clock>06:40</strong>
            <small data-period>Manhã</small>
          </div>
          <div class="loud-hud loud-hud--energy">
            <span class="loud-hud__label">Energia</span>
            <div class="loud-hud__meter" role="img" aria-label="Energia" data-energy-label>
              <span data-energy-fill></span>
            </div>
            <strong data-energy-value>76</strong>
          </div>
          <div class="loud-hud loud-hud--money">
            <span class="loud-hud__label">Dinheiro</span>
            <strong>R$ <span data-money>22</span></strong>
          </div>
          <div class="loud-hud loud-hud--role">
            <span class="loud-hud__label">Função</span>
            <strong data-role>Sem função</strong>
          </div>
          <div class="loud-hud loud-hud--davi" data-davi-chip title="Boné e roupa escolhidos">
            <span class="loud-hud__cap" data-cap-swatch aria-hidden="true"></span>
            <span>
              <span class="loud-hud__label">Davi</span>
              <strong data-clothing>Moletom escuro</strong>
            </span>
          </div>
        </section>

        <div class="loud__progress-wrap" role="progressbar" aria-label="Progresso da jornada" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-progress-wrap>
          <span class="loud__progress-label"><span data-progress-label>Dia 01</span><span data-progress-percent>0%</span></span>
          <span class="loud__progress"><span data-progress></span></span>
        </div>

        <div class="loud__stage" data-stage>
          <div class="loud__scene" aria-hidden="true">
            <div class="loud__scene-art" data-scene-art></div>
            <div class="loud__cast" data-cast></div>
          </div>

          <section class="loud__panel" data-panel aria-label="Narrativa">
            <div class="loud__scene-head">
              <span class="loud__scene-location" data-location></span>
              <span class="loud__scene-time"><span data-time></span><span class="loud__scene-counter" data-counter></span></span>
            </div>
            <h1 class="loud__scene-title" tabindex="-1" data-scene-title></h1>

            <div class="loud__body" data-body>
              <div class="loud__speaker" data-speaker></div>
              <div class="loud__text" data-text aria-live="polite"></div>
              <div class="loud__feedback" data-feedback hidden></div>
              <div class="loud__choices" data-actions hidden></div>
            </div>

            <footer class="loud__foot">
              <span class="loud__hint" data-hint>
                <span class="loud__pulse" aria-hidden="true"></span>
                Clique ou pressione espaço para continuar
              </span>
              <button class="loud__next" type="button" data-next>
                Continuar ${_("arrowRight")}
              </button>
            </footer>
          </section>
        </div>
      </div>

      <div class="loud-stats" id="loud-stats" data-stats hidden>
        <button class="loud-stats__scrim" type="button" data-stats-close aria-label="Fechar status"></button>
        <aside class="loud-stats__panel" aria-label="Status da jornada" role="dialog" aria-modal="true">
          <header class="loud-stats__head">
            <div>
              <p class="loud-stats__eyebrow">Ficha de Davi</p>
              <h2>Status da jornada</h2>
            </div>
            <button class="loud-stats__close" type="button" data-stats-close aria-label="Fechar status">
              ${_("close")}
            </button>
          </header>
          <div class="loud-stats__body" data-stats-body></div>
        </aside>
      </div>

      <div class="loud__overlay" data-overlay hidden role="dialog" aria-modal="true" aria-label="Cena da jornada">
        <div class="loud__overlay-inner" data-overlay-inner></div>
      </div>
    </div>
  `;const r=t.querySelector("[data-loud]"),s=t.querySelector(".loud__shell"),c=t.querySelector("[data-backdrop]"),d=t.querySelector("[data-day-label]"),m=t.querySelector("[data-day-title]"),y=t.querySelector("[data-clock]"),u=t.querySelector("[data-period]"),L=t.querySelector("[data-energy-fill]"),v=t.querySelector("[data-energy-value]"),k=t.querySelector("[data-energy-label]"),V=t.querySelector("[data-money]"),ae=t.querySelector("[data-role]"),Y=t.querySelector("[data-cap-swatch]"),se=t.querySelector("[data-clothing]"),M=t.querySelector("[data-progress-wrap]"),P=t.querySelector("[data-progress]"),O=t.querySelector("[data-progress-label]"),W=t.querySelector("[data-progress-percent]"),H=t.querySelector("[data-cast]"),q=t.querySelector("[data-scene-art]"),T=t.querySelector("[data-stage]"),R=t.querySelector("[data-panel]"),f=t.querySelector("[data-location]"),j=t.querySelector("[data-time]"),ne=t.querySelector("[data-counter]"),oe=t.querySelector("[data-scene-title]"),$=t.querySelector("[data-speaker]"),A=t.querySelector("[data-text]"),S=t.querySelector("[data-feedback]"),U=t.querySelector("[data-actions]"),F=t.querySelector("[data-hint]"),ie=t.querySelector("[data-next]"),ee=t.querySelector("[data-stats-toggle]"),de=t.querySelector("[data-stats]"),he=t.querySelector("[data-stats-body]"),pe=t.querySelector("[data-overlay]"),J=t.querySelector("[data-overlay-inner]"),Q=e.character,ce=o.creation?.capColors?.find(n=>n.id===Q.accentId)??null,qe=o.creation?.clothing?.find(n=>n.id===Q.clothingId)??null,E={scene:null,lines:[],lineIndex:0,mode:"boot",typed:!1,busy:!1,typewriter:null,minigameCleanup:null};let me=null,Ce=null;function be(){return ia(e.dayId)??ia(`day-${fe(e.day)}`)??null}function Ja(){return na("player")?.look??{}}function ue(){const n=Vo(e);n?.state&&(e=n.state),ba(),je()}function ba(){const n=be();d.textContent=n?`Dia ${fe(n.number)}`:"Dia —",m.textContent=n?.title??"",y.textContent=Ma(e.clock),u.textContent=Hi(e.clock),L.style.width=`${ke(e.energy,0,100)}%`,v.textContent=String(Math.round(e.energy)),k.setAttribute("aria-label",`Energia: ${Math.round(e.energy)} de 100`),L.parentElement?.classList.toggle("is-low",e.energy<=28),V.textContent=String(e.money),ae.textContent=e.role?De[e.role]:"Sem função",Y.style.setProperty("--cap",Q.accentValue??"#19c2b8"),se.textContent=qe?.name??Q.clothingName??"Moletom escuro"}function je(){const n=be();if(e.finished){P.style.width="100%",M.setAttribute("aria-valuenow","100"),O.textContent=`Dia ${fe(n?.number??5)} · ${l(n?.title??"Fim da versão")}`,W.textContent="100%";return}if(!n||!E.scene){P.style.width="0%",M.setAttribute("aria-valuenow","0");return}const g=n.scenes,w=Math.max(0,g.findIndex(re=>re.id===E.scene.id)),N=E.lines.length?ke((E.lineIndex+1)/E.lines.length,0,1):1,I=(w+N)/Math.max(g.length,1),K=E.mode==="final"?1:(n.number-1+I)/Va.length,le=Math.round(ke(K,0,1)*100);P.style.width=`${le}%`,M.setAttribute("aria-valuenow",String(le)),O.textContent=`Dia ${fe(n.number)} · ${l(n.title)}`,W.textContent=`${le}%`}function ta(n,g){oe.textContent=g.title??n.title,document.title=`Dia ${fe(n.number)} · ${g.title??n.title} · LIFE: YOUR STORY`}function Re(n){const g=n.background??{},w=g.accent??Q.accentValue??"#19c2b8";r.style.setProperty("--loud-accent",w);const N={kind:g.kind??"quarto",variant:g.variant??"manha",seed:g.seed??(n.at??0)%97+3,accent:w,veil:"bottom",className:"loud-scene--reader"};c.innerHTML=Pa({...N,idPrefix:`loud-bg-${n.id}`}),q&&(q.innerHTML=Pa({...N,idPrefix:`loud-stage-${n.id}`,veil:"none",className:"loud-scene--reader loud-scene--stage"}))}function va(n,{name:g,accent:w,deep:N,clothingId:I,pose:K,active:le,flip:re}={}){return Es({name:g,look:n?.look??{},accent:w,deep:N,clothingId:I,pose:K,active:le,flip:re,className:"loud-figure--cast"})}function Ve(n="idle",g=!1,w=!1){return va(na("player"),{name:Q.name,accent:Q.accentValue??"#19c2b8",deep:Q.accentDeep??"#0b4f4a",clothingId:Q.clothingId,pose:n,active:g,flip:w})}function Ya(n){return!n||n.type==="narration"?"wide":n.type==="thought"?"close":"medium"}function x(n,{choiceMode:g=!1}={}){if(!H)return;if(r.dataset.camera=Ya(n),!n||n.type==="narration"||n.type==="thought"||n.speaker==="player"||!n.speaker){H.className="loud__cast is-solo";const I=g?"guard":n?.type==="dialogue"?"talk":"idle";H.innerHTML=Ve(I,!0);return}const w=na(n.speaker);if(!w){H.className="loud__cast is-solo",H.innerHTML=Ve("idle",!0);return}const N=n.type==="message"?"phone":"talk";H.className="loud__cast is-duo",H.innerHTML=`
      ${va(w,{name:w.name,accent:w.accent,deep:w.deep,clothingId:"moletom",pose:N,active:!0})}
      ${Ve("idle",!1,!0)}
    `}function C(n){if(n.type==="narration")return{label:"Narração",role:"",type:"narration"};if(n.type==="thought")return{label:Q.name,role:"Você",type:"thought"};if(n.speaker==="player")return{label:Q.name,role:"Você",type:n.type};const g=na(n.speaker);return{label:g?.name??n.speaker??"Alguém",role:g?.role??(n.type==="message"?"mensagem":""),type:n.type}}function X(){if(!E.scene)return;if(!E.lines.length){Xa();return}const g=E.lines[E.lineIndex],w=C(g);$.className=`loud__speaker loud__speaker--${w.type}`,$.innerHTML=`<span>${l(w.label)}</span>${w.role?`<small>${l(w.role)}</small>`:""}`,A.className=`loud__text loud__text--${w.type}`,x(g),S.hidden=!0,S.innerHTML="",U.hidden=!0,U.innerHTML="",F.hidden=!1,ie.hidden=!1,ie.classList.remove("is-ready"),E.mode="scene",E.typed=!1,T&&(T.dataset.mode="scene"),ne.textContent=`${fe(E.lineIndex+1)} / ${fe(E.lines.length)}`,E.typewriter?.stop(),E.typewriter=Lt(A,g.text,{speedMs:i.reducedMotion?0:ht(i.textSpeed),onDone:()=>{E.typed=!0,ie.classList.add("is-ready")}}),je()}function te(n,{resetLine:g=!0}={}){const w=bt(n.at??n.time);e={...e,sceneId:n.id,lineIndex:g?0:e.lineIndex,location:n.location??e.location,clock:w===null?e.clock:Math.max(e.clock,w),visited:e.visited.includes(n.id)?e.visited:[...e.visited,n.id]},E.scene=n,E.lines=Ui(n,e),E.lineIndex=g?0:ke(Number(e.lineIndex)||0,0,Math.max(E.lines.length-1,0)),e={...e,lineIndex:E.lineIndex},ue()}function ye(n){const g=be();f.textContent=n.location??"",j.textContent=Ma(e.clock),oe.textContent=n.title??g?.title??"",Re(n),ta(g,n),je(),X()}function oa(n){const g=be(),w=qa(g,n);if(!w){wa();return}te(w,{resetLine:!0}),ye(w)}function _t(n){E.mode="choice",T&&(T.dataset.mode="choice"),x({type:"thought",speaker:"player"},{choiceMode:!0}),U.hidden=!1,U.innerHTML=`
      <p class="loud__prompt">${_("spark")} O que você faz?</p>
      <div class="loud__choice-list" data-choice-count="${n.length}">
        ${n.map((w,N)=>`
            <button class="loud-choice" type="button" data-choice="${l(w.id)}">
              <span class="loud-choice__index">${fe(N+1)}</span>
              <span class="loud-choice__copy">
                <span class="loud-choice__text">${l(w.text)}</span>
                <span class="loud-choice__note">${l(js(w))}</span>
              </span>
              <span class="loud-choice__arrow">${_("arrowRight")}</span>
            </button>`).join("")}
      </div>`,F.hidden=!0,ie.hidden=!0,U.querySelectorAll("[data-choice]").forEach(w=>{w.addEventListener("click",N=>{N.stopPropagation();const I=n.find(K=>K.id===w.dataset.choice);I&&ai(I)})});const g=U.querySelector("[data-choice]");g&&(window.clearTimeout(me),me=window.setTimeout(()=>g.focus({preventScroll:!0}),60))}function Pe(...n){let g=2166136261;for(const w of n){for(const N of String(w??""))g^=N.charCodeAt(0),g=Math.imul(g,16777619);g=Math.imul(g^2654435769,16777619)}return g>>>0||1}function Xo(n,g){return{source:"training",type:g.minigame,sceneId:n?.id??e.sceneId??"",choiceId:g.id,roundIndex:0,specSeed:Pe(e.seed,n?.id,g.id,e.clock),difficulty:ke(.44+(e.day-1)*.035,0,1)}}function ei(n,g,w){return{source:"match",type:g.minigame,sceneId:n.id,choiceId:w.id,roundIndex:e.match?.roundIndex??0,specSeed:Pe(e.seed,n.match?.id,g.id,w.id,e.match?.roundIndex,e.match?.us,e.match?.them),difficulty:ke(Number(g.minigameDifficulty??n.match?.difficulty??.5),0,1)}}function xa(n,g){if(!n)return;const w=Ri(n.type,{stats:e.stats,difficulty:n.difficulty,seed:n.specSeed});E.mode="minigame",Ze('<div class="loud-game-host" data-minigame-host></div>',"minigame");const N=J.querySelector("[data-minigame-host]");E.minigameCleanup=Os(N,{spec:w,reducedMotion:i.reducedMotion,actorName:Q.name,onComplete:I=>{E.minigameCleanup?.(),E.minigameCleanup=null,g?.(I,w)}})}function Mt(n,g,w,N,I){const K={...I,quality:Ta(I)},le=Wi(e,g,K,n?.id??e.sceneId);e={...le.state,sceneId:g.next,lineIndex:0,pendingMinigame:null},ue(),$a(),qt(w,g,le.feedback||N,K)}function qt(n,g,w,N=null){const I=n?fo(n,e):[];E.mode="feedback",T&&(T.dataset.mode="feedback"),U.hidden=!0,U.innerHTML="",F.hidden=!0,ie.hidden=!0;const K=N?`<div class="loud-feedback__exec">
          <span>Execução · ${l(Ne[N.type]??"Treino")}</span>
          <strong>${Number(N.grade)||0}/100</strong>
          <small>${l(ja(N))} · a decisão foi avaliada separado</small>
        </div>`:"";S.hidden=!1,S.innerHTML=`
      <div class="loud-feedback">
        <p class="loud-feedback__eyebrow">${_("check")} Consequência</p>
        <p class="loud-feedback__text">${l(w||"A escolha foi feita. O dia continua.")}</p>
        ${K}
        ${ct(I)}
        <button class="loud-feedback__continue" type="button" data-feedback-continue>
          Continuar ${_("arrowRight")}
        </button>
      </div>`;const le=S.querySelector("[data-feedback-continue]");le?.addEventListener("click",re=>{re.stopPropagation(),E.busy=!1,oa(g.next)}),window.clearTimeout(me),me=window.setTimeout(()=>le?.focus({preventScroll:!0}),60)}function ai(n){if(E.busy)return;E.busy=!0;const g=E.scene,w=e,N=Io(e,n,g?.id??e.sceneId);if(e={...N.state},n.minigame){const I=`training:${g?.id??e.sceneId}:${n.id}`;if(!(e.minigames??[]).some(le=>le.id===I)){const le=Xo(g,n);e={...e,sceneId:g?.id??e.sceneId,lineIndex:E.lineIndex,pendingMinigame:le},ue(),xa(le,re=>Mt(g,n,w,N.feedback,re));return}}e={...e,sceneId:n.next,lineIndex:0,pendingMinigame:null},ue(),qt(w,n,N.feedback)}function Ze(n,g=""){E.minigameCleanup?.(),E.minigameCleanup=null,J.innerHTML=n,pe.hidden=!1,pe.className=`loud__overlay loud__overlay--${g||"default"}`,s.inert=!0,requestAnimationFrame(()=>pe.classList.add("is-open"))}function $a(){E.minigameCleanup?.(),E.minigameCleanup=null,pe.classList.remove("is-open"),pe.hidden=!0,J.innerHTML="",s.inert=!1,E.scene&&oe.focus({preventScroll:!0})}function Ct(n){const g=n.match;if(g){if((!e.match||e.match.id!==g.id)&&(e={...e,match:or(g)},ue()),E.mode="match",e.match.status==="complete"){It(n);return}if(e.match.pending){const w=e.match.pending,N=g.rounds?.[w.roundIndex],I=N?.choices?.find(K=>K.id===w.choiceId)??N?.choices?.[0];if(N&&I){E.busy=!0,xa(w,K=>St(n,I,K));return}e={...e,match:{...e.match,pending:null}},ue()}Et(n)}}function Ka(n){return`<header class="loud-match__head">
      <div>
        <p class="loud-match__eyebrow">Partida em andamento</p>
        <h2>${l(n.title??"Scrim")}</h2>
      </div>
      <div class="loud-match__tags">
        <span>${l(n.map??"Mapa")}</span>
        <span>${l(n.side??"Lado")}</span>
        <span>${l(n.agent??"Agente")}</span>
      </div>
    </header>`}function Et(n){const g=n.match,w=e.match,N=Number(g.target)||Ko,I=g.rounds?.[w.roundIndex];if(!I){w.status!=="complete"&&(e={...e,match:{...w,status:"complete",result:w.us>w.them?"win":"loss"}},ue()),It(n);return}const K=Math.min(w.roundIndex+1,g.rounds.length);Ze(`<div class="loud-match">
        ${Ka(g)}
        ${lt(w,g)}
        ${w.roundIndex===0&&!w.log.length&&g.intro?`<p class="loud-match__intro">${l(g.intro)}</p>`:""}
        <div class="loud-match__body">
          <section class="loud-match__decision">
            <p class="loud-match__count">Decisão ${K} de ${g.rounds.length}</p>
            <h3>${l(I.context??"O round está em aberto.")}</h3>
            <div class="loud-match__options">
              ${I.choices.map(re=>{const Ge=re.stat&&Je[re.stat]?`${Je[re.stat]} ${Wo(e.stats?.[re.stat]??0)}`:"Leitura";return`<button class="loud-match__choice" type="button" data-match-choice="${l(re.id)}">
                    <span class="loud-match__choice-stat">${l(Ge)}</span>
                    <span class="loud-match__choice-text">${l(re.text)}</span>
                    ${re.risk?`<span class="loud-match__risk loud-match__risk--${l(re.risk)}">Risco ${l(re.risk)}</span>`:""}
                    ${I.minigame?`<span class="loud-match__choice-mini">Execução: ${l(Ne[I.minigame]??"treino")}</span>`:""}
                  </button>`}).join("")}
            </div>
          </section>
          <aside class="loud-match__log">
            <div class="loud-match__log-head">
              <h3>Últimos rounds</h3>
              <span>${w.us}–${w.them}</span>
            </div>
            ${dt(w.log.slice(-5))}
          </aside>
        </div>
        <p class="loud-match__foot">A partida termina quando um dos times chega a ${N} rounds. Decisão e execução contam separado: falhar na execução não encerra a partida.</p>
      </div>`,"match"),J.querySelectorAll("[data-match-choice]").forEach(re=>{re.addEventListener("click",Ge=>{Ge.stopPropagation();const Ee=I.choices.find(La=>La.id===re.dataset.matchChoice);Ee&&oi(n,Ee)})});const le=J.querySelector("[data-match-choice]");le&&(window.clearTimeout(me),me=window.setTimeout(()=>le.focus({preventScroll:!0}),80))}function At(n,g){if(!g)return;const w=`match:${n.match.id}:${g}`;e.flags.includes(w)||(e={...e,flags:[...e.flags,w]})}function St(n,g,w){Ot(n,g,{...w,quality:Ta(w)})}function Ot(n,g,w=null){const N=e,I=e.match.log.length,K=nr(e,n.match,{...e.match,pending:null},g,w);e={...K.state,match:K.progress},K.matchOver&&At(n,K.progress.result),ue(),pe.hidden||$a(),ti(n,g,K,N,I,w)}function ti(n,g,w,N,I,K=null){const le=e.match.log.slice(I),re=le.length?le:e.match.log.slice(-1),Ge=w.outcome,Ee=w.matchOver,La=Ge?.won===!0,zt=fo(N,e),li=e.match.result==="win"?"Vitória":e.match.result==="loss"?"Derrota":"",di=K?`<div class="loud-match__execution">
          <span>Execução · ${l(Ne[K.type]??"Treino")}</span>
          <strong>${Number(K.grade)||0}/100</strong>
          <small>${l(ja(K))}</small>
          <p>${l(K.success?"A execução sustentou a decisão. Os dois pesos entraram no round.":"A execução falhou, mas a partida continua. A decisão foi avaliada separadamente.")}</p>
        </div>`:"";Ze(`<div class="loud-match loud-match--outcome ${Ee?"is-complete":""}">
        ${Ka(n.match)}
        ${lt(e.match,n.match)}
        <div class="loud-match__outcome ${La?"is-win":"is-loss"}">
          <span class="loud-match__outcome-tag">${Ee?"Fim da partida":La?"Round vencido":"Round perdido"}</span>
          <h3>${l(Ge?.text??(Ee?e.match.result==="win"?"A equipe fechou a partida.":"A equipe perdeu a partida.":"O round terminou."))}</h3>
          <p>${l(g.text)}</p>
        </div>
        ${di}
        ${re.length?`<div class="loud-match__rounds"><h3>O que mudou no placar</h3>${dt(re)}</div>`:""}
        ${zt.length?`<div class="loud-match__gains"><h3>O que ficou com Davi</h3>${ct(zt)}</div>`:""}
        ${Ee?`<div class="loud-match__result">
                <strong class="loud-match__result-word is-${e.match.result}">${l(li)}</strong>
                <p>${e.match.result==="win"?"A equipe venceu. Caio anota o placar, mas olha para as decisões.":"A equipe perdeu. O placar fica, a conversa continua."}</p>
              </div>`:""}
        <div class="loud-match__actions">
          ${Ee?`<button class="loud-btn loud-btn--primary" type="button" data-match-continue>Continuar ${_("arrowRight")}</button>`:`<button class="loud-btn loud-btn--primary" type="button" data-match-next>Próximo round ${_("arrowRight")}</button>`}
        </div>
      </div>`,"match"),J.querySelector("[data-match-next]")?.addEventListener("click",at=>{at.stopPropagation(),E.busy=!1,Et(n)}),J.querySelector("[data-match-continue]")?.addEventListener("click",at=>{at.stopPropagation(),E.busy=!1,jt(n)})}function oi(n,g){if(E.busy)return;const w=n.match.rounds?.[e.match?.roundIndex];if(w){if(w.minigame&&!(e.match.executions??[]).some(I=>I.roundIndex===e.match.roundIndex&&I.choiceId===g.id)){E.busy=!0;const I=ei(n,w,g);e={...e,match:{...e.match,pending:I}},ue(),xa(I,K=>St(n,g,K));return}E.busy=!0,Ot(n,g,null)}}function It(n){const g=n.match,w=e.match,N=w.result??(w.us>w.them?"win":"loss"),I=(w.executions??[]).at(-1)??null;At(n,N),ue(),E.mode="match",Ze(`<div class="loud-match loud-match--result is-${N}">
        ${Ka(g)}
        ${lt(w,g)}
        <div class="loud-match__result">
          <span class="loud-match__outcome-tag">Fim da partida</span>
          <strong class="loud-match__result-word is-${N}">${N==="win"?"Vitória":"Derrota"}</strong>
          <p>${N==="win"?"A equipe fechou a partida. O placar entra no caderno; as decisões também.":"A equipe não fechou a partida. O placar entra no caderno; as decisões também."}</p>
        </div>
        ${I?`<div class="loud-match__execution">
                <span>Última execução · ${l(Ne[I.type]??"Treino")}</span>
                <strong>${Number(I.grade)||0}/100</strong>
                <small>${l(ja(I))}</small>
              </div>`:""}
        ${dt(w.log.slice(-6))}
        <div class="loud-match__actions">
          <button class="loud-btn loud-btn--primary" type="button" data-match-continue>Continuar ${_("arrowRight")}</button>
        </div>
      </div>`,"match"),J.querySelector("[data-match-continue]")?.addEventListener("click",K=>{K.stopPropagation(),jt(n)})}function jt(n){const g=n.match?.next;e={...e,match:null},ue(),$a(),E.busy=!1,g?oa(g):wa()}function ii(){const n=[{label:"Energia",value:String(Math.round(e.energy)),tone:e.energy<=28?"bad":"good"},{label:"Dinheiro",value:`R$ ${e.money}`,tone:"neutral"},{label:"Reputação",value:String(e.reputation),tone:e.reputation>=20?"good":"neutral"},{label:"Função",value:e.role?De[e.role]:"Sem função",tone:"neutral"}];return ct(n)}function Nt(n){return(n.ending?.notes??[]).filter(g=>vt(g.when,e))}function wa(){const n=be();if(!n)return;if(n.ending?.final){ka(n);return}e=Ht(e,n),ue(),E.mode="ending";const g=Xi(n),w=g?ia(g):null,N=Nt(n);Ze(`<div class="loud-ending">
        <div class="loud-ending__head">
          <p class="loud-ending__eyebrow">${l(n.ending?.eyebrow??`Fim do dia ${fe(n.number)}`)}</p>
          <h2 tabindex="-1">${l(n.ending?.title??n.title)}</h2>
          <p class="loud-ending__text">${l(n.ending?.text??"")}</p>
        </div>
        <div class="loud-ending__grid">
          <section class="loud-ending__notes">
            <h3>O que ficou deste dia</h3>
            ${N.length?`<ul>${N.map(I=>`<li>${_("spark")}<span>${l(I.text)}</span></li>`).join("")}</ul>`:'<p class="loud-ending__empty">O dia termina sem uma resposta clara. Amanhã continua.</p>'}
          </section>
          <aside class="loud-ending__state">
            <h3>Como Davi termina o dia</h3>
            ${ii()}
            ${ho(e.stats,{compact:!0})}
          </aside>
        </div>
        <div class="loud-ending__actions">
          ${w?`<button class="loud-btn loud-btn--primary" type="button" data-next-day>
                  Continuar para o Dia ${fe(w.number)} ${_("arrowRight")}
                </button>`:`<button class="loud-btn loud-btn--primary" type="button" data-next-day>
                  Ver o encerramento ${_("arrowRight")}
                </button>`}
          <a class="loud-btn loud-btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
      </div>`,"ending"),J.querySelector("[data-next-day]")?.addEventListener("click",I=>{I.stopPropagation(),ri(w)}),window.clearTimeout(me),me=window.setTimeout(()=>J.querySelector(".loud-ending h2")?.focus?.({preventScroll:!0}),80)}function ri(n){if(!n){ka(ia("day-05"));return}e=Qt(e,n);const g=qa(n,n.start);if(!g){ka(n);return}te(g,{resetLine:!0}),$a(),E.busy=!1,ye(g)}function ka(n){if(!n)return;e=Ht(e,n),e={...e,finished:!0,match:null},ue(),E.mode="final",je();const g=Nt(n),w=o.title;Ze(`<div class="loud-final">
        <div class="loud-final__signal" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <p class="loud-final__eyebrow">Dia ${fe(n.number)} · fim da versão atual</p>
        <h2 class="loud-final__heading" tabindex="-1">MAIS HISTÓRIA<br />A SER ADICIONADA</h2>
        <p class="loud-final__message">Aguarde a atualização.</p>
        <p class="loud-final__note">${l(n.ending?.final?.note??"")}</p>

        <div class="loud-final__snapshot">
          <div><span>Personagem</span><strong>${l(Q.name)}</strong></div>
          <div><span>Função</span><strong>${l(e.role?De[e.role]:"Sem função")}</strong></div>
          <div><span>História</span><strong>${l(w)}</strong></div>
          <div><span>Dias vividos</span><strong>${e.daysComplete.length} de ${Va.length}</strong></div>
        </div>

        ${g.length?`<ul class="loud-final__notes">${g.map(N=>`<li>${_("spark")}<span>${l(N.text)}</span></li>`).join("")}</ul>`:""}

        <div class="loud-final__actions">
          <button class="loud-btn loud-btn--primary" type="button" data-final-stats>Ver trajetória ${_("arrowRight")}</button>
          <a class="loud-btn loud-btn--quiet" href="#/story/${ma}">Rever a história</a>
          <a class="loud-btn loud-btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
        <p class="loud-final__footnote">Nenhum dia 06 está disponível nesta versão.</p>
      </div>`,"final"),J.querySelector("[data-final-stats]")?.addEventListener("click",N=>{N.stopPropagation(),Dt()}),document.title="Fim da versão atual · Rumo à LOUD · LIFE: YOUR STORY",window.clearTimeout(me),me=window.setTimeout(()=>J.querySelector(".loud-final__heading")?.focus({preventScroll:!0}),80)}function si(){const n=be(),g=[...e.history??[]].slice(-6).reverse(),w=Q.accentValue??"#19c2b8",N=Q.accentDeep??"#0b4f4a";he.innerHTML=`
      <div class="loud-stats__identity">
        ${Jo({name:Q.name,look:Ja(),accent:w,deep:N,clothingId:Q.clothingId,caption:!1,className:"loud-portrait--stats"})}
        <div class="loud-stats__identity-info">
          <strong>${l(Q.name)}</strong>
          <span>${Q.age} anos · ${l(Q.originName||"Origem não definida")}</span>
          <span>${l(ce?.name??Q.accentName??"Boné")} · ${l(qe?.name??Q.clothingName??"Moletom")}</span>
          ${Q.traitNames?.length?`<div class="loud-stats__traits">${Q.traitNames.map(I=>`<span>${l(I)}</span>`).join("")}</div>`:""}
        </div>
      </div>

      <div class="loud-stats__meta">
        <div><span>Dia</span><strong>${n?`${fe(n.number)} · ${l(n.title)}`:"—"}</strong></div>
        <div><span>Horário</span><strong>${Ma(e.clock)}</strong></div>
        <div><span>Energia</span><strong>${Math.round(e.energy)} / 100</strong></div>
        <div><span>Dinheiro</span><strong>R$ ${e.money}</strong></div>
        <div><span>Reputação</span><strong>${e.reputation}</strong></div>
        <div><span>Função</span><strong>${l(e.role?De[e.role]:"Sem função")}</strong></div>
      </div>

      <section class="loud-stats__section">
        <h3>Atributos</h3>
        ${ho(e.stats)}
      </section>

      <section class="loud-stats__section">
        <h3>Relações</h3>
        ${Ns(e.relationships)}
      </section>

      <section class="loud-stats__section">
        <h3>Escolhas recentes</h3>
        ${g.length?`<ol class="loud-stats__history">${g.map(I=>`<li><span>Dia ${fe(I.day)} · ${Ma(I.at)}</span><p>${l(I.text)}</p></li>`).join("")}</ol>`:'<p class="loud-stats__empty">A primeira escolha ainda está por vir.</p>'}
      </section>
    `}function Dt(){si(),Ce=document.activeElement,de.hidden=!1,ee.setAttribute("aria-expanded","true"),s.inert=!0,requestAnimationFrame(()=>de.classList.add("is-open"));const n=de.querySelector(".loud-stats__close");window.clearTimeout(me),me=window.setTimeout(()=>n?.focus({preventScroll:!0}),60)}function Wa(){de.classList.remove("is-open"),de.hidden=!0,ee.setAttribute("aria-expanded","false"),pe.hidden&&(s.inert=!1);const n=Ce instanceof HTMLElement&&Ce.isConnected?Ce:ee;Ce=null,n.focus({preventScroll:!0})}function Xa(){const n=E.scene;if(!n)return;const g=Ji(n,e);if(g.length){_t(g);return}if(n.match){Ct(n);return}if(n.next){oa(n.next);return}wa()}function et(){if(!(!pe.hidden||!de.hidden)&&E.mode==="scene"){if(!E.lines.length){Xa();return}if(!E.typed){E.typewriter?.complete();return}if(E.lineIndex<E.lines.length-1){E.lineIndex+=1,e={...e,lineIndex:E.lineIndex},ue(),X();return}Xa()}}function Tt(n){if(!n.defaultPrevented&&!n.target?.closest?.('input, textarea, select, [contenteditable="true"]')){if(n.key==="Escape"){de.hidden||(n.preventDefault(),Wa());return}if(!(!pe.hidden||!de.hidden)&&!n.target?.closest?.("button, a")){if(E.mode==="choice"&&/^[1-9]$/.test(n.key)){const w=[...U.querySelectorAll("[data-choice]")][Number(n.key)-1];w&&(n.preventDefault(),w.click());return}E.mode==="scene"&&(n.key===" "||n.key==="Enter"||n.key==="ArrowRight")&&(n.preventDefault(),et())}}}R.addEventListener("click",n=>{n.target.closest("button, a, [data-feedback]")||et()}),ie.addEventListener("click",n=>{n.stopPropagation(),et()}),ee.addEventListener("click",n=>{n.stopPropagation(),de.hidden?Dt():Wa()}),de.querySelectorAll("[data-stats-close]").forEach(n=>{n.addEventListener("click",g=>{g.stopPropagation(),Wa()})}),window.addEventListener("keydown",Tt);function ni(){if(e.finished){ka(ia("day-05"));return}const n=be();if(!n){Ia("O dia salvo não existe nesta versão da história.");return}let g=e.sceneId?qa(n,e.sceneId):null;const w=!!g;if(g||(e=Qt(e,n),g=qa(n,n.start)),!g){wa();return}if(te(g,{resetLine:!w}),ye(g),g.match&&e.match){Ct(g);return}if(e.pendingMinigame){const N=e.pendingMinigame;if(N.source==="training"){const I=(g.choices??[]).find(re=>re.id===N.choiceId),K=`training:${g.id}:${N.choiceId}`,le=(e.minigames??[]).some(re=>re.id===K);if(I?.minigame&&!le){E.busy=!0,xa(N,re=>Mt(g,I,null,I.feedback,re));return}if(I?.next){e={...e,pendingMinigame:null,sceneId:I.next,lineIndex:0},ue(),oa(I.next);return}}e={...e,pendingMinigame:null},ue()}}try{ni()}catch(n){return console.error(n),Ia("Não foi possível abrir esta parte da jornada.")}ba(),je();const ci=E.scene?`Dia ${fe(be()?.number??e.day)} · ${E.scene.title??be()?.title??""}`:e.finished?"Fim da versão atual · Rumo à LOUD":"Rumo à LOUD";return{element:t,title:ci,cleanup(){E.typewriter?.stop(),E.minigameCleanup?.(),E.minigameCleanup=null,window.clearTimeout(me),window.removeEventListener("keydown",Tt)}}}const Ts="Toda escolha deixa uma marca. Algumas, para sempre.",zs=[{value:"slow",label:"Lenta"},{value:"normal",label:"Normal"},{value:"fast",label:"Rápida"},{value:"instant",label:"Instantânea"}];async function Rs(){const a=Oe(),e=ua();let o=null;const i=document.createElement("main");i.className="screen screen--settings",i.dataset.screen="settings",i.innerHTML=`
    <div class="page-shell">
      ${Ie({backHref:"#/menu",backLabel:"Menu",meta:"Configurações"})}

      <div class="settings-layout">
        <aside class="settings-intro reveal">
          <p class="eyebrow"><span class="eyebrow__line"></span> Sua experiência</p>
          <h1 tabindex="-1" data-autofocus>Configurações</h1>
          <p class="settings-intro__lead">
            Ajuste o ritmo da narrativa e a atmosfera da interface. Tudo é salvo automaticamente neste dispositivo.
          </p>

          <div class="settings-preview" aria-label="Prévia da velocidade do texto">
            <div class="settings-preview__top">
              <span class="settings-preview__dot"></span>
              <span class="settings-preview__label">Prévia do texto</span>
            </div>
            <div class="settings-preview__body" data-settings-preview></div>
            <button class="settings-preview__replay" type="button" data-replay-preview>
              ${_("refresh")} Reproduzir novamente
            </button>
          </div>

          <p class="settings-intro__foot">
            <span class="settings-intro__line"></span>
            Nenhuma configuração altera o conteúdo da história.
          </p>
        </aside>

        <div class="settings-panel reveal" style="--delay:120ms">
          <section class="settings-group" aria-labelledby="text-heading">
            <div class="settings-group__head">
              <span class="settings-group__index">01</span>
              <h2 id="text-heading">Leitura</h2>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Velocidade do texto</h3>
                <p>Define o ritmo da revelação das passagens narrativas.</p>
              </div>
              <div class="segmented" role="radiogroup" aria-label="Velocidade do texto">
                ${zs.map(L=>`
                    <label class="segmented__option">
                      <input type="radio" name="textSpeed" value="${L.value}" ${a.textSpeed===L.value?"checked":""} />
                      <span>${L.label}</span>
                    </label>`).join("")}
              </div>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Reduzir movimento</h3>
                <p>Diminui transições, animações e efeitos de entrada.</p>
              </div>
              <button
                class="switch"
                type="button"
                role="switch"
                aria-checked="${a.reducedMotion}"
                aria-label="Reduzir movimento"
                data-toggle="reducedMotion"
              >
                <span class="switch__track"><span class="switch__thumb"></span></span>
                <span class="switch__state" data-switch-label="reducedMotion">${a.reducedMotion?"Ativado":"Desativado"}</span>
              </button>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Efeitos de atmosfera</h3>
                <p>Exibe grão de filme e vinheta sobre os cenários.</p>
              </div>
              <button
                class="switch"
                type="button"
                role="switch"
                aria-checked="${a.atmosphere}"
                aria-label="Efeitos de atmosfera"
                data-toggle="atmosphere"
              >
                <span class="switch__track"><span class="switch__thumb"></span></span>
                <span class="switch__state" data-switch-label="atmosphere">${a.atmosphere?"Ativado":"Desativado"}</span>
              </button>
            </div>
          </section>

          <section class="settings-group" aria-labelledby="data-heading">
            <div class="settings-group__head">
              <span class="settings-group__index">02</span>
              <h2 id="data-heading">Dados e jornada</h2>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Jornada salva</h3>
                <p data-journey-status>${e?`${l(e.character.name)} · ${l(e.storyTitle)}`:"Nenhuma jornada preparada neste navegador."}</p>
              </div>
              <div class="setting-row__action" data-journey-action>
                ${e?`<button class="btn btn--danger btn--small" type="button" data-clear-journey>${_("trash")} Apagar jornada</button>`:'<span class="settings-empty">Nenhum dado</span>'}
              </div>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Preferências</h3>
                <p>Retorna velocidade, movimento e atmosfera aos valores originais.</p>
              </div>
              <button class="btn btn--ghost btn--small" type="button" data-reset-settings>
                ${_("refresh")} Restaurar padrões
              </button>
            </div>
          </section>

          <p class="settings-saved" data-saved-note>
            ${_("check")} Alterações salvas automaticamente
          </p>
        </div>
      </div>
    </div>
  `;const t=i.querySelector("[data-settings-preview]"),r=i.querySelector("[data-replay-preview]"),s=i.querySelector("[data-journey-status]"),c=i.querySelector("[data-journey-action]");function d(){return Oe()}function m({replay:L=!0}={}){const v=d();o?.stop(),t.innerHTML='<span class="typewriter__text"></span><span class="typewriter__caret" aria-hidden="true"></span>';const k=v.reducedMotion?0:ht(v.textSpeed);o=Lt(t,Ts,{speedMs:k}),L&&o.restart()}function y(L){const v=d(),k=i.querySelector(`[data-toggle="${L}"]`),V=i.querySelector(`[data-switch-label="${L}"]`);k&&(k.setAttribute("aria-checked",String(v[L])),V&&(V.textContent=v[L]?"Ativado":"Desativado"))}i.querySelectorAll('input[name="textSpeed"]').forEach(L=>{L.addEventListener("change",()=>{L.checked&&(Rt({textSpeed:L.value}),m())})}),i.querySelectorAll("[data-toggle]").forEach(L=>{L.addEventListener("click",()=>{const v=L.dataset.toggle,k=d();Rt({[v]:!k[v]}),y(v),v==="reducedMotion"&&m()})}),r.addEventListener("click",()=>{m()}),i.querySelector("[data-reset-settings]").addEventListener("click",()=>{mi();const L=d();i.querySelectorAll('input[name="textSpeed"]').forEach(v=>{v.checked=v.value===L.textSpeed}),y("reducedMotion"),y("atmosphere"),m(),Ye("Configurações restauradas.",{tone:"success"})});function u(){i.querySelector("[data-clear-journey]")?.addEventListener("click",()=>{const L=ua();L&&Zo({title:"Apagar jornada?",eyebrow:"Dados salvos",tone:"danger",body:`<p>O personagem <strong>${l(L.character.name)}</strong> e o ponto de partida de <strong>${l(L.storyTitle)}</strong> serão removidos deste dispositivo.</p><p class="modal__warning">Esta ação não pode ser desfeita.</p>`,actions:[{label:"Apagar jornada",variant:"danger",icon:"trash",onClick:()=>{Ci(),s.textContent="Nenhuma jornada preparada neste navegador.",c.innerHTML='<span class="settings-empty">Nenhum dado</span>',Ye("Jornada apagada.",{tone:"success"})}},{label:"Manter jornada",variant:"ghost"}]})})}return u(),m({replay:!1}),{element:i,title:"Configurações",cleanup(){o?.stop()}}}async function Vs({path:a=""}={}){const e=document.createElement("main");return e.className="screen screen--not-found",e.dataset.screen="not-found",e.innerHTML=`
    <div class="page-shell">
      ${Ie({backHref:"#/menu",backLabel:"Menu",meta:"Página não encontrada"})}
      <div class="not-found">
        <p class="eyebrow"><span class="eyebrow__line"></span> Caminho interrompido</p>
        <p class="not-found__code" aria-hidden="true">404</p>
        <h1 tabindex="-1" data-autofocus>Esta página ainda não foi escrita.</h1>
        <p class="not-found__lead">
          O endereço <code>${l(a||"/")}</code> não faz parte desta jornada. Volte ao menu ou explore o catálogo.
        </p>
        <div class="not-found__actions">
          <a class="btn btn--primary" href="#/menu">Voltar ao menu ${_("arrowRight")}</a>
          <a class="btn btn--quiet" href="#/stories">Ver histórias</a>
        </div>
      </div>
    </div>
  `,{element:e,title:"Página não encontrada",cleanup(){}}}const Ps=[{pattern:"/",screen:_i},{pattern:"/menu",screen:xr},{pattern:"/stories",screen:Vr},{pattern:"/story/:id",screen:Zr},{pattern:"/create/:id",screen:Jr},{pattern:"/journey",screen:Ls},{pattern:"/loud",screen:Ds},{pattern:"/settings",screen:Rs}];function yo(){const a=window.location.hash.replace(/^#/,"");if(!a)return"/";const e=a.split("?")[0];return e.startsWith("/")?e:`/${e}`}function Zs(a){try{return decodeURIComponent(a)}catch{return a}}function Gs(a){const e=a.split("/").filter(Boolean);for(const o of Ps){const i=o.pattern.split("/").filter(Boolean);if(i.length!==e.length)continue;const t={};let r=!0;for(let s=0;s<i.length;s+=1){const c=i[s],d=e[s];if(c.startsWith(":"))t[c.slice(1)]=Zs(d);else if(c!==d){r=!1;break}}if(r)return{screen:o.screen,params:t}}return null}function Fs({path:a,error:e,retry:o}){console.error(`Falha ao renderizar ${a}:`,e);const i=document.createElement("main");return i.className="screen screen--error",i.dataset.screen="error",i.innerHTML=`
    <div class="page-shell">
      ${Ie({backHref:"#/menu",backLabel:"Menu",meta:"Erro de carregamento"})}
      <div class="state-panel state-panel--wide state-panel--error" role="alert">
        <span class="state-panel__icon">${_("refresh")}</span>
        <p class="eyebrow">Algo saiu do caminho</p>
        <h1 tabindex="-1" data-autofocus>Não foi possível carregar esta tela.</h1>
        <p>O conteúdo encontrou um problema inesperado. Você pode tentar novamente ou voltar ao menu.</p>
        <div class="state-panel__actions">
          <button class="btn btn--primary" type="button" data-retry>${_("refresh")} Tentar novamente</button>
          <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
      </div>
    </div>`,i.querySelector("[data-retry]").addEventListener("click",o),{element:i,title:"Erro de carregamento",cleanup(){}}}function Bs({root:a,onNavigate:e}){let o=0,i=null,t=!0,r=!1;const s=document.createElement("p");s.className="sr-only",s.id="route-live",s.setAttribute("aria-live","polite"),document.body.append(s);const c=document.createElement("div");c.className="route-progress",c.setAttribute("aria-hidden","true"),document.body.append(c);function d(v){s.textContent="",window.setTimeout(()=>{s.textContent=v},80)}function m(v){const k=v.querySelector("[data-autofocus]")??v.querySelector("h1");k&&(k.hasAttribute("tabindex")||k.setAttribute("tabindex","-1"),k.focus({preventScroll:!0}))}async function y(){const v=yo(),k=++o,V=Gs(v);a.setAttribute("aria-busy","true");const ae=window.setTimeout(()=>{k===o&&c.classList.add("is-active")},160);try{const Y=V?await V.screen({params:V.params,path:v}):await Vs({path:v});if(k!==o)return;window.clearTimeout(ae),c.classList.remove("is-active");const se=document.documentElement.dataset.motion==="reduced",M=a.firstElementChild;if(!!M&&!t&&!se&&(M.classList.add("is-leaving"),a.classList.add("is-transitioning"),await Vt(240),k!==o))return;i?.cleanup?.(),a.replaceChildren(Y.element),a.classList.remove("is-transitioning"),a.setAttribute("aria-busy","false"),Y.element.classList.add("screen--enter"),Pt(Y.title),d(Y.title??"Tela inicial"),window.scrollTo({top:0,left:0,behavior:"auto"}),i=Y,t?t=!1:window.setTimeout(()=>{k===o&&m(Y.element)},se?0:90),e?.(Y,v)}catch(Y){if(k!==o)return;window.clearTimeout(ae),c.classList.remove("is-active"),a.setAttribute("aria-busy","false");const M=Fs({path:v,error:Y,retry:()=>y()}),P=a.firstElementChild,O=document.documentElement.dataset.motion==="reduced";if(P&&!O&&(P.classList.add("is-leaving"),await Vt(240),k!==o))return;i?.cleanup?.(),a.replaceChildren(M.element),M.element.classList.add("screen--enter"),Pt(M.title),d(M.title),i=M,m(M.element),e?.(M,v)}}function u(){return r?Promise.resolve():(r=!0,window.addEventListener("hashchange",()=>{y()}),y())}function L(v,{replace:k=!1}={}){const V=v.startsWith("#")?v:`#${v}`;if(window.location.hash===V){y();return}k?(window.history.replaceState(null,"",V),y()):window.location.hash=V}return{start:u,render:y,navigate:L,refresh:y,get currentPath(){return yo()}}}function Hs(){ft();const a=document.getElementById("app"),e=document.getElementById("boot");if(!a)throw new Error("Elemento #app não encontrado.");const o=Bs({root:a,onNavigate:()=>{!e||e.classList.contains("is-hidden")||window.setTimeout(()=>{e.classList.add("is-hidden"),document.body.classList.add("is-ready"),window.setTimeout(()=>e.remove(),760)},320)}});return o.start(),o}Hs();
