(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function o(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(t){if(t.ep)return;t.ep=!0;const r=o(t);fetch(t.href,r)}})();const qa="life-your-story:",Ve=new Map;let Pe=(()=>{try{const e=`${qa}probe`;return window.localStorage.setItem(e,"1"),window.localStorage.removeItem(e),!0}catch{return!1}})();function oa(e,a=null){const o=`${qa}${e}`;try{if(Pe){const i=window.localStorage.getItem(o);return i===null?Ve.has(o)?Ve.get(o):a:JSON.parse(i)}}catch{Pe=!1}return Ve.has(o)?Ve.get(o):a}function ia(e,a){const o=`${qa}${e}`;if(Ve.set(o,a),!Pe)return!1;try{return window.localStorage.setItem(o,JSON.stringify(a)),!0}catch{return Pe=!1,!1}}function Bt(e){const a=`${qa}${e}`;if(Ve.delete(a),!Pe)return!1;try{return window.localStorage.removeItem(a),!0}catch{return Pe=!1,!1}}const Wa="settings",So=["slow","normal","fast","instant"],Oo=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,We={textSpeed:"normal",reducedMotion:Oo,atmosphere:!0},Ht=new Set;function Qt(e){const a=e&&typeof e=="object"?e:{};return{textSpeed:So.includes(a.textSpeed)?a.textSpeed:We.textSpeed,reducedMotion:typeof a.reducedMotion=="boolean"?a.reducedMotion:We.reducedMotion,atmosphere:typeof a.atmosphere=="boolean"?a.atmosphere:We.atmosphere}}let qe=Qt(oa(Wa,We));function Ce(){return{...qe}}function bt(e){return qe=Qt({...qe,...e}),ia(Wa,qe),Xa(),Ht.forEach(a=>a(Ce())),Ce()}function jo(){return qe={...We},Bt(Wa),Xa(),Ht.forEach(e=>e(Ce())),Ce()}function Xa(){const e=document.documentElement;e.dataset.motion=qe.reducedMotion?"reduced":"full",e.dataset.atmosphere=qe.atmosphere?"on":"off"}function et(e=qe.textSpeed){return{slow:56,normal:32,fast:16,instant:0}[e]??32}function d(e=""){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Me(e,a,o){return Math.min(Math.max(e,a),o)}function Ut(e=""){const a=e.trim().split(/\s+/).filter(Boolean);return a.length?a.length===1?a[0].slice(0,2).toUpperCase():`${a[0][0]}${a.at(-1)[0]}`.toUpperCase():"?"}function vt(e){return new Promise(a=>window.setTimeout(a,e))}function xt(e){document.title=e?`${e} · LIFE: YOUR STORY`:"LIFE: YOUR STORY"}const $a={arrowRight:'<path d="M4 12h16M14 6l6 6-6 6"/>',arrowLeft:'<path d="M20 12H4M10 6l-6 6 6 6"/>',chevronRight:'<path d="M9 5l7 7-7 7"/>',play:'<path d="M8 5.5v13l11-6.5-11-6.5z"/>',bookmark:'<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5z"/>',stories:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5v-13zM14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14V4z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.64 15a1.7 1.7 0 0 0-1.56-1.03H3v-4h.08A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.64a1.7 1.7 0 0 0 1.03-1.56V3h4v.08A1.7 1.7 0 0 0 15 4.64a1.7 1.7 0 0 0 1.87-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.36 9a1.7 1.7 0 0 0 1.56 1.03H21v4h-.08A1.7 1.7 0 0 0 19.4 15z"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M4.5 12.5l5 5 10-11"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',spark:'<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"/><path d="M18.5 16.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3z"/>',flame:'<path d="M12 21c3.9 0 6.5-2.4 6.5-5.8 0-2.4-1.4-4.5-3.2-6.2-.6 1.3-1.4 2.2-2.4 2.8.3-2.9-.8-5.7-3-7.8.1 3.5-1.6 5.2-3.1 7.4C5.4 13.1 5 14.4 5 15.7 5 18.8 7.9 21 12 21z"/>',mountain:'<path d="M3 20l6.5-12 4 7 2-3L21 20H3z"/><path d="M7.5 12.5l2 3 2-3"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',wave:'<path d="M3 9c2.2 0 2.2 2 4.4 2s2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2"/><path d="M3 15c2.2 0 2.2 2 4.4 2s2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2"/>',user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.4 3.5-5.5 7-5.5s6.2 2.1 7 5.5"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.5l3.5 2"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',refresh:'<path d="M20 11a8 8 0 1 0-.7 4.5"/><path d="M20 4v7h-7"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l.8 13h9.4l.8-13"/><path d="M10 11v5M14 11v5"/>',sound:'<path d="M5 9v6h3l4 3V6L8 9H5z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>',eye:'<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>',clockSmall:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.5"/>'};function v(e,a=""){const o=$a[e]??$a.spark;return`<svg class="icon ${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${o}</svg>`}function Io(e){return $a[e]??$a.spark}function zo({href:e="#/menu",compact:a=!1}={}){const o=e?"a":"span",i=e?`href="${e}" aria-label="LIFE: YOUR STORY — ir para o menu principal"`:"";return`
    <${o} class="brand ${a?"brand--compact":""}" ${i}>
      <span class="brand__mark" aria-hidden="true"><span>L</span></span>
      <span class="brand__word">LIFE<span class="brand__colon">:</span> YOUR STORY</span>
    </${o}>`}function Ee({backHref:e="#/menu",backLabel:a="Voltar",meta:o="",brandHref:i="#/menu"}={}){return`
    <header class="topbar">
      <div class="topbar__side topbar__side--start">
        ${e?`<a class="topbar__back" href="${e}" aria-label="${d(a)}">${v("arrowLeft")}<span>${d(a)}</span></a>`:""}
      </div>
      <div class="topbar__brand">${zo({href:i,compact:!0})}</div>
      <div class="topbar__side topbar__side--end">
        ${o?`<span class="topbar__meta">${d(o)}</span>`:""}
      </div>
    </header>`}function Jt(e){const a={available:"Disponível","coming-soon":"Em breve",locked:"Bloqueada"};return`<span class="status status--${e.availability}"><span class="status__dot"></span>${a[e.availability]??"Indisponível"}</span>`}function Ca(e){let a=e>>>0;return()=>{a+=1831565813;let o=a;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function Do(e,a=70){const o=Ca(e);return Array.from({length:a},()=>{const i=90+o()*1420,t=548+o()*104,r=.8+o()*2.4,s=.12+o()*.38,n=o()>.68?"#cfe4f3":"#7fa6c2";return`<circle cx="${i.toFixed(1)}" cy="${t.toFixed(1)}" r="${r.toFixed(2)}" fill="${n}" opacity="${s.toFixed(2)}"/>`}).join("")}function Ie(e,a=26){const o=Ca(e);return Array.from({length:a},(i,t)=>{const r=120+o()*1360,s=220+o()*660,n=.6+o()*1.7,p=(o()*14).toFixed(2),x=(12+o()*12).toFixed(2);return`<circle class="scene-mote" cx="${r.toFixed(1)}" cy="${s.toFixed(1)}" r="${n.toFixed(2)}" fill="#d8ebf7" opacity="${(.1+o()*.32).toFixed(2)}" style="animation-delay:-${p}s;animation-duration:${x}s;--drift:${(o()*30-15).toFixed(1)}px"/>`}).join("")}function No(e,a,o,i,t){return`
    <g transform="translate(${e} ${a}) scale(${o})" opacity="0.97">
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
    </g>`}function Yt({idPrefix:e="stadium",variant:a="night",seed:o=7,accent:i="#7fb6d9"}={}){const t=e.replace(/[^a-zA-Z0-9_-]/g,"");return`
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
    <ellipse cx="${a==="splash"?1050:950}" cy="352" rx="690" ry="455" fill="url(#${t}-glow)"/>
    <ellipse cx="760" cy="560" rx="880" ry="150" fill="#8ab4cf" opacity="${a==="splash"?.16:.1}" filter="url(#${t}-blur-lg)"/>
    <path d="M0 520 L170 492 L220 510 L310 486 L390 508 L520 480 L610 504 L720 478 L840 508 L980 482 L1090 510 L1200 484 L1330 506 L1430 488 L1600 516 L1600 660 L0 660Z" fill="#03080f" opacity="0.72"/>

    <g opacity="0.9">
      <path d="M0 700 Q380 596 800 604 T1600 676 L1600 1000 L0 1000Z" fill="url(#${t}-stands)"/>
      <path d="M0 690 Q380 592 800 600 T1600 668" fill="none" stroke="#8fb6ce" stroke-opacity="0.12" stroke-width="2"/>
      <g filter="url(#${t}-blur-sm)" >${Do(o)}</g>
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
    ${No(a==="splash"?1120:1e3,852,a==="splash"?1.48:1.24,i)}
    <g class="scene-dust">${Ie(o+5)}</g>
    <rect width="1600" height="1000" fill="none"/>
  </svg>`}function To({idPrefix:e="tunnel",seed:a=11,accent:o="#7fb6d9"}={}){const i=e.replace(/[^a-zA-Z0-9_-]/g,"");return`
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

    <g class="scene-dust">${Ie(a+9,26)}</g>
  </svg>`}const $t={dawn:{sky:["#04070e","#0b1522","#28323d","#8a5a45"],sun:"#e7a36f",sunGlow:.36,haze:"#c58f6b",ground:"#08100f",ambient:"#9db8c9",window:"#e9c48f",stars:!0},morning:{sky:["#061019","#123047","#3f6f8c","#a9cfe2"],sun:"#f6e6c8",sunGlow:.3,haze:"#a8c8d8",ground:"#0a1716",ambient:"#a9cee4",window:"#f1d6a4",stars:!1},day:{sky:["#07131f","#1b4a66","#6ca3bf","#d9edf8"],sun:"#f7f2df",sunGlow:.26,haze:"#cfe6f2",ground:"#0b1a17",ambient:"#cfe6f2",window:"#f2e1b5",stars:!1},afternoon:{sky:["#080f16","#2a3b45","#7c6a58","#d69a63"],sun:"#f2c27f",sunGlow:.32,haze:"#d8a77c",ground:"#0c1714",ambient:"#d8b18a",window:"#f2cf93",stars:!1},evening:{sky:["#06080f","#1a1722","#4a3040","#a05a52"],sun:"#e88f6c",sunGlow:.3,haze:"#b0786c",ground:"#08100f",ambient:"#c99a8c",window:"#f0c08a",stars:!0},night:{sky:["#02050a","#06101d","#0a1c2e","#1c354b"],sun:"#cfe4f3",sunGlow:.22,haze:"#7fa6c2",ground:"#050d10",ambient:"#8fb6c9",window:"#e8c48a",stars:!0},break:{sky:["#071019","#183246","#4c7389","#b9d4e2"],sun:"#e6f2fa",sunGlow:.24,haze:"#b8d2df",ground:"#0a1716",ambient:"#b8d2df",window:"#ecd7a6",stars:!1}};function ra(e){return $t[e]??$t.day}function at(e,a=70){const o=Ca(e);return Array.from({length:a},()=>{const i=o()*1600,t=o()*400,r=.5+o()*1.3,s=.12+o()*.5;return`<circle cx="${i.toFixed(1)}" cy="${t.toFixed(1)}" r="${r.toFixed(2)}" fill="#d8ebf7" opacity="${s.toFixed(2)}"/>`}).join("")}function Ye(e,{x:a,y:o,cols:i,rows:t,width:r,height:s,gapX:n,gapY:p,color:x="#e8c48a",opacity:$=.5}){const m=Ca(e);let w="";for(let b=0;b<t;b+=1)for(let C=0;C<i;C+=1){if(m()>.52)continue;const Z=a+C*(r+n),J=o+b*(s+p);w+=`<rect x="${Z.toFixed(1)}" y="${J.toFixed(1)}" width="${r}" height="${s}" rx="1" fill="${x}" opacity="${($*(.5+m()*.7)).toFixed(2)}"/>`}return w}function Kt(e,a,o,i){return`
    <g transform="translate(${e} ${a}) scale(${o})" opacity="0.9">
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
    </g>`}function Ro({idPrefix:e="street",variant:a="day",seed:o=7,accent:i="#7fb6d9"}={}){const t=e.replace(/[^a-zA-Z0-9_-]/g,""),r=ra(a);return`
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
    ${r.stars?`<g>${at(o+2)}</g>`:""}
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
      ${Ye(o+7,{x:100,y:470,cols:5,rows:2,width:9,height:12,gapX:26,gapY:22,color:r.window,opacity:.4})}
      ${Ye(o+9,{x:900,y:468,cols:7,rows:2,width:9,height:12,gapX:30,gapY:22,color:r.window,opacity:.34})}
    </g>

    <g>
      <path d="M-60 306 L150 250 L360 306 L360 700 L-60 700Z" fill="url(#${t}-house)"/>
      <path d="M-80 312 L150 238 L382 312 L360 330 L150 266 L-58 330Z" fill="#03070b"/>
      <path d="M-60 306 L150 250 L360 306" fill="none" stroke="${r.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      ${Ye(o+12,{x:22,y:360,cols:3,rows:3,width:42,height:54,gapX:26,gapY:30,color:r.window,opacity:.62})}
      <rect x="236" y="430" width="66" height="118" rx="2" fill="#02060a"/>
      <rect x="248" y="444" width="42" height="48" fill="${r.window}" opacity="0.16"/>
      <path d="M-60 690 L360 690 L360 700 L-60 700Z" fill="#010407"/>
    </g>

    <g>
      <path d="M1240 316 L1450 258 L1660 316 L1660 700 L1240 700Z" fill="url(#${t}-house)"/>
      <path d="M1218 322 L1450 246 L1682 322 L1660 340 L1450 274 L1240 340Z" fill="#03070b"/>
      <path d="M1240 316 L1450 258 L1660 316" fill="none" stroke="${r.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      ${Ye(o+15,{x:1290,y:370,cols:3,rows:3,width:42,height:54,gapX:28,gapY:30,color:r.window,opacity:.58})}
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

    ${Kt(800,856,1.02,i)}
    <g class="scene-dust">${Ie(o+4,22)}</g>
  </svg>`}function Vo({idPrefix:e="home",variant:a="morning",seed:o=7,accent:i="#c9aa79"}={}){const t=e.replace(/[^a-zA-Z0-9_-]/g,""),r=ra(a);return`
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
    <g class="scene-dust">${Ie(o+6,24)}</g>
  </svg>`}function Po({idPrefix:e="gate",variant:a="morning",seed:o=7,accent:i="#8fb6c9"}={}){const t=e.replace(/[^a-zA-Z0-9_-]/g,""),r=ra(a);return`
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
    ${r.stars?`<g>${at(o+3)}</g>`:""}
    <ellipse cx="480" cy="380" rx="420" ry="320" fill="url(#${t}-sun)" filter="url(#${t}-blur)"/>
    <circle cx="480" cy="380" r="30" fill="${r.sun}" opacity="0.5"/>
    <ellipse cx="800" cy="520" rx="900" ry="130" fill="${r.haze}" opacity="0.14" filter="url(#${t}-blur)"/>

    <path d="M0 500 L180 474 L340 492 L520 468 L700 490 L880 466 L1060 490 L1240 468 L1420 492 L1600 470 L1600 760 L0 760Z" fill="#050c11" opacity="0.85"/>
    <g opacity="0.5">
      ${Ye(o+8,{x:120,y:512,cols:8,rows:2,width:10,height:14,gapX:34,gapY:24,color:r.window,opacity:.36})}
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

    ${Kt(806,892,.86,i)}
    <g class="scene-dust">${Ie(o+10,22)}</g>
  </svg>`}function Zo({idPrefix:e="locker",variant:a="morning",seed:o=7,accent:i="#8fb6c9"}={}){const t=e.replace(/[^a-zA-Z0-9_-]/g,""),r=ra(a);return`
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
      ${Array.from({length:7},(s,n)=>{const p=120+n*140,x=String(n+1).padStart(2,"0");return`
          <g>
            <rect x="${p}" y="300" width="124" height="330" rx="3" fill="url(#${t}-locker)" stroke="#0d1a22" stroke-width="2"/>
            <rect x="${p+10}" y="314" width="104" height="302" rx="2" fill="none" stroke="${r.ambient}" stroke-opacity="0.08"/>
            <g fill="${r.ambient}" opacity="0.16">
              <rect x="${p+18}" y="330" width="40" height="4" rx="2"/>
              <rect x="${p+18}" y="342" width="66" height="4" rx="2"/>
              <rect x="${p+18}" y="354" width="30" height="4" rx="2"/>
            </g>
            <text x="${p+62}" y="420" text-anchor="middle" font-family="Manrope, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${r.ambient}" opacity="0.28">${x}</text>
            <circle cx="${p+98}" cy="470" r="4" fill="${r.ambient}" opacity="0.24"/>
            <rect x="${p+18}" y="520" width="88" height="3" rx="1" fill="${r.ambient}" opacity="0.1"/>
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

    <g class="scene-dust">${Ie(o+8,20)}</g>
  </svg>`}function Go({idPrefix:e="field",variant:a="day",seed:o=7,accent:i="#9fbfae"}={}){const t=e.replace(/[^a-zA-Z0-9_-]/g,""),r=ra(a),s=["night","evening","dawn"].includes(a);return`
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
    ${r.stars?`<g>${at(o+4)}</g>`:""}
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
    <g class="scene-dust">${Ie(o+7,22)}</g>
  </svg>`}const Fo={stadium:Yt,tunnel:To,street:Ro,home:Vo,gate:Po,locker:Zo,field:Go};function sa({kind:e="stadium",idPrefix:a="scene",variant:o="night",seed:i=7,accent:t="#7fb6d9",veil:r="left",className:s=""}={}){const p=(Fo[e]??Yt)({idPrefix:a,variant:o,seed:i,accent:t});return`
    <div class="scene ${s}" aria-hidden="true">
      ${p}
      <div class="scene__veil scene__veil--${r}"></div>
      <div class="scene__vignette"></div>
      <div class="scene__grain"></div>
    </div>`}async function Bo(){const e=document.createElement("main");return e.className="screen screen--splash",e.dataset.screen="splash",e.innerHTML=`
    ${sa({kind:"stadium",variant:"splash",idPrefix:"splash",seed:12,veil:"left",className:"scene--splash"})}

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
          ${v("arrowRight")}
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
  `,{element:e,title:null,cleanup(){}}}const tt="journey";function Ho(e){return!!(e&&typeof e=="object"&&e.version===1&&typeof e.storyId=="string"&&e.storyId&&e.character&&typeof e.character.name=="string"&&e.character.name&&Number.isInteger(e.character.age))}function aa(){const e=oa(tt,null);return Ho(e)?e:null}function Qo(e){const a={...e,version:1,updatedAt:new Date().toISOString()};return{persisted:ia(tt,a),journey:a}}function Uo(){return Bt(tt)}const Wt="run",wa=1;function ve(e){return Array.isArray(e)?[...new Set(e.filter(a=>typeof a=="string"&&a))]:[]}function Xt(e){return!e||typeof e!="object"||e.version!==wa||typeof e.storyId!="string"||!e.storyId?null:{version:wa,storyId:e.storyId,chapterId:typeof e.chapterId=="string"&&e.chapterId?e.chapterId:"chapter-01",sceneId:typeof e.sceneId=="string"&&e.sceneId?e.sceneId:null,lineIndex:Number.isInteger(e.lineIndex)&&e.lineIndex>=0?e.lineIndex:0,flags:ve(e.flags),choices:ve(e.choices),visitedScenes:ve(e.visitedScenes),completedChapters:ve(e.completedChapters),nextChapterId:typeof e.nextChapterId=="string"&&e.nextChapterId?e.nextChapterId:null,chapterComplete:e.chapterComplete===!0,endingId:typeof e.endingId=="string"&&e.endingId?e.endingId:null,endingComplete:e.endingComplete===!0,startedAt:typeof e.startedAt=="string"?e.startedAt:new Date().toISOString(),updatedAt:typeof e.updatedAt=="string"?e.updatedAt:new Date().toISOString()}}function fe(e=null){const a=Xt(oa(Wt,null));return!a||e&&a.storyId!==e?null:a}function ze(e){const a=Xt({...e,version:wa,updatedAt:new Date().toISOString()});return a?(ia(Wt,a),a):null}function Ja(e,a="chapter-01"){const o=new Date().toISOString();return ze({version:wa,storyId:e,chapterId:a,sceneId:null,lineIndex:0,flags:[],choices:[],visitedScenes:[],completedChapters:[],nextChapterId:null,chapterComplete:!1,endingId:null,endingComplete:!1,startedAt:o,updatedAt:o})}function Ga(e,a,o=[]){const i=fe();return i?ze({...i,sceneId:e,lineIndex:a,flags:ve([...i.flags,...o]),visitedScenes:ve([...i.visitedScenes,e])}):null}function Jo(e,a=[]){const o=fe();return o?ze({...o,choices:ve([...o.choices,e]),flags:ve([...o.flags,...a])}):null}function Yo(e,a=null){const o=fe();return o?ze({...o,chapterComplete:!0,completedChapters:ve([...o.completedChapters,e]),nextChapterId:a,sceneId:null,lineIndex:0}):null}function Ko(e){const a=fe();return a?ze({...a,chapterId:e,sceneId:null,lineIndex:0,nextChapterId:null,chapterComplete:!1}):null}function Wo(e,a){const o=fe();return o?ze({...o,endingId:e,endingComplete:!1,sceneId:a,lineIndex:0,completedChapters:ve([...o.completedChapters,"chapter-06"]),nextChapterId:null,chapterComplete:!1}):null}function Xo(){const e=fe();return e?ze({...e,endingComplete:!0,sceneId:null,lineIndex:0}):null}const Ze="rumo-a-loud",Ya=1,ka=5,na=["mira","movimentacao","posicionamento","leitura","comunicacao","trabalhoEquipe","conhecimento"],La={mira:"Mira",movimentacao:"Movimentação",posicionamento:"Posicionamento",leitura:"Leitura de jogo",comunicacao:"Comunicação",trabalhoEquipe:"Trabalho em equipe",conhecimento:"Conhecimento"},eo=["caio","lucas","mae","rafael","joao","pedro","bia","helena"],_a={caio:"Caio",lucas:"Lucas",mae:"Mãe",rafael:"Rafael",joao:"João",pedro:"Pedro",bia:"Bia",helena:"Helena"},je={duelista:"Duelista",iniciador:"Iniciador",controlador:"Controlador",sentinela:"Sentinela"},ao={mira:52,movimentacao:44,posicionamento:38,leitura:36,comunicacao:34,trabalhoEquipe:32,conhecimento:28},to={caio:42,lucas:64,mae:70,rafael:34,joao:30,pedro:30,bia:48,helena:40};function G(e,a,o){return Math.min(Math.max(e,a),o)}function N(e,a=0){const o=Number(e);return Number.isFinite(o)?Math.round(o):a}function oo(e,a=0){const o=Number(e);return Number.isFinite(o)?Math.round(o*10)/10:a}function ge(e){return Array.isArray(e)?[...new Set(e.filter(a=>typeof a=="string"&&a.trim()))]:[]}function ei(e){const a={};for(const o of na)a[o]=G(oo(e?.[o],ao[o]),1,99);return a}function ai(e){const a={};for(const o of eo)a[o]=G(N(e?.[o],to[o]),0,100);return a}function io(e){const a=e&&typeof e=="object"?e:{};return{name:typeof a.name=="string"&&a.name.trim()?a.name.trim():"Davi",age:G(N(a.age,17),12,99),accentId:typeof a.accentId=="string"?a.accentId:"azul",accentName:typeof a.accentName=="string"?a.accentName:"Azul-noite",accentValue:typeof a.accentValue=="string"?a.accentValue:"#19c2b8",accentDeep:typeof a.accentDeep=="string"?a.accentDeep:"#0b4f4a",emblemId:typeof a.emblemId=="string"?a.emblemId:"chama",emblemName:typeof a.emblemName=="string"?a.emblemName:"Chama",emblemIcon:typeof a.emblemIcon=="string"?a.emblemIcon:"flame",originId:typeof a.originId=="string"?a.originId:"",originName:typeof a.originName=="string"?a.originName:"",traitIds:ge(a.traitIds),traitNames:ge(a.traitNames),clothingId:typeof a.clothingId=="string"?a.clothingId:"moletom",clothingName:typeof a.clothingName=="string"?a.clothingName:"Moletom escuro"}}function ti(e){return!e||typeof e!="object"||typeof e.id!="string"||!e.id?null:{id:e.id,roundIndex:G(N(e.roundIndex,0),0,99),us:G(N(e.us,0),0,99),them:G(N(e.them,0),0,99),status:e.status==="complete"?"complete":"playing",result:e.result==="win"||e.result==="loss"?e.result:null,log:Array.isArray(e.log)?e.log.filter(a=>a&&typeof a=="object").slice(-24).map(a=>({round:G(N(a.round,0),0,99),kind:a.kind==="key"?"key":"filler",us:G(N(a.us,0),0,99),them:G(N(a.them,0),0,99),won:a.won===!0,text:typeof a.text=="string"?a.text:""})):[],picks:ge(e.picks)}}function oi(e={},a=Date.now()){const o=new Date().toISOString(),i=Number.isFinite(Number(a))?Math.abs(Math.trunc(Number(a))):Date.now();return{version:Ya,storyId:Ze,seed:i,day:1,dayId:"day-01",sceneId:null,lineIndex:0,clock:400,location:"Quarto de Davi",flags:[],choices:[],visited:[],stats:{...ao},energy:76,money:22,relationships:{...to},reputation:10,role:null,history:[],match:null,daysComplete:[],finished:!1,character:io(e),startedAt:o,updatedAt:o}}function ro(e){if(!e||typeof e!="object"||e.version!==Ya||e.storyId!==Ze)return null;const a=G(N(e.day,1),1,ka),o=`day-${String(a).padStart(2,"0")}`,i=new Date().toISOString();return{version:Ya,storyId:Ze,seed:Math.abs(N(e.seed,1))||1,day:a,dayId:o,sceneId:typeof e.sceneId=="string"&&e.sceneId?e.sceneId:null,lineIndex:G(N(e.lineIndex,0),0,9999),clock:G(N(e.clock,400),0,1439),location:typeof e.location=="string"?e.location:"",flags:ge(e.flags),choices:ge(e.choices),visited:ge(e.visited),stats:ei(e.stats),energy:G(N(e.energy,76),0,100),money:G(N(e.money,22),0,99999),relationships:ai(e.relationships),reputation:G(N(e.reputation,10),0,100),role:typeof e.role=="string"&&je[e.role]?e.role:null,history:Array.isArray(e.history)?e.history.filter(t=>t&&typeof t=="object").slice(-80).map(t=>({day:G(N(t.day,1),1,ka),sceneId:typeof t.sceneId=="string"?t.sceneId:"",choiceId:typeof t.choiceId=="string"?t.choiceId:"",at:G(N(t.at,0),0,1439),text:typeof t.text=="string"?t.text:""})):[],match:ti(e.match),daysComplete:ge(e.daysComplete).filter(t=>/^day-0[1-5]$/.test(t)),finished:e.finished===!0,character:io(e.character),startedAt:typeof e.startedAt=="string"?e.startedAt:i,updatedAt:typeof e.updatedAt=="string"?e.updatedAt:i}}function ot(e){if(typeof e=="number"&&Number.isFinite(e))return G(Math.round(e),0,1439);const a=String(e??"").match(/^(\d{1,2}):(\d{2})$/);return a?G(Number(a[1])*60+Number(a[2]),0,1439):null}function ma(e){const a=G(N(e,0),0,1439),o=Math.floor(a/60),i=a%60;return`${String(o).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function ii(e){const a=Math.floor(G(N(e,0),0,1439)/60);return a<6?"Madrugada":a<12?"Manhã":a<18?"Tarde":"Noite"}function ri(e,a){return Array.isArray(e)?e.every(o=>a.has(o)):!0}function wt(e,a){return Array.isArray(e)?e.some(o=>a.has(o)):!1}function it(e,a){if(!e||typeof e!="object")return!0;const o=new Set(a.flags??[]);if(e.flags&&!ri(e.flags,o)||e.anyFlags&&!wt(e.anyFlags,o)||e.notFlags&&wt(e.notFlags,o)||e.role&&a.role!==e.role||e.notRole&&a.role===e.notRole||e.day&&N(a.day,1)!==N(e.day,1)||e.minMoney!==void 0&&a.money<e.minMoney||e.maxMoney!==void 0&&a.money>e.maxMoney||e.minEnergy!==void 0&&a.energy<e.minEnergy||e.maxEnergy!==void 0&&a.energy>e.maxEnergy)return!1;if(e.minStats){for(const[i,t]of Object.entries(e.minStats))if((a.stats?.[i]??0)<t)return!1}if(e.maxStats){for(const[i,t]of Object.entries(e.maxStats))if((a.stats?.[i]??0)>t)return!1}if(e.minRelationships){for(const[i,t]of Object.entries(e.minRelationships))if((a.relationships?.[i]??0)<t)return!1}return!0}function si(e,a){return(Array.isArray(e?.lines)?e.lines:[]).filter(i=>it(i.when,a))}function ni(e,a){return(Array.isArray(e?.choices)?e.choices:[]).filter(i=>it(i.requires??i.when,a))}function rt(e,a={}){const o={...e,stats:{...e.stats},relationships:{...e.relationships}};if(a.stats&&typeof a.stats=="object")for(const[i,t]of Object.entries(a.stats))na.includes(i)&&(o.stats[i]=G(o.stats[i]+oo(t,0),1,99));if(a.relationships&&typeof a.relationships=="object")for(const[i,t]of Object.entries(a.relationships))eo.includes(i)&&(o.relationships[i]=G(o.relationships[i]+N(t,0),0,100));return a.energy!==void 0&&(o.energy=G(o.energy+N(a.energy,0),0,100)),a.money!==void 0&&(o.money=G(o.money+N(a.money,0),0,99999)),a.reputation!==void 0&&(o.reputation=G(o.reputation+N(a.reputation,0),0,100)),a.role&&je[a.role]&&(o.role=a.role),o}function ci(e,a,o=e.sceneId){const i=typeof a?.feedback=="string"?a.feedback:"";if(!a)return{state:e,feedback:""};let t={...e,flags:ge([...e.flags,...Array.isArray(a.effects)?a.effects:[]]),choices:ge([...e.choices,a.id].filter(Boolean))};return t=rt(t,a.changes),t.clock=G(t.clock+N(a.advance,0),0,1439),t.history=[...t.history,{day:t.day,sceneId:o??"",choiceId:typeof a.id=="string"?a.id:"",at:t.clock,text:typeof a.text=="string"?a.text:""}].slice(-80),{state:t,feedback:i}}function kt(e,a){return{...e,daysComplete:ge([...e.daysComplete,a?.id??e.dayId]),finished:N(a?.number,e.day)>=ka}}function li(e){return!e||N(e.number,0)>=ka?null:typeof e.ending?.next=="string"?e.ending.next:null}function Lt(e,a){const o=ot(a.startTime);return{...e,day:N(a.number,e.day),dayId:a.id,sceneId:null,lineIndex:0,clock:o===null?e.clock:o,match:null}}function di(e){let a=e>>>0;return function(){a|=0,a=a+1831565813|0;let i=Math.imul(a^a>>>15,1|a);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function ui(e){let a=2166136261;for(const o of String(e??""))a^=o.charCodeAt(0),a=Math.imul(a,16777619);return a>>>0}function pi(e,a){return a.length?a.reduce((o,i)=>o+(e.stats?.[i]??0),0)/a.length:0}function mi(e){return{id:typeof e?.id=="string"?e.id:"match",roundIndex:0,us:0,them:0,status:"playing",result:null,log:[],picks:[]}}function hi(e,a){const o=pi(e,["mira","posicionamento","leitura","trabalhoEquipe"]),i=Number(a?.difficulty??.5);return G(.5+(o-45)/260-(i-.5)*.22,.28,.76)}function fi(e,a,o,i){const t=typeof i?.stat=="string"?i.stat:"mira",r=e.stats?.[t]??50,s=G(N(i?.quality,0),-2,2),n=e.stats?.trabalhoEquipe??40,p=Number(a?.difficulty??.5);let x=.55+(r-50)*.006+(n-45)*.002+s*.13-(p-.5)*.12;return i?.role&&e.role&&i.role!==e.role&&(x-=.04),i?.risk==="alto"&&(x-=.02),e.energy<30&&(x-=.05),G(x,.16,.84)}function so(e,a,o,i,t){const r=e.us+(i?1:0),s=e.them+(i?0:1);return{...e,us:r,them:s,log:[...e.log,{round:r+s,kind:o,us:r,them:s,won:i,text:t}].slice(-24)}}function Ke(e,a){return e.us>=a||e.them>=a}function _t(e,a){return{...e,status:"complete",result:e.us>=a&&e.us>e.them?"win":"loss"}}function no(e){return di(e)}function Mt(e,a,o,i,t){const r=N(a?.target,7);let s=o;for(let n=0;n<i&&!Ke(s,r);n+=1){const p=no(t+n*7+s.us*13+s.them*17),x=hi(e,a),$=p()<x,m=$?a?.fillerLines?.win?.[n%(a.fillerLines.win.length||1)]??"A equipe venceu o round.":a?.fillerLines?.loss?.[n%(a.fillerLines.loss.length||1)]??"A equipe perdeu o round.";s=so(s,a,"filler",$,m)}return s}function gi(e,a,o){const i={stats:{...a?.gain?.stats??{}},relationships:{...a?.gain?.relationships??{}},energy:-2},t=typeof a?.stat=="string"?a.stat:null;return t&&na.includes(t)&&(i.stats[t]=(i.stats[t]??0)+(o?1:.4)),(t==="comunicacao"||t==="trabalhoEquipe")&&(i.stats.comunicacao=(i.stats.comunicacao??0)+(o?.4:.2)),rt(e,i)}function yi(e,a,o,i){const t=N(a?.target,7);if(!o||o.status==="complete")return{state:e,progress:o,outcome:null,matchOver:!0};if(Ke(o,t)){const x=_t(o,t);return{state:e,progress:x,outcome:null,matchOver:!0}}const r=a.rounds?.[o.roundIndex];if(!r)return{state:e,progress:o,outcome:null,matchOver:!1};const s=(e.seed??1)+ui(a?.id)+o.roundIndex*101+o.us*11+o.them*23;let n=Mt(e,a,o,N(r.filler,1),s),p=e;if(!Ke(n,t)){const x=fi(e,a,r,i),m=no(s+999)()<x,w=m?i?.success??r.success:i?.failure??r.failure;n=so(n,a,"key",m,w??(m?"A jogada deu certo.":"A jogada não deu certo.")),n={...n,roundIndex:n.roundIndex+1},p=gi(e,i,m),n={...n,picks:ge([...n.picks,i?.id].filter(Boolean))}}return n.roundIndex>=(a.rounds?.length??0)&&!Ke(n,t)&&(n=Mt(p,a,n,14,s+500)),Ke(n,t)&&(n=_t(n,t),p=rt(p,{reputation:n.result==="win"?1:0,relationships:{caio:n.result==="win"?1:0},energy:-1})),{state:p,progress:n,outcome:n.log[n.log.length-1]??null,matchOver:n.status==="complete"}}const co="loud-journey";function bi(e){return!!(e&&typeof e=="object"&&e.version===1&&e.storyId===Ze&&e.character&&typeof e.character.name=="string"&&e.character.name)}function st(){const e=oa(co,null);return bi(e)?e:null}function vi(e){const a={...e,version:1,storyId:Ze,updatedAt:new Date().toISOString()};return{persisted:ia(co,a),journey:a}}const lo="loud-run";function uo(){return ro(oa(lo,null))}function po(e){const a=ro({...e,version:1,storyId:Ze,updatedAt:new Date().toISOString()});if(!a)return null;const o=ia(lo,a);return{state:a,persisted:o}}function mo(e={}){const a=oi(e,Date.now());return po(a)?.state??a}function Ea(e,a){return e}const f=(e,a)=>Ea({type:"narration",text:e}),j=(e,a)=>Ea({type:"thought",speaker:"player",text:e}),l=(e,a,o)=>Ea({type:"dialogue",speaker:e,text:a}),Re=(e,a,o)=>Ea({type:"message",speaker:e,text:a});function u(e,a,o,i={}){return{id:e,text:a,next:o,...i}}function A({id:e,title:a,location:o,time:i,background:t,lines:r,choices:s,next:n,match:p,redirect:x}){return{id:e,title:a,location:o,time:i,at:ot(i),background:t,lines:r,...s?{choices:s}:{},...n?{next:n}:{},...p?{match:p}:{},...x?{redirect:x}:{}}}const xi={id:"day-01",number:1,title:"O primeiro contato",tagline:"Antes de aprender a jogar, é preciso admitir o que ainda não se sabe.",summary:"A rotina, a escola, o quarto e a conversa que coloca Caio no caminho de Davi.",start:"d1-01",startTime:"06:40",endTime:"22:40",scenes:[A({id:"d1-01",title:"Seis e quarenta",location:"Quarto de Davi · Vila Nova",time:"06:40",background:{kind:"quarto",variant:"manha",accent:"#f2b544"},lines:[f("O despertador toca três vezes antes de Davi encontrar o botão. O quarto ainda está naquela luz laranja de manhã cedo, atravessando a cortina fina e caindo sobre a pilha de roupa da cadeira."),f("O computador dorme ao lado da mesa. A ventoinha liga sozinha de vez em quando, como se estivesse sonhando. Ao lado do monitor, um boné desbotado espera a cabeça de sempre."),j("Hoje tem jogo. Sempre tem jogo."),f("Na parede, um calendário de 2025 com três dias circulados à caneta. O primeiro é hoje. Ninguém escreveu o motivo."),l("mae","Davi! Tá na hora! O pão já saiu."),f("A voz vem da cozinha, junto com o cheiro de café e gás. A casa é pequena: dois quartos, uma cozinha e uma sala onde o sofá aprendeu a dividir espaço com a bicicleta."),j("Cinco minutos. Só cinco.")],choices:[u("d1-01-a","Levantar no primeiro chamado. Hoje vale a pena começar diferente.","d1-02",{advance:8,effects:["d1:cedo"],changes:{energy:2,relationships:{mae:1}},feedback:"Você veste o boné ainda no corredor. Sua mãe ouve o barulho e sorri sem se virar."}),u("d1-01-b","Conferir o celular antes de sair. Só uma olhada.","d1-02",{advance:22,effects:["d1:atrasado"],changes:{energy:-1,stats:{leitura:1}},feedback:"A tela acende com vídeos de jogadas impossíveis. Quando você percebe, já são quase sete."})]}),A({id:"d1-02",title:"O pão e o troco",location:"Cozinha de casa",time:"07:04",background:{kind:"cozinha",variant:"manha",accent:"#f7a072"},lines:[f("A cozinha é quente. A TV pequena passa o jornal sem som. Sua mãe divide o pão com manteiga enquanto confere uma mensagem no celular."),l("mae","Deixei dez reais na sua mochila. É pro lanche e pro ônibus."),l("player","E a senhora almoça?"),l("mae","Almoço no trabalho. Fica quieto."),f("Ela diz isso do jeito que diz tudo: resolvendo o problema antes que ele vire conversa."),j("Todo dia é assim. Ela faz parecer que não é nada."),l("mae","Depois da aula você volta direto?"),l("player","Acho que sim."),l("mae","Acho não. Me avisa. Vou fazer bife acebolado se você chegar antes das oito.")],choices:[u("d1-02-a","Aceitar os dez reais e agradecer.","d1-03",{advance:14,changes:{money:10,relationships:{mae:2}},feedback:"Você guarda o dinheiro com cuidado. Ela finge que não vê e volta para a pia."}),u("d1-02-b","Deixar o dinheiro na mesa e dizer que já comeu.","d1-03",{advance:12,effects:["d1:sem_lanche"],changes:{money:0,energy:-5,relationships:{mae:3}},feedback:"Sua mãe olha o dinheiro parado na mesa por um segundo. Não devolve. Só aperta seu ombro."}),u("d1-02-c","Aceitar e perguntar se ela precisa de algo no mercado.","d1-03",{advance:18,changes:{money:10,energy:-2,relationships:{mae:4}},effects:["d1:ajuda_mae"],feedback:"Ela pensa. “Se der, traz um sabão em pó. Mas só se sobrar, entendeu?” Você anota no celular."})]}),A({id:"d1-03",title:"O ponto não espera",location:"Ponto de ônibus · Avenida Central",time:"07:26",background:{kind:"rua",variant:"manha",accent:"#57c785"},lines:[f("O sol já bate no concreto quando Davi chega ao ponto. O ônibus está atrasado, como sempre. Em volta, gente com crachá, gente com mochila, gente que parece saber exatamente onde está indo."),f("O celular vibra. Lucas, três mensagens de uma vez."),Re("lucas","cara"),Re("lucas","VOCÊ VIU O VÍDEO QUE EU TE MANDEI"),Re("lucas","o cara fala de posicionamento como se fosse aula de matemática"),j("Já vi metade. Dormi no final."),f("O ônibus aparece no fim da avenida, lotado. Ainda dá tempo de responder.")],choices:[u("d1-03-a","Responder que viu e que quer entender aquilo melhor.","d1-04",{advance:6,effects:["d1:interesse"],changes:{stats:{conhecimento:1},relationships:{lucas:1}},feedback:"Lucas manda um áudio de quarenta segundos. Você ouve inteiro, mesmo com o ônibus chegando."}),u("d1-03-b","Responder que depois fala. Agora é correr.","d1-04",{advance:3,changes:{energy:-1},feedback:"Você guarda o celular e sobe no ônibus. Lucas manda um “tá bom então” que parece maior do que deveria."})]}),A({id:"d1-04",title:"Corredor B",location:"Escola Estadual Vila Nova · corredor",time:"07:52",background:{kind:"escola",variant:"corredor",accent:"#6ea8ff"},lines:[f("O corredor da escola cheira a tinta e a tênis molhado. As paredes são azuis até a altura do ombro e brancas acima, como se alguém tivesse desistido no meio."),l("lucas","Atrasou de novo?"),l("player","O ônibus atrasou."),l("lucas","O ônibus atrasa todo dia na mesma hora. Já é tradição."),f("Lucas anda de lado, do jeito que quem fala sem parar aprendeu a fazer. Rafael passa ao longe, com o time do vôlei, rindo de algo que Davi não ouve."),l("lucas","Então. Aquele vídeo. Era o Caio, mano. Caio Mendes. Ele jogou semi-pro, agora analisa. Mora aqui perto."),l("player","E daí?"),l("lucas","E daí que ele abriu um espaço pra galera que quer aprender. Só entra quem ele chamar.")],choices:[u("d1-04-a","Admitir que não conhece Caio e pedir para o Lucas explicar.","d1-05",{advance:4,changes:{stats:{conhecimento:1},relationships:{lucas:2}},feedback:"Lucas para de andar de lado. “Aí sim. Melhor perguntar do que fingir que sabe.”"}),u("d1-04-b","Dizer que já ouviu falar, mesmo sem saber direito quem é.","d1-05",{advance:3,effects:["d1:orgulho"],changes:{relationships:{lucas:-1}},feedback:"Lucas estreita os olhos, mas deixa passar. Você sente o peso de uma resposta que não convenceu."})]}),A({id:"d1-05",title:"Trabalho em grupo",location:"Sala 12 · aula de Português",time:"08:16",background:{kind:"escola",variant:"sala",accent:"#8b7cf6"},lines:[f("A professora Helena escreve no quadro com uma calma que faz a sala inteira baixar o volume. O trabalho está na lousa: análise de um conto, entrega na quarta-feira, em grupo de três."),l("helena","Não quero resumo. Quero interpretação. Se o grupo não concordar, melhor ainda: escrevam o desacordo."),f("Bia já está com o caderno aberto. Lucas desenha um campo de futebol na margem. Davi abre o celular escondido debaixo da carteira."),Re("lucas","a gente faz hoje? minha casa ou a sua"),Re("bia","hoje eu trabalho. amanhã depois da aula eu consigo."),j("Se eu ficar estudando, perco o treino. Se eu treinar, perco o grupo."),f("Helena passa perto da carteira. O celular desce. O olhar dela demora um segundo a mais do que o necessário.")],choices:[u("d1-05-a","Prestar atenção na explicação e anotar o combinado do grupo.","d1-06",{advance:42,effects:["d1:projeto_ciente"],changes:{stats:{conhecimento:1,trabalhoEquipe:1}},feedback:"Você anota a data e o que cada um vai fazer. Pela primeira vez no dia, o futuro parece ter forma."}),u("d1-05-b","Deixar o grupo se organizar e usar o tempo para pensar em jogadas.","d1-06",{advance:42,effects:["d1:projeto_solto"],changes:{stats:{leitura:1},relationships:{bia:-1}},feedback:"Quando a aula termina, você percebe que não sabe quem ficou com qual parte. Bia fecha o caderno sem olhar."})]}),A({id:"d1-06",title:"O vídeo do Caio",location:"Pátio da escola · intervalo",time:"09:46",background:{kind:"escola",variant:"patio",accent:"#57c785"},lines:[f("No intervalo, o pátio vira uma feira de vozes. Lucas encosta o celular no rosto de Davi, sem cerimônia. Na tela, um homem de boné escuro pausa uma jogada e desenha setas."),l("caio","O erro não foi a mira. Foi a linha. Ele entrou por onde o time não podia dar cobertura."),l("lucas","Viu? Ele explica como se a gente pudesse entender."),f("O vídeo termina. Lucas desliza para outro: um convite para um grupo de estudo de VALORANT, com encontros online. “Vagas limitadas”, o texto diz."),l("lucas","Eu mandei mensagem. Ele respondeu. Falou que queria ver quem realmente quer aprender."),l("player","E ele vai ver como?"),l("lucas","Não sei. Conversando, eu acho.")],choices:[u("d1-06-a","Pedir para entrar no grupo agora. A empolgação vence a vergonha.","d1-07",{advance:6,effects:["d1:empolgado"],changes:{energy:3,relationships:{lucas:2}},feedback:"Lucas te adiciona na hora. O ícone do grupo aparece com um número pequeno: 14 participantes."}),u("d1-06-b","Perguntar o que Caio ganha com isso antes de entrar.","d1-07",{advance:5,effects:["d1:desconfiado"],changes:{stats:{leitura:1}},feedback:"Lucas dá de ombros. “Nada, eu acho. Talvez ele goste de ensinar.” A resposta não parece completa."}),u("d1-06-c","Dizer que vai entrar, mas não falar nada no grupo.","d1-07",{advance:5,effects:["d1:calado"],changes:{relationships:{lucas:1}},feedback:"Você entra e silencia as notificações. O grupo continua falando sem você."})]}),A({id:"d1-07",title:"Aquecimento",location:"Quarto de Davi · tarde",time:"14:32",background:{kind:"quarto",variant:"tarde",accent:"#f2b544"},lines:[f("À tarde, o quarto fica quente. Davi abre a janela, pendura o boné na cadeira e liga o computador. O jogo abre depois de dois minutos. A mira do mouse falha no primeiro clique."),j("Outra vez isso."),f("Ele entra no aquecimento. Durante alguns minutos, só o som dos tiros e o barulho do ventilador. Nas primeiras rodadas, acerta. Depois começa a antecipar demais, mexer o pulso antes da hora."),f("No canto da tela, o grupo do Lucas pisca. Caio publicou uma mensagem fixada: “Quem quer aprender, apareça hoje às oito. Vamos conversar antes de jogar.”"),j("Oito. Até lá dá tempo.")],choices:[u("d1-07-a","Fazer uma rotina curta de aquecimento antes de entrar em partida.","d1-08",{advance:55,effects:["d1:rotina"],changes:{stats:{mira:2,movimentacao:1},energy:-4},feedback:"Você para quando o pulso começa a doer. É estranho terminar um treino sem ter vencido nada."}),u("d1-07-b","Entrar direto em partidas para “aquecer jogando”.","d1-08",{advance:70,effects:["d1:sem_rotina"],changes:{stats:{mira:1},energy:-8,relationships:{}},feedback:"Duas partidas depois, você perdeu mais confrontos do que ganhou. O corpo está cansado antes da conversa começar."})]}),A({id:"d1-08",title:"Oito da noite",location:"Discord · canal “primeiros passos”",time:"20:08",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[f("O canal tem dez pessoas. Nove estão mudas. Caio fala com a calma de quem já repetiu aquilo muitas vezes."),l("caio","Boa noite. Antes de qualquer coisa: eu não vou prometer vaga, time nem contrato. Isso aqui é um diagnóstico."),l("caio","Quero entender o que vocês já sabem e o que acham que sabem. Davi, você chegou agora. Me conta: o que você joga?"),j("Todo mundo está ouvindo."),f("Caio espera. Não preenche o silêncio."),l("player","Jogo VALORANT. Consigo jogar de tudo um pouco."),l("caio","Isso eu vi no seu perfil. Quero saber outra coisa: quando você perde um round, você sabe por quê?"),f("A pergunta fica no ar. Davi pensa em várias respostas. Nenhuma parece inteira.")],choices:[u("d1-08-a","Ser honesto: “Sei mirar, mas não entendo de competitivo.”","d1-08a",{advance:2,effects:["caio:honesto"],changes:{relationships:{caio:3},stats:{conhecimento:1}},feedback:"Você fala rápido, com medo de se arrepender no meio."}),u("d1-08-b","Mostrar confiança: “Eu carrego lobby. O problema é o time.”","d1-08b",{advance:2,effects:["caio:confiante"],changes:{relationships:{caio:-1},stats:{mira:1}},feedback:"A frase sai maior do que você. Caio não ri. Isso é pior."}),u("d1-08-c","Responder com outra pergunta: “Por que você quer saber?”","d1-08c",{advance:2,effects:["caio:desconfiado"],changes:{relationships:{caio:1},stats:{leitura:1}},feedback:"Caio inclina a cabeça, como se tivesse encontrado algo interessante."})]}),A({id:"d1-08a",title:"A resposta honesta",location:"Discord · canal “primeiros passos”",time:"20:10",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[l("caio","Boa. Essa é a resposta mais difícil de dar em voz alta."),f("Alguém ri do outro lado, sem maldade. Caio continua."),l("caio","Então a gente começa do começo. Funções, mapas, economia, comunicação. Não é aula de faculdade. É o básico que ninguém ensina porque todo mundo acha que já sabe."),l("player","E se eu não for bom o suficiente?"),l("caio","Aí você vai descobrir com treino, não com medo. Amanhã, duas da tarde, aqui. Traz um caderno."),f("Você olha para o caderno em cima da mesa. Nunca pensou em usar aquele caderno para isso.")],next:"d1-09"}),A({id:"d1-08b",title:"A resposta confiante",location:"Discord · canal “primeiros passos”",time:"20:10",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[l("caio","Interessante. Então você já sabe o que é criar espaço?"),l("player","Sei entrar."),l("caio","Entrar não é criar espaço. Criar espaço é fazer o time conseguir entrar depois de você."),f("A frase fica no ar. Você quer responder alguma coisa, mas não sabe o quê."),l("caio","Olha, confiança ajuda. Mas ela precisa de base. Amanhã, duas da tarde. Vou te fazer a mesma pergunta."),l("player","E se eu errar?"),l("caio","Aí a gente corrige. É para isso que serve treino.")],next:"d1-09"}),A({id:"d1-08c",title:"A resposta desconfiada",location:"Discord · canal “primeiros passos”",time:"20:10",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[f("Caio demora a responder. Quando fala, a voz perde um pouco da formalidade."),l("caio","Justo. Já vi gente prometendo carreira e vendendo curso. Não é o meu caso. Eu ganho nada com isso além de passar raiva vendo jogador bom tomar decisão ruim."),l("player","Então por que faz?"),l("caio","Porque alguém fez por mim. E porque eu queria ter conhecido essas coisas aos dezessete, não aos vinte e três."),f("Você não sabe se acredita. Mas a resposta tem um peso que as outras não tinham."),l("caio","Amanhã, duas da tarde. Se não quiser, não vem. Sem ressentimento.")],next:"d1-09"}),A({id:"d1-09",title:"A porta entreaberta",location:"Quarto de Davi · noite",time:"22:05",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[f("Depois da call, o quarto parece menor. O ventilador continua girando torto. No grupo, Caio fixou a mensagem: “Amanhã, 14h. Fundamentos. Não precisa saber nada além do básico.”"),l("mae","Tá acordado ainda?"),f("Ela aparece na porta com uma caneca. O cabelo preso, a blusa do trabalho ainda por lavar."),l("mae","Amanhã eu pego o turno da tarde. Se você quiser, a gente janta junto antes."),l("player","Acho que vou treinar com um pessoal."),l("mae","Então treina. Só não esquece de comer."),f("Ela deixa a caneca na mesa e some no corredor. Você abre o caderno na primeira página em branco."),j("Fundamentos."),f("A caneta fica parada por um tempo. Depois, você escreve: “o que eu ainda não sei?”")]})],ending:{eyebrow:"Fim do dia 01",title:"Uma porta entreaberta",text:"Ninguém prometeu uma vaga. Ninguém falou em LOUD. Mas, pela primeira vez, alguém perguntou o que Davi sabia — e esperou pela resposta.",notes:[{when:{flags:["caio:honesto"]},text:"Caio anotou seu nome ao lado de “começar do zero”. A honestidade abriu mais espaço do que a confiança fingida."},{when:{flags:["caio:confiante"]},text:"Caio vai testar sua confiança antes de ensinar qualquer coisa. Talvez isso doa um pouco."},{when:{flags:["caio:desconfiado"]},text:"Caio não pareceu ofendido com a desconfiança. Pareceu reconhecer."},{when:{flags:["d1:projeto_solto"]},text:"O trabalho de Português continua esperando. Quarta-feira parece longe. Não é."},{when:{flags:["d1:sem_lanche"]},text:"Você economizou alguns reais e perdeu um pouco de energia. A fome aparece nos detalhes."}],next:"day-02"}},$i={id:"day-02",number:2,title:"Onde você se encaixa?",tagline:"Cada função cria espaço para alguém. Nenhuma vence sozinha.",summary:"As funções do jogo, a escolha inicial de Davi e a primeira partida de verdade.",start:"d2-01",startTime:"07:10",endTime:"22:20",scenes:[A({id:"d2-01",title:"O dia seguinte",location:"Escola Estadual Vila Nova · corredor",time:"07:10",background:{kind:"escola",variant:"corredor",accent:"#6ea8ff"},lines:[f("Davi chega antes do sinal. O corredor ainda está pela metade, e o barulho de tênis no piso vem em ondas. Bia está encostada no bebedouro, com o caderno aberto contra o peito."),l("bia","Você sumiu ontem depois da aula."),l("player","Tive uma coisa."),l("bia","Todo mundo tem uma coisa. O trabalho é hoje."),f("Ela não fala com raiva. Fala como quem já fez a conta e sabe quanto falta."),l("bia","Eu fiz a introdução. Lucas disse que fazia a conclusão. Você ficou com a análise."),j("A análise. A parte que eu não li."),l("bia","A gente apresenta depois do intervalo. Se você não trouxer nada, eu preciso saber agora.")],choices:[u("d2-01-a","Assumir que não fiz e pedir quinze minutos para resolver com ela.","d2-02",{advance:4,effects:["d2:honesto"],changes:{stats:{trabalhoEquipe:1},relationships:{bia:2}},feedback:"Bia respira fundo. “Menos mal. Eu prefiro ouvir isso agora do que na frente da sala.”"}),u("d2-01-b","Dizer que está pronto e correr para montar alguma coisa.","d2-02",{advance:3,effects:["d2:blefe"],changes:{stats:{leitura:1},relationships:{bia:-1}},feedback:"A mentira sai fácil. O problema é que Bia conhece o seu rosto quando ele está mentindo."}),u("d2-01-c","Chamar Lucas e dividir o que cada um ainda precisa fazer.","d2-02",{advance:5,effects:["d2:organizou"],changes:{stats:{trabalhoEquipe:1},relationships:{lucas:2}},feedback:"Lucas abre o caderno no meio. Tem um campo de futebol desenhado, mas também tem três tópicos escritos."})]}),A({id:"d2-02",title:"A parte que faltava",location:"Sala 12 · antes da aula",time:"07:26",background:{kind:"escola",variant:"sala",accent:"#8b7cf6"},lines:[f("A sala está vazia. O quadro ainda guarda a última conta de matemática. Bia abre o caderno no meio e aponta a análise com a caneta."),l("bia","O conto fala de alguém que volta para casa e não reconhece mais o lugar. A gente precisa dizer o que isso significa, não só o que aconteceu."),Re("lucas","eu posso falar da parte do rio. eu entendi o rio"),l("player","O rio é o tempo?"),l("bia","Pode ser. Mas precisa de prova no texto."),f("O relógio da parede marca sete e trinta e três. A primeira aula começa em sete minutos. O treino com Caio é às duas."),j("Se eu ficar, perco o ônibus das duas. Se eu sair, ela fica sozinha outra vez.")],choices:[u("d2-02-a","Ficar e terminar a análise junto com Bia.","d2-03",{advance:42,effects:["d2:projeto_ok"],changes:{stats:{conhecimento:1,trabalhoEquipe:1.5},relationships:{bia:3},energy:-4},feedback:"Vocês escrevem rápido, corrigindo um ao outro. Quando o sinal toca, o texto tem forma — e você sabe o que ele diz."}),u("d2-02-b","Sair na hora certa e deixar a conclusão com Bia.","d2-03",{advance:18,effects:["d2:projeto_incompleto"],changes:{stats:{posicionamento:.5},relationships:{bia:-2,lucas:-1},energy:2},feedback:"Você entrega sua parte pela metade. Bia lê, dobra o papel e guarda sem dizer nada."}),u("d2-02-c","Pedir que Bia mande os tópicos e prometer terminar à noite.","d2-03",{advance:24,effects:["d2:promessa"],changes:{stats:{comunicacao:1},relationships:{bia:1}},feedback:"Ela manda os tópicos na hora. “Se você não mandar até as nove, eu escrevo sozinha e coloco meu nome só.”"})]}),A({id:"d2-03",title:"O almoço e o ônibus",location:"Cozinha de casa",time:"12:26",background:{kind:"cozinha",variant:"tarde",accent:"#f7a072"},lines:[f("O arroz da panela ainda está morno. Na porta da geladeira, um bilhete na letra da sua mãe: “Chego tarde. Tem comida. Não deixa a louça.”"),f("A carteira tem vinte e três reais. O ônibus até a lan house custa quatro. A entrada do treino é gratuita hoje, porque Caio conseguiu a sala emprestada. Só hoje."),j("Se eu almoçar aqui, dá tempo. Se eu quiser chegar cedo, preciso sair agora."),f("O celular vibra com uma mensagem do grupo: “Quem chegar primeiro escolhe PC. Os ruins ficam com o teclado que gruda.”")],choices:[u("d2-03-a","Almoçar em casa e pegar o ônibus depois.","d2-04",{advance:52,changes:{energy:14,money:-4},feedback:"Você come com calma, lava o prato e sai. O ônibus chega às 13h32. Ainda dá tempo."}),u("d2-03-b","Comprar um lanche na padaria e ir andando para economizar o ônibus.","d2-04",{advance:38,effects:["d2:andou"],changes:{energy:4,money:-7,stats:{movimentacao:.5}},feedback:"O sol castiga o asfalto. Você chega suado, mas chega antes de todo mundo."}),u("d2-03-c","Não almoçar e guardar o dinheiro para a semana.","d2-04",{advance:30,effects:["d2:fome"],changes:{energy:-9,money:0},feedback:"Você bebe água, veste o boné e sai. O estômago reclama no meio do caminho."})]}),A({id:"d2-04",title:"Cinco cadeiras, cinco funções",location:"Lan house Nova Era · sala de treino",time:"13:44",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[f("A sala tem seis computadores enfileirados e um ar-condicionado que não decide se funciona ou não. Caio está de pé, com um caderno na mão. Ao lado dele, três rostos que Davi conhece de comentários e vídeos."),l("caio","Essa é a formação de hoje. Rafael, João, Pedro e Davi. A ideia não é montar o melhor time da cidade. É montar um time que saiba por que está perdendo."),l("rafael","E eu jogo de quê?"),l("caio","Você já sabe. Duelista."),f("Rafael olha para Davi. Não é hostil. É só a avaliação de quem também quer o mesmo espaço."),l("joao","Eu fico de controlador. Já estudo as linhas de Costa."),l("pedro","Iniciador. Vou errar metade das entradas e você vai fingir que não viu."),l("caio","Davi. A gente conversou ontem. Você disse que joga de tudo. Aqui, “de tudo” não ajuda. O que você quer ser?")],choices:[u("d2-04-a","“Duelista. É onde eu consigo decidir o round.”","d2-05",{advance:6,effects:["role:duelista"],changes:{role:"duelista",stats:{mira:1,posicionamento:.5},relationships:{caio:2,rafael:-1}},feedback:"Caio escreve uma palavra no caderno. Rafael cruza os braços, mas não discute."}),u("d2-04-b","“Duelista, mas quero aprender a jogar com o time antes de entrar sozinho.”","d2-05",{advance:6,effects:["role:duelista","postura:equipe"],changes:{role:"duelista",stats:{trabalhoEquipe:1.5,mira:.5},relationships:{caio:3,pedro:1,rafael:1}},feedback:"Pedro bate a mão na mesa. “Aí sim. Duelista que espera o flash é outro jogo.”"}),u("d2-04-c","“Quero ser duelista, mas preciso saber o que vocês esperam de mim.”","d2-05",{advance:7,effects:["role:duelista","postura:perguntou"],changes:{role:"duelista",stats:{leitura:1.5,comunicacao:.5},relationships:{caio:2,joao:1}},feedback:"João responde antes de Caio: “Que você morra primeiro, mas morra na entrada certa.” É quase uma piada. Quase."})]}),A({id:"d2-05",title:"O primeiro plano",location:"Lan house Nova Era · antessala",time:"14:18",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[f("Caio desenha o mapa de Costa no verso de uma folha. Três caixas, duas escadas, um corredor estreito que ele chama de “a rua da morte”."),l("caio","Ataque. A gente vai jogar quatro rounds assim, depois troca. Quero ver decisão, não só tiro."),l("rafael","Eu entro primeiro."),l("pedro","Eu tenho o flash. Se você entrar antes, o flash chega depois de você morrer."),f("Rafael não responde. Caio olha para Davi."),l("caio","Davi. Como você quer entrar no primeiro contato?")],choices:[u("d2-05-a","Esperar o flash do Pedro e entrar atrás do time.","d2-06",{advance:8,effects:["entrada:equipe"],changes:{stats:{trabalhoEquipe:1.5,posicionamento:1},relationships:{pedro:2,caio:1}},feedback:"Pedro ensaia a contagem com você duas vezes. “Três, dois, um. Quando eu soltar, você já está andando.”"}),u("d2-05-b","Entrar primeiro e abrir espaço para o Rafael vir atrás.","d2-06",{advance:8,effects:["entrada:solo"],changes:{stats:{mira:1.5,posicionamento:-.5},relationships:{rafael:1}},feedback:"Rafael aprova com a cabeça. Caio não diz nada, mas escreve alguma coisa no caderno."}),u("d2-05-c","Jogar mais recuado e trocar tiro com quem aparecer.","d2-06",{advance:8,effects:["entrada:passivo"],changes:{stats:{leitura:1,posicionamento:.5}},feedback:"“Isso não é duelista”, Rafael diz. Caio responde por você: “É uma escolha. Vamos ver se funciona.”"})]}),A({id:"d2-06",title:"Scrim · Costa",location:"Servidor privado · Costa",time:"14:34",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[f("O primeiro round começa com o som metálico do spray e o barulho do ar-condicionado. Do outro lado, cinco jogadores com mais horas de treino do que Davi tem de escola."),j("É só um treino. É só um treino."),f("Caio fica atrás das cadeiras, sem falar. Quando o primeiro round termina, ele anota o placar no caderno como se fosse uma prova.")],match:{id:"scrim-costa-01",title:"Scrim · Costa",map:"Costa",side:"Ataque",agent:"Vetor",target:5,difficulty:.44,intro:"Primeiro contato competitivo. A equipe ainda está aprendendo a falar.",fillerLines:{win:["João fecha a linha e a equipe troca dois por nenhum.","Pedro acerta o flash e a entrada vira uma procissão.","Rafael segura o bomb no chão e o outro time recua."],loss:["A equipe entra em fila e o outro time só espera.","O bomb fica sem cobertura e cai no chão do corredor.","João pede recuo, mas ninguém recua."]},rounds:[{id:"r1",filler:1,context:"Round 2 · o time tenta entrar no site A, mas o corredor está fechado por fumaça.",success:"Você espera a fumaça baixar, entra pelo canto e força o adversário a se mover. A equipe entra atrás.",failure:"Você atravessa a fumaça sem info. O primeiro tiro vem de onde você não estava olhando.",choices:[u("d2-06-a1","Pedir uma fumaça no corredor e entrar pelo canto com o Pedro.","d2-06",{stat:"trabalhoEquipe",quality:1,risk:"baixo",success:"A entrada funciona. Vocês trocam o corredor por espaço e plantam.",failure:"A fumaça cai torta. Você entra no espaço errado e o Pedro fica sem ângulo.",gain:{stats:{trabalhoEquipe:1,posicionamento:.6},relationships:{pedro:1}}}),u("d2-06-a2","Entrar sozinho antes de todo mundo, confiando na mira.","d2-06",{stat:"mira",quality:-1,risk:"alto",success:"A aposta funciona. Você pega dois ângulos antes do time chegar.",failure:"Você entra sozinho e morre sem troca. O time fica olhando o corredor vazio.",gain:{stats:{mira:1,comunicacao:-.4},relationships:{rafael:.5,caio:-.5}}}),u("d2-06-a3","Recuar e pedir que o time jogue pelo outro lado.","d2-06",{stat:"leitura",quality:1,risk:"baixo",success:"A rotação pega o outro time desprevenido. O site B cai quase sem tiro.",failure:"O time demora a rotacionar e perde o tempo. O plant é forçado no último segundo.",gain:{stats:{leitura:1,comunicacao:.5}}})]},{id:"r2",filler:1,context:"Round 4 · o dinheiro acabou. É round de pistola contra fuzil e o time precisa segurar o espaço.",success:"Você usa a caixa como cobertura, força o adversário a gastar bala e entrega o espaço para o Rafael.",failure:"O primeiro tiro passa perto. Você tenta corrigir e o segundo não passa.",choices:[u("d2-06-b1","Jogar perto do time e trocar tiro junto.","d2-06",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"A troca sai igual, mas o Rafael limpa o resto. O round vira.",failure:"Vocês morrem no mesmo ângulo. O outro time nem precisa trocar de posição.",gain:{stats:{trabalhoEquipe:1,posicionamento:.5},relationships:{rafael:1}}}),u("d2-06-b2","Tentar um flanco sozinho para pegar alguém desprevenido.","d2-06",{stat:"movimentacao",quality:0,risk:"alto",success:"O flanco funciona. Você pega um jogador e abre o mapa.",failure:"O flanco é previsível. Você encontra dois jogadores esperando.",gain:{stats:{movimentacao:1,leitura:.4}}})]},{id:"r3",filler:0,context:"Último round do ataque · o time precisa plantar para virar o lado com vantagem.",success:"Você segura o ângulo mais próximo do bomb, deixa o time plantar e só então se move. O round fecha.",failure:"Você se move antes da hora. O adversário lê o som e entra no site no tempo certo.",choices:[u("d2-06-c1","Cobrir o plant de perto, mesmo sabendo que vai morrer primeiro.","d2-06",{stat:"posicionamento",quality:1,risk:"médio",success:"Você morre, mas o bomb está plantado e o time segura a retomada.",failure:"Você morre sem troca e o bomb fica exposto. O time não consegue plantar.",gain:{stats:{posicionamento:1.2,trabalhoEquipe:.5}}}),u("d2-06-c2","Pedir que o time plante e recuar para o retake.","d2-06",{stat:"leitura",quality:0,risk:"baixo",success:"O time planta e vocês seguram de longe. O outro time não tem tempo.",failure:"O plant atrasa. O outro time chega junto e a troca vira moeda.",gain:{stats:{leitura:.8,comunicacao:.5}}}),u("d2-06-c3","Tentar matar o último adversário antes do plant para abrir espaço.","d2-06",{stat:"mira",quality:-1,risk:"alto",success:"O tiro entra. O site fica livre e o plant acontece sem pressão.",failure:"O tiro não entra. O time perde o único jogador que estava segurando o ângulo.",gain:{stats:{mira:.8}}})]}],next:"d2-07"}}),A({id:"d2-07",title:"O placar não explica tudo",location:"Lan house Nova Era · sala de treino",time:"15:36",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[f("O placar final fica na tela até alguém fechar o jogo. Caio espera todo mundo tirar o fone antes de falar."),l("caio","Antes de qualquer coisa: quem perdeu o round 6?"),f("Ninguém responde. O ar-condicionado faz mais barulho do que a sala."),l("caio","A resposta é “o time”. Sempre é o time. Mas dentro do time, alguém tomou a decisão que abriu o buraco."),f("Rafael olha para Davi. Pedro olha para a mesa. João continua olhando o monitor desligado."),j("Se eu falar agora, posso perder o grupo. Se eu não falar, perco a chance de aprender.")],choices:[u("d2-07-a","Assumir a decisão ruim e explicar o que faria diferente.","d2-08",{advance:12,effects:["d2:responsavel"],changes:{stats:{leitura:1,comunicacao:1},relationships:{caio:3,rafael:1}},feedback:"Caio não elogia. Só pergunta: “E se o time não tivesse te acompanhado?” Você pensa antes de responder."}),u("d2-07-b","Apontar que o Rafael entrou atrasado e deixou você sozinho.","d2-08",{advance:10,effects:["d2:culpou"],changes:{relationships:{rafael:-3,caio:-1},stats:{comunicacao:-.5}},feedback:"Rafael levanta a mão. “Eu entrei atrasado porque você pediu para esperar.” A sala fica menor."}),u("d2-07-c","Perguntar a Caio o que ele teria feito naquela situação.","d2-08",{advance:11,effects:["d2:perguntou"],changes:{stats:{conhecimento:1,leitura:.5},relationships:{caio:2}},feedback:"Caio senta. Pela primeira vez, a conversa parece uma aula e não um julgamento."})]}),A({id:"d2-08",title:"A casa às cinco",location:"Cozinha de casa",time:"17:08",background:{kind:"cozinha",variant:"tarde",accent:"#f7a072"},lines:[f("A casa está silenciosa do jeito que fica quando sua mãe ainda não chegou. Na pia, a louça do café. Na mesa, o bilhete de sempre."),f("No celular, o grupo do trabalho de Português tem três mensagens não lidas. Bia mandou os tópicos. Lucas mandou um áudio de quarenta segundos que começa com “cara”."),j("Tenho duas horas antes da call. Duas horas e três coisas para fazer."),f("A cadeira do computador está virada para a janela. O boné pendurado nela parece esperar uma decisão.")],choices:[u("d2-08-a","Lavar a louça, organizar a cozinha e deixar o jantar adiantado.","d2-09",{advance:46,effects:["casa:ajudou"],changes:{energy:-4,relationships:{mae:3}},feedback:"Quando sua mãe chega, a cozinha está limpa. Ela para na porta por um segundo, como se tivesse entrado na casa errada."}),u("d2-08-b","Treinar mira por quarenta minutos antes de qualquer outra coisa.","d2-09",{advance:40,effects:["d2:treinou"],changes:{stats:{mira:1.5,movimentacao:.5},energy:-6},feedback:"Você termina com o pulso quente e a sensação de que melhorou. Não sabe se melhorou de verdade."}),u("d2-08-c","Adiantar o trabalho de Português e mandar para Bia.","d2-09",{advance:55,effects:["d2:estudou"],changes:{stats:{conhecimento:1.5,trabalhoEquipe:.5},relationships:{bia:2},energy:-3},feedback:"Bia responde com um “ok” seco. Depois manda outro: “ficou bom”. É o elogio mais longo que você já recebeu dela."})]}),A({id:"d2-09",title:"O grupo às nove",location:"Quarto de Davi · noite",time:"21:04",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[f("A call tem cinco pessoas e um silêncio que ninguém quer quebrar. Rafael compartilha a tela com o clipe do round 6."),l("rafael","Olha isso. Eu falei que ia entrar. Ele entrou antes."),l("pedro","Você falou depois do barulho do flash."),l("rafael","Falei antes."),f("A discussão começa a girar sem sair do lugar. Caio está no canal, mas não fala. Está esperando."),j("Se eu ficar quieto, eles resolvem. Ou não.")],choices:[u("d2-09-a","Pedir para ver o clipe de novo e apontar o tempo exato da call.","d2-09a",{advance:6,effects:["d2:mediou"],changes:{stats:{comunicacao:1.5,leitura:.5},relationships:{rafael:2,pedro:2,caio:2}},feedback:"Você pausa o vídeo no segundo certo. Rafael fica quieto. “Tá. Eu atrasei.” A call respira."}),u("d2-09-b","Responder com ironia para aliviar o clima.","d2-09a",{advance:5,effects:["d2:ironia"],changes:{stats:{comunicacao:-.5},relationships:{rafael:-2,pedro:1}},feedback:"Pedro ri. Rafael não. A piada vira mais uma coisa para ele carregar."}),u("d2-09-c","Chamar Caio no privado e deixar o grupo resolver sozinho.","d2-09a",{advance:8,effects:["d2:privado"],changes:{stats:{leitura:.5},relationships:{caio:2,rafael:-1}},feedback:"Caio responde: “Você viu o problema. Por que não falou?” Você não tem uma boa resposta."})]}),A({id:"d2-09a",title:"Depois da call",location:"Quarto de Davi · noite",time:"22:02",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[f("A call termina sem um “boa noite” coletivo. Cada um sai do canal no seu tempo. O ícone de Caio fica verde por mais um minuto."),f("No caderno, Davi escreve três linhas: “esperar o flash”, “não entrar sem info”, “falar antes do round, não depois”."),l("mae","Amanhã eu saio cedo. Deixei seu lanche na geladeira."),l("player","Mãe."),l("mae","Hm?"),l("player","Nada. Boa noite."),f("Ela demora na porta. Talvez espere outra coisa. Depois vai.")],next:"d2-10"}),A({id:"d2-10",title:"O segundo dia",location:"Quarto de Davi · noite",time:"22:20",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[f("Antes de dormir, Davi abre o grupo de treino. Caio fixou uma mensagem: “Amanhã, 14h. Mecânica e rotina. Quem chegar atrasado aquece duas vezes.”"),f("Ao lado do monitor, o boné espera. Amanhã tem escola, tem trabalho, tem treino. E tem a sensação estranha de que o jogo começou a ocupar mais espaço do que o quarto."),j("Duelista."),j("Agora eu preciso descobrir o que isso significa quando o time não está olhando.")]})],ending:{eyebrow:"Fim do dia 02",title:"Um lugar no mapa",text:"Davi ainda não é bom. Mas já tem uma função, um time e um lugar onde a derrota pode virar conversa em vez de vergonha.",notes:[{when:{flags:["match:scrim-costa-01:win"]},text:"A primeira scrim terminou em vitória. Caio anotou que o time venceu apesar de duas decisões ruins — e isso também conta."},{when:{flags:["match:scrim-costa-01:loss"]},text:"A primeira scrim terminou em derrota. Ninguém foi embora mais cedo. Caio disse que isso era o mais importante."},{when:{flags:["entrada:equipe"]},text:"Você escolheu esperar o setup do Pedro. A primeira entrada não foi sua; foi do time."},{when:{flags:["entrada:solo"]},text:"Você escolheu entrar primeiro. Funcionou algumas vezes. Nas outras, o time ficou sem saber o que fazer com o espaço."},{when:{flags:["d2:fome"]},text:"Você economizou o almoço. A fome não aparece no placar, mas aparece na mão."},{when:{flags:["d2:projeto_incompleto"]},text:"Bia entregou o trabalho com o seu nome na capa. Não mencionou a parte que faltava. Ainda."},{when:{flags:["role:duelista"]},text:"Duelista. Não é uma promoção. É uma responsabilidade que começa antes do primeiro tiro."}],next:"day-03"}},wi={id:"day-03",number:3,title:"Mecânica e rotina",tagline:"A mira abre a porta. O posicionamento decide se você entra.",summary:"Treino, trabalho escolar, família e a descoberta de que tempo também é recurso.",start:"d3-01",startTime:"06:42",endTime:"22:30",scenes:[A({id:"d3-01",title:"Seis e quarenta e dois",location:"Quarto de Davi · manhã",time:"06:42",background:{kind:"quarto",variant:"manha",accent:"#f2b544"},lines:[f("O despertador toca e Davi desliga sem abrir os olhos. A cabeça ainda está na call da noite anterior, girando as mesmas frases."),f("Na mesa, o caderno aberto. A análise de Português tem três parágrafos e uma conclusão que parece escrita por outra pessoa."),j("Se eu levantar agora, consigo ler uma vez."),f("O corpo discorda. O travesseiro está exatamente na temperatura certa. O celular mostra uma mensagem de Caio: “Mecânica é hábito. Hábito não nasce em um dia.”"),l("mae","Davi, o café tá na mesa. Vou sair."),f("A porta do quarto abre um palmo. Sua mãe não entra. Só deixa a voz.")],choices:[u("d3-01-a","Levantar e revisar a análise antes de sair.","d3-02",{advance:26,effects:["d3:revisou"],changes:{stats:{conhecimento:1,leitura:.5},energy:-3},feedback:"Você lê em voz baixa. Uma frase não faz sentido. Você corrige. Agora faz."}),u("d3-01-b","Dormir mais dez minutos e sair correndo.","d3-02",{advance:12,effects:["d3:correu"],changes:{energy:4,relationships:{mae:-1}},feedback:"Os dez minutos viram quinze. Você veste o uniforme no corredor e pega o boné sem parar."}),u("d3-01-c","Tomar café com sua mãe antes que ela saia.","d3-02",{advance:22,effects:["d3:conversou"],changes:{energy:6,relationships:{mae:3}},feedback:"Ela fala do turno, do ônibus, de uma colega. Você escuta. Quando ela sai, a casa parece menos vazia."})]}),A({id:"d3-02",title:"O texto do Lucas",location:"Ônibus · Avenida Central",time:"07:36",background:{kind:"onibus",variant:"manha",accent:"#57c785"},lines:[f("O ônibus está cheio do jeito habitual. Davi vai em pé, segurando o caderno contra o peito. Lucas aparece duas paradas depois, com o cabelo ainda molhado."),l("lucas","Mano. Me manda seu texto."),l("player","Por quê?"),l("lucas","Porque eu não escrevi o meu. Vou copiar e mudar umas palavras."),l("player","A Helena vai perceber."),l("lucas","Ela não lê tudo. Ela lê o começo e o fim."),f("Lucas sorri do jeito que faz quando sabe que está pedindo algo errado. O ônibus balança. O caderno pesa."),j("Se eu não emprestar, ele se ferra. Se eu emprestar, os dois se ferram.")],choices:[u("d3-02-a","Explicar a análise para ele em vez de entregar o texto.","d3-03",{advance:10,effects:["d3:ajudou_lucas"],changes:{stats:{conhecimento:1,comunicacao:1},relationships:{lucas:2}},feedback:"Você fala do rio, do tempo, da casa que muda. Lucas escuta e escreve. “Pô. Isso eu consigo falar.”"}),u("d3-02-b","Emprestar o texto e pedir para ele mudar bastante.","d3-03",{advance:6,effects:["d3:emprestou"],changes:{relationships:{lucas:2}},feedback:"Ele manda um “valeu, irmão” e começa a digitar no celular. Você sente que fez uma coisa errada e não sabe exatamente qual."}),u("d3-02-c","Recusar e dizer que cada um precisa entregar o seu.","d3-03",{advance:7,effects:["d3:recusou"],changes:{stats:{comunicacao:.5},relationships:{lucas:-2}},feedback:"Lucas fica sério. “Beleza. Cada um com o seu.” Ele senta no fundo e não fala mais até o ponto final."})]}),A({id:"d3-03",title:"A entrega",location:"Sala 12 · aula de Português",time:"08:12",background:{kind:"escola",variant:"sala",accent:"#8b7cf6"},lines:[f("Helena recolhe os trabalhos carteira por carteira. Quando chega na de Davi, ela não pega o papel imediatamente."),l("helena","Bia me disse que o grupo passou por um imprevisto."),l("player","Passou."),l("helena","E você resolveu?"),f("A pergunta é simples. A resposta não."),l("helena","Não quero saber se ficou perfeito. Quero saber se é seu."),j("Ela sabe. Não sei como, mas sabe.")],choices:[u("d3-03-a","Entregar e assumir que a parte final foi escrita às pressas.","d3-04",{advance:10,effects:["d3:entregou_honesto"],changes:{stats:{conhecimento:.5,comunicacao:1},relationships:{helena:3}},feedback:"Helena lê o parágrafo final, faz uma marca na margem e entrega o papel de volta. “Corrige isso e me mostra amanhã.”"}),u("d3-03-b","Pedir mais prazo e explicar o que aconteceu sem inventar desculpa.","d3-04",{advance:8,effects:["d3:prazo"],changes:{stats:{comunicacao:.5},relationships:{helena:1}},feedback:"“Até amanhã, no começo da aula. Depois disso, não recebo.” Ela diz isso sem raiva. É pior."}),u("d3-03-c","Entregar o texto do Lucas como se fosse o seu.","d3-04",{advance:5,effects:["d3:plagio"],changes:{stats:{leitura:.5},relationships:{helena:-2,lucas:-2}},feedback:"Helena lê a primeira linha. Depois a segunda. Você vê o momento exato em que ela reconhece a escrita."})]}),A({id:"d3-04",title:"Vinte reais e uma escolha",location:"Cozinha de casa",time:"12:18",background:{kind:"cozinha",variant:"tarde",accent:"#f7a072"},lines:[f("Na mesa, dois bilhetes. Um diz: “20 pro mercado. Sabão, arroz, leite.” O outro diz: “Se sobrar, é seu.”"),f("A entrada da lan house custa oito reais por dia. Caio conseguiu desconto para o grupo, mas não de graça."),j("O mercado precisa de quase tudo. Se eu pagar o treino, não sobra para o sabão."),f("A geladeira tem meia dúzia de ovos e um resto de feijão. Sua mãe chega às oito. O treino é às duas.")],choices:[u("d3-04-a","Comprar o básico, pagar o treino e levar o troco certo para casa.","d3-05",{advance:54,effects:["d3:contas_em_dia"],changes:{money:-18,energy:2,relationships:{mae:2}},feedback:"Você confere o troco duas vezes. O sabão, o arroz e o leite cabem na sacola. O treino cabe no dia."}),u("d3-04-b","Comprar tudo o que a casa precisa e faltar ao treino.","d3-05",{advance:48,effects:["d3:faltou_treino"],changes:{money:-20,energy:4,relationships:{mae:3,caio:-2}},feedback:"A sacola fica pesada. Você manda mensagem para Caio. Ele responde: “Casa primeiro. Depois você corre atrás.”"}),u("d3-04-c","Pagar o treino, comprar só o essencial e deixar o sabão para depois.","d3-05",{advance:44,effects:["d3:divida"],changes:{money:-8,energy:1,relationships:{mae:-1}},feedback:"O mercado fica sem sabão. Você diz a si mesmo que resolve amanhã. A frase soa familiar."})]}),A({id:"d3-05",title:"Mecânica não é talento",location:"Lan house Nova Era · sala de treino",time:"13:52",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[f("Caio coloca três exercícios no quadro branco. Nada de partida. Nada de placar."),l("caio","Mira é o mais fácil de treinar e o mais fácil de superestimar. Vocês vão passar quarenta minutos em uma coisa só."),l("rafael","Só isso?"),l("caio","Só isso. Quem cansar pode ir embora."),f("Rafael fica. João já está com o mouse na mão. Pedro gira o fone no dedo. Davi sente o pulso frio."),l("caio","Escolhe um fundamento. Um. E faz até o corpo entender.")],choices:[u("d3-05-a","Treinar flicks curtos e parar antes de cansar.","d3-06",{advance:46,effects:["d3:treino_mira"],changes:{stats:{mira:2,movimentacao:.5},energy:-7},feedback:"Você acerta os primeiros, erra os do meio e acerta os últimos. Caio anota a diferença entre o começo e o fim."}),u("d3-05-b","Treinar counter-strafe e parada antes do tiro.","d3-06",{advance:46,effects:["d3:treino_movimento"],changes:{stats:{movimentacao:2,mira:.5},energy:-8},feedback:"O primeiro movimento parece errado. O décimo parece natural. Você para de pensar na tecla e começa a pensar no ângulo."}),u("d3-05-c","Treinar pré-mira e posicionamento de crosshair nos cantos.","d3-06",{advance:46,effects:["d3:treino_posicionamento"],changes:{stats:{posicionamento:2,leitura:.5},energy:-5},feedback:"Você desenha o caminho do olhar no mapa. Caio passa por trás e corrige a altura do seu mouse uma vez."})]}),A({id:"d3-06",title:"O corpo entende antes da cabeça",location:"Lan house Nova Era · sala de treino",time:"14:40",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[f("O exercício termina com a mão dolorida e uma sensação estranha de que nada mudou. Caio pede para cada um dizer o que sentiu."),l("rafael","Que eu já sabia fazer isso."),l("joao","Que eu estava mirando no lugar errado."),l("pedro","Que meu pulso cansa antes da mira."),l("caio","Davi?"),j("O que eu senti?"),f("Você pensa em dizer “nada”. Mas lembra da quinta tentativa, quando a mira parou de tremer porque você parou de apertar o mouse.")],choices:[u("d3-06-a","“Senti que eu estava corrigindo com o pulso em vez de com o corpo.”","d3-07",{advance:8,changes:{stats:{movimentacao:1,conhecimento:1},relationships:{caio:2}},feedback:"Caio aponta para você. “Isso. Guarda essa frase. Ela vale mais que o exercício.”"}),u("d3-06-b","“Que eu preciso treinar mais. Muito mais.”","d3-07",{advance:6,changes:{stats:{mira:.5,trabalhoEquipe:.5},energy:-2},feedback:"Caio concorda com a cabeça, mas não parece satisfeito. “Quantidade sem direção é só cansaço.”"}),u("d3-06-c","Perguntar ao João como ele estuda os ângulos.","d3-07",{advance:9,changes:{stats:{leitura:1,posicionamento:1},relationships:{joao:2}},feedback:"João abre um caderno cheio de mapas desenhados à mão. “Eu desenho o que eu não quero esquecer.”"})]}),A({id:"d3-07",title:"Scrim · Estaleiro",location:"Servidor privado · Estaleiro",time:"15:28",background:{kind:"lanhouse",variant:"tarde",accent:"#6ea8ff"},lines:[f("Estaleiro é um mapa de corredores largos e caixas empilhadas. Caio escolhe o lado de defesa de propósito."),l("caio","Defender é aprender a esperar. Vocês vão querer correr. Não corram."),f("No primeiro round, o outro time planta em três segundos. A equipe inteira olha para o mesmo corredor."),j("Se eu correr agora, chego atrasado. Se eu esperar, eles plantam de novo.")],match:{id:"scrim-estaleiro-01",title:"Scrim · Estaleiro",map:"Estaleiro",side:"Defesa",agent:"Vetor",target:5,difficulty:.5,intro:"Defesa exige paciência. A equipe ainda confunde esperar com não fazer nada.",fillerLines:{win:["João segura o corredor sozinho e o time roda em silêncio.","Pedro escuta o plant e a retomada acontece no tempo certo.","O outro time gasta o tempo e entra sem utilidade."],loss:["A equipe roda tarde e encontra o site vazio.","O plant cai no chão e ninguém está perto para contestar.","Rafael corre sozinho e o resto do time fica olhando."]},rounds:[{id:"r1",filler:1,context:"Round 1 · o outro time planta no site A. A equipe tem 32 segundos para retomar.",success:"Você entra atrás do flash, limpa o canto e sobra tempo para desarmar.",failure:"Você entra na frente do time e morre no primeiro ângulo. A retomada perde o fôlego.",choices:[u("d3-07-a1","Esperar o flash do Pedro e entrar junto com o time.","d3-07",{stat:"trabalhoEquipe",quality:1,risk:"baixo",success:"A entrada é limpa. O time troca um por dois e desarma com folga.",failure:"O flash sai cedo. Você entra com a visão ainda clara e encontra dois ângulos.",gain:{stats:{trabalhoEquipe:1.2,posicionamento:.5},relationships:{pedro:1}}}),u("d3-07-a2","Entrar sozinho pelo flanco e pegar quem estiver atrás.","d3-07",{stat:"movimentacao",quality:0,risk:"alto",success:"O flanco está aberto. Você pega um jogador e o time entra pelo outro lado.",failure:"O flanco está coberto. Você morre sem troca e o time fica sem tempo.",gain:{stats:{movimentacao:1}}}),u("d3-07-a3","Jogar o tempo e forçar o outro time a sair do site.","d3-07",{stat:"leitura",quality:0,risk:"médio",success:"O outro time se move primeiro. Você espera o erro e desarma.",failure:"O tempo acaba. Você entra atrasado e o desarme não acontece.",gain:{stats:{leitura:1,posicionamento:.5}}})]},{id:"r2",filler:1,context:"Round 3 · o time perdeu o primeiro contato e precisa decidir se compra ou economiza.",success:"Você segura a economia, o time compra junto no round seguinte e vira a sequência.",failure:"Você força a compra sozinho. O time fica sem dinheiro por dois rounds.",choices:[u("d3-07-b1","Economizar com o time e preparar o próximo round.","d3-07",{stat:"trabalhoEquipe",quality:1,risk:"baixo",success:"A economia vira compra cheia. O time entra junto e ganha o próximo com equipamento.",failure:"O time economiza, mas entra separado no round seguinte e desperdiça a compra.",gain:{stats:{trabalhoEquipe:1,leitura:.5}}}),u("d3-07-b2","Comprar só a pistola e tentar um flanco barato.","d3-07",{stat:"movimentacao",quality:-1,risk:"alto",success:"O flanco barato funciona e você entrega uma arma para o time.",failure:"Você gasta o dinheiro e morre no primeiro contato. O time fica sem economia.",gain:{stats:{movimentacao:.8}}})]},{id:"r3",filler:0,context:"Round decisivo · você é o último vivo contra dois. O bomb está no chão, perto do site B.",success:"Você usa o som do bomb para atrair um, mata o outro no ângulo e desarma.",failure:"Você tenta desarmar cedo. O primeiro adversário aparece e o segundo só espera o som.",choices:[u("d3-07-c1","Fingir o desarme e esperar um deles aparecer.","d3-07",{stat:"leitura",quality:1,risk:"médio",success:"O som do desarme atrai o primeiro. Você mata e o segundo recua. O round é seu.",failure:"O primeiro não aparece. Você perde tempo e o segundo chega por trás.",gain:{stats:{leitura:1.2,comunicacao:.5}}}),u("d3-07-c2","Jogar pelo tempo e obrigar os dois a entrar juntos.","d3-07",{stat:"posicionamento",quality:0,risk:"baixo",success:"Você segura o ângulo certo. Eles entram em fila e o segundo não tem tempo de desarmar.",failure:"Você recua demais. Eles plantam e o tempo vira contra você.",gain:{stats:{posicionamento:1}}}),u("d3-07-c3","Dar um peek seco no primeiro e confiar na mira.","d3-07",{stat:"mira",quality:-1,risk:"alto",success:"O peek acerta. O segundo jogador hesita e você ganha o tempo do desarme.",failure:"O primeiro tiro passa. O segundo não.",gain:{stats:{mira:.8}}})]}],next:"d3-08"}}),A({id:"d3-08",title:"A discussão",location:"Lan house Nova Era · sala de treino",time:"16:52",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[f("Rafael tira o fone antes de todo mundo e o coloca na mesa com força suficiente para chamar atenção."),l("rafael","A gente não vai ganhar nada jogando assim."),l("caio","Assim como?"),l("rafael","Esperando. Todo mundo com medo de entrar. Eu não jogo para ficar atrás de caixa."),l("joao","Você entrou sozinho três vezes."),l("rafael","E peguei duas."),l("joao","E morreu nas duas seguintes."),f("Os dois se olham. Pedro começa a girar o fone de novo. Caio não interrompe."),j("Se eu falar agora, escolho um lado. Se eu não falar, o time escolhe por mim.")],choices:[u("d3-08-a","Intermediar: separar o que funcionou do que não funcionou, sem culpar ninguém.","d3-09",{advance:14,effects:["d3:mediou"],changes:{stats:{comunicacao:1.5,trabalhoEquipe:1},relationships:{rafael:1,joao:1,caio:2}},feedback:"Você fala por dois minutos. Rafael escuta até o fim. É a primeira vez que ele faz isso."}),u("d3-08-b","Concordar com Rafael e dizer que o time está jogando com medo.","d3-09",{advance:10,effects:["d3:concordou_rafael"],changes:{stats:{mira:.5},relationships:{rafael:3,joao:-2,caio:-1}},feedback:"Rafael bate a mão no seu ombro. João fecha o caderno e não olha mais para você."}),u("d3-08-c","Dizer que o problema não é esperar, é esperar sem informação.","d3-09",{advance:12,effects:["d3:diagnostico"],changes:{stats:{leitura:1.5,comunicacao:1},relationships:{joao:2,caio:2,rafael:-1}},feedback:"Caio aponta para você. “Exato. Quem dá a informação? Quem escuta? Quem decide?” Ninguém responde."})]}),A({id:"d3-09",title:"A janta",location:"Cozinha de casa",time:"18:36",background:{kind:"cozinha",variant:"noite",accent:"#f7a072"},lines:[f("Sua mãe chega com o uniforme amassado e uma sacola de mercado que não é a sua. Ela vê a sacola de Davi na bancada e para."),l("mae","Comprou o sabão?"),f("Você pensa na resposta. A sacola tem arroz, leite e nenhum sabão."),l("mae","Tudo bem. Amanhã eu compro."),f("Ela não fala com raiva. É pior: fala como quem já contava com aquilo."),l("mae","Senta. Vamos comer."),j("Eu podia ter comprado. Podia ter faltado ao treino. Podia ter dito a verdade antes.")],choices:[u("d3-09-a","Contar a verdade sobre o dinheiro e o treino.","d3-10",{advance:52,effects:["d3:verdade"],changes:{relationships:{mae:3,caio:1},energy:2},feedback:"Ela ouve sem interromper. Depois diz: “Eu só queria que você me contasse antes. Não depois.”"}),u("d3-09-b","Mudar de assunto e perguntar do trabalho dela.","d3-10",{advance:50,effects:["d3:desviou"],changes:{relationships:{mae:1},energy:1},feedback:"Ela responde com frases curtas. O jantar termina antes da conversa."}),u("d3-09-c","Levantar e lavar a louça enquanto ela come.","d3-10",{advance:58,effects:["casa:ajudou"],changes:{relationships:{mae:2},energy:-3},feedback:"Você lava tudo devagar. Ela come em silêncio, mas quando termina, deixa o prato na pia e passa a mão no seu ombro."})]}),A({id:"d3-10",title:"Trinta segundos de call",location:"Quarto de Davi · noite",time:"21:28",background:{kind:"discord",variant:"noite",accent:"#8b7cf6"},lines:[f("Caio abre o canal e compartilha um cronômetro. Trinta segundos no relógio."),l("caio","Cada um vai dar um call de round. Não quero grito. Quero informação: onde, quantos, o que muda."),l("rafael","Isso é coisa de time profissional."),l("caio","É coisa de time que quer ganhar."),f("Rafael é o primeiro. Ele fala rápido, atropela as palavras e termina antes do tempo. João fala baixo e completo. Pedro usa metade do tempo para rir."),l("caio","Davi."),j("Trinta segundos. O que eu falo?")],choices:[u("d3-10-a","Dar um call simples: “dois no corredor, um recuando, espera meu contato”.","d3-11",{advance:10,effects:["d3:call_simples"],changes:{stats:{comunicacao:2,trabalhoEquipe:1},relationships:{caio:2,joao:1}},feedback:"Você termina em nove segundos. Caio assente. “Informação. É disso que eu estou falando.”"}),u("d3-10-b","Tentar dar o call completo, com rotação, economia e tempo.","d3-11",{advance:12,effects:["d3:call_longo"],changes:{stats:{leitura:1,comunicacao:.5},energy:-2},feedback:"Você fala por trinta e quatro segundos. Caio deixa terminar. “Informação demais também é barulho.”"}),u("d3-10-c","Passar a vez e pedir para ouvir os outros primeiro.","d3-11",{advance:8,effects:["d3:calou"],changes:{stats:{leitura:1},relationships:{caio:-1,rafael:-1}},feedback:"Caio espera. Depois chama o próximo. Você aprende alguma coisa ouvindo, mas não é a mesma coisa."})]}),A({id:"d3-11",title:"O que fica do dia",location:"Quarto de Davi · noite",time:"22:30",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[f("O caderno tem agora duas páginas de anotações. A letra piora no final, quando o sono começa a pesar."),f("“Mira não é tudo.” “Esperar sem informação é perder.” “O dinheiro é parte do jogo, mesmo quando ninguém fala disso.”"),f("No grupo, Caio manda um áudio curto. “Amanhã a gente fala do campeonato interescolar. Antes disso, quero saber quem vai estar inteiro.”"),j("Inteiro."),f("Você olha para o boné na cadeira e entende que a palavra tem mais de um significado.")]})],ending:{eyebrow:"Fim do dia 03",title:"O preço da rotina",text:"Treinar é fácil quando tudo cabe no dia. Difícil é quando a casa, o dinheiro e a escola também querem um pedaço do mesmo tempo.",notes:[{when:{flags:["match:scrim-estaleiro-01:win"]},text:"A defesa funcionou por alguns rounds. Caio anotou que o time venceu quando esperou com informação, não quando esperou por medo."},{when:{flags:["match:scrim-estaleiro-01:loss"]},text:"A defesa caiu. Mas o time terminou a scrim falando — e isso foi diferente do primeiro dia."},{when:{flags:["d3:faltou_treino"]},text:"Você faltou ao treino para resolver a casa. Caio não cobrou. O time sentiu sua falta nos calls."},{when:{flags:["d3:divida"]},text:"O sabão em pó continua faltando. Sua mãe não cobrou. A ausência ficou no armário."},{when:{flags:["d3:plagio"]},text:"Helena ainda não falou sobre o texto. Ela vai falar. Professores sempre falam."},{when:{flags:["d3:call_simples"]},text:"Seu primeiro call de round foi curto e útil. É pouco. É um começo."}],next:"day-04"}},ki={id:"day-04",number:4,title:"Aprender a jogar em equipe",tagline:"Cinco pessoas falando não são uma equipe. Cinco pessoas ouvindo, talvez.",summary:"Comunicação, conflito e o convite para um campeonato interescolar.",start:"d4-01",startTime:"07:28",endTime:"22:10",scenes:[A({id:"d4-01",title:"O cartaz no pátio",location:"Escola Estadual Vila Nova · pátio",time:"07:28",background:{kind:"escola",variant:"patio",accent:"#57c785"},lines:[f("O cartaz está preso com fita crepe no pilar do pátio. Letras grandes, um controle desenhado e a palavra “INTERESCOLAR” em amarelo."),f("Bia está ao lado dele, com uma caneta e uma prancheta. Não parece surpresa quando Davi se aproxima."),l("bia","Copa Interescolar de Jogos Eletrônicos. Cinco contra cinco. Precisa de professor responsável e inscrição até hoje às seis."),l("player","Hoje?"),l("bia","Eu ia te mandar mensagem."),f("O cartaz explica o resto: fase de grupos online, final na escola-sede, premiação simbólica. Nada de contrato. Nada de LOUD. Só a chance de jogar com nome, camisa e plateia."),j("É pequeno. Mas é real."),l("bia","Você tem time?")],choices:[u("d4-01-a","Dizer que sim e pedir para Bia ser a organizadora do time.","d4-02",{advance:5,effects:["torneio:compromisso"],changes:{stats:{trabalhoEquipe:1,comunicacao:1},relationships:{bia:3}},feedback:"Bia anota seu nome na prancha. “Organizadora, não. Eu vou jogar também. A gente precisa de cinco.”"}),u("d4-01-b","Dizer que precisa falar com o time antes de confirmar.","d4-02",{advance:4,effects:["torneio:consultar"],changes:{stats:{trabalhoEquipe:1.5},relationships:{bia:1}},feedback:"“Melhor assim”, ela diz. “Time que descobre no dia que está inscrito já começa perdendo.”"}),u("d4-01-c","Perguntar se eles têm chance real de competir.","d4-02",{advance:6,effects:["torneio:duvida"],changes:{stats:{leitura:1},relationships:{bia:-1}},feedback:"Bia dá de ombros. “Só tem chance quem se inscreve. O resto é conversa.”"})]}),A({id:"d4-02",title:"A assinatura",location:"Escola Estadual Vila Nova · coordenação",time:"09:12",background:{kind:"escola",variant:"corredor",accent:"#8b7cf6"},lines:[f("A coordenação cheira a café e a papel. Helena está sentada com uma pilha de provas e uma caneta vermelha."),l("helena","Se for sobre o trabalho de sexta, eu já disse que não recebo depois do prazo."),l("player","É sobre outra coisa."),f("Você coloca o cartaz na mesa. Ela lê inteiro antes de falar. É uma coisa que Helena faz com tudo."),l("helena","Cinco alunos, frequência regular, notas em dia. E eu preciso acompanhar os jogos."),l("player","A gente treina."),l("helena","Treinar para jogar e treinar para representar a escola são coisas diferentes."),f("Ela olha para a pilha de provas. Depois para você."),l("helena","Quem mais está nesse time?")],choices:[u("d4-02-a","Apresentar o time pelo nome e pedir a assinatura agora.","d4-03",{advance:12,effects:["torneio:helena","torneio:inscrito"],changes:{stats:{comunicacao:1.5},relationships:{helena:3}},feedback:"Você fala de Rafael, João, Pedro, Lucas e Bia. Helena assina no espaço indicado. “Notas em dia. Eu vou conferir.”"}),u("d4-02-b","Explicar o que o time aprendeu e pedir que ela pense até o fim do dia.","d4-03",{advance:10,effects:["torneio:helena","torneio:pendente"],changes:{stats:{leitura:1},relationships:{helena:2}},feedback:"Ela guarda o cartaz na gaveta. “Me traz a lista completa depois da aula. Se estiver tudo certo, eu assino.”"}),u("d4-02-c","Deixar Bia falar pelo time e apoiar de longe.","d4-03",{advance:14,effects:["torneio:helena","torneio:bia_falou"],changes:{stats:{trabalhoEquipe:.5},relationships:{bia:2,helena:1}},feedback:"Bia fala com uma segurança que você não sabia que ela tinha. Helena assente duas vezes. A assinatura fica para depois."})]}),A({id:"d4-03",title:"Cinco cadeiras",location:"Lan house Nova Era · sala de treino",time:"12:24",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[f("O time está completo pela primeira vez. Lucas chegou com uma mochila cheia de salgadinho e uma disposição estranha para jogar de sentinela."),l("lucas","Eu já vi vídeo. A sentinela não pode morrer primeiro."),l("rafael","A sentinela não pode morrer. Ponto."),l("joao","A gente tem dois duelistas para uma função."),f("A frase cai no meio da sala. Rafael olha para Davi."),l("rafael","Eu treino essa função desde antes de vocês saberem o que era setup."),l("pedro","E eu treino com os dois. Não dá para flashar dois duelistas ao mesmo tempo."),j("Se eu ceder agora, perco o lugar. Se eu brigar, perco o time.")],choices:[u("d4-03-a","Propor dividir: um duelista no ataque, outro na defesa, dependendo do mapa.","d4-04",{advance:15,effects:["torneio:dividiu_role"],changes:{stats:{trabalhoEquipe:2,comunicacao:1.5},relationships:{rafael:3,caio:1}},feedback:"Rafael demora a responder. “Funciona se a gente treinar os dois lados.” Caio escreve a ideia no quadro sem comentar."}),u("d4-03-b","Resolver no 1v1: quem ganhar fica com a função.","d4-04",{advance:18,effects:["torneio:disputou_role"],changes:{stats:{mira:1.5},relationships:{rafael:-1,lucas:1}},feedback:"O 1v1 dura quatro rounds. Você ganha dois, perde dois. Ninguém sai satisfeito, mas todos assistem."}),u("d4-03-c","Ceder a função principal e jogar como segundo duelista, focado em entrada.","d4-04",{advance:12,effects:["torneio:cedeu_role"],changes:{stats:{trabalhoEquipe:2.5,mira:.5},relationships:{rafael:4,caio:2,joao:1}},feedback:"Rafael não comemora. Só diz: “Valeu.” Caio espera ele sair e fala baixo: “Ceder não é desistir. Mas não vira hábito.”"})]}),A({id:"d4-04",title:"Informação não é barulho",location:"Lan house Nova Era · sala de treino",time:"14:06",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[f("Caio projeta uma gravação da scrim anterior. O vídeo não tem som. Em cima da tela, ele desenha um retângulo na cabeça de cada jogador."),l("caio","Isso aqui é o que vocês viram. Agora eu quero saber o que vocês disseram."),f("Ele dá play com áudio. A call é um amontoado de “lá”, “cuidado”, “ele tá ali”, “vai vai vai”."),l("caio","Nenhuma dessas frases diz onde, quantos ou o que fazer."),l("joao","Eu falei que tinha dois no corredor."),l("caio","Falou depois de morrer."),f("João não responde. Pedro segura o riso. Rafael olha para a tela."),l("caio","Escolham um exercício. A gente vai repetir até virar hábito.")],choices:[u("d4-04-a","Treinar calls curtos: onde, quantos, o que muda.","d4-05",{advance:38,effects:["d4:call_curto"],changes:{stats:{comunicacao:2,trabalhoEquipe:1.5},energy:-4,relationships:{caio:2,joao:1}},feedback:"Vocês repetem a mesma entrada até a call sair em quatro palavras. Na última, Caio não precisa corrigir ninguém."}),u("d4-04-b","Treinar ajuste no meio do round, quando o plano quebra.","d4-05",{advance:40,effects:["d4:ajuste"],changes:{stats:{leitura:2,comunicacao:1},energy:-5,relationships:{caio:1,rafael:1}},feedback:"Caio muda a posição dos adversários no meio do exercício. Vocês precisam reagir sem parar o jogo. É desconfortável. É o ponto."}),u("d4-04-c","Revisar a gravação e anotar os erros de posicionamento.","d4-05",{advance:42,effects:["d4:vod"],changes:{stats:{conhecimento:2,posicionamento:1},energy:-3},feedback:"O caderno enche de setas. Você entende uma coisa que não conseguia explicar: o time não estava perdendo o tiro. Estava perdendo o ângulo."})]}),A({id:"d4-05",title:"Scrim · Vale",location:"Servidor privado · Vale",time:"15:32",background:{kind:"lanhouse",variant:"tarde",accent:"#57c785"},lines:[f("Vale é um mapa de três caminhos e muita fumaça. Caio escolhe ataque e avisa que o time vai jogar como se o campeonato fosse amanhã."),l("caio","Cinco pessoas. Cinco calls. Se eu ouvir “ele tá ali” sem nome de lugar, a gente para e recomeça."),f("Rafael estala o pescoço. Lucas ajusta o fone. João já está olhando o mapa como se fosse uma prova."),j("Agora não é só minha mira. É o que eu falo e o que eu ouço.")],match:{id:"scrim-vale-01",title:"Scrim · Vale",map:"Vale",side:"Ataque",agent:"Vetor",target:5,difficulty:.56,intro:"A equipe está completa. A comunicação ainda é o ponto fraco.",fillerLines:{win:["A call sai limpa e o time entra junto pela primeira vez.","João fecha a fumaça e o Pedro encontra o espaço.","Lucas segura o flanco e avisa antes de morrer."],loss:["A call atrasa. O time entra em três tempos diferentes.","Rafael pede para entrar e ninguém confirma.","O flanco fica aberto e o outro time aparece por trás."]},rounds:[{id:"r1",filler:1,context:"Round 2 · o time precisa do meio para abrir os dois sites.",success:"Você chama a rotação, o João fecha a passagem e o time atravessa sem perder ninguém.",failure:"Você chama, mas metade do time já está no site. O meio fica vazio e o outro time toma o controle.",choices:[u("d4-05-a1","Chamar a rotação em voz alta e esperar confirmação de cada um.","d4-05",{stat:"comunicacao",quality:1,risk:"baixo",success:"Um por um confirma. O time inteiro se move junto. Parece simples. Nunca foi.",failure:"Lucas confirma atrasado. A rotação perde o timing e o meio fica pela metade.",gain:{stats:{comunicacao:1.5,trabalhoEquipe:1},relationships:{joao:1,lucas:1}}}),u("d4-05-a2","Entrar primeiro e pedir que o time confie no seu contato.","d4-05",{stat:"mira",quality:0,risk:"médio",success:"Você pega o primeiro contato. O time entra atrás e o meio abre.",failure:"Você morre antes de dar a informação. O time fica sem saber o que você viu.",gain:{stats:{mira:1},relationships:{rafael:1,caio:-.5}}}),u("d4-05-a3","Esperar o Pedro dar info antes de qualquer movimento.","d4-05",{stat:"leitura",quality:0,risk:"baixo",success:"Pedro encontra dois no meio. O time troca de rota antes de perder tempo.",failure:"Pedro demora. O outro time fecha o mapa e o ataque vira corrida.",gain:{stats:{leitura:1,comunicacao:.5}}})]},{id:"r2",filler:1,context:"Round 4 · o bomb está plantado no site B, mas o time está espalhado. Restam 25 segundos.",success:"Você reúne o time pelo flanco, segura o ângulo e força o retake a acontecer no tempo certo.",failure:"Você tenta segurar sozinho. O time chega em pedaços e o bomb fica sem cobertura.",choices:[u("d4-05-b1","Chamar todo mundo para o mesmo flanco e entrar junto.","d4-05",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"O time se junta em cinco segundos. A entrada é feia, mas funciona.",failure:"Um jogador não escuta. A entrada perde o tempo e o bomb é desarmado.",gain:{stats:{trabalhoEquipe:1.5,comunicacao:1}}}),u("d4-05-b2","Ficar no bomb e pedir que os outros cortem a rotação.","d4-05",{stat:"posicionamento",quality:1,risk:"baixo",success:"Você segura o ângulo certo. O time corta a rotação e o bomb resiste.",failure:"Você escolhe o ângulo errado. O adversário entra por onde você não está olhando.",gain:{stats:{posicionamento:1.2,leitura:.5}}})]},{id:"r3",filler:0,context:"Último round · o time tem uma entrada ensaiada e um flanco que nunca testou.",success:"Você usa a entrada ensaiada para puxar a rotação e o flanco aparece livre. O round fecha.",failure:"A entrada ensaiada é lida. O flanco chega tarde. O outro time segura o site com dois jogadores.",choices:[u("d4-05-c1","Confiar na entrada ensaiada e usar o flanco como surpresa.","d4-05",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"A entrada puxa dois. O flanco entra limpo. O time inteiro grita junto.",failure:"A entrada não puxa ninguém. O flanco chega atrasado e o bomb fica no meio do caminho.",gain:{stats:{trabalhoEquipe:1.5,leitura:1},relationships:{rafael:1,lucas:1}}}),u("d4-05-c2","Mudar tudo na hora e entrar pelo caminho mais direto.","d4-05",{stat:"mira",quality:-1,risk:"alto",success:"A mudança pega o outro time no meio da rotação. Você abre o site com dois tiros.",failure:"O caminho direto está coberto. O time morre em fila e o campeonato fica para depois.",gain:{stats:{mira:1,comunicacao:-.5}}}),u("d4-05-c3","Pedir calma, gastar o tempo e forçar o erro deles.","d4-05",{stat:"leitura",quality:1,risk:"baixo",success:"O outro time se move primeiro. Vocês esperam, trocam e plantam no último segundo.",failure:"O tempo acaba antes do erro. O round termina sem tiro e sem plant.",gain:{stats:{leitura:1.5,posicionamento:.5}}})]}],next:"d4-06"}}),A({id:"d4-06",title:"A ligação",location:"Lan house Nova Era · corredor",time:"16:44",background:{kind:"lanhouse",variant:"tarde",accent:"#f7a072"},lines:[f("O telefone vibra no bolso. Sua mãe. Ela nunca liga no meio da tarde."),l("mae","Davi. A dona Cida passou mal e eu precisei cobrir o turno dela. Vou chegar depois das dez."),l("player","Tá."),l("mae","Tem um remédio na farmácia. A receita está na gaveta. Se você puder buscar antes das sete..."),f("A voz dela está cansada de um jeito que não aparece no rosto."),l("mae","Se não der, eu vejo depois. Não precisa largar o que você está fazendo."),f("No fundo do corredor, Caio chama o time para o próximo bloco. Rafael já está de pé."),j("Ela disse que não precisa. Ela sempre diz isso.")],choices:[u("d4-06-a","Sair na hora e buscar o remédio.","d4-07",{advance:40,effects:["familia:presente"],changes:{relationships:{mae:4,caio:-1,rafael:-1},energy:-4},feedback:"Caio entende. Rafael não esconde a irritação. Você pega o ônibus pensando no round que não vai jogar."}),u("d4-06-b","Terminar o bloco e sair vinte minutos depois.","d4-07",{advance:26,effects:["familia:depois"],changes:{relationships:{mae:1,caio:1},stats:{trabalhoEquipe:.5}},feedback:"Você avisa sua mãe que vai chegar um pouco depois. Ela responde “tudo bem” com um ponto final que parece maior que a frase."}),u("d4-06-c","Pedir para Lucas buscar o remédio e continuar treinando.","d4-07",{advance:18,effects:["familia:delegou"],changes:{relationships:{lucas:2,mae:-2},stats:{trabalhoEquipe:1},energy:-2},feedback:"Lucas pega o endereço e sai sem reclamar. Você fica. A culpa fica com você."})]}),A({id:"d4-07",title:"A janta das nove",location:"Cozinha de casa",time:"18:42",background:{kind:"cozinha",variant:"noite",accent:"#f7a072"},lines:[f("A casa está escura quando você chega, mas a luz da cozinha está acesa. Sua mãe chegou antes do que disse. O uniforme está na cadeira e ela está sentada com uma caneca."),l("mae","Conseguiu o remédio?"),l("player","Consegui."),l("mae","Obrigada."),f("Ela bebe um gole. O silêncio não é ruim, mas tem peso."),l("mae","Esse campeonato. É importante para você?"),j("É a primeira vez que ela pergunta.")],choices:[u("d4-07-a","Contar tudo: o time, o treino, o medo de não ser bom o suficiente.","d4-08",{advance:48,effects:["sonho:contou"],changes:{relationships:{mae:4},energy:2,stats:{comunicacao:1}},feedback:"Ela escuta até o fim. Depois pergunta quanto custa a inscrição. Você diz que é de graça. Ela ri — um riso curto, mas sincero."}),u("d4-07-b","Dizer que é só um campeonato da escola e mudar de assunto.","d4-08",{advance:36,effects:["sonho:desviou"],changes:{relationships:{mae:1},energy:1},feedback:"Ela aceita a mudança de assunto. “Tá bom. Só não deixa a escola de lado.” A conversa termina antes de começar."}),u("d4-07-c","Perguntar se ela já teve um sonho que precisou deixar de lado.","d4-08",{advance:52,effects:["sonho:conversou"],changes:{relationships:{mae:3},stats:{leitura:1},energy:2},feedback:"Ela pensa por um tempo. “Eu queria ser professora. Fiz magistério. A vida veio antes.” Você não sabe o que dizer. Ela também não espera."})]}),A({id:"d4-08",title:"A lista",location:"Quarto de Davi · noite",time:"21:06",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[f("No grupo, Bia manda a lista de inscrição com quatro nomes confirmados e um espaço em branco. O prazo termina às seis da manhã do sistema."),f("Caio manda uma mensagem separada: “Amanhã, dez da manhã, quero falar com você antes do treino. Não é sobre o campeonato.”"),j("Não é sobre o campeonato."),f("A frase fica aberta na tela. Você abre o caderno, fecha. Abre de novo.")],choices:[u("d4-08-a","Fechar a inscrição com Helena e confirmar os cinco nomes.","d4-09",{advance:34,effects:["torneio:inscrito"],changes:{stats:{trabalhoEquipe:1,comunicacao:1},relationships:{bia:2,helena:1},energy:-2},feedback:"Bia responde com uma sequência de mensagens. A última é só: “agora é real”.",requires:{notFlags:["torneio:inscrito"]}}),u("d4-08-b","Montar anotações de estratégia para o time.","d4-09",{advance:42,effects:["d4:estrategia"],changes:{stats:{conhecimento:2,leitura:1},energy:-4},feedback:"Você desenha Vale três vezes. No fim, a página parece um mapa de verdade."}),u("d4-08-c","Dormir cedo. Amanhã tem conversa com Caio.","d4-09",{advance:16,effects:["d4:dormiu"],changes:{energy:8},feedback:"Você deita sem rolar o feed. O quarto fica escuro. O sono vem mais rápido do que o normal."}),u("d4-08-d","Revisar a lista e avisar o time sobre o horário de amanhã.","d4-09",{advance:26,effects:["torneio:confirmado"],changes:{stats:{comunicacao:.5},relationships:{bia:1}},feedback:"A lista está completa. Você manda o horário para todos. Rafael responde com um “ok” que parece quase entusiasmo.",requires:{flags:["torneio:inscrito"]}})]}),A({id:"d4-09",title:"Véspera",location:"Quarto de Davi · noite",time:"22:10",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[f("Antes de dormir, Davi olha o grupo do time. Cinco nomes, um professor responsável, uma data. Pela primeira vez, o sonho tem uma planilha."),f("Na mesa, o boné. Na parede, o calendário com os dias circulados. O de amanhã está marcado com um círculo mais escuro, feito e refeito com a caneta."),j("Não é a LOUD."),j("Mas é a primeira vez que alguém vai assistir.")]})],ending:{eyebrow:"Fim do dia 04",title:"Um time com nome",text:"Davi ainda não sabe se é bom o suficiente. Mas agora existe um time, uma inscrição e uma responsabilidade que não cabe só na mira.",notes:[{when:{flags:["match:scrim-vale-01:win"]},text:"A scrim de Vale terminou em vitória. Caio anotou uma frase no quadro: “a call chegou antes do tiro”."},{when:{flags:["match:scrim-vale-01:loss"]},text:"A scrim de Vale terminou em derrota. O time discutiu, mas ninguém saiu da call. Caio considerou isso um avanço."},{when:{flags:["torneio:inscrito"]},text:"A inscrição está feita. O campeonato interescolar deixou de ser uma conversa e virou uma data."},{when:{flags:["torneio:pendente"]},text:"A inscrição ainda depende de uma assinatura. O prazo não desaparece porque você parou de olhar para ele."},{when:{flags:["familia:delegou"]},text:"Lucas buscou o remédio por você. Ele não cobrou. Sua mãe também não. As duas coisas ficaram no ar."},{when:{flags:["sonho:contou"]},text:"Sua mãe sabe do campeonato. Ela não prometeu estar lá. Mas perguntou o horário."},{when:{flags:["torneio:cedeu_role"]},text:"Você cedeu a função principal. Rafael assumiu. A equipe ficou mais forte. Você ainda precisa descobrir o que isso significa para você."}],next:"day-05"}},Li={id:"day-05",number:5,title:"Uma possibilidade real",tagline:"Ainda não é a LOUD. Mas é o primeiro lugar em que o sonho tem nome.",summary:"A equipe se conhece, as funções se chocam e a primeira sessão coletiva acontece.",start:"d5-01",startTime:"07:18",endTime:"21:00",scenes:[A({id:"d5-01",title:"A lista de manhã",location:"Escola Estadual Vila Nova · pátio",time:"07:18",background:{kind:"escola",variant:"patio",accent:"#f2b544"},lines:[f("O pátio ainda está vazio. Bia está sentada no banco com o celular na mão, atualizando uma tela que não muda."),l("bia","A lista fecha às oito. O sistema travou duas vezes."),f("Ela vira o celular para você. Cinco nomes. Um espaço ao lado do nome do professor responsável."),l("bia","Se a assinatura não estiver lá até as oito, a gente não entra."),j("Hoje é o dia."),f("No corredor, Helena passa com uma pasta debaixo do braço. O relógio acima da porta marca sete e dezenove.")],choices:[u("d5-01-a","Correr atrás da Helena e garantir a assinatura antes do sinal.","d5-02",{advance:16,effects:["torneio:inscrito"],changes:{stats:{comunicacao:1},relationships:{helena:2,bia:1},energy:-2},feedback:"Helena assina de pé, apoiando a pasta na parede. “Eu disse que ia conferir as notas. Conferi.”",requires:{notFlags:["torneio:inscrito"]}}),u("d5-01-b","Conferir a lista com Bia e avisar o time do horário.","d5-02",{advance:12,effects:["torneio:conferido"],changes:{stats:{trabalhoEquipe:1},relationships:{bia:2},energy:-1},feedback:"Você lê os cinco nomes em voz alta. Bia corrige a ordem. “Time titular primeiro. Você é titular.”"}),u("d5-01-c","Deixar a lista como está e guardar a energia para o treino.","d5-02",{advance:8,effects:["torneio:deixou"],changes:{energy:3},feedback:"Você fecha o celular. A lista continua aberta no sistema, esperando uma decisão que não é sua."}),u("d5-01-d","Agradecer Bia e assumir a organização dos horários do time.","d5-02",{advance:14,effects:["torneio:organizou"],changes:{stats:{trabalhoEquipe:1,comunicacao:.5},relationships:{bia:3}},feedback:"Bia passa a prancheta para você. “Então organiza. Eu já fiz a parte chata.”",requires:{flags:["torneio:inscrito"]}})]}),A({id:"d5-02",title:"A conversa das dez",location:"Praça da Vila Nova · banco perto da lan house",time:"10:04",background:{kind:"praca",variant:"manha",accent:"#57c785"},lines:[f("Caio está sentado no banco com dois cafés. Um é para ele. O outro ele empurra na direção de Davi sem perguntar."),l("caio","Você já ouviu falar do Observatório?"),l("player","Não."),l("caio","É um programa de base. Não é a LOUD. Não é contrato. É uma peneira que olha jogadores novos, principalmente de escola pública."),f("Ele deixa a frase respirar."),l("caio","Eu mandei seu nome. E o do Rafael. E o do João. Vocês três têm algo que não se ensina em duas semanas."),j("Ele mandou meu nome."),l("caio","Isso não significa que vocês vão passar. Significa que alguém vai olhar. O campeonato interescolar é uma das portas de entrada."),l("player","E se eu não estiver pronto?"),l("caio","Aí você vai descobrir na frente de todo mundo. É assim que funciona.")],choices:[u("d5-02-a","Perguntar exatamente o que falta no seu jogo.","d5-03",{advance:22,effects:["loud:humilde"],changes:{stats:{conhecimento:1.5,leitura:1},relationships:{caio:3}},feedback:"Caio lista três coisas sem pensar: consistência, comunicação e a mania de resolver tudo sozinho. “O resto a gente treina.”"}),u("d5-02-b","Dizer que está pronto e que não vai desperdiçar a chance.","d5-03",{advance:18,effects:["loud:pronto"],changes:{stats:{mira:.5,comunicacao:.5},relationships:{caio:1}},feedback:"Caio assente devagar. “Talvez. Prontidão não se declara. Se demonstra quando o round está 6 a 6.”"}),u("d5-02-c","Admitir que tem medo de decepcionar o time.","d5-03",{advance:20,effects:["loud:medo"],changes:{stats:{comunicacao:1},relationships:{caio:4,rafael:1}},feedback:"Caio bebe o café antes de responder. “Eu também tinha. A diferença é que eu escondia. Você acabou de fazer melhor do que eu.”"})]}),A({id:"d5-03",title:"A última scrim",location:"Lan house Nova Era · sala de treino",time:"13:24",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[f("O time está completo. Bia trouxe uma garrafa de água para cada um. Lucas está usando uma camisa que diz “sentinela não morre”."),l("caio","Última scrim antes do campeonato. Depois disso, a gente para de treinar e começa a competir."),l("rafael","Qual é o plano?"),l("caio","Essa é a pergunta certa. E a resposta é de vocês."),f("Ele se afasta do quadro. O giz fica na mesa. Cinco pares de olhos se viram para Davi."),j("Todo mundo espera que eu fale primeiro.")],choices:[u("d5-03-a","Propor um plano estruturado, com calls curtas e função definida para cada um.","d5-04",{advance:26,effects:["final:plano"],changes:{stats:{trabalhoEquipe:2,comunicacao:1.5},relationships:{caio:2,joao:1,lucas:1}},feedback:"Você desenha o plano no quadro. Caio corrige duas posições. João acrescenta uma linha. O time inteiro participa."}),u("d5-03-b","Propor um plano adaptável, que muda conforme o adversário responde.","d5-04",{advance:24,effects:["final:adaptavel"],changes:{stats:{leitura:2,comunicacao:1},relationships:{caio:2,rafael:2}},feedback:"Rafael gosta da ideia. “Se eles fecharem o meio, a gente muda na hora.” Caio avisa: “Mudar sem info é só correr.”"}),u("d5-03-c","Dar mais espaço para Rafael entrar primeiro e jogar em cima do contato dele.","d5-04",{advance:22,effects:["final:rafael"],changes:{stats:{trabalhoEquipe:1.5,mira:1},relationships:{rafael:4,caio:1}},feedback:"Rafael bate a mão na mesa. “Agora sim.” Você sente o peso de ter escolhido o time em vez do seu próprio destaque."})]}),A({id:"d5-04",title:"Scrim final · Costa",location:"Servidor privado · Costa",time:"14:02",background:{kind:"lanhouse",variant:"tarde",accent:"#f2b544"},lines:[f("A scrim começa com o time mais organizado do que nunca. As calls são curtas. As entradas têm nome. O adversário é mais forte do que o de terça."),l("caio","Essa é a última. Joga como se fosse a primeira vez que alguém está vendo."),f("Do outro lado, cinco jogadores com o dobro de horas. Do seu lado, quatro pessoas que aprenderam a confiar em você em cinco dias."),j("Não é sobre ser perfeito. É sobre não desaparecer.")],match:{id:"scrim-final-costa",title:"Scrim final · Costa",map:"Costa",side:"Ataque",agent:"Vetor",target:5,difficulty:.6,intro:"A scrim mais difícil até aqui. O time está pronto para competir — ou para descobrir o quanto falta.",fillerLines:{win:["A entrada sai como ensaiado. O time troca e planta sem perder o controle.","Lucas segura o flanco e a call chega antes do primeiro tiro.","João fecha o corredor e o outro time fica sem resposta."],loss:["O adversário lê a entrada e recua. O time entra num site vazio.","A call chega atrasada. O time se divide em três decisões diferentes.","O flanco abre e o outro time entra por trás sem ser visto."]},rounds:[{id:"r1",filler:1,context:"Round 2 · o bomb está plantado. O time tem vantagem numérica, mas o adversário está no seu melhor ângulo.",success:"Você segura a cruz com Rafael, força o primeiro tiro e o segundo jogador não tem como trocar.",failure:"Você abandona o cruz para buscar o tiro. O adversário mata um, recua e o bomb fica exposto.",choices:[u("d5-04-a1","Manter o cruz com Rafael e esperar o adversário entrar.","d5-04",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"O cruz funciona. Um atira, o outro cobre. O round termina sem susto.",failure:"Rafael avança sem avisar. O cruz abre e o adversário encontra o espaço.",gain:{stats:{trabalhoEquipe:1.5,posicionamento:1},relationships:{rafael:1}}}),u("d5-04-a2","Pedir que o time recue e jogue pelo tempo do bomb.","d5-04",{stat:"leitura",quality:1,risk:"baixo",success:"O tempo passa. O adversário é obrigado a entrar e encontra o time esperando.",failure:"O time recua demais. O adversário planta de novo e o tempo vira contra vocês.",gain:{stats:{leitura:1.5,comunicacao:.5}}}),u("d5-04-a3","Buscar o tiro sozinho para acabar logo com o round.","d5-04",{stat:"mira",quality:-1,risk:"alto",success:"O tiro entra. O round acaba antes do tempo e o time nem precisa rotacionar.",failure:"O tiro não entra. O adversário tem tempo, espaço e um bomb para desarmar.",gain:{stats:{mira:1}}})]},{id:"r2",filler:1,context:"Round 4 · o time tem vantagem, mas o dinheiro está curto para o próximo round.",success:"Você organiza a compra, mantém a economia e o time entra no round seguinte com equipamento completo.",failure:"Você força a compra. O time vence o round, mas entra no próximo sem condições.",choices:[u("d5-04-b1","Fazer a compra coletiva e guardar o que sobrar para o próximo round.","d5-04",{stat:"trabalhoEquipe",quality:1,risk:"baixo",success:"Todo mundo compra na mesma hora. A economia fica saudável e o time continua inteiro.",failure:"Um jogador compra antes. A economia quebra e o próximo round fica mais difícil.",gain:{stats:{trabalhoEquipe:1.2,leitura:.8},relationships:{joao:1}}}),u("d5-04-b2","Dividir o time em dois pressões para confundir a rotação.","d5-04",{stat:"leitura",quality:0,risk:"alto",success:"A pressão dividida funciona. O outro time manda reforços para o lado errado.",failure:"A divisão deixa os dois lados fracos. O outro time escolhe um e limpa a entrada.",gain:{stats:{leitura:1.2,posicionamento:.5}}})]},{id:"r3",filler:0,context:"Último round · a call precisa ser curta, clara e verdadeira.",success:"Você chama a jogada, o time confia e a execução acontece no tempo certo. O campeonato deixa de ser uma possibilidade.",failure:"A jogada é lida. O time tenta corrigir no meio do round, mas cada um corrige para um lado diferente.",choices:[u("d5-04-c1","Chamar a jogada ensaiada e confiar na execução do time.","d5-04",{stat:"trabalhoEquipe",quality:1,risk:"médio",success:"A jogada sai limpa. O time entra junto, troca junto e planta junto.",failure:"Um jogador não ouve. A execução quebra no primeiro contato e o round vira individual.",gain:{stats:{trabalhoEquipe:2,comunicacao:1.5},relationships:{caio:2,rafael:1,lucas:1}}}),u("d5-04-c2","Confiar na leitura do João e mudar o alvo no último segundo.","d5-04",{stat:"leitura",quality:1,risk:"alto",success:"João leu certo. O time muda de site e pega o adversário no meio da rotação.",failure:"A leitura estava errada. O time muda tarde e entra no site com o tempo acabando.",gain:{stats:{leitura:2,comunicacao:1},relationships:{joao:3}}}),u("d5-04-c3","Dar o round para a mira do Rafael e jogar em cima do contato dele.","d5-04",{stat:"mira",quality:0,risk:"alto",success:"Rafael abre dois ângulos. Você entra atrás e o time completa. Funciona.",failure:"Rafael erra o primeiro tiro. O time fica sem plano e o round escorre.",gain:{stats:{mira:1.5,trabalhoEquipe:.5},relationships:{rafael:2}}})]}],next:"d5-05"}}),A({id:"d5-05",title:"O que o placar não mostra",location:"Lan house Nova Era · sala de treino",time:"15:58",background:{kind:"lanhouse",variant:"tarde",accent:"#19c2b8"},lines:[f("A última scrim termina e ninguém fecha o jogo imediatamente. O placar fica ali, mas a sala está olhando para outra coisa: Caio, de pé, com o caderno fechado."),l("caio","Vocês querem saber se estão prontos."),f("Ele espera. Rafael responde antes de todo mundo."),l("rafael","A gente jogou melhor hoje do que na primeira scrim."),l("caio","Sim. E perdeu rounds que não deveria. Isso também é parte."),l("joao","A gente tem cinco dias de treino."),l("caio","E dois meses de campeonato pela frente, se vocês continuarem."),f("A frase muda o peso da sala. Continuar. Ninguém tinha pensado no depois do campeonato."),l("caio","Davi. O que você quer fazer com isso?")],choices:[u("d5-05-a","Dizer que quer continuar, independente do resultado.","d5-06",{advance:18,effects:["final:compromisso"],changes:{stats:{trabalhoEquipe:1.5,comunicacao:1},relationships:{caio:3,rafael:1,joao:1,pedro:1,lucas:1},energy:-2},feedback:"Caio assente. “Então a gente marca o próximo treino. Com ou sem campeonato.”"}),u("d5-05-b","Pedir um tempo para pensar antes de prometer qualquer coisa.","d5-06",{advance:12,effects:["final:tempo"],changes:{stats:{leitura:1},relationships:{caio:1}},feedback:"“Justo”, ele diz. “Prometer sem pensar é pior do que não prometer.” Rafael olha para você, mas não comenta."}),u("d5-05-c","Agradecer ao time pelo que fizeram em cinco dias.","d5-06",{advance:15,effects:["final:time"],changes:{stats:{comunicacao:1.5},relationships:{caio:2,rafael:2,joao:2,pedro:2,lucas:2,bia:2}},feedback:"Pedro faz uma piada para disfarçar. Lucas bate no seu ombro. Rafael diz “a gente continua” como se fosse uma ameaça e uma promessa ao mesmo tempo."})]}),A({id:"d5-06",title:"A caminhada",location:"Rua da Vila Nova · fim de tarde",time:"19:22",background:{kind:"rua",variant:"noite",accent:"#f7a072"},lines:[f("O sol já caiu e as ruas estão naquele azul de fim de tarde. Davi volta a pé, com o boné na mão. O celular vibra no bolso."),l("mae","Já tá voltando?"),l("player","Tô chegando."),l("mae","Fiz macarrão. Tem bastante."),f("Ela não pergunta do campeonato. Talvez esteja esperando você falar."),f("No grupo do time, Bia mandou a tabela da fase de grupos. O primeiro jogo é sábado. Daqui a dois dias."),j("Sábado."),f("Você para no meio da calçada, olha a tela e sente o peso de uma data que existe de verdade.")],choices:[u("d5-06-a","Contar para sua mãe sobre o Observatório e o campeonato.","d5-07",{advance:24,effects:["final:contou"],changes:{relationships:{mae:4},energy:2},feedback:"Ela para de mexer a panela. “Observatório. Isso é grande?” Você diz que talvez. Ela diz: “Então sábado eu troco o turno.”"}),u("d5-06-b","Guardar a novidade para você até ter certeza.","d5-07",{advance:18,effects:["final:guardou"],changes:{energy:2,stats:{leitura:.5}},feedback:"Você guarda o celular. A casa cheira a macarrão. A notícia fica no bolso, dividindo espaço com as chaves."}),u("d5-06-c","Mandar mensagem para o Lucas e contar tudo primeiro.","d5-07",{advance:20,effects:["final:lucas"],changes:{relationships:{lucas:3},energy:1},feedback:"Lucas responde com sete áudios seguidos. O último é só ele gritando. Você ri no meio da rua."})]}),A({id:"d5-07",title:"A primeira página",location:"Quarto de Davi · noite",time:"21:00",background:{kind:"quarto",variant:"noite",accent:"#19c2b8"},lines:[f("O quarto está do mesmo jeito: a cadeira, o monitor, o calendário na parede. Só que agora existe uma mochila com o nome do time na etiqueta e uma tabela de jogos salva no celular."),f("Davi abre o caderno na primeira página, onde escreveu “o que eu ainda não sei?”. A resposta de cinco dias atrás não cabe mais."),f("Ele vira a página. No topo, escreve: “o que eu quero aprender agora?”."),l("mae","Davi. O macarrão tá na mesa."),l("player","Já vou."),f("O boné fica na cadeira. O computador desliga. Amanhã tem treino. Sábado tem jogo. Depois disso, ninguém sabe."),j("Ainda não é a LOUD."),j("Mas é o começo de uma história que agora tem testemunhas.")]})],ending:{eyebrow:"Fim do dia 05",title:"O primeiro passo tem testemunhas",text:"Cinco dias não fazem um jogador profissional. Fazem algo mais raro: um começo que outras pessoas viram e decidiram acompanhar.",notes:[{when:{flags:["match:scrim-final-costa:win"]},text:"A última scrim terminou em vitória. Não foi a mira que virou o jogo. Foi a call."},{when:{flags:["match:scrim-final-costa:loss"]},text:"A última scrim terminou em derrota. O time saiu da sala falando do próximo treino, não do placar."},{when:{flags:["torneio:inscrito"]},text:"A inscrição está confirmada. Sábado, o time joga com nome, camisa e alguém na plateia."},{when:{flags:["torneio:deixou"]},text:"A inscrição não foi confirmada. O time vai treinar mesmo assim. A porta continua ali, mas não para sempre."},{when:{flags:["loud:humilde"]},text:"Caio listou o que falta. Você ouviu sem discutir. Isso, no fim, foi o treino mais importante da semana."},{when:{flags:["final:contou"]},text:"Sua mãe sabe do Observatório. Ela não prometeu nada. Só disse que troca o turno no sábado."}],final:{heading:"MAIS HISTÓRIA A SER ADICIONADA",message:"Aguarde a atualização.",note:"O caminho de Davi até a LOUD continua depois do primeiro campeonato. Novos dias, novos treinos e novas escolhas serão adicionados em breve."}}},Ma=[xi,$i,wi,ki,Li];function Je(e){return Ma.find(a=>a.id===e)??null}function _i(e){return Ma.find(a=>a.number===Number(e))??null}function ha(e,a){return e?e.scenes.find(o=>o.id===a)??null:null}let fa=null,Mi=0;function qi(e){return[...e.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(a=>a.offsetParent!==null||a===document.activeElement)}function ho({title:e,eyebrow:a="",body:o="",actions:i=[],dismissible:t=!0,onClose:r=null,tone:s="default"}={}){fa?.close({silent:!0});const n=document.getElementById("overlay-root"),p=document.activeElement,$=`${`modal-${++Mi}`}-title`,m=document.createElement("div");m.className="modal-backdrop",m.dataset.modalBackdrop="";const w=i.map((E,Y)=>`
      <button
        class="btn ${E.variant==="primary"?"btn--primary":E.variant==="danger"?"btn--danger":"btn--ghost"}"
        type="button"
        data-modal-action="${Y}"
      >${E.icon?v(E.icon):""}${d(E.label)}</button>`).join("");m.innerHTML=`
    <div class="modal modal--${s}" role="dialog" aria-modal="true" aria-labelledby="${$}" tabindex="-1">
      <button class="modal__close" type="button" data-modal-close aria-label="Fechar">${v("close")}</button>
      ${a?`<p class="eyebrow">${d(a)}</p>`:""}
      <h2 id="${$}">${d(e)}</h2>
      <div class="modal__body">${o}</div>
      ${w?`<div class="modal__actions">${w}</div>`:""}
    </div>`,n.append(m),document.body.classList.add("has-modal");const b=m.querySelector(".modal"),C=m.querySelector("[data-modal-close]");let Z=!1;function J(){Z||(Z=!0,m.classList.remove("is-visible"),document.body.classList.remove("has-modal"),window.removeEventListener("keydown",ne),window.setTimeout(()=>{m.remove(),p instanceof HTMLElement&&p.focus({preventScroll:!0})},200))}function Q({silent:E=!1}={}){Z||(fa?.element===m&&(fa=null),J(),E||r?.())}function ne(E){if(E.key==="Escape"&&t){E.preventDefault(),Q();return}if(E.key!=="Tab")return;const Y=qi(b);if(!Y.length){E.preventDefault(),b.focus();return}const F=Y[0],se=Y.at(-1);E.shiftKey&&document.activeElement===F?(E.preventDefault(),se.focus()):!E.shiftKey&&document.activeElement===se&&(E.preventDefault(),F.focus())}return m.addEventListener("click",E=>{E.target===m&&t&&Q()}),C.addEventListener("click",()=>Q()),C.hidden=!t,m.querySelectorAll("[data-modal-action]").forEach(E=>{E.addEventListener("click",()=>{i[Number(E.dataset.modalAction)]?.onClick?.()!==!1&&Q()})}),window.addEventListener("keydown",ne),fa={element:m,close:Q},requestAnimationFrame(()=>{m.classList.add("is-visible"),(m.querySelector(".btn--primary")??C??b).focus({preventScroll:!0})}),{close:Q}}function ga({index:e,href:a,action:o,title:i,description:t,iconName:r,muted:s=!1}){const n=a?"a":"button",p=a?`href="${a}"`:`type="button" data-action="${o}"`;return`
    <${n} class="menu-item ${s?"menu-item--muted":""}" ${p}>
      <span class="menu-item__index">${e}</span>
      <span class="menu-item__content">
        <span class="menu-item__title">${d(i)}</span>
        <span class="menu-item__description">${d(t)}</span>
      </span>
      <span class="menu-item__icon">${v(r)}</span>
    </${n}>`}function Ci(e){if(!e)return"Capítulo I · pronto para começar";if(e.endingComplete)return"Final concluído";if(e.endingId)return"Final em andamento";const a=Number(String(e.chapterId??"").split("-").pop())||1,o=["","I","II","III","IV","V","VI"][a]??a;return e.chapterComplete?`Fim do Capítulo ${o}`:`Capítulo ${o} em andamento`}function Ei(e){if(!e)return"Dia 01 · pronto para começar";if(e.finished)return"Fim da versão atual";const a=Number(e.day)||1,i=_i(a)?.title??"em andamento";return`Dia ${String(a).padStart(2,"0")} · ${i}`}function qt(){const e=aa(),a=e?fe(e.storyId):null,o=st(),i=o?uo():null,t=[];return e&&t.push({kind:"base",journey:e,run:a,updatedAt:a?.updatedAt??e.updatedAt??""}),o&&t.push({kind:"loud",journey:o,run:i,updatedAt:i?.updatedAt??o.updatedAt??""}),t.sort((r,s)=>String(s.updatedAt).localeCompare(String(r.updatedAt))),t[0]??null}function Ct(e){return e?.kind==="loud"?"#/loud":"#/journey"}function Et(e){return e?.kind==="loud"?Ei(e.run):Ci(e?.run)}async function Ai(){const e=qt(),a=!!e,o=a?`${e.journey.character.name} · ${Et(e)}`:"Nenhuma jornada salva",i=document.createElement("main");i.className="screen screen--menu",i.dataset.screen="menu";const t=a?`
      <div class="resume-panel">
        <p class="eyebrow">Em andamento</p>
        <p class="resume-panel__story">${d(e.journey.storyTitle)}</p>
        <p class="resume-panel__name">${d(e.journey.character.name)}, ${e.journey.character.age} anos</p>
        <p class="resume-panel__stage">${d(Et(e))}</p>
        <a class="text-link" href="${Ct(e)}">Retomar jornada ${v("arrowRight")}</a>
      </div>`:`
      <div class="resume-panel resume-panel--empty">
        <p class="eyebrow">Antes de começar</p>
        <p class="resume-panel__quote">“Nenhuma história começa no primeiro capítulo. Ela começa quando você decide vivê-la.”</p>
        <a class="text-link" href="#/stories">Descobrir histórias ${v("arrowRight")}</a>
      </div>`;return i.innerHTML=`
    ${sa({kind:"tunnel",idPrefix:"menu",seed:21,veil:"left",className:"scene--menu"})}

    <div class="menu__shell">
      ${Ee({backHref:"#/",backLabel:"Tela inicial",meta:"Menu principal"})}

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
            ${ga({index:"01",href:"#/stories",title:"Nova jornada",description:"Encontre a história que vai viver",iconName:"plus"})}
            ${ga({index:"02",action:"continue",title:"Continuar",description:o,iconName:"bookmark",muted:!a})}
            ${ga({index:"03",href:"#/stories",title:"Histórias",description:"Explore o catálogo de jornadas",iconName:"stories"})}
            ${ga({index:"04",href:"#/settings",title:"Configurações",description:"Ajuste a experiência ao seu ritmo",iconName:"settings"})}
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
  `,i.querySelector('[data-action="continue"]').addEventListener("click",()=>{const r=qt();if(!r){ho({title:"Nenhuma jornada encontrada",eyebrow:"Continuar",body:"<p>Você ainda não preparou um personagem. Comece uma nova jornada para que seu progresso apareça aqui.</p>",actions:[{label:"Explorar histórias",variant:"primary",icon:"stories",onClick:()=>{window.location.hash="#/stories"}},{label:"Agora não",variant:"ghost"}]});return}window.location.hash=Ct(r)}),{element:i,title:"Menu principal",cleanup(){}}}const Si="modulepreload",Oi=function(e,a){return new URL(e,a).href},At={},he=function(a,o,i){let t=Promise.resolve();if(o&&o.length>0){let x=function($){return Promise.all($.map(m=>Promise.resolve(m).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};const s=document.getElementsByTagName("link"),n=document.querySelector("meta[property=csp-nonce]"),p=n?.nonce||n?.getAttribute("nonce");t=x(o.map($=>{if($=Oi($,i),$ in At)return;At[$]=!0;const m=$.endsWith(".css"),w=m?'[rel="stylesheet"]':"";if(i)for(let C=s.length-1;C>=0;C--){const Z=s[C];if(Z.href===$&&(!m||Z.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${$}"]${w}`))return;const b=document.createElement("link");if(b.rel=m?"stylesheet":Si,m||(b.as="script"),b.crossOrigin="",b.href=$,p&&b.setAttribute("nonce",p),document.head.appendChild(b),m)return new Promise((C,Z)=>{b.addEventListener("load",C),b.addEventListener("error",()=>Z(new Error(`Unable to preload CSS for ${$}`)))})}))}function r(s){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=s,window.dispatchEvent(n),!n.defaultPrevented)throw s}return t.then(s=>{for(const n of s||[])n.status==="rejected"&&r(n.reason);return a().catch(r)})},ji=Object.assign({"../data/stories/rumo-a-base/story.json":()=>he(()=>import("./story-CHzmNvq0.js"),[],import.meta.url),"../data/stories/rumo-a-loud/story.json":()=>he(()=>import("./story-BIiPpXjZ.js"),[],import.meta.url)}),Ii=["id","title","category","description","objective","duration","availability","cover","intro","origins","traits","ageRange"];let ya=null;function zi(e){if(!e||typeof e!="object")throw new Error("Uma história foi carregada em formato inválido.");const a=Ii.filter(t=>{const r=e[t];return Array.isArray(r)?r.length===0:r==null||r===""});if(a.length)throw new Error(`A história "${e.id??"sem id"}" está incompleta: ${a.join(", ")}.`);if(!["available","coming-soon","locked"].includes(e.availability))throw new Error(`A história "${e.id}" tem um status de disponibilidade inválido.`);if(!Array.isArray(e.intro)||e.intro.some(t=>typeof t!="string"))throw new Error(`A história "${e.id}" precisa ter uma introdução em parágrafos.`);const{min:o,max:i}=e.ageRange;if(!Number.isInteger(o)||!Number.isInteger(i)||o<1||o>i)throw new Error(`A história "${e.id}" tem um intervalo de idade inválido.`);return e}async function Di(){return(await Promise.all(Object.entries(ji).map(async([a,o])=>{try{const i=await o();return zi(i.default)}catch(i){return console.error(`Não foi possível carregar ${a}:`,i),null}}))).filter(Boolean).sort((a,o)=>(a.order??99)-(o.order??99))}async function fo(){return ya||(ya=Di().catch(e=>{throw ya=null,e})),ya}async function Aa(e){return(await fo()).find(o=>o.id===e)??null}function Sa(e){let a=(Number(e)||1)>>>0;return()=>{a=a+1831565813|0;let o=Math.imul(a^a>>>15,1|a);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function go(e,a,o,i="#d8ebf7"){const t=Sa(e);let r="";for(let s=0;s<a;s+=1){const n=Math.round(t()*1600),p=Math.round(t()*o),x=Math.round(1+t()*2);r+=`<circle cx="${n}" cy="${p}" r="${x}" fill="${i}" opacity="${(.18+t()*.5).toFixed(2)}"/>`}return r}function Fe(e,a,o,{opacity:i=1,scale:t=1}={}){const r=Sa(o);let s=`<g opacity="${i}">`,n=-40;for(;n<1660;){const p=Math.round((50+r()*100)*t),x=Math.round((70+r()*180)*t);s+=`<rect x="${n}" y="${e-x}" width="${p}" height="${x}" fill="${a}"/>`;const $=Math.max(1,Math.floor(p/24));for(let m=0;m<$;m+=1)for(let w=0;w<Math.floor(x/28);w+=1)r()>.55&&(s+=`<rect x="${n+8+m*22}" y="${e-x+12+w*26}" width="8" height="10" fill="#f2b544" opacity="${(.2+r()*.5).toFixed(2)}"/>`);n+=p+Math.round(r()*18)}return`${s}</g>`}function Be(e,a,o,i,t,r=1){const s=Sa(e);let n="";for(let p=0;p<a;p+=1){const x=60+s()*1480,$=(.75+s()*.6)*r,m=p%3===0?t:i;n+=`
      <g transform="translate(${x.toFixed(0)} ${o}) scale(${$.toFixed(2)})" fill="${m}" opacity="${(.35+s()*.35).toFixed(2)}">
        <circle cx="0" cy="-58" r="12"/>
        <path d="M-14 -44 C-18 -22 -18 -6 -14 10 L14 10 C18 -6 18 -22 14 -44Z"/>
      </g>`}return n}function ye(e,a,o,i=760){const t=Sa(e);let r="";for(let s=0;s<a;s+=1)r+=`<circle cx="${Math.round(t()*1600)}" cy="${Math.round(180+t()*i)}" r="${Math.round(1+t()*3)}" fill="${o}" opacity="${(.08+t()*.25).toFixed(2)}"/>`;return r}function nt(e){return e==="noite"?{top:"#04070d",mid:"#0a1725",low:"#183146",sun:"#d8ebf7",star:!0}:e==="tarde"?{top:"#3d4f7a",mid:"#c46a5a",low:"#f2b544",sun:"#ffe0a3",star:!1}:e==="manha"?{top:"#3b6f92",mid:"#7fb6d9",low:"#f7d9a0",sun:"#ffe7b0",star:!1}:{top:"#2c5f7d",mid:"#7fb6d9",low:"#d8ebf7",sun:"#ffe7b0",star:!1}}function we(e,a,o,i=""){return`<svg class="loud-scene__svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="${e}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#04070d"/>
        <stop offset="0.55" stop-color="#0a1725"/>
        <stop offset="1" stop-color="#183146"/>
      </linearGradient>
      <radialGradient id="${e}-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${o}" stop-opacity="0.75"/>
        <stop offset="1" stop-color="${o}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${e}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0c1520"/>
        <stop offset="1" stop-color="#03070b"/>
      </linearGradient>
      <radialGradient id="${e}-vig" cx="50%" cy="48%" r="72%">
        <stop offset="0.5" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity="0.55"/>
      </radialGradient>
      <filter id="${e}-blur"><feGaussianBlur stdDeviation="18"/></filter>
      <filter id="${e}-soft"><feGaussianBlur stdDeviation="5"/></filter>
      ${i}
    </defs>
    <rect width="1600" height="900" fill="url(#${e}-sky)"/>
    ${a}
    <rect width="1600" height="900" fill="url(#${e}-vig)"/>
  </svg>`}function yo({idPrefix:e,variant:a="manha",seed:o=7,accent:i="#19c2b8"}){const t=`${e}-q`,r=nt(a),s=a==="noite",n=a==="tarde"||a==="manha",p=`
    <g>
      <rect x="122" y="150" width="420" height="330" rx="6" fill="#06101a"/>
      <rect x="132" y="160" width="400" height="310" rx="3" fill="url(#${t}-sky)"/>
      ${r.star?go(o+3,36,300,"#d8ebf7"):""}
      <circle cx="${s?430:380}" cy="${s?220:250}" r="${s?30:44}" fill="${r.sun}" opacity="${s?.55:.85}"/>
      ${Fe(430,s?"#02060a":"#1b3348",o+11,{scale:.7,opacity:.9})}
      <path d="M132 470 L132 160 L532 160 L532 470" fill="none" stroke="#0b1622" stroke-width="12"/>
      <path d="M332 160 L332 470 M132 315 L532 315" stroke="#0b1622" stroke-width="10"/>
      <rect x="120" y="144" width="424" height="16" rx="4" fill="#182838"/>
      <path d="M96 160 C88 260 100 360 112 470 L140 470 C126 360 122 260 130 160Z" fill="${s?"#0b1826":"#20364a"}" opacity="0.9"/>
    </g>`,x=`
    <g transform="translate(660 160) rotate(-2)">
      <rect width="170" height="220" rx="4" fill="#0c1a26" stroke="${i}" stroke-opacity="0.35"/>
      <path d="M18 178 L62 62 L106 178Z" fill="${i}" opacity="0.35"/>
      <circle cx="120" cy="70" r="22" fill="#f2b544" opacity="0.5"/>
      <path d="M18 196 L150 196" stroke="#d8ebf7" stroke-opacity="0.18" stroke-width="3"/>
    </g>`,$=`
    <g transform="translate(860 190) rotate(2)">
      <rect width="130" height="170" rx="4" fill="#0b1622" stroke="#d8ebf7" stroke-opacity="0.12"/>
      <g stroke="${i}" stroke-opacity="0.5" stroke-width="2">
        <path d="M20 40 L110 40 M20 60 L90 60 M20 80 L104 80 M20 100 L74 100"/>
      </g>
      <rect x="20" y="122" width="90" height="28" rx="3" fill="${i}" opacity="0.22"/>
    </g>`;return we(t,`
    <rect width="1600" height="900" fill="${s?"#07111b":n?"#122131":"#0c1722"}"/>
    <rect x="0" y="620" width="1600" height="280" fill="#0a1119"/>
    <path d="M0 620 L1600 620" stroke="#1e3245" stroke-width="2"/>
    <g opacity="0.5" stroke="#183044" stroke-width="1">
      <path d="M0 700 L1600 700 M0 800 L1600 800"/>
      <path d="M180 620 L80 900 M420 620 L380 900 M1050 620 L1110 900 M1320 620 L1410 900"/>
    </g>
    ${p}
    ${x}
    ${$}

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
    ${ye(o,18,i,240)}
    `,i)}function Ni({idPrefix:e,variant:a="manha",seed:o=7,accent:i="#f7a072"}){const t=`${e}-c`,r=a==="noite",s=a==="manha"?"#ffe0a3":a==="tarde"?"#ffb26b":"#8fb6d9";return we(t,`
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
      ${Fe(380,r?"#02060a":"#2b4558",o+6,{scale:.6})}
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
    ${ye(o+2,16,i,300)}
    `,i)}function Ti({idPrefix:e,variant:a="manha",seed:o=7,accent:i="#57c785"}){const t=`${e}-r`,r=nt(a),s=a==="noite";return we(t,`
    <rect width="1600" height="900" fill="url(#${t}-sky)"/>
    <g>
      <rect x="0" y="170" width="1600" height="360" fill="url(#${t}-sky)"/>
      ${r.star?go(o,60,360):""}
      <circle cx="1260" cy="190" r="${s?34:50}" fill="${r.sun}" opacity="${s?.5:.8}"/>
      ${Fe(470,s?"#040a11":"#203b4e",o+5,{scale:1.2})}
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

    ${Be(o+5,9,680,"#050b11",i,.9)}
    <ellipse cx="820" cy="700" rx="760" ry="150" fill="${i}" opacity="0.04" filter="url(#${t}-blur)"/>
    ${ye(o+9,20,s?"#f2b544":"#d8ebf7",260)}
    `,i)}function Ri({idPrefix:e,variant:a="manha",seed:o=7,accent:i="#57c785"}){const t=`${e}-o`;return we(t,`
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

    ${Be(o+4,5,640,"#050b11",i,.7)}
    ${ye(o+7,14,i,240)}
    `,i)}function Vi(e,a,o){return`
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
      <rect x="0" y="0" width="1600" height="900" fill="url(#${e}-vig)"/>
      <path d="M0 340 L1600 340" stroke="#7fb6d9" stroke-width="3" opacity="0.12"/>
    </g>

    ${Be(a+3,7,640,"#06101a",o,1)}
    ${ye(a+8,16,"#d8ebf7",300)}
  `}function Pi(e,a,o){return`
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
      <rect x="1054" y="124" width="392" height="272" fill="url(#${e}-sky)"/>
      <circle cx="1250" cy="190" r="34" fill="#ffe0a3" opacity="0.8"/>
      ${Fe(396,"#233d50",a+4,{scale:.7})}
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

    ${Be(a+6,6,700,"#07121c",o,.85)}
    ${ye(a+9,14,"#d8ebf7",260)}
  `}function Zi(e,a,o){return`
    <rect width="1600" height="900" fill="url(#${e}-sky)"/>
    <circle cx="1280" cy="170" r="54" fill="#ffe0a3" opacity="0.8"/>
    ${Fe(430,"#294a5e",a+3,{scale:1.1})}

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

    ${Be(a+7,12,700,"#07121c",o,.9)}
    ${ye(a+2,18,"#ffe7b0",260)}
  `}function Gi({idPrefix:e,variant:a="corredor",seed:o=7,accent:i="#6ea8ff"}){const t=`${e}-e`,r=a==="sala"?Pi(t,o,i):a==="patio"?Zi(t,o,i):Vi(t,o,i);return we(t,r,i)}function Fi({idPrefix:e,variant:a="tarde",seed:o=7,accent:i="#19c2b8"}){const t=`${e}-l`;return we(t,`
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
          ${Array.from({length:4}).map((n,p)=>`
            <g transform="translate(${150+p*340} 0)">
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
    ${ye(o+6,22,i,380)}
    `,i)}function Bi({idPrefix:e,variant:a="noite",seed:o=7,accent:i="#8b7cf6"}){const t=`${e}-d`;return we(t,`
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
    ${ye(o+5,18,i,300)}
    `,i)}function Hi({idPrefix:e,variant:a="manha",seed:o=7,accent:i="#57c785"}){const t=`${e}-p`,r=nt(a);return we(t,`
    <rect width="1600" height="900" fill="url(#${t}-sky)"/>
    <circle cx="1200" cy="170" r="52" fill="${r.sun}" opacity="0.8"/>
    ${Fe(420,"#294a5e",o+4,{scale:1,opacity:.9})}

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

    ${Be(o+8,8,640,"#07121c",i,.85)}
    ${ye(o+3,24,"#ffe7b0",320)}
    `,i)}function Qi({idPrefix:e,variant:a="day",seed:o=7,accent:i="#19c2b8"}){const t=`${e}-a`;return we(t,`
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
        ${Array.from({length:26}).map((r,s)=>{const n=40+s*62,p=660+s%3*26;return`<circle cx="${n}" cy="${p}" r="${16+s%4*2}"/><path d="M${n-26} ${p+80} C${n-30} ${p+24} ${n+30} ${p+24} ${n+26} ${p+80}Z"/>`}).join("")}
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

    ${ye(o+6,30,i,380)}
    `,i)}const Ui={quarto:yo,cozinha:Ni,rua:Ti,onibus:Ri,escola:Gi,lanhouse:Fi,discord:Bi,praca:Hi,loud:Qi};function ct({kind:e="quarto",idPrefix:a="loud-scene",variant:o="manha",seed:i=7,accent:t="#19c2b8",className:r="",veil:s="bottom"}={}){const p=(Ui[e]??yo)({idPrefix:a,variant:o,seed:i,accent:t});return`<div class="loud-scene loud-scene--${St(e)} loud-scene--veil-${s} ${r}" data-scene-kind="${St(e)}">
    ${p}
    <div class="loud-scene__veil" aria-hidden="true"></div>
    <div class="loud-scene__grain" aria-hidden="true"></div>
  </div>`}function St(e){return String(e).replace(/[^a-z0-9-]/gi,"")}function Ji(e,a){const o=e.availability==="available",i=o?`#/story/${e.id}`:null,t=i?"a":"div",r=i?`href="${i}" aria-label="Explorar ${d(e.title)}"`:'aria-hidden="true"',s=e.id==="rumo-a-loud",n=s?ct({kind:e.cover.scene??"loud",idPrefix:`cover-${e.id}`,variant:e.cover.variant??"day",seed:e.cover.seed??7,accent:e.cover.accent,veil:"bottom",className:"loud-scene--card"}):sa({kind:e.cover.scene??"stadium",idPrefix:`cover-${e.id}`,variant:e.cover.variant??"night",seed:e.cover.seed??7,accent:e.cover.accent,veil:"bottom"});return`
    <article class="story-card ${o?"":"story-card--locked"} reveal" style="--delay:${120+a*80}ms">
      <${t} class="story-card__cover ${s?"story-card__cover--loud":""}" ${r}>
        ${n}
        <div class="story-card__cover-top">
          ${Jt(e)}
          <span class="story-card__index">Jornada ${String(a+1).padStart(2,"0")}</span>
        </div>
        <div class="story-card__cover-bottom">
          <span class="story-card__category">${d(e.category)}</span>
          <span class="story-card__cover-cue">${o?"Explorar história":"Em preparação"} ${v("arrowRight")}</span>
        </div>
      </${t}>

      <div class="story-card__body">
        <p class="eyebrow">${d(e.category)}</p>
        <h2>
          ${i?`<a href="${i}">${d(e.title)}</a>`:d(e.title)}
        </h2>
        <p class="story-card__tagline">${d(e.tagline??"")}</p>
        <p class="story-card__description">${d(e.description)}</p>

        <div class="story-card__meta">
          <div class="story-card__meta-item">
            <span class="story-card__meta-label">${v("target")} Objetivo</span>
            <span class="story-card__meta-value">${d(e.objective)}</span>
          </div>
          <div class="story-card__meta-item">
            <span class="story-card__meta-label">${v("clock")} Duração do desafio</span>
            <span class="story-card__meta-value">${d(e.duration)}</span>
          </div>
        </div>

        <div class="story-card__actions">
          ${o?`<a class="btn btn--primary" href="${i}">Explorar história ${v("arrowRight")}</a>`:`<span class="btn btn--disabled">${v("lock")} Em breve</span>`}
          <span class="story-card__note">${o?"Personagem em 3 etapas":"Ainda em produção"}</span>
        </div>
      </div>
    </article>`}async function Yi(){const e=await fo(),a=e.filter(i=>i.availability==="available").length,o=document.createElement("main");return o.className="screen screen--library",o.dataset.screen="library",o.innerHTML=`
    <div class="page-shell">
      ${Ee({backHref:"#/menu",backLabel:"Menu",meta:"Catálogo de histórias"})}

      <header class="page-head reveal">
        <div class="page-head__main">
          <p class="eyebrow"><span class="eyebrow__line"></span> Catálogo</p>
          <h1 tabindex="-1" data-autofocus>Histórias</h1>
          <p class="page-head__lead">
            Cada jornada tem seu próprio mundo, seus personagens e o peso de suas consequências. Escolha por onde começar.
          </p>
        </div>
        <div class="page-head__count" aria-label="${a} histórias disponíveis">
          <span class="page-head__count-number">${String(a).padStart(2,"0")}</span>
          <span class="page-head__count-label">${a===1?"disponível":"disponíveis"}</span>
        </div>
      </header>

      ${e.length?`<section class="catalog ${e.length===1?"catalog--single":""}" aria-label="Histórias disponíveis">
              ${e.map(Ji).join("")}
             </section>`:`<div class="state-panel">
              <span class="state-panel__icon">${v("stories")}</span>
              <h2>Nenhuma história no catálogo</h2>
              <p>Novas jornadas serão adicionadas em breve.</p>
              <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
            </div>`}

      <footer class="catalog-footer reveal" style="--delay:260ms">
        <span class="catalog-footer__icon">${v("spark")}</span>
        <p>O catálogo cresce com o tempo. Novas histórias ocuparão este espaço sem apagar as que já existem.</p>
        <span class="catalog-footer__line"></span>
      </footer>
    </div>
  `,{element:o,title:"Histórias",cleanup(){}}}function Ki(){const e=document.createElement("main");return e.className="screen screen--centered",e.dataset.screen="story",e.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${v("stories")}</span>
      <h2>História não encontrada</h2>
      <p>Esta jornada não existe no catálogo ou ainda não está disponível.</p>
      <a class="btn btn--primary" href="#/stories">Voltar ao catálogo</a>
    </div>`,{element:e,title:"História não encontrada",cleanup(){}}}async function Wi({params:e}){const a=await Aa(e.id);if(!a)return Ki();const o=a.availability==="available",i=a.id==="rumo-a-loud",t=i?st()?.storyId===a.id:aa()?.storyId===a.id,r=i?"#/loud":"#/journey",s=a.intro.map($=>`<p>${d($)}</p>`).join(""),n=a.ageRange?`${a.ageRange.min} a ${a.ageRange.max} anos`:"—",p=i?ct({kind:a.cover.scene??"loud",idPrefix:`hero-${a.id}`,variant:a.cover.variant??"day",seed:a.cover.seed??7,accent:a.cover.accent,veil:"bottom",className:"loud-scene--story-hero"}):sa({kind:a.cover.scene??"stadium",idPrefix:`hero-${a.id}`,variant:a.cover.variant??"night",seed:a.cover.seed??7,accent:a.cover.accent,veil:"bottom",className:"scene--story-hero"}),x=document.createElement("main");return x.className="screen screen--story",x.dataset.screen="story",x.innerHTML=`
    <section class="story-hero" aria-labelledby="story-title">
      ${p}

      <div class="page-shell story-hero__shell">
        ${Ee({backHref:"#/stories",backLabel:"Histórias",meta:a.category})}

        <div class="story-hero__content reveal">
          <div class="story-hero__badges">
            ${Jt(a)}
            <span class="story-hero__category">${d(a.category)}</span>
          </div>
          <h1 id="story-title" tabindex="-1" data-autofocus>${d(a.title)}</h1>
          <p class="story-hero__tagline">${d(a.tagline??"")}</p>
          <p class="story-hero__description">${d(a.description)}</p>

          <div class="story-hero__meta">
            <div class="story-hero__meta-item">
              <span>${v("clock")} Duração</span>
              <strong>${d(a.duration)}</strong>
            </div>
            <div class="story-hero__meta-item">
              <span>${v("user")} Idade do personagem</span>
              <strong>${d(n)}</strong>
            </div>
            <div class="story-hero__meta-item">
              <span>${v("stories")} Estrutura</span>
              <strong>${a.journey?.chapters??1} ${d(a.journey?.unitLabel??"capítulos")}</strong>
            </div>
          </div>

          <div class="story-hero__actions">
            ${o?t?`<a class="btn btn--primary btn--large" href="${r}">Continuar jornada ${v("arrowRight")}</a>
                     <a class="btn btn--quiet" href="#/create/${a.id}">Recomeçar do início</a>`:`<a class="btn btn--primary btn--large" href="#/create/${a.id}">Começar jornada ${v("arrowRight")}</a>
                     <a class="btn btn--quiet" href="#/stories">Voltar ao catálogo</a>`:`<span class="btn btn--disabled btn--large">${v("lock")} ${d(a.availabilityLabel??"Em breve")}</span>`}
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
          <p>${d(a.journey?.opening??"")}</p>
        </blockquote>

        <div class="story-context">
          <p class="eyebrow">Contexto do personagem</p>
          <p>${d(a.context??a.characterBrief??"")}</p>
        </div>
      </div>

      <aside class="story-aside reveal" style="--delay:160ms" aria-label="Detalhes da jornada">
        <div class="story-aside__block">
          <p class="eyebrow">Objetivo principal</p>
          <p class="story-aside__objective">${d(a.objective)}</p>
        </div>

        <div class="story-aside__block">
          <p class="eyebrow">O que espera por você</p>
          <dl class="detail-list">
            <div><dt>Duração do desafio</dt><dd>${d(a.duration)}</dd></div>
            <div><dt>Cenário</dt><dd>${d(a.journey?.setting??"A definir")}</dd></div>
            <div><dt>Tom da jornada</dt><dd>${d(a.journey?.tone??"A definir")}</dd></div>
            <div><dt>Disponibilidade</dt><dd>${d(a.availabilityLabel??"Indisponível")}</dd></div>
          </dl>
        </div>

        <div class="story-aside__block story-aside__block--quote">
          <p>${d(a.journey?.promise??"")}</p>
        </div>

        ${o?t?`<a class="btn btn--primary btn--wide" href="${r}">Continuar jornada ${v("arrowRight")}</a>
                 <p class="story-aside__footnote">Sua jornada está salva neste dispositivo.</p>`:`<a class="btn btn--primary btn--wide" href="#/create/${a.id}">Preparar personagem ${v("arrowRight")}</a>
                 <p class="story-aside__footnote">Nenhum caminho é definitivo até você escolher.</p>`:`<span class="btn btn--disabled btn--wide">${v("lock")} Em preparação</span>`}
      </aside>
    </section>
  `,{element:x,title:a.title,cleanup(){}}}const Xe=[{id:"azul",name:"Azul-noite",value:"#7fb6d9",deep:"#1c3c55",note:"Silencioso e constante."},{id:"dourado",name:"Dourado",value:"#c9aa79",deep:"#4a3a23",note:"Feito para os refletores."},{id:"prata",name:"Prata",value:"#b7c6d4",deep:"#333f4b",note:"Discreto, mas impossível de ignorar."},{id:"vinho",name:"Vinho",value:"#bc7c83",deep:"#482a2f",note:"Tudo o que não se diz em voz alta."}],ea=[{id:"chama",name:"Chama",icon:"flame",note:"Intensidade"},{id:"montanha",name:"Montanha",icon:"mountain",note:"Persistência"},{id:"estrela",name:"Estrela",icon:"star",note:"Ambição"},{id:"onda",name:"Onda",icon:"wave",note:"Adaptação"}];function bo(e){return Xe.find(a=>a.id===e)??Xe[0]}function vo(e){return ea.find(a=>a.id===e)??ea[0]}const Xi=/^[\p{L}][\p{L}\p{M}' -]*$/u;function xo(e,a){const o={},i=String(e.name??"").trim().replace(/\s+/g," "),t=Number(e.age),r=a?.ageRange?.min??16,s=a?.ageRange?.max??21;i?i.length<2?o.name="Use pelo menos 2 caracteres.":i.length>24?o.name="Use no máximo 24 caracteres.":Xi.test(i)||(o.name="Use apenas letras, espaços, apóstrofos e hífens."):o.name="Digite o nome do seu personagem.",e.age===""||e.age===null||e.age===void 0?o.age="Informe a idade.":Number.isInteger(t)?(t<r||t>s)&&(o.age=`Para esta história, a idade deve estar entre ${r} e ${s} anos.`):o.age="A idade deve ser um número inteiro.",(!e.originId||!a.origins.some(p=>p.id===e.originId))&&(o.origin="Escolha uma origem.");const n=(e.traitIds??[]).filter(p=>a.traits.some(x=>x.id===p));return n.length!==2&&(o.traits="Escolha exatamente 2 traços."),{valid:Object.keys(o).length===0,errors:o,normalized:{...e,name:i,age:t,traitIds:n}}}const er=[{id:"player",name:"Davi",role:"Você",age:17,accent:"#19c2b8",deep:"#0b4f4a",look:{skin:"#8a5a3b",hair:"#1c1410",shirt:"#f2b544",hoodie:"#20344a",style:"cap"},brief:"Dezessete anos, mira razoável e um sonho maior do que o quarto onde ele cabe."},{id:"caio",name:"Caio",role:"Analista e treinador",age:23,accent:"#f2b544",deep:"#6b4a12",look:{skin:"#c98d63",hair:"#241c17",shirt:"#131c2b",hoodie:"#2b3d52",style:"short"},brief:"Fala pouco e explica bem. Já viu talento demais se perder por pressa."},{id:"lucas",name:"Lucas",role:"Amigo de escola",age:17,accent:"#ff6b6b",deep:"#6d1f27",look:{skin:"#7a4a2d",hair:"#17110d",shirt:"#e4573f",hoodie:"#26384a",style:"curly"},brief:"Organiza tudo no grito e esquece metade. Não larga um amigo no meio do caminho."},{id:"mae",name:"Márcia",role:"Mãe de Davi",age:41,accent:"#f7a072",deep:"#6b3a24",look:{skin:"#8f5c3d",hair:"#2a1a13",shirt:"#b45f4c",hoodie:"#3f4b5a",style:"bun"},brief:"Trabalha cedo, volta tarde e ainda encontra tempo para perguntar do dia."},{id:"helena",name:"Helena",role:"Professora de Português",age:38,accent:"#8b7cf6",deep:"#342c72",look:{skin:"#d6a17b",hair:"#3a2418",shirt:"#6d5bd0",hoodie:"#2b2f4a",style:"bun"},brief:"Não acredita em desculpa bonita. Acredita em trabalho entregue."},{id:"bia",name:"Bia",role:"Colega de escola",age:17,accent:"#57c785",deep:"#1f5a3a",look:{skin:"#6f4329",hair:"#1d1410",shirt:"#3aa76d",hoodie:"#243a34",style:"long"},brief:"Fala o necessário, cobra o combinado e tem paciência curta para enrolação."},{id:"rafael",name:"Rafael",role:"Duelista",age:17,accent:"#ff8a3d",deep:"#71320f",look:{skin:"#b97a52",hair:"#15100d",shirt:"#ef6a33",hoodie:"#2a2f3c",style:"fade"},brief:"Confia na própria mira, gosta de decidir rápido e ainda está aprendendo a ouvir."},{id:"joao",name:"João",role:"Controlador",age:17,accent:"#6ea8ff",deep:"#1d3f78",look:{skin:"#d2a078",hair:"#2b1b12",shirt:"#3d6fbd",hoodie:"#1f2a3d",style:"short"},brief:"Estuda linha de visão como quem estuda matemática. Odeia barulho sem informação."},{id:"pedro",name:"Pedro",role:"Iniciador",age:16,accent:"#c7f464",deep:"#4a5c14",look:{skin:"#9a6541",hair:"#24170f",shirt:"#93b53c",hoodie:"#2b3324",style:"capBack"},brief:"Faz piada antes de admitir nervoso. Quando acerta uma leitura, não deixa ninguém esquecer."}];function Oe(e){return er.find(a=>a.id===e)??null}let ar=0;function Ot({name:e="",accentId:a="azul",emblemId:o="chama",className:i=""}={}){const t=bo(a),r=vo(o),s=d(e.trim()||"Seu personagem"),n=d(Ut(e)),p=`portrait-${++ar}`;return`
  <div class="portrait ${i}" style="--accent:${t.value};--accent-deep:${t.deep}" role="img" aria-label="Retrato de ${s}">
    <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${p}-bg" cx="52%" cy="30%" r="75%">
          <stop offset="0" stop-color="${t.deep}" stop-opacity="0.8"/>
          <stop offset="0.52" stop-color="#0a1420"/>
          <stop offset="1" stop-color="#03070c"/>
        </radialGradient>
        <linearGradient id="${p}-shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0b131e"/>
          <stop offset="0.55" stop-color="#070d15"/>
          <stop offset="1" stop-color="#03060a"/>
        </linearGradient>
        <linearGradient id="${p}-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${t.value}" stop-opacity="0"/>
          <stop offset="0.45" stop-color="${t.value}" stop-opacity="0.85"/>
          <stop offset="1" stop-color="${t.value}" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="${p}-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="${t.value}" stop-opacity="0.28"/>
          <stop offset="0.55" stop-color="${t.value}" stop-opacity="0.08"/>
          <stop offset="1" stop-color="${t.value}" stop-opacity="0"/>
        </radialGradient>
        <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18"/>
        </filter>
        <linearGradient id="${p}-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${t.value}" stop-opacity="0.16"/>
          <stop offset="1" stop-color="${t.value}" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <rect width="520" height="640" fill="url(#${p}-bg)"/>
      <path d="M225 0 L295 0 L350 640 L170 640Z" fill="url(#${p}-ray)" opacity="0.55"/>
      <ellipse cx="260" cy="242" rx="218" ry="230" fill="url(#${p}-halo)"/>
      <text x="260" y="360" text-anchor="middle" fill="${t.value}" opacity="0.055" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="330" font-weight="500">${n}</text>

      <g opacity="0.7" filter="url(#${p}-blur)">
        <ellipse cx="360" cy="250" rx="130" ry="190" fill="${t.value}" opacity="0.12"/>
      </g>

      <g>
        <path d="M236 276 L286 276 L294 380 L228 380Z" fill="#080e16"/>
        <path d="M68 640 C76 516 124 434 206 398 L260 374 L314 398 C396 434 444 516 452 640Z" fill="url(#${p}-shirt)"/>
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
        <path d="M84 640 C88 534 130 454 200 418" fill="none" stroke="url(#${p}-rim)" stroke-width="2.4" opacity="0.7"/>
      </g>

      <g transform="translate(354 512)">
        <circle r="37" fill="#050a11" stroke="${t.value}" stroke-opacity="0.4" stroke-width="1.4"/>
        <circle r="30" fill="none" stroke="${t.value}" stroke-opacity="0.16"/>
        <g transform="translate(-13 -13) scale(1.08)" fill="none" stroke="${t.value}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">${Io(r.icon)}</g>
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
  </div>`}let tr=0;const jt={moletom:{body:"#1b2a3a",bodyDeep:"#0c1622",trim:"#2c4359"},camisa:{body:"#e8eef2",bodyDeep:"#9aaab6",trim:"#19c2b8"},jaqueta:{body:"#24384e",bodyDeep:"#101d2b",trim:"#6f8aa3"}};function It(e,a){switch(e){case"curly":return`
        <g fill="${a}">
          <circle cx="143" cy="128" r="30"/><circle cx="177" cy="118" r="32"/>
          <circle cx="211" cy="126" r="29"/><circle cx="126" cy="158" r="21"/>
          <circle cx="228" cy="156" r="21"/><circle cx="151" cy="104" r="20"/>
          <circle cx="196" cy="102" r="22"/>
        </g>`;case"long":return`
        <path d="M128 150 C118 206 124 258 141 278 L164 258 C148 222 146 184 150 156Z" fill="${a}"/>
        <path d="M226 150 C236 206 230 258 213 278 L190 258 C206 222 208 184 204 156Z" fill="${a}"/>
        <path d="M130 154 C126 112 150 84 180 84 C210 84 234 112 230 154 Z" fill="${a}"/>`;case"bun":return`
        <circle cx="180" cy="74" r="26" fill="${a}"/>
        <path d="M130 152 C126 112 150 86 180 86 C210 86 234 112 230 152 Z" fill="${a}"/>`;case"fade":return`
        <path d="M130 148 C132 112 152 88 180 88 C208 88 228 112 230 148 C214 132 146 132 130 148Z" fill="${a}"/>
        <path d="M130 148 C136 158 142 164 148 166 L148 144 C142 144 136 146 130 148Z" fill="${a}" opacity="0.7"/>`;default:return`
        <path d="M130 152 C126 110 150 82 180 82 C210 82 234 110 230 152 C218 134 204 126 180 124 C156 126 142 134 130 152Z" fill="${a}"/>`}}function or({color:e,deep:a,backwards:o}){const i=o?`<path d="M104 134 C120 120 150 114 180 116 L180 132 C150 130 124 138 108 152Z" fill="${a}" opacity="0.95"/>`:`<path d="M180 112 C216 112 242 128 252 150 C232 156 206 152 188 142Z" fill="${a}"/>`;return`
    <g>
      ${o?i:""}
      <path d="M128 130 C126 96 150 74 182 74 C214 74 238 96 236 130 Z" fill="${e}"/>
      <path d="M128 130 C148 118 216 118 236 130 L234 140 C210 128 154 128 130 140 Z" fill="${a}" opacity="0.35"/>
      ${o?"":i}
      <circle cx="182" cy="74" r="4" fill="${a}" opacity="0.7"/>
      <path d="M164 104 L182 92 L200 104 L182 112Z" fill="${a}" opacity="0.55"/>
    </g>`}function Ka({name:e="Davi",look:a={},accent:o="#19c2b8",deep:i="#0b4f4a",clothingId:t="moletom",className:r="",caption:s=!1}={}){const n=`loud-portrait-${++tr}`,p=a.skin??"#9a6541",x=a.hair??"#1c1410",$=a.style??"cap",m=jt[t]??jt.moletom,w=d(e||"Davi"),b=$==="cap"||$==="capBack",C=$==="capBack";return`
  <div class="loud-portrait ${r}" style="--lp-accent:${o};--lp-deep:${i}" role="img" aria-label="Retrato de ${w}">
    <svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${n}-bg" cx="50%" cy="28%" r="78%">
          <stop offset="0" stop-color="${i}" stop-opacity="0.92"/>
          <stop offset="0.55" stop-color="#0a131c"/>
          <stop offset="1" stop-color="#03070b"/>
        </radialGradient>
        <linearGradient id="${n}-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${m.body}"/>
          <stop offset="1" stop-color="${m.bodyDeep}"/>
        </linearGradient>
        <linearGradient id="${n}-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${p}"/>
          <stop offset="1" stop-color="${p}" stop-opacity="0.78"/>
        </linearGradient>
        <clipPath id="${n}-clip"><rect width="360" height="440"/></clipPath>
      </defs>

      <g clip-path="url(#${n}-clip)">
        <rect width="360" height="440" fill="url(#${n}-bg)"/>
        <g stroke="${o}" stroke-opacity="0.13" stroke-width="1">
          <path d="M-20 330 L300 40"/><path d="M20 390 L340 100"/><path d="M-40 250 L250 10"/>
        </g>
        <circle cx="304" cy="86" r="96" fill="${o}" opacity="0.08"/>
        <circle cx="52" cy="360" r="120" fill="${i}" opacity="0.34"/>

        <path d="M42 440 C48 352 96 308 180 308 C264 308 312 352 318 440Z" fill="url(#${n}-body)"/>
        <path d="M146 300 L180 348 L214 300 C202 288 158 288 146 300Z" fill="${p}" opacity="0.9"/>
        <path d="M138 438 L138 366 C138 340 158 326 180 326 C202 326 222 340 222 366 L222 438Z" fill="${m.trim}" opacity="0.22"/>

        ${t==="camisa"?`<path d="M126 440 L150 338 L180 360 L210 338 L234 440Z" fill="${m.trim}" opacity="0.5"/>
               <path d="M180 360 L180 440" stroke="${i}" stroke-width="3" opacity="0.5"/>`:t==="jaqueta"?`<path d="M136 330 L180 372 L224 330" fill="none" stroke="${m.trim}" stroke-width="5"/>
                 <path d="M180 372 L180 440" stroke="${m.trim}" stroke-width="4"/>`:`<path d="M152 324 C158 352 202 352 208 324" fill="none" stroke="${m.trim}" stroke-width="6" stroke-linecap="round"/>
                 <path d="M168 346 L164 402 M192 346 L196 402" stroke="${m.trim}" stroke-width="4" stroke-linecap="round"/>`}

        <path d="M154 268 L154 312 C154 330 206 330 206 312 L206 268Z" fill="${p}"/>
        <path d="M154 284 C168 300 192 300 206 284 L206 268 L154 268Z" fill="#000" opacity="0.18"/>
        <ellipse cx="180" cy="204" rx="66" ry="82" fill="url(#${n}-skin)"/>
        <ellipse cx="116" cy="212" rx="10" ry="18" fill="${p}"/>
        <ellipse cx="244" cy="212" rx="10" ry="18" fill="${p}"/>

        ${It(b?"short":$,x)}
        ${b?or({color:o,deep:i,backwards:C}):""}

        <path d="M146 190 C156 182 170 182 178 188" fill="none" stroke="${x}" stroke-width="5" stroke-linecap="round"/>
        <path d="M182 188 C192 182 206 182 214 190" fill="none" stroke="${x}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="156" cy="210" rx="8.5" ry="10" fill="#f4efe8"/>
        <ellipse cx="204" cy="210" rx="8.5" ry="10" fill="#f4efe8"/>
        <circle cx="157" cy="212" r="4.6" fill="#1b1512"/>
        <circle cx="205" cy="212" r="4.6" fill="#1b1512"/>
        <circle cx="158.5" cy="210" r="1.5" fill="#fff" opacity="0.8"/>
        <circle cx="206.5" cy="210" r="1.5" fill="#fff" opacity="0.8"/>
        <path d="M180 216 L176 240 L184 240" fill="none" stroke="${p}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
        <path d="M166 258 C174 264 186 264 194 258" fill="none" stroke="#6b3a34" stroke-width="4" stroke-linecap="round"/>
        <path d="M146 238 C152 246 160 248 166 246" fill="none" stroke="${p}" stroke-width="2" opacity="0.35"/>
        <path d="M214 238 C208 246 200 248 194 246" fill="none" stroke="${p}" stroke-width="2" opacity="0.35"/>

        <path d="M114 440 C110 388 128 352 154 334" fill="none" stroke="${o}" stroke-width="2" opacity="0.3"/>
        <path d="M246 440 C250 388 232 352 206 334" fill="none" stroke="${o}" stroke-width="2" opacity="0.3"/>
      </g>

      ${s?`<g>
              <rect x="0" y="362" width="360" height="78" fill="#03070b" opacity="0.72"/>
              <text x="26" y="398" fill="#e9f0f6" font-family="Manrope, sans-serif" font-size="20" font-weight="700">${w}</text>
              <text x="26" y="420" fill="${o}" font-family="Manrope, sans-serif" font-size="11" letter-spacing="3">VIDA · VILA NOVA</text>
            </g>`:""}
    </svg>
  </div>`}let _e=null;function ir(){return _e||(_e=document.createElement("div"),_e.className="toast-stack",_e.setAttribute("role","status"),_e.setAttribute("aria-live","polite"),document.getElementById("overlay-root")?.append(_e),_e)}function Ge(e,{tone:a="info",duration:o=4200}={}){const i=ir(),t=document.createElement("div"),r=a==="success"?"check":a==="error"?"close":"spark";t.className=`toast toast--${a}`,t.innerHTML=`${v(r)}<span>${d(e)}</span>`,i.append(t),requestAnimationFrame(()=>t.classList.add("is-visible"));const s=window.setTimeout(()=>{t.classList.remove("is-visible"),window.setTimeout(()=>t.remove(),320)},o);t.addEventListener("click",()=>{window.clearTimeout(s),t.classList.remove("is-visible"),window.setTimeout(()=>t.remove(),320)})}function zt(e="Esta história ainda não está pronta para receber um personagem."){const a=document.createElement("main");return a.className="screen screen--centered",a.dataset.screen="create",a.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${v("lock")}</span>
      <h2>Criação indisponível</h2>
      <p>${d(e)}</p>
      <a class="btn btn--primary" href="#/stories">Voltar ao catálogo</a>
    </div>`,{element:a,title:"Criação indisponível",cleanup(){}}}async function rr({params:e}){const a=await Aa(e.id);if(!a)return zt("A história informada não foi encontrada no catálogo.");if(a.availability!=="available")return zt();if(a.id==="rumo-a-loud")return sr(a);const o=Math.round((a.ageRange.min+a.ageRange.max)/2),i={accentId:Xe[0].id,emblemId:ea[0].id},t=document.createElement("main");t.className="screen screen--create",t.dataset.screen="create",t.innerHTML=`
    <div class="page-shell">
      ${Ee({backHref:`#/story/${a.id}`,backLabel:"História",meta:`Criação de personagem · ${a.title}`})}

      <div class="create-layout">
        <aside class="identity-preview reveal" aria-label="Prévia do personagem">
          <div class="identity-preview__portrait" data-preview-portrait>
            ${Ot({name:"",accentId:i.accentId,emblemId:i.emblemId})}
          </div>
          <div class="identity-preview__caption">
            <p class="eyebrow">Prévia do personagem</p>
            <h2 data-preview-name>Seu nome</h2>
            <p class="identity-preview__meta" data-preview-meta>${o} anos · Origem a definir</p>
            <div class="identity-preview__traits" data-preview-traits>
              <span class="trait-chip trait-chip--empty">Escolha dois traços</span>
            </div>
            <p class="identity-preview__story">${d(a.title)}</p>
          </div>
        </aside>

        <div class="create-main">
          <header class="create-head reveal" style="--delay:80ms">
            <p class="eyebrow"><span class="eyebrow__line"></span> Preparação · ${d(a.title)}</p>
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
                <legend class="field__label">Origem</legend>
                <p class="field__hint">De onde vem sua relação com o futebol?</p>
                <div class="origin-grid">
                  ${a.origins.map(M=>`
                      <label class="origin-card">
                        <input type="radio" name="origin" value="${M.id}" />
                        <span class="origin-card__marker" aria-hidden="true"></span>
                        <span class="origin-card__content">
                          <span class="origin-card__name">${d(M.name)}</span>
                          <span class="origin-card__description">${d(M.description)}</span>
                          <span class="origin-card__note">${d(M.note)}</span>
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
                  ${a.traits.map(M=>`
                      <button class="trait-card" type="button" data-trait="${M.id}" aria-pressed="false">
                        <span class="trait-card__icon">${v(M.icon??"spark")}</span>
                        <span class="trait-card__name">${d(M.name)}</span>
                        <span class="trait-card__description">${d(M.description)}</span>
                        <span class="trait-card__check" aria-hidden="true">${v("check")}</span>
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
                  ${Xe.map(M=>`
                      <label class="accent-choice" title="${d(M.note)}">
                        <input type="radio" name="accent" value="${M.id}" ${M.id===i.accentId?"checked":""} />
                        <span class="accent-choice__swatch" style="--swatch:${M.value};--swatch-deep:${M.deep}"></span>
                        <span class="accent-choice__name">${d(M.name)}</span>
                      </label>`).join("")}
                </div>
              </div>

              <div class="field">
                <span class="field__label">Emblema</span>
                <div class="emblem-grid" role="radiogroup" aria-label="Emblema pessoal">
                  ${ea.map(M=>`
                      <label class="emblem-choice">
                        <input type="radio" name="emblem" value="${M.id}" ${M.id===i.emblemId?"checked":""} />
                        <span class="emblem-choice__icon">${v(M.icon)}</span>
                        <span class="emblem-choice__text">
                          <span>${d(M.name)}</span>
                          <small>${d(M.note)}</small>
                        </span>
                      </label>`).join("")}
                </div>
              </div>
            </section>

            <div class="create-actions reveal" style="--delay:320ms">
              <button class="btn btn--primary btn--large" type="submit">
                Iniciar jornada
                ${v("arrowRight")}
              </button>
              <a class="btn btn--quiet" href="#/story/${a.id}">Rever a história</a>
            </div>
            <p class="create-footnote">Personagem e ponto de partida ficam salvos neste dispositivo.</p>
          </form>
        </div>
      </div>
    </div>
  `;const r=t.querySelector("#character-form"),s=r.elements.name,n=r.elements.age,p=[...t.querySelectorAll("[data-trait]")],x=t.querySelector("[data-trait-count]"),$=t.querySelector("[data-preview-portrait]"),m=t.querySelector("[data-preview-name]"),w=t.querySelector("[data-preview-meta]"),b=t.querySelector("[data-preview-traits]"),C=t.querySelector("#form-alert"),Z=r.querySelector('[type="submit"]'),J=new Set;let Q="";function ne(){return{name:s.value,age:n.value,originId:r.querySelector('input[name="origin"]:checked')?.value??"",traitIds:[...J],accentId:r.querySelector('input[name="accent"]:checked')?.value??Xe[0].id,emblemId:r.querySelector('input[name="emblem"]:checked')?.value??ea[0].id}}function E(){const M=ne(),R=a.origins.find(S=>S.id===M.originId),T=a.traits.filter(S=>J.has(S.id)).map(S=>S.name);s.value=s.value.replace(/\s{2,}/g," "),m.textContent=M.name.trim()||"Seu nome",w.textContent=`${M.age||"—"} anos · ${R?.name??"Origem a definir"}`,b.innerHTML=T.length?T.map(S=>`<span class="trait-chip">${d(S)}</span>`).join(""):'<span class="trait-chip trait-chip--empty">Escolha dois traços</span>';const h=`${M.name}|${M.accentId}|${M.emblemId}`;h!==Q&&(Q=h,$.innerHTML=Ot({name:M.name,accentId:M.accentId,emblemId:M.emblemId})),x.textContent=`${J.size} / 2 selecionados`}function Y(){if(![...t.querySelectorAll(".field__error")].some(R=>R.textContent.trim())){C.hidden=!0,C.innerHTML="";return}C.hidden&&(C.innerHTML=`${v("spark")} <span>Revise os campos destacados antes de continuar.</span>`,C.hidden=!1)}function F(M,R=""){const T=t.querySelector(`[data-error-for="${M}"]`);T&&(T.textContent=R),t.querySelector(`[data-field="${M}"]`)?.classList.toggle("has-error",!!R),M==="name"&&s.setAttribute("aria-invalid",R?"true":"false"),M==="age"&&n.setAttribute("aria-invalid",R?"true":"false"),M==="origin"&&t.querySelectorAll('input[name="origin"]').forEach(S=>S.setAttribute("aria-invalid",R?"true":"false")),Y()}function se(M){["name","age","origin","traits"].forEach(R=>F(R,M[R]??"")),Object.keys(M).length?(C.innerHTML=`${v("spark")} <span>Revise os campos destacados antes de continuar.</span>`,C.hidden=!1):C.hidden=!0}function ae(M){if(J.has(M))J.delete(M),F("traits","");else if(J.size>=2){Ge("Você já escolheu 2 traços. Remova um para trocar.",{tone:"info",duration:2600});const R=p.find(T=>T.dataset.trait===M);R?.classList.add("is-denied"),window.setTimeout(()=>R?.classList.remove("is-denied"),360);return}else J.add(M),F("traits","");p.forEach(R=>{const T=J.has(R.dataset.trait);R.classList.toggle("is-selected",T),R.setAttribute("aria-pressed",String(T))}),E()}return s.addEventListener("input",()=>{F("name",""),E()}),n.addEventListener("input",()=>{F("age",""),E()}),n.addEventListener("blur",()=>{if(n.value==="")return;const M=Number(n.value);Number.isFinite(M)&&(n.value=String(Math.min(Math.max(Math.round(M),a.ageRange.min),a.ageRange.max)),E())}),t.querySelectorAll("[data-age-step]").forEach(M=>{M.addEventListener("click",()=>{const R=Number(M.dataset.ageStep),T=Number(n.value),h=Number.isFinite(T)?T:o,S=Math.min(Math.max(h+R,a.ageRange.min),a.ageRange.max);n.value=String(S),F("age",""),E()})}),r.querySelectorAll('input[name="origin"]').forEach(M=>{M.addEventListener("change",()=>{F("origin",""),E()})}),p.forEach(M=>{M.addEventListener("click",()=>ae(M.dataset.trait))}),r.querySelectorAll('input[name="accent"], input[name="emblem"]').forEach(M=>{M.addEventListener("change",E)}),r.addEventListener("submit",M=>{M.preventDefault();const R=ne(),{valid:T,errors:h,normalized:S}=xo(R,a);if(se(h),!T){const V=["name","age","origin","traits"].find(K=>h[K]);V==="name"?s.focus():V==="age"?n.focus():V==="origin"?r.querySelector('input[name="origin"]')?.focus():V==="traits"&&p[0]?.focus();return}const te=a.origins.find(V=>V.id===S.originId),ie=a.traits.filter(V=>S.traitIds.includes(V.id)),k=bo(S.accentId),O=vo(S.emblemId),U=new Date().toISOString();Z.disabled=!0,Z.innerHTML=`${v("refresh")} Preparando jornada…`;const{persisted:X}=Qo({storyId:a.id,storyTitle:a.title,stage:"prologue",createdAt:U,character:{name:S.name,age:S.age,originId:te.id,originName:te.name,traitIds:ie.map(V=>V.id),traitNames:ie.map(V=>V.name),accentId:k.id,accentName:k.name,accentValue:k.value,emblemId:O.id,emblemName:O.name,emblemIcon:O.icon}});X||Ge("O ponto de partida não pôde ser salvo permanentemente neste navegador.",{tone:"error",duration:6e3}),Ja(a.id,"chapter-01"),window.location.hash="#/journey"}),E(),{element:t,title:"Criação de personagem",cleanup(){}}}function sr(e){const a=e.creation??{},o=Number(a.defaultAge)||Math.round((e.ageRange.min+e.ageRange.max)/2),i=Array.isArray(a.capColors)&&a.capColors.length?a.capColors:[{id:"turquesa",name:"Turquesa",value:"#19c2b8",deep:"#0b4f4a",note:""}],t=Array.isArray(a.clothing)&&a.clothing.length?a.clothing:[{id:"moletom",name:"Moletom escuro",note:""}],r=i[0],s=t[0],p=Oe("player")?.look??{skin:"#8a5a3b",hair:"#1c1410",style:"cap"},x=a.defaultName??"Davi",$=document.createElement("main");$.className="screen screen--create screen--create-loud",$.dataset.screen="create",$.innerHTML=`
    <div class="page-shell">
      ${Ee({backHref:`#/story/${e.id}`,backLabel:"História",meta:`Criação de personagem · ${e.title}`})}

      <div class="create-layout create-layout--loud">
        <aside class="identity-preview reveal create-loud__preview" aria-label="Prévia de Davi">
          <div class="identity-preview__portrait create-loud__portrait" data-preview-portrait></div>
          <div class="identity-preview__caption">
            <p class="eyebrow">Quem vai jogar</p>
            <h2 data-preview-name>${d(x)}</h2>
            <p class="identity-preview__meta" data-preview-meta>${o} anos · Origem a definir</p>
            <div class="identity-preview__traits" data-preview-traits>
              <span class="trait-chip trait-chip--empty">Escolha dois traços</span>
            </div>
            <p class="identity-preview__story" data-preview-style>${d(`${r.name} · ${s.name}`)}</p>
          </div>
        </aside>

        <div class="create-main">
          <header class="create-head reveal" style="--delay:80ms">
            <p class="eyebrow"><span class="eyebrow__line"></span> Rumo à LOUD · Dias 01–05</p>
            <h1 tabindex="-1" data-autofocus>${d(a.heading??"Quem vai encarar essa?")}</h1>
            <p class="create-head__lead">${d(a.lead??"")}</p>
            <ul class="loud-create__notes">
              <li>${v("clock")} Cinco dias</li>
              <li>${v("target")} Duelista em formação</li>
              <li>${v("spark")} Escolhas com consequência</li>
            </ul>
          </header>

          <form class="character-form" id="loud-character-form" novalidate>
            <div class="form-alert" id="form-alert" role="alert" hidden></div>

            <section class="form-section reveal" style="--delay:140ms" aria-labelledby="identity-heading">
              <div class="form-section__head">
                <span class="form-section__index">01</span>
                <div>
                  <h2 id="identity-heading">Identidade</h2>
                  <p>${d(a.nameHint??"Davi é o protagonista desta história. Você pode manter ou ajustar o nome.")}</p>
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
                    placeholder="${d(x)}"
                    autocomplete="off"
                    spellcheck="false"
                    value="${d(x)}"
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
                <legend class="field__label">${d(a.originLabel??"De onde vem seu jogo?")}</legend>
                <p class="field__hint">${d(a.originHint??"Escolha o começo que mais parece com a sua história.")}</p>
                <div class="origin-grid">
                  ${e.origins.map(k=>`
                      <label class="origin-card">
                        <input type="radio" name="origin" value="${k.id}" />
                        <span class="origin-card__marker" aria-hidden="true"></span>
                        <span class="origin-card__content">
                          <span class="origin-card__name">${d(k.name)}</span>
                          <span class="origin-card__description">${d(k.description)}</span>
                          <span class="origin-card__note">${d(k.note)}</span>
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
                  ${e.traits.map(k=>`
                      <button class="trait-card" type="button" data-trait="${k.id}" aria-pressed="false">
                        <span class="trait-card__icon">${v(k.icon??"spark")}</span>
                        <span class="trait-card__name">${d(k.name)}</span>
                        <span class="trait-card__description">${d(k.description)}</span>
                        <span class="trait-card__check" aria-hidden="true">${v("check")}</span>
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
                <span class="field__label">${d(a.accentLabel??"Cor do boné")}</span>
                <p class="field__hint">${d(a.accentHint??"Essa cor aparece no boné de Davi durante toda a jornada.")}</p>
                <div class="accent-grid loud-cap-grid" role="radiogroup" aria-label="Cor do boné">
                  ${i.map((k,O)=>`
                      <label class="accent-choice loud-cap-choice" title="${d(k.note??"")}">
                        <input type="radio" name="cap" value="${k.id}" ${O===0?"checked":""} />
                        <span class="accent-choice__swatch" style="--swatch:${k.value};--swatch-deep:${k.deep}"></span>
                        <span class="accent-choice__name">${d(k.name)}</span>
                      </label>`).join("")}
                </div>
              </div>

              <div class="field">
                <span class="field__label">${d(a.clothingLabel??"Roupa do dia a dia")}</span>
                <p class="field__hint">${d(a.clothingHint??"A roupa aparece no retrato de Davi durante a história.")}</p>
                <div class="loud-clothing-grid" role="radiogroup" aria-label="Roupa do dia a dia">
                  ${t.map((k,O)=>`
                      <label class="loud-clothing">
                        <input type="radio" name="clothing" value="${k.id}" ${O===0?"checked":""} />
                        <span class="loud-clothing__tick" aria-hidden="true">${v("check")}</span>
                        <span class="loud-clothing__text">
                          <span class="loud-clothing__name">${d(k.name)}</span>
                          <small>${d(k.note??"")}</small>
                        </span>
                      </label>`).join("")}
                </div>
              </div>
            </section>

            <div class="create-actions reveal" style="--delay:320ms">
              <button class="btn btn--primary btn--large" type="submit">
                Entrar na jornada
                ${v("arrowRight")}
              </button>
              <a class="btn btn--quiet" href="#/story/${e.id}">Rever a história</a>
            </div>
            <p class="create-footnote">Personagem e ponto de partida ficam salvos neste dispositivo. O jogo retoma de onde você parou.</p>
          </form>
        </div>
      </div>
    </div>
  `;const m=$.querySelector("#loud-character-form"),w=m.elements.name,b=m.elements.age,C=[...$.querySelectorAll("[data-trait]")],Z=$.querySelector("[data-trait-count]"),J=$.querySelector("[data-preview-portrait]"),Q=$.querySelector("[data-preview-name]"),ne=$.querySelector("[data-preview-meta]"),E=$.querySelector("[data-preview-style]"),Y=$.querySelector("[data-preview-traits]"),F=$.querySelector("#form-alert"),se=m.querySelector('[type="submit"]'),ae=new Set;let M="";function R(){return{name:w.value,age:b.value,originId:m.querySelector('input[name="origin"]:checked')?.value??"",traitIds:[...ae],capId:m.querySelector('input[name="cap"]:checked')?.value??r.id,clothingId:m.querySelector('input[name="clothing"]:checked')?.value??s.id}}function T(){const k=R(),O=e.origins.find(oe=>oe.id===k.originId),U=i.find(oe=>oe.id===k.capId)??r,X=t.find(oe=>oe.id===k.clothingId)??s,V=e.traits.filter(oe=>ae.has(oe.id)).map(oe=>oe.name);w.value=w.value.replace(/\s{2,}/g," "),Q.textContent=k.name.trim()||"Davi",ne.textContent=`${k.age||"—"} anos · ${O?.name??"Origem a definir"}`,E.textContent=`${U.name} · ${X.name}`,Y.innerHTML=V.length?V.map(oe=>`<span class="trait-chip">${d(oe)}</span>`).join(""):'<span class="trait-chip trait-chip--empty">Escolha dois traços</span>';const K=`${k.name}|${k.capId}|${k.clothingId}`;K!==M&&(M=K,J.innerHTML=Ka({name:k.name.trim()||"Davi",look:p,accent:U.value,deep:U.deep,clothingId:X.id,caption:!1,className:"loud-portrait--create"})),Z.textContent=`${ae.size} / 2 selecionados`}function h(){if(![...$.querySelectorAll(".field__error")].some(O=>O.textContent.trim())){F.hidden=!0,F.innerHTML="";return}F.hidden&&(F.innerHTML=`${v("spark")} <span>Revise os campos destacados antes de continuar.</span>`,F.hidden=!1)}function S(k,O=""){const U=$.querySelector(`[data-error-for="${k}"]`);U&&(U.textContent=O),$.querySelector(`[data-field="${k}"]`)?.classList.toggle("has-error",!!O),k==="name"&&w.setAttribute("aria-invalid",O?"true":"false"),k==="age"&&b.setAttribute("aria-invalid",O?"true":"false"),k==="origin"&&$.querySelectorAll('input[name="origin"]').forEach(V=>V.setAttribute("aria-invalid",O?"true":"false")),h()}function te(k){["name","age","origin","traits"].forEach(O=>S(O,k[O]??"")),Object.keys(k).length?(F.innerHTML=`${v("spark")} <span>Revise os campos destacados antes de continuar.</span>`,F.hidden=!1):F.hidden=!0}function ie(k){if(ae.has(k))ae.delete(k),S("traits","");else if(ae.size>=2){Ge("Você já escolheu 2 traços. Remova um para trocar.",{tone:"info",duration:2600});const O=C.find(U=>U.dataset.trait===k);O?.classList.add("is-denied"),window.setTimeout(()=>O?.classList.remove("is-denied"),360);return}else ae.add(k),S("traits","");C.forEach(O=>{const U=ae.has(O.dataset.trait);O.classList.toggle("is-selected",U),O.setAttribute("aria-pressed",String(U))}),T()}return w.addEventListener("input",()=>{S("name",""),T()}),b.addEventListener("input",()=>{S("age",""),T()}),b.addEventListener("blur",()=>{if(b.value==="")return;const k=Number(b.value);Number.isFinite(k)&&(b.value=String(Math.min(Math.max(Math.round(k),e.ageRange.min),e.ageRange.max)),T())}),$.querySelectorAll("[data-age-step]").forEach(k=>{k.addEventListener("click",()=>{const O=Number(k.dataset.ageStep),U=Number(b.value),X=Number.isFinite(U)?U:o,V=Math.min(Math.max(X+O,e.ageRange.min),e.ageRange.max);b.value=String(V),S("age",""),T()})}),m.querySelectorAll('input[name="origin"]').forEach(k=>{k.addEventListener("change",()=>{S("origin",""),T()})}),C.forEach(k=>{k.addEventListener("click",()=>ie(k.dataset.trait))}),m.querySelectorAll('input[name="cap"], input[name="clothing"]').forEach(k=>{k.addEventListener("change",T)}),m.addEventListener("submit",k=>{k.preventDefault();const O=R(),{valid:U,errors:X,normalized:V}=xo(O,e);if(te(X),!U){const L=["name","age","origin","traits"].find(ee=>X[ee]);L==="name"?w.focus():L==="age"?b.focus():L==="origin"?m.querySelector('input[name="origin"]')?.focus():L==="traits"&&C[0]?.focus();return}const K=e.origins.find(L=>L.id===V.originId),oe=e.traits.filter(L=>V.traitIds.includes(L.id)),ce=i.find(L=>L.id===O.capId)??r,W=t.find(L=>L.id===O.clothingId)??s,z=new Date().toISOString();se.disabled=!0,se.innerHTML=`${v("refresh")} Preparando os cinco dias…`;const De={name:V.name,age:V.age,originId:K.id,originName:K.name,traitIds:oe.map(L=>L.id),traitNames:oe.map(L=>L.name),accentId:ce.id,accentName:ce.name,accentValue:ce.value,accentDeep:ce.deep,emblemId:"chama",emblemName:"Chama",emblemIcon:"flame",clothingId:W.id,clothingName:W.name},{persisted:ue}=vi({storyId:e.id,storyTitle:e.title,stage:"loud",createdAt:z,character:De});mo(De),ue||Ge("O ponto de partida não pôde ser salvo permanentemente neste navegador.",{tone:"error",duration:6e3}),window.location.hash="#/loud"}),T(),{element:$,title:"Criação de personagem · Rumo à LOUD",cleanup(){}}}const nr=["stadium","tunnel","street","home","gate","locker","field"],cr=["narration","dialogue","thought"];function lr(e,a){return Array.isArray(e)?e.every(o=>a.has(o)):!0}function Dt(e,a){return Array.isArray(e)?e.some(o=>a.has(o)):!1}function dr(e,a){return Array.isArray(e)?e.includes(a):!1}function lt(e,a={}){if(!e||typeof e!="object")return!0;const o=new Set(a.flags??[]),i=a.originId??"",t=a.traitIds??[];return!(e.flags&&!lr(e.flags,o)||e.anyFlags&&!Dt(e.anyFlags,o)||e.notFlags&&Dt(e.notFlags,o)||e.origins&&!dr(e.origins,i)||e.traits&&!e.traits.some(r=>t.includes(r)))}function Te(e,a={}){const o=String(a.name??a.first??"você"),t={first:String(a.first??o.split(/\s+/).filter(Boolean)[0]??"você"),name:o,age:String(a.age??""),origin:String(a.originName??"")};return String(e??"").replace(/\{\{(\w+)\}\}/g,(r,s)=>Object.prototype.hasOwnProperty.call(t,s)?t[s]:r)}function ur(e,a={}){return(Array.isArray(e?.lines)?e.lines:[]).filter(i=>lt(i.when,a))}function pr(e,a={}){return(Array.isArray(e?.choices)?e.choices:[]).filter(i=>lt(i.when,a))}function mr(e,a={}){return(Array.isArray(e?.echoes)?e.echoes:[]).filter(i=>lt(i.when,a))}function I(e){throw new Error(`Estrutura narrativa inválida: ${e}`)}function hr(e,a,o){(!e||typeof e!="object")&&I(`cena "${a}" tem uma linha inválida.`),cr.includes(e.type)||I(`cena "${a}" tem linha com tipo inválido: ${e.type}.`),(typeof e.text!="string"||!e.text.trim())&&I(`cena "${a}" tem uma linha sem texto.`),(e.type==="dialogue"||e.type==="thought")&&(!e.speaker||!o.has(e.speaker))&&I(`cena "${a}" fala de um personagem desconhecido: ${e.speaker??"sem speaker"}.`)}function Nt(e,a,o,i){(typeof e!="string"||!a.has(e))&&I(`${i} da cena "${o}" aponta para uma cena inexistente: ${e}.`)}function $o(e,{characterIds:a=[],title:o="conteúdo"}={}){(!e||typeof e!="object")&&I(`${o} não é um objeto.`),(typeof e.id!="string"||!e.id.trim())&&I(`${o} sem id.`),(typeof e.title!="string"||!e.title.trim())&&I(`${o} sem título.`),(!Array.isArray(e.scenes)||e.scenes.length===0)&&I(`${o} não possui cenas.`);const i=new Set(a),t=e.scenes,r=new Set,s=new Map;for(const m of t)(!m||typeof m!="object")&&I(`${o} tem uma cena inválida.`),(typeof m.id!="string"||!m.id.trim())&&I(`${o} tem uma cena sem id.`),r.has(m.id)&&I(`${o} repete a cena "${m.id}".`),r.add(m.id),s.set(m.id,m),(typeof m.title!="string"||!m.title.trim())&&I(`cena "${m.id}" sem título.`),(typeof m.location!="string"||!m.location.trim())&&I(`cena "${m.id}" sem localização.`),(typeof m.time!="string"||!m.time.trim())&&I(`cena "${m.id}" sem horário.`),(!m.background||typeof m.background!="object")&&I(`cena "${m.id}" sem cenário.`),nr.includes(m.background.kind)||I(`cena "${m.id}" usa cenário desconhecido: ${m.background.kind}.`),(!Array.isArray(m.lines)||m.lines.length===0)&&I(`cena "${m.id}" não possui texto narrativo.`),m.lines.forEach(w=>hr(w,m.id,i));for(const m of t)if(m.next!==void 0&&Nt(m.next,r,m.id,"O próximo passo"),m.choices!==void 0){(!Array.isArray(m.choices)||m.choices.length<2)&&I(`cena "${m.id}" precisa ter pelo menos duas escolhas.`);const w=new Set;for(const b of m.choices)(!b||typeof b!="object")&&I(`cena "${m.id}" tem escolha inválida.`),(typeof b.id!="string"||!b.id.trim())&&I(`cena "${m.id}" tem escolha sem id.`),w.has(b.id)&&I(`cena "${m.id}" repete a escolha "${b.id}".`),w.add(b.id),(typeof b.text!="string"||!b.text.trim())&&I(`cena "${m.id}" tem escolha sem texto.`),Nt(b.next,r,m.id,`A escolha "${b.id}"`),(!Array.isArray(b.effects)||b.effects.some(C=>typeof C!="string"))&&I(`cena "${m.id}" tem escolha "${b.id}" com efeitos inválidos.`)}(typeof e.start!="string"||!r.has(e.start))&&I(`${o} tem cena inicial inexistente: ${e.start}.`);const n=new Set,p=[e.start];for(;p.length;){const m=p.shift();if(n.has(m))continue;n.add(m);const w=s.get(m);w&&(w.next&&p.push(w.next),Array.isArray(w.choices)&&w.choices.forEach(b=>p.push(b.next)))}const x=[...r].filter(m=>!n.has(m));return x.length&&I(`${o} tem cenas inalcançáveis: ${x.join(", ")}.`),t.some(m=>!m.next&&!m.choices)||I(`${o} não possui uma cena de encerramento.`),!e.ending&&!e.final&&I(`${o} não possui um painel de encerramento.`),!0}function fr(e,{characterIds:a=[],flagIds:o=[]}={}){(!e||typeof e!="object")&&I("O arquivo de finais não é um objeto."),(!Array.isArray(e.endings)||e.endings.length<5)&&I("É necessário registrar pelo menos cinco finais.");const i=new Set(o),t=new Set,r=new Set;for(const s of e.endings){(!s||typeof s!="object")&&I("Há um final inválido."),(typeof s.id!="string"||!s.id.trim())&&I("Há um final sem id."),t.has(s.id)&&I(`O final "${s.id}" está repetido.`),t.add(s.id),(typeof s.letter!="string"||!s.letter.trim())&&I(`O final "${s.id}" não possui letra.`),r.has(s.letter)&&I(`A letra de final "${s.letter}" está repetida.`),r.add(s.letter),$o(s,{characterIds:a,title:`final ${s.letter}`}),(!s.weights||typeof s.weights!="object"||Array.isArray(s.weights))&&I(`O final "${s.id}" não possui pesos de trajetória.`);for(const[n,p]of Object.entries(s.weights))Number.isFinite(p)||I(`O final "${s.id}" tem peso inválido para "${n}".`),i.size&&!i.has(n)&&I(`O final "${s.id}" usa uma flag não registrada: "${n}".`);(!s.final||typeof s.final!="object")&&I(`O final "${s.id}" não possui painel final.`)}return e.fallback&&!t.has(e.fallback)&&I(`O final de reserva "${e.fallback}" não existe.`),!0}function gr(e,a){const o=a?.endings;if(!Array.isArray(o)||o.length===0)throw new Error("Não há finais disponíveis para resolver esta jornada.");const i=new Set(e??[]),t=a.fallback??o[0].id,r=o.map((p,x)=>{const m=Object.entries(p.weights??{}).reduce((w,[b,C])=>w+(i.has(b)?C:0),0);return{ending:p,score:m,index:x,priority:p.priority??x}}).sort((p,x)=>x.score-p.score||p.priority-x.priority||p.index-x.index),s=r[0],n=r.find(p=>p.ending.id===t)??r[0];return s.score<=0?{ending:n.ending,score:n.score,scores:r}:{ending:s.ending,score:s.score,scores:r}}const yr=Object.assign({"../data/stories/rumo-a-base/chapters/chapter-01.json":()=>he(()=>import("./chapter-01-VdlSOrZO.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-02.json":()=>he(()=>import("./chapter-02-CVpgobrO.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-03.json":()=>he(()=>import("./chapter-03-iBJUxmHM.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-04.json":()=>he(()=>import("./chapter-04-jc3OBM9-.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-05.json":()=>he(()=>import("./chapter-05-XtOwJuFv.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-06.json":()=>he(()=>import("./chapter-06-BimhpMMg.js"),[],import.meta.url)}),br=Object.assign({"../data/stories/rumo-a-base/characters.json":()=>he(()=>import("./characters-CtMd3iYx.js"),[],import.meta.url)}),vr=Object.assign({"../data/stories/rumo-a-base/endings/endings.json":()=>he(()=>import("./endings-D8cs5FPR.js"),[],import.meta.url)}),xr=Object.assign({"../data/stories/rumo-a-base/consequences.json":()=>he(()=>import("./consequences-C7XnY6Ta.js"),[],import.meta.url)}),ba=new Map;function Oa(e,a){if(!ba.has(e)){const o=a().catch(i=>{throw ba.delete(e),i});ba.set(e,o)}return ba.get(e)}function $r(e,a){return`../data/stories/${e}/chapters/${a}.json`}function wr(e){return`../data/stories/${e}/characters.json`}function kr(e){return`../data/stories/${e}/endings/endings.json`}function Lr(e){return`../data/stories/${e}/consequences.json`}async function dt(e){return Oa(`characters:${e}`,async()=>{const a=br[wr(e)];if(!a)throw new Error(`Os personagens da história "${e}" não foram encontrados.`);const i=(await a()).default;if(!i||!Array.isArray(i.characters)||i.characters.length===0)throw new Error(`Os personagens da história "${e}" estão em formato inválido.`);for(const t of i.characters)if(!t?.id||!t?.name)throw new Error(`Há um personagem sem id ou nome na história "${e}".`);return i.characters})}async function Tt(e,a){return Oa(`chapter:${e}:${a}`,async()=>{const o=yr[$r(e,a)];if(!o)return null;const t=(await o()).default,r=await dt(e);return $o(t,{characterIds:r.map(s=>s.id),title:`capítulo ${t?.number??a}`}),t})}async function _r(e){return Oa(`consequences:${e}`,async()=>{const a=xr[Lr(e)];return a?(await a()).default:null})}async function Fa(e){return Oa(`endings:${e}`,async()=>{const a=vr[kr(e)];if(!a)throw new Error(`Os finais da história "${e}" não foram encontrados.`);const i=(await a()).default,t=await dt(e),r=await _r(e),s=r?.flags?Object.keys(r.flags):[];return fr(i,{characterIds:t.map(n=>n.id),flagIds:s}),i})}let Mr=0;const Rt={short:`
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
    <path d="M196 196 C199 170 213 152 235 143 C223 158 215 178 213 201 C204 203 199 202 196 196Z" fill="#04090f"/>`};function qr(e={}){return Rt[e.hair]??Rt.short}function Cr(e={},a="#7fb6d9"){return e.accessory==="whistle"?`
      <g transform="translate(214 402)">
        <path d="M0 0 Q-28 18 -22 44" fill="none" stroke="${a}" stroke-opacity="0.4" stroke-width="2"/>
        <circle cx="-22" cy="48" r="7" fill="none" stroke="${a}" stroke-opacity="0.5" stroke-width="2"/>
      </g>`:e.accessory==="notebook"?`
      <g transform="translate(320 432) rotate(-6)">
        <rect width="46" height="62" rx="3" fill="#060d13" stroke="${a}" stroke-opacity="0.32" stroke-width="1.6"/>
        <path d="M8 12 H38 M8 22 H38 M8 32 H30" stroke="${a}" stroke-opacity="0.26" stroke-width="1.4"/>
      </g>`:e.accessory==="headphones"?`
      <g fill="none" stroke="${a}" stroke-opacity="0.45" stroke-width="3">
        <path d="M196 214 C196 160 226 132 261 132 C297 132 326 160 326 214"/>
        <rect x="186" y="204" width="18" height="34" rx="7" fill="#050b12"/>
        <rect x="318" y="204" width="18" height="34" rx="7" fill="#050b12"/>
      </g>`:e.accessory==="apron"?`
      <g>
        <path d="M218 430 L304 430 L316 560 L206 560Z" fill="#0a1116" stroke="${a}" stroke-opacity="0.18" stroke-width="1.6"/>
        <path d="M236 430 L236 402 M286 430 L286 402" stroke="${a}" stroke-opacity="0.18" stroke-width="2"/>
      </g>`:""}function Er(e){return`
    <g fill="none" stroke="${e}" stroke-opacity="0.42" stroke-width="1.8">
      <rect x="222" y="210" width="34" height="24" rx="6"/>
      <rect x="268" y="210" width="34" height="24" rx="6"/>
      <path d="M256 222 H268 M222 218 L208 214 M302 218 L316 214"/>
    </g>`}function Ar({name:e="",role:a="",accent:o="#7fb6d9",deep:i="#1c3c55",portrait:t={},className:r="",caption:s=!0}={}){const n=`cast-${++Mr}`,p=d(e||"Personagem"),x=d(Ut(e));return`
  <figure class="cast-portrait ${r}" style="--cast-accent:${o};--cast-deep:${i}">
    <div class="cast-portrait__frame" role="img" aria-label="Retrato de ${p}">
      <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="${n}-bg" cx="50%" cy="26%" r="78%">
            <stop offset="0" stop-color="${i}" stop-opacity="0.92"/>
            <stop offset="0.55" stop-color="#080f18"/>
            <stop offset="1" stop-color="#02050a"/>
          </radialGradient>
          <linearGradient id="${n}-shirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#0b131e"/>
            <stop offset="0.6" stop-color="#060c13"/>
            <stop offset="1" stop-color="#02060a"/>
          </linearGradient>
          <linearGradient id="${n}-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="${o}" stop-opacity="0"/>
            <stop offset="0.48" stop-color="${o}" stop-opacity="0.72"/>
            <stop offset="1" stop-color="${o}" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="${n}-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="${o}" stop-opacity="0.24"/>
            <stop offset="0.55" stop-color="${o}" stop-opacity="0.06"/>
            <stop offset="1" stop-color="${o}" stop-opacity="0"/>
          </radialGradient>
          <filter id="${n}-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="20"/>
          </filter>
        </defs>

        <rect width="520" height="640" fill="url(#${n}-bg)"/>
        <ellipse cx="260" cy="250" rx="220" ry="240" fill="url(#${n}-halo)"/>
        <text x="260" y="366" text-anchor="middle" fill="${o}" opacity="0.05" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="330" font-weight="500">${x}</text>
        <g opacity="0.7" filter="url(#${n}-blur)">
          <ellipse cx="360" cy="252" rx="120" ry="180" fill="${o}" opacity="0.1"/>
        </g>

        <g>
          <path d="M236 276 L286 276 L294 380 L228 380Z" fill="#080e16"/>
          <path d="M68 640 C76 516 124 434 206 398 L260 374 L314 398 C396 434 444 516 452 640Z" fill="url(#${n}-shirt)"/>
          <path d="M218 360 C238 398 282 398 302 360 L294 344 L260 334 L226 344Z" fill="#04090f"/>
          <path d="M218 360 C238 398 282 398 302 360" fill="none" stroke="${o}" stroke-opacity="0.34" stroke-width="2.2"/>
          ${Cr(t,o)}

          <path d="M259 124 C296 124 323 153 325 193 C326 219 318 242 304 259 C293 273 278 283 260 286 C242 283 227 273 216 259 C202 242 194 219 195 193 C197 153 224 124 259 124Z" fill="#0a111a"/>
          ${qr(t)}
          <path d="M324 204 C335 201 340 209 337 222 C334 235 327 241 320 238" fill="#080e16" opacity="0.9"/>
          <path d="M260 286 C280 282 297 269 307 253 C316 237 322 217 322 197 C321 229 308 259 288 275 C279 281 270 284 260 286Z" fill="#04090f" opacity="0.6"/>
          ${t.glasses?Er(o):""}
          <path d="M197 193 C198 164 214 140 239 129" fill="none" stroke="${o}" stroke-opacity="0.38" stroke-width="2.4"/>
          <path d="M199 205 C202 237 216 260 238 275" fill="none" stroke="${o}" stroke-opacity="0.24" stroke-width="1.8"/>
          <path d="M211 322 C233 340 287 340 309 322" fill="none" stroke="${o}" stroke-opacity="0.1" stroke-width="1.4"/>
          <path d="M84 640 C88 534 130 454 200 418" fill="none" stroke="url(#${n}-rim)" stroke-width="2.4" opacity="0.65"/>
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
            ${a?`<span class="cast-portrait__role">${d(a)}</span>`:""}
            <span class="cast-portrait__name">${p}</span>
          </figcaption>`:""}
  </figure>`}function ut(e,a,{speedMs:o=32,onDone:i}={}){if(!e)return{stop(){},restart(){}};const t=Array.from(a);let r=0,s=null,n=!1;e.classList.add("typewriter"),e.innerHTML='<span class="typewriter__text"></span><span class="typewriter__caret" aria-hidden="true"></span>';const p=e.querySelector(".typewriter__text");function x(){window.clearTimeout(s),s=null,p.textContent=a,n=!0,e.classList.add("is-complete"),i?.()}function $(){if(n)return;if(r>=t.length){x();return}p.textContent+=t[r];const w=t[r];r+=1;const b=".!?".includes(w)?o*6:",;:".includes(w)?o*3:o;s=window.setTimeout($,b)}function m(){if(window.clearTimeout(s),s=null,r=0,n=!1,e.classList.remove("is-complete"),p.textContent="",!o){x();return}s=window.setTimeout($,240)}return m(),{stop(){window.clearTimeout(s),s=null,n=!0},restart:m,complete:x}}const Ba=["","I","II","III","IV","V","VI"],Sr={street:"Rua",home:"Casa",gate:"Portão",locker:"Vestiário",field:"Campo",stadium:"Estádio",tunnel:"Túnel"},Or={street:"target",home:"user",gate:"lock",locker:"bookmark",field:"target",stadium:"star",tunnel:"arrowRight"};function jr(){const e=document.createElement("main");return e.className="screen screen--centered",e.dataset.screen="journey",e.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${v("bookmark")}</span>
      <h2>Nenhuma jornada preparada</h2>
      <p>Escolha uma história e crie seu personagem para começar o Capítulo I.</p>
      <a class="btn btn--primary" href="#/stories">Explorar histórias</a>
    </div>`,{element:e,title:"Jornada",cleanup(){}}}function Vt(e){const a=document.createElement("main");return a.className="screen screen--centered",a.dataset.screen="journey",a.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${v("lock")}</span>
      <h2>Não foi possível retomar</h2>
      <p>${d(e)}</p>
      <a class="btn btn--primary" href="#/stories">Ver histórias disponíveis</a>
    </div>`,{element:a,title:"Jornada indisponível",cleanup(){}}}async function Ir(){const e=aa();if(!e)return jr();const a=await Aa(e.storyId);if(!a)return Vt("A história vinculada a esta jornada não está mais no catálogo.");if(a.availability!=="available")return Vt("A história vinculada a esta jornada está temporariamente indisponível.");const o=await dt(a.id),i=Ce(),t=e.character,r=o.find(g=>g.id==="player")??{},s=new Map(o.map(g=>[g.id,{id:g.id,name:g.id==="player"?t.name:g.name,role:g.role??"",accent:g.id==="player"?t.accentValue??g.accent:g.accent,deep:g.deep??"#1c3c55",portrait:g.id==="player"?r.portrait??{}:g.portrait??{}}]));s.set("player",{...s.get("player")??{},name:t.name,role:"Você",accent:t.accentValue??"#7fb6d9",deep:"#1c3c55",portrait:r.portrait??{}});const n=document.createElement("main");n.className="screen screen--reader",n.dataset.screen="reader",n.innerHTML=`
    <div class="reader" data-reader>
      <div class="reader__backdrop" data-backdrop></div>
      <div class="reader__atmosphere" aria-hidden="true"></div>

      <header class="reader__top">
        <a class="reader__exit" href="#/menu" aria-label="Voltar ao menu">
          ${v("arrowLeft")}<span>Menu</span>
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
            Continuar ${v("arrowRight")}
          </button>
        </div>
      </section>

      <div class="reader__overlay" data-overlay hidden>
        <div class="reader__overlay-inner" data-overlay-inner></div>
      </div>
    </div>
  `;const p=n.querySelector("[data-reader]"),x=n.querySelector("[data-backdrop]"),$=n.querySelector("[data-chapter-label]"),m=n.querySelector("[data-chapter-title]"),w=n.querySelector("[data-progress-wrap]"),b=n.querySelector("[data-progress]"),C=n.querySelector("[data-scene-meta]"),Z=n.querySelector("[data-location]"),J=n.querySelector("[data-time]"),Q=n.querySelector("[data-portrait]"),ne=n.querySelector("[data-panel]"),E=n.querySelector("[data-speaker]"),Y=n.querySelector("[data-counter]"),F=n.querySelector("[data-text]"),se=n.querySelector("[data-actions]"),ae=n.querySelector("[data-hint]"),M=n.querySelector("[data-next]"),R=n.querySelector("[data-overlay]"),T=n.querySelector("[data-overlay-inner]"),h={story:a,journey:e,character:t,castById:s,container:null,chapter:null,ending:null,isEnding:!1,scene:null,sceneId:null,lines:[],lineIndex:0,mode:"loading",typewriter:null,typed:!1,busy:!1,flags:new Set};let S=fe(a.id)??Ja(a.id,"chapter-01");function te(){return S=fe(a.id)??S,h.flags=new Set(S.flags),S}function ie(){return{name:t.name,first:t.name.split(/\s+/).filter(Boolean)[0]??t.name,age:t.age,originId:t.originId,originName:t.originName,traitIds:t.traitIds??[],flags:h.flags}}function k(){if(h.isEnding&&h.ending){$.textContent=`Final ${h.ending.letter}`,m.textContent=h.ending.title;return}h.chapter&&($.textContent=`Capítulo ${Ba[h.chapter.number]??h.chapter.number}`,m.textContent=h.chapter.title)}function O(){if(!h.container)return;const g=h.container.scenes??[],_=Math.max(0,g.findIndex(le=>le.id===h.scene?.id)),P=h.lines.length?(h.lineIndex+1)/h.lines.length:1,B=h.mode==="final"?100:Math.round(Me((_+P)/Math.max(g.length,1),0,1)*100);b.style.width=`${B}%`,w.setAttribute("aria-valuenow",String(B))}function U(){if(!h.lines.length){Y.textContent="";return}Y.textContent=`${String(h.lineIndex+1).padStart(2,"0")} / ${String(h.lines.length).padStart(2,"0")}`}function X(g){const _=g.background?.kind??"field";return`
      <div class="reader-sigil">
        <span class="reader-sigil__icon">${v(Or[_]??"spark")}</span>
        <span class="reader-sigil__kind">${d(Sr[_]??"Cena")}</span>
        <span class="reader-sigil__location">${d(g.location)}</span>
      </div>`}function V(g){if(g.type==="narration")return{label:"Narração",tone:"narration",cast:null};if(g.type==="thought")return{label:t.name,tone:"thought",cast:h.castById.get("player")};const _=h.castById.get(g.speaker)??{name:g.speaker??"Alguém",role:"",accent:"#8fb6c9",deep:"#233d4a",portrait:{}};return{label:_.name,tone:"dialogue",cast:_}}function K(){const g=h.scene;if(!g||!h.lines.length){Le();return}const _=h.lines[h.lineIndex],P=Te(_.text,ie()),B=V(_);E.className=`reader__speaker reader__speaker--${B.tone}`,E.textContent=B.label,F.className=`reader__text reader__text--${B.tone}`,B.cast?Q.innerHTML=Ar({...B.cast,caption:!0,className:"cast-portrait--reader"}):Q.innerHTML=X(g),se.hidden=!0,se.innerHTML="",ae.hidden=!1,M.hidden=!1,h.mode="scene",h.typed=!1,h.typewriter?.stop(),h.typewriter=ut(F,P,{speedMs:i.reducedMotion?0:et(i.textSpeed),onDone:()=>{h.typed=!0,M.classList.add("is-ready")}}),M.classList.remove("is-ready"),U(),O(),Ga(g.id,h.lineIndex),te()}function oe(g){Z.textContent=g.location,J.textContent=g.time,C.hidden=!1,p.style.setProperty("--reader-accent",g.background?.accent??"#7fb6d9")}function ce(g){x.innerHTML=sa({kind:g.background?.kind??"field",idPrefix:`reader-${g.id}`,variant:g.background?.variant??"day",seed:g.background?.seed??7,accent:g.background?.accent??"#7fb6d9",veil:"bottom",className:"scene--reader"})}function W(g){const _=h.container?.scenes??[],P=_.find(B=>B.id===g)??_[0];P&&(h.scene=P,h.sceneId=P.id,h.lines=ur(P,ie()),h.lineIndex=Me(h.lineIndex,0,Math.max(h.lines.length-1,0)),ce(P),oe(P),K())}function z(g){h.sceneId=g,h.lineIndex=0,h.mode="scene",Ga(g,0),te(),W(g)}function De(g){h.mode="choice",se.hidden=!1,se.innerHTML=`
      <p class="reader__prompt">${v("spark")} O que você faz?</p>
      <div class="reader__choices">
        ${g.map((_,P)=>`
            <button class="reader-choice" type="button" data-choice="${d(_.id)}">
              <span class="reader-choice__index">${String(P+1).padStart(2,"0")}</span>
              <span class="reader-choice__text">${d(Te(_.text,ie()))}</span>
              <span class="reader-choice__icon">${v("arrowRight")}</span>
            </button>`).join("")}
      </div>`,ae.hidden=!0,M.hidden=!0,se.querySelectorAll("[data-choice]").forEach(_=>{_.addEventListener("click",P=>{P.stopPropagation();const B=g.find(le=>le.id===_.dataset.choice);B&&(Jo(B.id,B.effects??[]),te(),z(B.next))})})}function ue(g,_=""){T.innerHTML=g,R.hidden=!1,p.classList.add("is-overlay"),_&&p.classList.add(`is-${_}`)}function L(){R.hidden=!0,T.innerHTML="",p.classList.remove("is-overlay","is-interlude","is-final","is-loading")}function ee(g="Abrindo o próximo capítulo…"){ue(`<div class="reader-loading">
        <span class="reader-loading__ring" aria-hidden="true"></span>
        <p>${d(g)}</p>
      </div>`,"loading")}function ke(){const g=h.container,_=g.ending;if(!_)return;Yo(g.id,_.next??null),te(),h.mode="interlude";const P=mr(_,ie()),le=h.story.chapters?.find(Se=>Se.id===_.next)?.number??"";ue(`<div class="reader-interlude">
        <div class="reader-interlude__body">
          <p class="eyebrow"><span class="eyebrow__line"></span> ${d(_.eyebrow??"Fim do capítulo")}</p>
          <h2>${d(_.title??g.title)}</h2>
          <p class="reader-interlude__text">${d(Te(_.text??"",ie()))}</p>
          ${P.length?`<ul class="reader-echoes">
                  ${P.map(Se=>`<li>${v("spark")}<span>${d(Te(Se.text,ie()))}</span></li>`).join("")}
                </ul>`:""}
          ${_.nextTease?`<p class="reader-interlude__tease">${d(Te(_.nextTease,ie()))}</p>`:""}
          <div class="reader-interlude__actions">
            ${_.resolveEnding?`<button class="btn btn--primary btn--large" type="button" data-resolve>
                    Ver o resultado ${v("arrowRight")}
                  </button>`:`<button class="btn btn--primary btn--large" type="button" data-advance-chapter>
                    Continuar para o Capítulo ${d(String(le))} ${v("arrowRight")}
                  </button>`}
            <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
          </div>
        </div>
      </div>`,"interlude"),T.querySelector("[data-advance-chapter]")?.addEventListener("click",()=>Ae(_.next)),T.querySelector("[data-resolve]")?.addEventListener("click",()=>ja())}function pe(g){Xo(),te(),h.mode="final",O();const _=t.name,P=h.ending?.letter??g.letter??"?";ue(`<div class="reader-final">
        <p class="reader-final__letter" aria-hidden="true">${d(P)}</p>
        <div class="reader-final__body">
          <p class="eyebrow"><span class="eyebrow__line"></span> ${d(g.eyebrow??"Final")}</p>
          <h2>${d(g.title??"O nome na lista")}</h2>
          <p class="reader-final__text">${d(Te(g.text??"",ie()))}</p>
          <p class="reader-final__tone">${d(g.tone??"")}</p>
          <div class="reader-final__summary">
            <span>${d(_)}</span>
            <span aria-hidden="true">·</span>
            <span>${t.age} anos</span>
            <span aria-hidden="true">·</span>
            <span>${d(h.story.title)}</span>
          </div>
          <div class="reader-final__actions">
            <button class="btn btn--primary btn--large" type="button" data-replay>
              Jogar novamente ${v("refresh")}
            </button>
            <a class="btn btn--quiet" href="#/story/${d(h.story.id)}">Rever a história</a>
            <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
          </div>
        </div>
      </div>`,"final"),document.title=`Final ${P} · ${g.title??"Final"} · LIFE: YOUR STORY`,T.querySelector("[data-replay]")?.addEventListener("click",()=>Ia())}async function ca(g){const _=await Tt(a.id,g);if(!_)throw new Error(`Capítulo "${g}" não encontrado.`);fe(a.id)?.chapterId!==g&&Ko(g),te(),h.container=_,h.chapter=_,h.ending=null,h.isEnding=!1,h.sceneId=_.start,h.lineIndex=0,h.mode="scene",Ga(_.start,0),te(),k(),W(_.start)}async function me(g,_=null){const B=(await Fa(a.id)).endings.find(le=>le.id===g);if(!B)throw new Error("O final desta jornada não foi encontrado.");h.container=B,h.ending=B,h.isEnding=!0,h.mode="ending",h.sceneId=_&&B.scenes.some(le=>le.id===_)?_:B.start,h.lineIndex=fe(a.id)?.lineIndex??0,k(),W(h.sceneId)}async function la(g){const P=(await Fa(a.id)).endings.find(B=>B.id===g);if(!P)throw new Error("O final desta jornada não foi encontrado.");h.ending=P,h.container=P,h.isEnding=!0,k(),pe(P.final)}async function Ae(g){if(!(h.busy||!g)){h.busy=!0,ee(`Abrindo o Capítulo ${Ba[h.story.chapters?.find(_=>_.id===g)?.number]??""}…`);try{await ca(g),L(),document.title=`${h.chapter.title} · LIFE: YOUR STORY`}catch(_){console.error(_),ue(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível abrir o próximo capítulo.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{h.busy=!1}}}async function ja(){if(!h.busy){h.busy=!0,ee("Lendo a lista…");try{const g=await Fa(a.id),{ending:_}=gr([...h.flags],g);Wo(_.id,_.start),te(),h.container=_,h.ending=_,h.isEnding=!0,h.sceneId=_.start,h.lineIndex=0,h.mode="ending",L(),k(),W(_.start),document.title=`${_.title} · LIFE: YOUR STORY`}catch(g){console.error(g),ue(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível abrir o resultado.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{h.busy=!1}}}async function Ia(){if(!h.busy){h.busy=!0,ee("Voltando ao primeiro apito…");try{Ja(a.id,"chapter-01"),te(),h.isEnding=!1,h.ending=null,L(),await ca("chapter-01"),document.title=`${h.chapter.title} · LIFE: YOUR STORY`}catch(g){console.error(g),ue(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível reiniciar a jornada.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{h.busy=!1}}}function Le(){const g=h.scene;if(!g)return;const _=pr(g,ie());if(_.length){De(_);return}if(g.next){z(g.next);return}if(h.isEnding){pe(h.container.final);return}ke()}function Ne(){if(h.mode==="scene"){if(!h.lines.length){Le();return}if(!h.typed){h.typewriter?.complete();return}if(h.lineIndex<h.lines.length-1){h.lineIndex+=1,K();return}Le()}}async function za(){if(te(),S.endingComplete&&S.endingId){await la(S.endingId);return}if(S.endingId){await me(S.endingId,S.sceneId);return}const g=S.chapterId??"chapter-01",_=await Tt(a.id,g);if(!_)throw new Error(`Capítulo "${g}" não encontrado.`);if(h.container=_,h.chapter=_,h.isEnding=!1,k(),S.chapterComplete){h.sceneId=_.scenes[0]?.id??_.start,ke();return}const P=S.sceneId&&_.scenes.some(B=>B.id===S.sceneId)?S.sceneId:_.start;h.sceneId=P,h.lineIndex=S.lineIndex??0,W(P)}ne.addEventListener("click",g=>{g.target.closest("button, a, [data-actions]")||Ne()}),p.addEventListener("click",g=>{g.target.closest("a, button, [data-overlay], .reader__top, .reader__scene-meta, .reader__portrait")||Ne()}),M.addEventListener("click",g=>{if(g.stopPropagation(),!h.typed){h.typewriter?.complete();return}Ne()});function He(g){g.defaultPrevented||g.target?.closest?.('input, textarea, select, [contenteditable="true"], button, a')||h.mode==="scene"&&(g.key===" "||g.key==="Enter"||g.key==="ArrowRight")&&(g.preventDefault(),Ne())}window.addEventListener("keydown",He);try{await za()}catch(g){console.error(g),ue(`<div class="reader-loading reader-loading--error">
        <p>Não foi possível carregar esta parte da história.</p>
        <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
      </div>`,"loading")}const Qe=h.chapter?`Capítulo ${Ba[h.chapter.number]??h.chapter.number} · ${h.chapter.title}`:h.ending?`Final ${h.ending.letter} · ${h.ending.title}`:a.title;return{element:n,title:Qe,cleanup(){h.typewriter?.stop(),window.removeEventListener("keydown",He)}}}const ta="rumo-a-loud",wo=5;function de(e){return String(e).padStart(2,"0")}function va(e,a=0){const o=10**a,i=Math.round(Number(e)*o)/o;return`${i>0?"+":""}${i}`}function ko(e){return Math.round(Number(e)*10)/10}function zr(){const e=document.createElement("main");return e.className="screen screen--centered",e.dataset.screen="loud",e.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${v("stories")}</span>
      <h2>Nenhuma jornada em andamento</h2>
      <p>Rumo à LOUD começa com a criação de Davi. A história ocupa cinco dias e continua de onde você parou.</p>
      <div class="state-panel__actions">
        <a class="btn btn--primary" href="#/create/${ta}">Começar jornada ${v("arrowRight")}</a>
        <a class="btn btn--quiet" href="#/story/${ta}">Rever a história</a>
      </div>
    </div>`,{element:e,title:"Rumo à LOUD",cleanup(){}}}function xa(e){const a=document.createElement("main");return a.className="screen screen--centered",a.dataset.screen="loud",a.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${v("lock")}</span>
      <h2>Não foi possível abrir a jornada</h2>
      <p>${d(e)}</p>
      <div class="state-panel__actions">
        <a class="btn btn--primary" href="#/story/${ta}">Ver a história</a>
        <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
      </div>
    </div>`,{element:a,title:"Rumo à LOUD",cleanup(){}}}function Ha(e){return e.length?`<ul class="loud-chips">${e.map(a=>`<li class="loud-chip loud-chip--${a.tone}"><span>${d(a.label)}</span><strong>${d(a.value)}</strong></li>`).join("")}</ul>`:""}function Pt(e,a){const o=[];for(const s of na){const n=Number(a.stats?.[s]??0)-Number(e.stats?.[s]??0);Math.abs(n)>1e-4&&o.push({label:La[s],value:va(n,1),tone:n>0?"good":"bad"})}for(const s of Object.keys(_a)){const n=Number(a.relationships?.[s]??0)-Number(e.relationships?.[s]??0);n&&o.push({label:_a[s],value:va(n),tone:n>0?"good":"bad"})}const i=Number(a.energy??0)-Number(e.energy??0);i&&o.push({label:"Energia",value:va(i),tone:i>0?"good":"bad"});const t=Number(a.money??0)-Number(e.money??0);t&&o.push({label:"Dinheiro",value:va(t),tone:t>0?"good":"bad"});const r=Number(a.clock??0)-Number(e.clock??0);return r>0&&o.push({label:"Tempo",value:`+${r} min`,tone:"neutral"}),a.role!==e.role&&a.role&&o.push({label:"Função",value:je[a.role],tone:"good"}),o}function Zt(e,{compact:a=!1}={}){return`<div class="loud-bars ${a?"loud-bars--compact":""}">${na.map(o=>{const i=Me(Number(e?.[o]??0),0,100);return`<div class="loud-bar">
      <div class="loud-bar__top"><span>${La[o]}</span><strong>${ko(i)}</strong></div>
      <div class="loud-bar__track"><span style="width:${Math.max(2,i)}%"></span></div>
    </div>`}).join("")}</div>`}function Dr(e){return`<div class="loud-bars loud-bars--compact">${Object.keys(_a).map(a=>{const o=Me(Number(e?.[a]??0),0,100);return`<div class="loud-bar loud-bar--relation">
        <div class="loud-bar__top"><span>${_a[a]}</span><strong>${Math.round(o)}</strong></div>
        <div class="loud-bar__track"><span style="width:${Math.max(2,o)}%"></span></div>
      </div>`}).join("")}</div>`}function Gt(e,a,o){return Array.from({length:a},(i,t)=>`<span class="loud-score__dot ${t<e?`is-filled is-${o}`:""}" aria-hidden="true"></span>`).join("")}function Qa(e,a){const o=Number(a.target)||wo,i=Number(e.us)||0,t=Number(e.them)||0;return`<div class="loud-score">
    <div class="loud-score__side loud-score__side--us">
      <span class="loud-score__name">Vila Nova</span>
      <strong class="loud-score__number">${i}</strong>
      <div class="loud-score__dots">${Gt(i,o,"us")}</div>
    </div>
    <div class="loud-score__middle">
      <span class="loud-score__x">×</span>
      <span class="loud-score__target">Primeiro a ${o}</span>
    </div>
    <div class="loud-score__side loud-score__side--them">
      <span class="loud-score__name">Adversário</span>
      <strong class="loud-score__number">${t}</strong>
      <div class="loud-score__dots">${Gt(t,o,"them")}</div>
    </div>
  </div>`}function Ua(e,{emptyLabel:a="Nenhum round registrado ainda."}={}){return e.length?`<ol class="loud-log">${e.map(o=>`<li class="loud-log__item ${o.won?"is-win":"is-loss"} ${o.kind==="key"?"is-key":""}">
        <span class="loud-log__round">R${de(o.round)}</span>
        <p>${d(o.text)}</p>
        <span class="loud-log__score">${o.us}–${o.them}</span>
      </li>`).join("")}</ol>`:`<p class="loud-log__empty">${d(a)}</p>`}async function Nr(){const e=st();let a=uo();if(!a&&!e)return zr();if(a||(a=mo(e.character)),!a)return xa("O ponto de partida salvo não pôde ser lido neste navegador.");const o=await Aa(ta);if(!o)return xa("A história vinculada a esta jornada não está mais no catálogo.");const i=Ce(),t=document.createElement("main");t.className="screen screen--loud",t.dataset.screen="loud",t.innerHTML=`
    <div class="loud" data-loud>
      <div class="loud__backdrop" data-backdrop></div>
      <div class="loud__atmosphere" aria-hidden="true"></div>
      <div class="loud__grain" aria-hidden="true"></div>

      <div class="loud__shell">
        <header class="loud__top">
          <a class="loud__exit" href="#/menu" aria-label="Voltar ao menu">
            ${v("arrowLeft")}<span>Menu</span>
          </a>
          <div class="loud__heading">
            <span class="loud__day-label" data-day-label></span>
            <span class="loud__day-title" data-day-title></span>
          </div>
          <button class="loud__stats-toggle" type="button" data-stats-toggle aria-expanded="false" aria-controls="loud-stats">
            ${v("user")}<span>Status</span>
          </button>
        </header>

        <section class="loud__hud" aria-label="Estado de Davi no dia">
          <div class="loud-hud loud-hud--time">
            <span class="loud-hud__label">${v("clock")} Horário</span>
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

        <div class="loud__stage">
          <aside class="loud__portrait" data-portrait aria-live="off"></aside>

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
                Continuar ${v("arrowRight")}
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
              ${v("close")}
            </button>
          </header>
          <div class="loud-stats__body" data-stats-body></div>
        </aside>
      </div>

      <div class="loud__overlay" data-overlay hidden role="dialog" aria-modal="true" aria-label="Cena da jornada">
        <div class="loud__overlay-inner" data-overlay-inner></div>
      </div>
    </div>
  `;const r=t.querySelector("[data-loud]"),s=t.querySelector(".loud__shell"),n=t.querySelector("[data-backdrop]"),p=t.querySelector("[data-day-label]"),x=t.querySelector("[data-day-title]"),$=t.querySelector("[data-clock]"),m=t.querySelector("[data-period]"),w=t.querySelector("[data-energy-fill]"),b=t.querySelector("[data-energy-value]"),C=t.querySelector("[data-energy-label]"),Z=t.querySelector("[data-money]"),J=t.querySelector("[data-role]"),Q=t.querySelector("[data-cap-swatch]"),ne=t.querySelector("[data-clothing]"),E=t.querySelector("[data-progress-wrap]"),Y=t.querySelector("[data-progress]"),F=t.querySelector("[data-progress-label]"),se=t.querySelector("[data-progress-percent]"),ae=t.querySelector("[data-portrait]"),M=t.querySelector("[data-panel]"),R=t.querySelector("[data-location]"),T=t.querySelector("[data-time]"),h=t.querySelector("[data-counter]"),S=t.querySelector("[data-scene-title]"),te=t.querySelector("[data-speaker]"),ie=t.querySelector("[data-text]"),k=t.querySelector("[data-feedback]"),O=t.querySelector("[data-actions]"),U=t.querySelector("[data-hint]"),X=t.querySelector("[data-next]"),V=t.querySelector("[data-stats-toggle]"),K=t.querySelector("[data-stats]"),oe=t.querySelector("[data-stats-body]"),ce=t.querySelector("[data-overlay]"),W=t.querySelector("[data-overlay-inner]"),z=a.character,De=o.creation?.capColors?.find(c=>c.id===z.accentId)??null,ue=o.creation?.clothing?.find(c=>c.id===z.clothingId)??null,L={scene:null,lines:[],lineIndex:0,mode:"boot",typed:!1,busy:!1,typewriter:null};let ee=null,ke=null;function pe(){return Je(a.dayId)??Je(`day-${de(a.day)}`)??null}function ca(){return Oe("player")?.look??{}}function me(){const c=po(a);c?.state&&(a=c.state),la(),Ae()}function la(){const c=pe();p.textContent=c?`Dia ${de(c.number)}`:"Dia —",x.textContent=c?.title??"",$.textContent=ma(a.clock),m.textContent=ii(a.clock),w.style.width=`${Me(a.energy,0,100)}%`,b.textContent=String(Math.round(a.energy)),C.setAttribute("aria-label",`Energia: ${Math.round(a.energy)} de 100`),w.parentElement?.classList.toggle("is-low",a.energy<=28),Z.textContent=String(a.money),J.textContent=a.role?je[a.role]:"Sem função",Q.style.setProperty("--cap",z.accentValue??"#19c2b8"),ne.textContent=ue?.name??z.clothingName??"Moletom escuro"}function Ae(){const c=pe();if(a.finished){Y.style.width="100%",E.setAttribute("aria-valuenow","100"),F.textContent=`Dia ${de(c?.number??5)} · ${d(c?.title??"Fim da versão")}`,se.textContent="100%";return}if(!c||!L.scene){Y.style.width="0%",E.setAttribute("aria-valuenow","0");return}const y=c.scenes,q=Math.max(0,y.findIndex(re=>re.id===L.scene.id)),H=L.lines.length?Me((L.lineIndex+1)/L.lines.length,0,1):1,D=(q+H)/Math.max(y.length,1),be=L.mode==="final"?1:(c.number-1+D)/Ma.length,xe=Math.round(Me(be,0,1)*100);Y.style.width=`${xe}%`,E.setAttribute("aria-valuenow",String(xe)),F.textContent=`Dia ${de(c.number)} · ${d(c.title)}`,se.textContent=`${xe}%`}function ja(c,y){S.textContent=y.title??c.title,document.title=`Dia ${de(c.number)} · ${y.title??c.title} · LIFE: YOUR STORY`}function Ia(c){const y=c.background??{},q=y.accent??z.accentValue??"#19c2b8";r.style.setProperty("--loud-accent",q),n.innerHTML=ct({kind:y.kind??"quarto",variant:y.variant??"manha",seed:y.seed??(c.at??0)%97+3,accent:q,idPrefix:`loud-${c.id}`,veil:"bottom",className:"loud-scene--reader"})}function Le(c,{name:y,accent:q,deep:H,clothingId:D}={}){return Ka({name:y,look:c?.look??{},accent:q,deep:H,clothingId:D,caption:!0,className:"loud-portrait--stage"})}function Ne(c){if(!c||c.type==="narration"||c.type==="thought"){ae.innerHTML=Le(Oe("player"),{name:z.name,accent:z.accentValue??"#19c2b8",deep:z.accentDeep??"#0b4f4a",clothingId:z.clothingId});return}if(c.speaker==="player"||!c.speaker){ae.innerHTML=Le(Oe("player"),{name:z.name,accent:z.accentValue??"#19c2b8",deep:z.accentDeep??"#0b4f4a",clothingId:z.clothingId});return}const y=Oe(c.speaker);if(!y){ae.innerHTML=Le(Oe("player"),{name:z.name,accent:z.accentValue??"#19c2b8",deep:z.accentDeep??"#0b4f4a",clothingId:z.clothingId});return}ae.innerHTML=Le(y,{name:y.name,accent:y.accent,deep:y.deep,clothingId:y.id==="player"?z.clothingId:"moletom"})}function za(c){if(c.type==="narration")return{label:"Narração",role:"",type:"narration"};if(c.type==="thought")return{label:z.name,role:"Você",type:"thought"};if(c.speaker==="player")return{label:z.name,role:"Você",type:c.type};const y=Oe(c.speaker);return{label:y?.name??c.speaker??"Alguém",role:y?.role??(c.type==="message"?"mensagem":""),type:c.type}}function He(){if(!L.scene)return;if(!L.lines.length){Va();return}const y=L.lines[L.lineIndex],q=za(y);te.className=`loud__speaker loud__speaker--${q.type}`,te.innerHTML=`<span>${d(q.label)}</span>${q.role?`<small>${d(q.role)}</small>`:""}`,ie.className=`loud__text loud__text--${q.type}`,Ne(y),k.hidden=!0,k.innerHTML="",O.hidden=!0,O.innerHTML="",U.hidden=!1,X.hidden=!1,X.classList.remove("is-ready"),L.mode="scene",L.typed=!1,h.textContent=`${de(L.lineIndex+1)} / ${de(L.lines.length)}`,L.typewriter?.stop(),L.typewriter=ut(ie,y.text,{speedMs:i.reducedMotion?0:et(i.textSpeed),onDone:()=>{L.typed=!0,X.classList.add("is-ready")}}),Ae()}function Qe(c,{resetLine:y=!0}={}){const q=ot(c.at??c.time);a={...a,sceneId:c.id,lineIndex:y?0:a.lineIndex,location:c.location??a.location,clock:q===null?a.clock:Math.max(a.clock,q),visited:a.visited.includes(c.id)?a.visited:[...a.visited,c.id]},L.scene=c,L.lines=si(c,a),L.lineIndex=y?0:Me(Number(a.lineIndex)||0,0,Math.max(L.lines.length-1,0)),a={...a,lineIndex:L.lineIndex},me()}function g(c){const y=pe();R.textContent=c.location??"",T.textContent=ma(a.clock),S.textContent=c.title??y?.title??"",Ia(c),ja(y,c),Ae(),He()}function _(c){const y=pe(),q=ha(y,c);if(!q){da();return}Qe(q,{resetLine:!0}),g(q)}function P(c){L.mode="choice",O.hidden=!1,O.innerHTML=`
      <p class="loud__prompt">${v("spark")} O que você faz?</p>
      <div class="loud__choice-list">
        ${c.map((q,H)=>`
            <button class="loud-choice" type="button" data-choice="${d(q.id)}">
              <span class="loud-choice__index">${de(H+1)}</span>
              <span class="loud-choice__text">${d(q.text)}</span>
              <span class="loud-choice__arrow">${v("arrowRight")}</span>
            </button>`).join("")}
      </div>`,U.hidden=!0,X.hidden=!0,O.querySelectorAll("[data-choice]").forEach(q=>{q.addEventListener("click",H=>{H.stopPropagation();const D=c.find(be=>be.id===q.dataset.choice);D&&B(D)})});const y=O.querySelector("[data-choice]");y&&(window.clearTimeout(ee),ee=window.setTimeout(()=>y.focus({preventScroll:!0}),60))}function B(c){if(L.busy)return;L.busy=!0;const y=a,q=ci(a,c,L.scene?.id??a.sceneId);a={...q.state,sceneId:c.next,lineIndex:0},me();const H=Pt(y,a);L.mode="feedback",O.hidden=!0,O.innerHTML="",U.hidden=!0,X.hidden=!0,k.hidden=!1,k.innerHTML=`
      <div class="loud-feedback">
        <p class="loud-feedback__eyebrow">${v("check")} Consequência</p>
        <p class="loud-feedback__text">${d(q.feedback||"A escolha foi feita. O dia continua.")}</p>
        ${Ha(H)}
        <button class="loud-feedback__continue" type="button" data-feedback-continue>
          Continuar ${v("arrowRight")}
        </button>
      </div>`;const D=k.querySelector("[data-feedback-continue]");D?.addEventListener("click",be=>{be.stopPropagation(),L.busy=!1,_(c.next)}),window.clearTimeout(ee),ee=window.setTimeout(()=>D?.focus({preventScroll:!0}),60)}function le(c,y=""){W.innerHTML=c,ce.hidden=!1,ce.className=`loud__overlay loud__overlay--${y||"default"}`,s.inert=!0,requestAnimationFrame(()=>ce.classList.add("is-open"))}function Da(){ce.classList.remove("is-open"),ce.hidden=!0,W.innerHTML="",s.inert=!1,L.scene&&S.focus({preventScroll:!0})}function pt(c){const y=c.match;y&&((!a.match||a.match.id!==y.id)&&(a={...a,match:mi(y)},me()),L.mode="match",a.match.status==="complete"?Ta(c):Na(c))}function Se(c){return`<header class="loud-match__head">
      <div>
        <p class="loud-match__eyebrow">Partida em andamento</p>
        <h2>${d(c.title??"Scrim")}</h2>
      </div>
      <div class="loud-match__tags">
        <span>${d(c.map??"Mapa")}</span>
        <span>${d(c.side??"Lado")}</span>
        <span>${d(c.agent??"Agente")}</span>
      </div>
    </header>`}function Na(c){const y=c.match,q=a.match,H=Number(y.target)||wo,D=y.rounds?.[q.roundIndex];if(!D){q.status!=="complete"&&(a={...a,match:{...q,status:"complete",result:q.us>q.them?"win":"loss"}},me()),Ta(c);return}const be=Math.min(q.roundIndex+1,y.rounds.length);le(`<div class="loud-match">
        ${Se(y)}
        ${Qa(q,y)}
        ${q.roundIndex===0&&!q.log.length&&y.intro?`<p class="loud-match__intro">${d(y.intro)}</p>`:""}
        <div class="loud-match__body">
          <section class="loud-match__decision">
            <p class="loud-match__count">Decisão ${be} de ${y.rounds.length}</p>
            <h3>${d(D.context??"O round está em aberto.")}</h3>
            <div class="loud-match__options">
              ${D.choices.map(re=>{const $e=re.stat&&La[re.stat]?`${La[re.stat]} ${ko(a.stats?.[re.stat]??0)}`:"Leitura";return`<button class="loud-match__choice" type="button" data-match-choice="${d(re.id)}">
                    <span class="loud-match__choice-stat">${d($e)}</span>
                    <span class="loud-match__choice-text">${d(re.text)}</span>
                    ${re.risk?`<span class="loud-match__risk loud-match__risk--${d(re.risk)}">Risco ${d(re.risk)}</span>`:""}
                  </button>`}).join("")}
            </div>
          </section>
          <aside class="loud-match__log">
            <div class="loud-match__log-head">
              <h3>Últimos rounds</h3>
              <span>${q.us}–${q.them}</span>
            </div>
            ${Ua(q.log.slice(-5))}
          </aside>
        </div>
        <p class="loud-match__foot">A partida termina quando um dos times chega a ${H} rounds. Cada decisão muda o placar — e o que Davi aprende.</p>
      </div>`,"match"),W.querySelectorAll("[data-match-choice]").forEach(re=>{re.addEventListener("click",$e=>{$e.stopPropagation();const Ue=D.choices.find(pa=>pa.id===re.dataset.matchChoice);Ue&&Lo(c,Ue)})});const xe=W.querySelector("[data-match-choice]");xe&&(window.clearTimeout(ee),ee=window.setTimeout(()=>xe.focus({preventScroll:!0}),80))}function mt(c,y){if(!y)return;const q=`match:${c.match.id}:${y}`;a.flags.includes(q)||(a={...a,flags:[...a.flags,q]})}function Lo(c,y){if(L.busy)return;L.busy=!0;const q=a,H=a.match.log.length,D=yi(a,c.match,a.match,y);a={...D.state,match:D.progress},D.matchOver&&mt(c,D.progress.result),me();const be=a.match.log.slice(H),xe=be.length?be:a.match.log.slice(-1),re=D.outcome,$e=D.matchOver,Ue=re?.won===!0,pa=Pt(q,a),Ao=a.match.result==="win"?"Vitória":a.match.result==="loss"?"Derrota":"";le(`<div class="loud-match loud-match--outcome ${$e?"is-complete":""}">
        ${Se(c.match)}
        ${Qa(a.match,c.match)}
        <div class="loud-match__outcome ${Ue?"is-win":"is-loss"}">
          <span class="loud-match__outcome-tag">${$e?"Fim da partida":Ue?"Round vencido":"Round perdido"}</span>
          <h3>${d(re?.text??($e?a.match.result==="win"?"A equipe fechou a partida.":"A equipe perdeu a partida.":"O round terminou."))}</h3>
          <p>${d(y.text)}</p>
        </div>
        ${xe.length?`<div class="loud-match__rounds"><h3>O que mudou no placar</h3>${Ua(xe)}</div>`:""}
        ${pa.length?`<div class="loud-match__gains"><h3>O que ficou com Davi</h3>${Ha(pa)}</div>`:""}
        ${$e?`<div class="loud-match__result">
                <strong class="loud-match__result-word is-${a.match.result}">${d(Ao)}</strong>
                <p>${a.match.result==="win"?"A equipe venceu. Caio anota o placar, mas olha para as decisões.":"A equipe perdeu. O placar fica, a conversa continua."}</p>
              </div>`:""}
        <div class="loud-match__actions">
          ${$e?`<button class="loud-btn loud-btn--primary" type="button" data-match-continue>Continuar ${v("arrowRight")}</button>`:`<button class="loud-btn loud-btn--primary" type="button" data-match-next>Próximo round ${v("arrowRight")}</button>`}
        </div>
      </div>`,"match"),W.querySelector("[data-match-next]")?.addEventListener("click",Za=>{Za.stopPropagation(),L.busy=!1,Na(c)}),W.querySelector("[data-match-continue]")?.addEventListener("click",Za=>{Za.stopPropagation(),L.busy=!1,ht(c)})}function Ta(c){const y=c.match,q=a.match,H=q.result??(q.us>q.them?"win":"loss");mt(c,H),me(),L.mode="match",le(`<div class="loud-match loud-match--result is-${H}">
        ${Se(y)}
        ${Qa(q,y)}
        <div class="loud-match__result">
          <span class="loud-match__outcome-tag">Fim da partida</span>
          <strong class="loud-match__result-word is-${H}">${H==="win"?"Vitória":"Derrota"}</strong>
          <p>${H==="win"?"A equipe fechou a partida. O placar entra no caderno; as decisões também.":"A equipe não fechou a partida. O placar entra no caderno; as decisões também."}</p>
        </div>
        ${Ua(q.log.slice(-6))}
        <div class="loud-match__actions">
          <button class="loud-btn loud-btn--primary" type="button" data-match-continue>Continuar ${v("arrowRight")}</button>
        </div>
      </div>`,"match"),W.querySelector("[data-match-continue]")?.addEventListener("click",D=>{D.stopPropagation(),ht(c)})}function ht(c){const y=c.match?.next;a={...a,match:null},me(),Da(),L.busy=!1,y?_(y):da()}function _o(){const c=[{label:"Energia",value:String(Math.round(a.energy)),tone:a.energy<=28?"bad":"good"},{label:"Dinheiro",value:`R$ ${a.money}`,tone:"neutral"},{label:"Reputação",value:String(a.reputation),tone:a.reputation>=20?"good":"neutral"},{label:"Função",value:a.role?je[a.role]:"Sem função",tone:"neutral"}];return Ha(c)}function ft(c){return(c.ending?.notes??[]).filter(y=>it(y.when,a))}function da(){const c=pe();if(!c)return;if(c.ending?.final){ua(c);return}a=kt(a,c),me(),L.mode="ending";const y=li(c),q=y?Je(y):null,H=ft(c);le(`<div class="loud-ending">
        <div class="loud-ending__head">
          <p class="loud-ending__eyebrow">${d(c.ending?.eyebrow??`Fim do dia ${de(c.number)}`)}</p>
          <h2 tabindex="-1">${d(c.ending?.title??c.title)}</h2>
          <p class="loud-ending__text">${d(c.ending?.text??"")}</p>
        </div>
        <div class="loud-ending__grid">
          <section class="loud-ending__notes">
            <h3>O que ficou deste dia</h3>
            ${H.length?`<ul>${H.map(D=>`<li>${v("spark")}<span>${d(D.text)}</span></li>`).join("")}</ul>`:'<p class="loud-ending__empty">O dia termina sem uma resposta clara. Amanhã continua.</p>'}
          </section>
          <aside class="loud-ending__state">
            <h3>Como Davi termina o dia</h3>
            ${_o()}
            ${Zt(a.stats,{compact:!0})}
          </aside>
        </div>
        <div class="loud-ending__actions">
          ${q?`<button class="loud-btn loud-btn--primary" type="button" data-next-day>
                  Continuar para o Dia ${de(q.number)} ${v("arrowRight")}
                </button>`:`<button class="loud-btn loud-btn--primary" type="button" data-next-day>
                  Ver o encerramento ${v("arrowRight")}
                </button>`}
          <a class="loud-btn loud-btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
      </div>`,"ending"),W.querySelector("[data-next-day]")?.addEventListener("click",D=>{D.stopPropagation(),Mo(q)}),window.clearTimeout(ee),ee=window.setTimeout(()=>W.querySelector(".loud-ending h2")?.focus?.({preventScroll:!0}),80)}function Mo(c){if(!c){ua(Je("day-05"));return}a=Lt(a,c);const y=ha(c,c.start);if(!y){ua(c);return}Qe(y,{resetLine:!0}),Da(),L.busy=!1,g(y)}function ua(c){if(!c)return;a=kt(a,c),a={...a,finished:!0,match:null},me(),L.mode="final",Ae();const y=ft(c),q=o.title;le(`<div class="loud-final">
        <div class="loud-final__signal" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <p class="loud-final__eyebrow">Dia ${de(c.number)} · fim da versão atual</p>
        <h2 class="loud-final__heading" tabindex="-1">MAIS HISTÓRIA<br />A SER ADICIONADA</h2>
        <p class="loud-final__message">Aguarde a atualização.</p>
        <p class="loud-final__note">${d(c.ending?.final?.note??"")}</p>

        <div class="loud-final__snapshot">
          <div><span>Personagem</span><strong>${d(z.name)}</strong></div>
          <div><span>Função</span><strong>${d(a.role?je[a.role]:"Sem função")}</strong></div>
          <div><span>História</span><strong>${d(q)}</strong></div>
          <div><span>Dias vividos</span><strong>${a.daysComplete.length} de ${Ma.length}</strong></div>
        </div>

        ${y.length?`<ul class="loud-final__notes">${y.map(H=>`<li>${v("spark")}<span>${d(H.text)}</span></li>`).join("")}</ul>`:""}

        <div class="loud-final__actions">
          <button class="loud-btn loud-btn--primary" type="button" data-final-stats>Ver trajetória ${v("arrowRight")}</button>
          <a class="loud-btn loud-btn--quiet" href="#/story/${ta}">Rever a história</a>
          <a class="loud-btn loud-btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
        <p class="loud-final__footnote">Nenhum dia 06 está disponível nesta versão.</p>
      </div>`,"final"),W.querySelector("[data-final-stats]")?.addEventListener("click",H=>{H.stopPropagation(),gt()}),document.title="Fim da versão atual · Rumo à LOUD · LIFE: YOUR STORY",window.clearTimeout(ee),ee=window.setTimeout(()=>W.querySelector(".loud-final__heading")?.focus({preventScroll:!0}),80)}function qo(){const c=pe(),y=[...a.history??[]].slice(-6).reverse(),q=z.accentValue??"#19c2b8",H=z.accentDeep??"#0b4f4a";oe.innerHTML=`
      <div class="loud-stats__identity">
        ${Ka({name:z.name,look:ca(),accent:q,deep:H,clothingId:z.clothingId,caption:!1,className:"loud-portrait--stats"})}
        <div class="loud-stats__identity-info">
          <strong>${d(z.name)}</strong>
          <span>${z.age} anos · ${d(z.originName||"Origem não definida")}</span>
          <span>${d(De?.name??z.accentName??"Boné")} · ${d(ue?.name??z.clothingName??"Moletom")}</span>
          ${z.traitNames?.length?`<div class="loud-stats__traits">${z.traitNames.map(D=>`<span>${d(D)}</span>`).join("")}</div>`:""}
        </div>
      </div>

      <div class="loud-stats__meta">
        <div><span>Dia</span><strong>${c?`${de(c.number)} · ${d(c.title)}`:"—"}</strong></div>
        <div><span>Horário</span><strong>${ma(a.clock)}</strong></div>
        <div><span>Energia</span><strong>${Math.round(a.energy)} / 100</strong></div>
        <div><span>Dinheiro</span><strong>R$ ${a.money}</strong></div>
        <div><span>Reputação</span><strong>${a.reputation}</strong></div>
        <div><span>Função</span><strong>${d(a.role?je[a.role]:"Sem função")}</strong></div>
      </div>

      <section class="loud-stats__section">
        <h3>Atributos</h3>
        ${Zt(a.stats)}
      </section>

      <section class="loud-stats__section">
        <h3>Relações</h3>
        ${Dr(a.relationships)}
      </section>

      <section class="loud-stats__section">
        <h3>Escolhas recentes</h3>
        ${y.length?`<ol class="loud-stats__history">${y.map(D=>`<li><span>Dia ${de(D.day)} · ${ma(D.at)}</span><p>${d(D.text)}</p></li>`).join("")}</ol>`:'<p class="loud-stats__empty">A primeira escolha ainda está por vir.</p>'}
      </section>
    `}function gt(){qo(),ke=document.activeElement,K.hidden=!1,V.setAttribute("aria-expanded","true"),s.inert=!0,requestAnimationFrame(()=>K.classList.add("is-open"));const c=K.querySelector(".loud-stats__close");window.clearTimeout(ee),ee=window.setTimeout(()=>c?.focus({preventScroll:!0}),60)}function Ra(){K.classList.remove("is-open"),K.hidden=!0,V.setAttribute("aria-expanded","false"),ce.hidden&&(s.inert=!1);const c=ke instanceof HTMLElement&&ke.isConnected?ke:V;ke=null,c.focus({preventScroll:!0})}function Va(){const c=L.scene;if(!c)return;const y=ni(c,a);if(y.length){P(y);return}if(c.match){pt(c);return}if(c.next){_(c.next);return}da()}function Pa(){if(!(!ce.hidden||!K.hidden)&&L.mode==="scene"){if(!L.lines.length){Va();return}if(!L.typed){L.typewriter?.complete();return}if(L.lineIndex<L.lines.length-1){L.lineIndex+=1,a={...a,lineIndex:L.lineIndex},me(),He();return}Va()}}function yt(c){if(!c.defaultPrevented&&!c.target?.closest?.('input, textarea, select, [contenteditable="true"]')){if(c.key==="Escape"){K.hidden||(c.preventDefault(),Ra());return}if(!(!ce.hidden||!K.hidden)&&!c.target?.closest?.("button, a")){if(L.mode==="choice"&&/^[1-9]$/.test(c.key)){const q=[...O.querySelectorAll("[data-choice]")][Number(c.key)-1];q&&(c.preventDefault(),q.click());return}L.mode==="scene"&&(c.key===" "||c.key==="Enter"||c.key==="ArrowRight")&&(c.preventDefault(),Pa())}}}M.addEventListener("click",c=>{c.target.closest("button, a, [data-feedback]")||Pa()}),X.addEventListener("click",c=>{c.stopPropagation(),Pa()}),V.addEventListener("click",c=>{c.stopPropagation(),K.hidden?gt():Ra()}),K.querySelectorAll("[data-stats-close]").forEach(c=>{c.addEventListener("click",y=>{y.stopPropagation(),Ra()})}),window.addEventListener("keydown",yt);function Co(){if(a.finished){ua(Je("day-05"));return}const c=pe();if(!c){xa("O dia salvo não existe nesta versão da história.");return}let y=a.sceneId?ha(c,a.sceneId):null;const q=!!y;if(y||(a=Lt(a,c),y=ha(c,c.start)),!y){da();return}Qe(y,{resetLine:!q}),g(y),y.match&&a.match&&(L.mode="match",a.match.status==="complete"?Ta(y):Na(y))}try{Co()}catch(c){return console.error(c),xa("Não foi possível abrir esta parte da jornada.")}la(),Ae();const Eo=L.scene?`Dia ${de(pe()?.number??a.day)} · ${L.scene.title??pe()?.title??""}`:a.finished?"Fim da versão atual · Rumo à LOUD":"Rumo à LOUD";return{element:t,title:Eo,cleanup(){L.typewriter?.stop(),window.clearTimeout(ee),window.removeEventListener("keydown",yt)}}}const Tr="Toda escolha deixa uma marca. Algumas, para sempre.",Rr=[{value:"slow",label:"Lenta"},{value:"normal",label:"Normal"},{value:"fast",label:"Rápida"},{value:"instant",label:"Instantânea"}];async function Vr(){const e=Ce(),a=aa();let o=null;const i=document.createElement("main");i.className="screen screen--settings",i.dataset.screen="settings",i.innerHTML=`
    <div class="page-shell">
      ${Ee({backHref:"#/menu",backLabel:"Menu",meta:"Configurações"})}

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
              ${v("refresh")} Reproduzir novamente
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
                ${Rr.map(w=>`
                    <label class="segmented__option">
                      <input type="radio" name="textSpeed" value="${w.value}" ${e.textSpeed===w.value?"checked":""} />
                      <span>${w.label}</span>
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
                aria-checked="${e.reducedMotion}"
                aria-label="Reduzir movimento"
                data-toggle="reducedMotion"
              >
                <span class="switch__track"><span class="switch__thumb"></span></span>
                <span class="switch__state" data-switch-label="reducedMotion">${e.reducedMotion?"Ativado":"Desativado"}</span>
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
                aria-checked="${e.atmosphere}"
                aria-label="Efeitos de atmosfera"
                data-toggle="atmosphere"
              >
                <span class="switch__track"><span class="switch__thumb"></span></span>
                <span class="switch__state" data-switch-label="atmosphere">${e.atmosphere?"Ativado":"Desativado"}</span>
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
                <p data-journey-status>${a?`${d(a.character.name)} · ${d(a.storyTitle)}`:"Nenhuma jornada preparada neste navegador."}</p>
              </div>
              <div class="setting-row__action" data-journey-action>
                ${a?`<button class="btn btn--danger btn--small" type="button" data-clear-journey>${v("trash")} Apagar jornada</button>`:'<span class="settings-empty">Nenhum dado</span>'}
              </div>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Preferências</h3>
                <p>Retorna velocidade, movimento e atmosfera aos valores originais.</p>
              </div>
              <button class="btn btn--ghost btn--small" type="button" data-reset-settings>
                ${v("refresh")} Restaurar padrões
              </button>
            </div>
          </section>

          <p class="settings-saved" data-saved-note>
            ${v("check")} Alterações salvas automaticamente
          </p>
        </div>
      </div>
    </div>
  `;const t=i.querySelector("[data-settings-preview]"),r=i.querySelector("[data-replay-preview]"),s=i.querySelector("[data-journey-status]"),n=i.querySelector("[data-journey-action]");function p(){return Ce()}function x({replay:w=!0}={}){const b=p();o?.stop(),t.innerHTML='<span class="typewriter__text"></span><span class="typewriter__caret" aria-hidden="true"></span>';const C=b.reducedMotion?0:et(b.textSpeed);o=ut(t,Tr,{speedMs:C}),w&&o.restart()}function $(w){const b=p(),C=i.querySelector(`[data-toggle="${w}"]`),Z=i.querySelector(`[data-switch-label="${w}"]`);C&&(C.setAttribute("aria-checked",String(b[w])),Z&&(Z.textContent=b[w]?"Ativado":"Desativado"))}i.querySelectorAll('input[name="textSpeed"]').forEach(w=>{w.addEventListener("change",()=>{w.checked&&(bt({textSpeed:w.value}),x())})}),i.querySelectorAll("[data-toggle]").forEach(w=>{w.addEventListener("click",()=>{const b=w.dataset.toggle,C=p();bt({[b]:!C[b]}),$(b),b==="reducedMotion"&&x()})}),r.addEventListener("click",()=>{x()}),i.querySelector("[data-reset-settings]").addEventListener("click",()=>{jo();const w=p();i.querySelectorAll('input[name="textSpeed"]').forEach(b=>{b.checked=b.value===w.textSpeed}),$("reducedMotion"),$("atmosphere"),x(),Ge("Configurações restauradas.",{tone:"success"})});function m(){i.querySelector("[data-clear-journey]")?.addEventListener("click",()=>{const w=aa();w&&ho({title:"Apagar jornada?",eyebrow:"Dados salvos",tone:"danger",body:`<p>O personagem <strong>${d(w.character.name)}</strong> e o ponto de partida de <strong>${d(w.storyTitle)}</strong> serão removidos deste dispositivo.</p><p class="modal__warning">Esta ação não pode ser desfeita.</p>`,actions:[{label:"Apagar jornada",variant:"danger",icon:"trash",onClick:()=>{Uo(),s.textContent="Nenhuma jornada preparada neste navegador.",n.innerHTML='<span class="settings-empty">Nenhum dado</span>',Ge("Jornada apagada.",{tone:"success"})}},{label:"Manter jornada",variant:"ghost"}]})})}return m(),x({replay:!1}),{element:i,title:"Configurações",cleanup(){o?.stop()}}}async function Pr({path:e=""}={}){const a=document.createElement("main");return a.className="screen screen--not-found",a.dataset.screen="not-found",a.innerHTML=`
    <div class="page-shell">
      ${Ee({backHref:"#/menu",backLabel:"Menu",meta:"Página não encontrada"})}
      <div class="not-found">
        <p class="eyebrow"><span class="eyebrow__line"></span> Caminho interrompido</p>
        <p class="not-found__code" aria-hidden="true">404</p>
        <h1 tabindex="-1" data-autofocus>Esta página ainda não foi escrita.</h1>
        <p class="not-found__lead">
          O endereço <code>${d(e||"/")}</code> não faz parte desta jornada. Volte ao menu ou explore o catálogo.
        </p>
        <div class="not-found__actions">
          <a class="btn btn--primary" href="#/menu">Voltar ao menu ${v("arrowRight")}</a>
          <a class="btn btn--quiet" href="#/stories">Ver histórias</a>
        </div>
      </div>
    </div>
  `,{element:a,title:"Página não encontrada",cleanup(){}}}const Zr=[{pattern:"/",screen:Bo},{pattern:"/menu",screen:Ai},{pattern:"/stories",screen:Yi},{pattern:"/story/:id",screen:Wi},{pattern:"/create/:id",screen:rr},{pattern:"/journey",screen:Ir},{pattern:"/loud",screen:Nr},{pattern:"/settings",screen:Vr}];function Ft(){const e=window.location.hash.replace(/^#/,"");if(!e)return"/";const a=e.split("?")[0];return a.startsWith("/")?a:`/${a}`}function Gr(e){try{return decodeURIComponent(e)}catch{return e}}function Fr(e){const a=e.split("/").filter(Boolean);for(const o of Zr){const i=o.pattern.split("/").filter(Boolean);if(i.length!==a.length)continue;const t={};let r=!0;for(let s=0;s<i.length;s+=1){const n=i[s],p=a[s];if(n.startsWith(":"))t[n.slice(1)]=Gr(p);else if(n!==p){r=!1;break}}if(r)return{screen:o.screen,params:t}}return null}function Br({path:e,error:a,retry:o}){console.error(`Falha ao renderizar ${e}:`,a);const i=document.createElement("main");return i.className="screen screen--error",i.dataset.screen="error",i.innerHTML=`
    <div class="page-shell">
      ${Ee({backHref:"#/menu",backLabel:"Menu",meta:"Erro de carregamento"})}
      <div class="state-panel state-panel--wide state-panel--error" role="alert">
        <span class="state-panel__icon">${v("refresh")}</span>
        <p class="eyebrow">Algo saiu do caminho</p>
        <h1 tabindex="-1" data-autofocus>Não foi possível carregar esta tela.</h1>
        <p>O conteúdo encontrou um problema inesperado. Você pode tentar novamente ou voltar ao menu.</p>
        <div class="state-panel__actions">
          <button class="btn btn--primary" type="button" data-retry>${v("refresh")} Tentar novamente</button>
          <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
      </div>
    </div>`,i.querySelector("[data-retry]").addEventListener("click",o),{element:i,title:"Erro de carregamento",cleanup(){}}}function Hr({root:e,onNavigate:a}){let o=0,i=null,t=!0,r=!1;const s=document.createElement("p");s.className="sr-only",s.id="route-live",s.setAttribute("aria-live","polite"),document.body.append(s);const n=document.createElement("div");n.className="route-progress",n.setAttribute("aria-hidden","true"),document.body.append(n);function p(b){s.textContent="",window.setTimeout(()=>{s.textContent=b},80)}function x(b){const C=b.querySelector("[data-autofocus]")??b.querySelector("h1");C&&(C.hasAttribute("tabindex")||C.setAttribute("tabindex","-1"),C.focus({preventScroll:!0}))}async function $(){const b=Ft(),C=++o,Z=Fr(b);e.setAttribute("aria-busy","true");const J=window.setTimeout(()=>{C===o&&n.classList.add("is-active")},160);try{const Q=Z?await Z.screen({params:Z.params,path:b}):await Pr({path:b});if(C!==o)return;window.clearTimeout(J),n.classList.remove("is-active");const ne=document.documentElement.dataset.motion==="reduced",E=e.firstElementChild;if(!!E&&!t&&!ne&&(E.classList.add("is-leaving"),e.classList.add("is-transitioning"),await vt(240),C!==o))return;i?.cleanup?.(),e.replaceChildren(Q.element),e.classList.remove("is-transitioning"),e.setAttribute("aria-busy","false"),Q.element.classList.add("screen--enter"),xt(Q.title),p(Q.title??"Tela inicial"),window.scrollTo({top:0,left:0,behavior:"auto"}),i=Q,t?t=!1:window.setTimeout(()=>{C===o&&x(Q.element)},ne?0:90),a?.(Q,b)}catch(Q){if(C!==o)return;window.clearTimeout(J),n.classList.remove("is-active"),e.setAttribute("aria-busy","false");const E=Br({path:b,error:Q,retry:()=>$()}),Y=e.firstElementChild,F=document.documentElement.dataset.motion==="reduced";if(Y&&!F&&(Y.classList.add("is-leaving"),await vt(240),C!==o))return;i?.cleanup?.(),e.replaceChildren(E.element),E.element.classList.add("screen--enter"),xt(E.title),p(E.title),i=E,x(E.element),a?.(E,b)}}function m(){return r?Promise.resolve():(r=!0,window.addEventListener("hashchange",()=>{$()}),$())}function w(b,{replace:C=!1}={}){const Z=b.startsWith("#")?b:`#${b}`;if(window.location.hash===Z){$();return}C?(window.history.replaceState(null,"",Z),$()):window.location.hash=Z}return{start:m,render:$,navigate:w,refresh:$,get currentPath(){return Ft()}}}function Qr(){Xa();const e=document.getElementById("app"),a=document.getElementById("boot");if(!e)throw new Error("Elemento #app não encontrado.");const o=Hr({root:e,onNavigate:()=>{!a||a.classList.contains("is-hidden")||window.setTimeout(()=>{a.classList.add("is-hidden"),document.body.classList.add("is-ready"),window.setTimeout(()=>a.remove(),760)},320)}});return o.start(),o}Qr();
