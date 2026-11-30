(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function r(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=r(a);fetch(a.href,i)}})();const ve="life-your-story:",X=new Map;let W=(()=>{try{const e=`${ve}probe`;return window.localStorage.setItem(e,"1"),window.localStorage.removeItem(e),!0}catch{return!1}})();function Ae(e,t=null){const r=`${ve}${e}`;try{if(W){const s=window.localStorage.getItem(r);return s===null?X.has(r)?X.get(r):t:JSON.parse(s)}}catch{W=!1}return X.has(r)?X.get(r):t}function Te(e,t){const r=`${ve}${e}`;if(X.set(r,t),!W)return!1;try{return window.localStorage.setItem(r,JSON.stringify(t)),!0}catch{return W=!1,!1}}function ot(e){const t=`${ve}${e}`;if(X.delete(t),!W)return!1;try{return window.localStorage.removeItem(t),!0}catch{return W=!1,!1}}const je="settings",Tt=["slow","normal","fast","instant"],jt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,re={textSpeed:"normal",reducedMotion:jt,atmosphere:!0},nt=new Set;function lt(e){const t=e&&typeof e=="object"?e:{};return{textSpeed:Tt.includes(t.textSpeed)?t.textSpeed:re.textSpeed,reducedMotion:typeof t.reducedMotion=="boolean"?t.reducedMotion:re.reducedMotion,atmosphere:typeof t.atmosphere=="boolean"?t.atmosphere:re.atmosphere}}let F=lt(Ae(je,re));function z(){return{...F}}function Be(e){return F=lt({...F,...e}),Te(je,F),Ge(),nt.forEach(t=>t(z())),z()}function Gt(){return F={...re},ot(je),Ge(),nt.forEach(e=>e(z())),z()}function Ge(){const e=document.documentElement;e.dataset.motion=F.reducedMotion?"reduced":"full",e.dataset.atmosphere=F.atmosphere?"on":"off"}function ct(e=F.textSpeed){return{slow:56,normal:32,fast:16,instant:0}[e]??32}function f(e=""){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ze(e,t,r){return Math.min(Math.max(e,t),r)}function dt(e=""){const t=e.trim().split(/\s+/).filter(Boolean);return t.length?t.length===1?t[0].slice(0,2).toUpperCase():`${t[0][0]}${t.at(-1)[0]}`.toUpperCase():"?"}function Ve(e){return new Promise(t=>window.setTimeout(t,e))}function Ye(e){document.title=e?`${e} · LIFE: YOUR STORY`:"LIFE: YOUR STORY"}const ye={arrowRight:'<path d="M4 12h16M14 6l6 6-6 6"/>',arrowLeft:'<path d="M20 12H4M10 6l-6 6 6 6"/>',chevronRight:'<path d="M9 5l7 7-7 7"/>',play:'<path d="M8 5.5v13l11-6.5-11-6.5z"/>',bookmark:'<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5z"/>',stories:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10v16H5.5A1.5 1.5 0 0 1 4 18.5v-13zM14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14V4z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.36a1.7 1.7 0 0 0-1.87.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.64 15a1.7 1.7 0 0 0-1.56-1.03H3v-4h.08A1.7 1.7 0 0 0 4.64 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.64a1.7 1.7 0 0 0 1.03-1.56V3h4v.08A1.7 1.7 0 0 0 15 4.64a1.7 1.7 0 0 0 1.87-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.36 9a1.7 1.7 0 0 0 1.56 1.03H21v4h-.08A1.7 1.7 0 0 0 19.4 15z"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M4.5 12.5l5 5 10-11"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',spark:'<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"/><path d="M18.5 16.5l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3z"/>',flame:'<path d="M12 21c3.9 0 6.5-2.4 6.5-5.8 0-2.4-1.4-4.5-3.2-6.2-.6 1.3-1.4 2.2-2.4 2.8.3-2.9-.8-5.7-3-7.8.1 3.5-1.6 5.2-3.1 7.4C5.4 13.1 5 14.4 5 15.7 5 18.8 7.9 21 12 21z"/>',mountain:'<path d="M3 20l6.5-12 4 7 2-3L21 20H3z"/><path d="M7.5 12.5l2 3 2-3"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',wave:'<path d="M3 9c2.2 0 2.2 2 4.4 2s2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2"/><path d="M3 15c2.2 0 2.2 2 4.4 2s2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2"/>',user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.4 3.5-5.5 7-5.5s6.2 2.1 7 5.5"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.5l3.5 2"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',refresh:'<path d="M20 11a8 8 0 1 0-.7 4.5"/><path d="M20 4v7h-7"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l.8 13h9.4l.8-13"/><path d="M10 11v5M14 11v5"/>',sound:'<path d="M5 9v6h3l4 3V6L8 9H5z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>',eye:'<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>',clockSmall:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.5"/>'};function g(e,t=""){const r=ye[e]??ye.spark;return`<svg class="icon ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${r}</svg>`}function Zt(e){return ye[e]??ye.spark}function Rt({href:e="#/menu",compact:t=!1}={}){const r=e?"a":"span",s=e?`href="${e}" aria-label="LIFE: YOUR STORY — ir para o menu principal"`:"";return`
    <${r} class="brand ${t?"brand--compact":""}" ${s}>
      <span class="brand__mark" aria-hidden="true"><span>L</span></span>
      <span class="brand__word">LIFE<span class="brand__colon">:</span> YOUR STORY</span>
    </${r}>`}function V({backHref:e="#/menu",backLabel:t="Voltar",meta:r="",brandHref:s="#/menu"}={}){return`
    <header class="topbar">
      <div class="topbar__side topbar__side--start">
        ${e?`<a class="topbar__back" href="${e}" aria-label="${f(t)}">${g("arrowLeft")}<span>${f(t)}</span></a>`:""}
      </div>
      <div class="topbar__brand">${Rt({href:s,compact:!0})}</div>
      <div class="topbar__side topbar__side--end">
        ${r?`<span class="topbar__meta">${f(r)}</span>`:""}
      </div>
    </header>`}function pt(e){const t={available:"Disponível","coming-soon":"Em breve",locked:"Bloqueada"};return`<span class="status status--${e.availability}"><span class="status__dot"></span>${t[e.availability]??"Indisponível"}</span>`}function $e(e){let t=e>>>0;return()=>{t+=1831565813;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}function qt(e,t=70){const r=$e(e);return Array.from({length:t},()=>{const s=90+r()*1420,a=548+r()*104,i=.8+r()*2.4,n=.12+r()*.38,l=r()>.68?"#cfe4f3":"#7fa6c2";return`<circle cx="${s.toFixed(1)}" cy="${a.toFixed(1)}" r="${i.toFixed(2)}" fill="${l}" opacity="${n.toFixed(2)}"/>`}).join("")}function Y(e,t=26){const r=$e(e);return Array.from({length:t},(s,a)=>{const i=120+r()*1360,n=220+r()*660,l=.6+r()*1.7,p=(r()*14).toFixed(2),w=(12+r()*12).toFixed(2);return`<circle class="scene-mote" cx="${i.toFixed(1)}" cy="${n.toFixed(1)}" r="${l.toFixed(2)}" fill="#d8ebf7" opacity="${(.1+r()*.32).toFixed(2)}" style="animation-delay:-${p}s;animation-duration:${w}s;--drift:${(r()*30-15).toFixed(1)}px"/>`}).join("")}function Nt(e,t,r,s,a){return`
    <g transform="translate(${e} ${t}) scale(${r})" opacity="0.97">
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
      <text x="0" y="-132" text-anchor="middle" font-family="Manrope, sans-serif" font-size="17" font-weight="700" letter-spacing="2" fill="${s}" opacity="0.16">10</text>
      <path d="M23 -184 C36 -171 42 -144 39 -114 L36 -96" fill="none" stroke="${s}" stroke-width="2" opacity="0.3"/>
      <path d="M18 -209 C21 -224 15 -235 2 -238" fill="none" stroke="${s}" stroke-width="1.5" opacity="0.32"/>
      <path d="M24 -177 C38 -156 47 -127 50 -97" fill="none" stroke="${s}" stroke-width="1.4" opacity="0.18"/>
      <path d="M15 -70 L18 -38" fill="none" stroke="${s}" stroke-width="1.4" opacity="0.2"/>
      <ellipse cx="0" cy="-211" rx="18" ry="21" fill="none" stroke="${s}" stroke-width="1.2" opacity="0.28"/>
      <g transform="translate(62 2)">
        <circle r="13" fill="#07121c" stroke="#9fc5dd" stroke-opacity="0.26"/>
        <path d="M-8 -3 Q0 3 8 -3 M-4 8 Q1 2 5 8" fill="none" stroke="#9fc5dd" stroke-opacity="0.16" stroke-width="1"/>
      </g>
      <ellipse cx="0" cy="3" rx="28" ry="4.5" fill="#000" opacity="0.36"/>
    </g>`}function ft({idPrefix:e="stadium",variant:t="night",seed:r=7,accent:s="#7fb6d9"}={}){const a=e.replace(/[^a-zA-Z0-9_-]/g,"");return`
  <svg class="scene__svg scene__svg--stadium" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${a}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.48" stop-color="#071424"/>
        <stop offset="0.78" stop-color="#0c2236"/>
        <stop offset="1" stop-color="#0a1a2a"/>
      </linearGradient>
      <radialGradient id="${a}-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#d7ecf9" stop-opacity="0.72"/>
        <stop offset="0.18" stop-color="#8fc4e2" stop-opacity="0.4"/>
        <stop offset="0.5" stop-color="#4a84ab" stop-opacity="0.14"/>
        <stop offset="1" stop-color="#193a54" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${a}-beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d8ecfa" stop-opacity="0.28"/>
        <stop offset="1" stop-color="#7fb6d9" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${a}-field" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#102a2b"/>
        <stop offset="0.45" stop-color="#0a1d21"/>
        <stop offset="1" stop-color="#040b10"/>
      </linearGradient>
      <linearGradient id="${a}-stands" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#08111d"/>
        <stop offset="1" stop-color="#03070d"/>
      </linearGradient>
      <linearGradient id="${a}-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8ab4cf" stop-opacity="0"/>
        <stop offset="0.6" stop-color="#8ab4cf" stop-opacity="0.12"/>
        <stop offset="1" stop-color="#8ab4cf" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${a}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f2f9ff"/>
        <stop offset="0.22" stop-color="#bcdcf0"/>
        <stop offset="1" stop-color="#7fb6d9" stop-opacity="0"/>
      </radialGradient>
      <filter id="${a}-blur-lg" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="38"/>
      </filter>
      <filter id="${a}-blur-md" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
      <filter id="${a}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.4"/>
      </filter>
      <clipPath id="${a}-pitch">
        <path d="M0 668 Q400 610 800 616 T1600 658 L1600 1000 L0 1000Z"/>
      </clipPath>
    </defs>

    <rect width="1600" height="1000" fill="url(#${a}-sky)"/>
    <ellipse cx="${t==="splash"?1050:950}" cy="352" rx="690" ry="455" fill="url(#${a}-glow)"/>
    <ellipse cx="760" cy="560" rx="880" ry="150" fill="#8ab4cf" opacity="${t==="splash"?.16:.1}" filter="url(#${a}-blur-lg)"/>
    <path d="M0 520 L170 492 L220 510 L310 486 L390 508 L520 480 L610 504 L720 478 L840 508 L980 482 L1090 510 L1200 484 L1330 506 L1430 488 L1600 516 L1600 660 L0 660Z" fill="#03080f" opacity="0.72"/>

    <g opacity="0.9">
      <path d="M0 700 Q380 596 800 604 T1600 676 L1600 1000 L0 1000Z" fill="url(#${a}-stands)"/>
      <path d="M0 690 Q380 592 800 600 T1600 668" fill="none" stroke="#8fb6ce" stroke-opacity="0.12" stroke-width="2"/>
      <g filter="url(#${a}-blur-sm)" >${qt(r)}</g>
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
        <ellipse cx="248" cy="227" rx="250" ry="190" fill="url(#${a}-lamp)" opacity="0.32" filter="url(#${a}-blur-lg)"/>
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
        <ellipse cx="1372" cy="221" rx="270" ry="200" fill="url(#${a}-lamp)" opacity="0.3" filter="url(#${a}-blur-lg)"/>
      </g>
      <path class="scene-beam" d="M248 232 L690 690 L900 748 L268 252Z" fill="url(#${a}-beam)"/>
      <path class="scene-beam" d="M1372 226 L1190 718 L930 765 L1350 248Z" fill="url(#${a}-beam)" opacity="0.6"/>
      <path d="M1580 40 L1420 470 L1470 512 L1600 150Z" fill="#a9cee4" opacity="0.03"/>
    </g>

    <g clip-path="url(#${a}-pitch)">
      <path d="M0 668 Q400 610 800 616 T1600 658 L1600 1000 L0 1000Z" fill="url(#${a}-field)"/>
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

    <ellipse cx="760" cy="640" rx="760" ry="86" fill="url(#${a}-haze)"/>
    <ellipse cx="1030" cy="760" rx="220" ry="62" fill="#9bc4dc" opacity="0.05" filter="url(#${a}-blur-md)"/>
    ${Nt(t==="splash"?1120:1e3,852,t==="splash"?1.48:1.24,s)}
    <g class="scene-dust">${Y(r+5)}</g>
    <rect width="1600" height="1000" fill="none"/>
  </svg>`}function Ot({idPrefix:e="tunnel",seed:t=11,accent:r="#7fb6d9"}={}){const s=e.replace(/[^a-zA-Z0-9_-]/g,"");return`
  <svg class="scene__svg scene__svg--tunnel" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${s}-wall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.72" stop-color="#060e18"/>
        <stop offset="1" stop-color="#0a1826"/>
      </linearGradient>
      <linearGradient id="${s}-wall-r" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="#02050a"/>
        <stop offset="0.72" stop-color="#060e18"/>
        <stop offset="1" stop-color="#0a1826"/>
      </linearGradient>
      <linearGradient id="${s}-opening" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2b4d63"/>
        <stop offset="0.28" stop-color="#608aa3"/>
        <stop offset="0.48" stop-color="#a7cbdd"/>
        <stop offset="0.57" stop-color="#c5dfee"/>
        <stop offset="0.62" stop-color="#82a9bd"/>
        <stop offset="0.66" stop-color="#274550"/>
        <stop offset="0.76" stop-color="#102a2d"/>
        <stop offset="1" stop-color="#050d10"/>
      </linearGradient>
      <linearGradient id="${s}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#091722"/>
        <stop offset="1" stop-color="#02050a"/>
      </linearGradient>
      <radialGradient id="${s}-halo" cx="50%" cy="52%" r="50%">
        <stop offset="0" stop-color="#d4eaf7" stop-opacity="0.48"/>
        <stop offset="0.42" stop-color="#7cb0cf" stop-opacity="0.16"/>
        <stop offset="1" stop-color="#1c3a54" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${s}-lamp" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#d9eefc" stop-opacity="0"/>
        <stop offset="0.5" stop-color="#eaf6ff" stop-opacity="0.8"/>
        <stop offset="1" stop-color="#d9eefc" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${s}-spill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bcdcee" stop-opacity="0.16"/>
        <stop offset="1" stop-color="#bcdcee" stop-opacity="0"/>
      </linearGradient>
      <filter id="${s}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="34"/>
      </filter>
      <filter id="${s}-blur-small" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <clipPath id="${s}-exit">
        <path d="M646 300 L1002 300 L1070 906 L572 906Z"/>
      </clipPath>
    </defs>

    <rect width="1600" height="1000" fill="#02050a"/>
    <ellipse cx="824" cy="520" rx="560" ry="470" fill="url(#${s}-halo)" opacity="0.5" filter="url(#${s}-blur)"/>

    <g clip-path="url(#${s}-exit)">
      <rect x="560" y="280" width="530" height="650" fill="url(#${s}-opening)"/>
      <ellipse cx="820" cy="636" rx="300" ry="72" fill="#d4eaf7" opacity="0.16" filter="url(#${s}-blur-small)"/>
      <path d="M560 610 L1090 610 L1090 700 L560 700Z" fill="#0b2027" opacity="0.62"/>
      <path d="M560 640 Q700 620 820 624 T1090 638" fill="none" stroke="#cfe7f4" stroke-width="2" opacity="0.2"/>
      <g fill="#061218" opacity="0.88">
        <path d="M560 660 L600 646 L640 656 L690 642 L730 654 L790 640 L840 654 L900 642 L950 656 L1000 640 L1050 654 L1090 646 L1090 720 L560 720Z"/>
      </g>
      <g opacity="0.35" filter="url(#${s}-blur-small)">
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
        <path d="M20 -184 C29 -168 35 -141 31 -110 L39 -22" fill="none" stroke="${r}" stroke-width="1.6" opacity="0.3"/>
        <ellipse cx="0" cy="-203" rx="17" ry="21" fill="none" stroke="${r}" stroke-width="1.2" opacity="0.26"/>
      </g>
      <path d="M560 906 L1070 906 L1090 1000 L540 1000Z" fill="${r}" opacity="0.045"/>
    </g>

    <path d="M0 0 L646 300 L572 906 L0 1000Z" fill="url(#${s}-wall)"/>
    <path d="M1600 0 L1002 300 L1070 906 L1600 1000Z" fill="url(#${s}-wall-r)"/>
    <path d="M0 0 L1600 0 L1002 300 L646 300Z" fill="#02050a"/>
    <path d="M0 1000 L572 906 L1070 906 L1600 1000Z" fill="url(#${s}-floor)"/>

    <g fill="none" stroke="#9fc9e1" opacity="0.07">
      <path d="M0 120 L646 333"/>
      <path d="M0 330 L614 480"/>
      <path d="M1600 120 L1002 333"/>
      <path d="M1600 330 L1034 480"/>
      <path d="M100 1000 L590 906"/>
      <path d="M1500 1000 L1052 906"/>
    </g>

    <path d="M646 300 L1002 300 L1070 906 L572 906Z" fill="none" stroke="#a9d0e6" stroke-opacity="0.16" stroke-width="3"/>
    <path d="M646 300 L572 906" fill="none" stroke="${r}" stroke-opacity="0.12" stroke-width="7"/>
    <path d="M1002 300 L1070 906" fill="none" stroke="#d8ebf7" stroke-opacity="0.06" stroke-width="7"/>

    <g opacity="0.78">
      <g>
        <rect x="246" y="104" width="190" height="5" rx="2" fill="url(#${s}-lamp)"/>
        <ellipse cx="341" cy="108" rx="150" ry="50" fill="#b9daed" opacity="0.09" filter="url(#${s}-blur)"/>
      </g>
      <g>
        <rect x="1164" y="104" width="190" height="5" rx="2" fill="url(#${s}-lamp)"/>
        <ellipse cx="1259" cy="108" rx="150" ry="50" fill="#b9daed" opacity="0.09" filter="url(#${s}-blur)"/>
      </g>
      <g>
        <rect x="120" y="430" width="130" height="3" rx="2" fill="url(#${s}-lamp)" opacity="0.48"/>
        <rect x="1350" y="430" width="130" height="3" rx="2" fill="url(#${s}-lamp)" opacity="0.48"/>
      </g>
      <path d="M590 906 L650 906 L668 1000 L540 1000Z" fill="url(#${s}-spill)"/>
      <path d="M990 906 L1050 906 L1090 1000 L962 1000Z" fill="url(#${s}-spill)" opacity="0.8"/>
    </g>

    <g opacity="0.62">
      <path d="M440 930 L520 930 L532 1000 L414 1000Z" fill="#a9d0e6" opacity="0.05"/>
      <path d="M1090 930 L1170 930 L1196 1000 L1078 1000Z" fill="#a9d0e6" opacity="0.04"/>
    </g>

    <g class="scene-dust">${Y(t+9,26)}</g>
  </svg>`}const Ue={dawn:{sky:["#04070e","#0b1522","#28323d","#8a5a45"],sun:"#e7a36f",sunGlow:.36,haze:"#c58f6b",ground:"#08100f",ambient:"#9db8c9",window:"#e9c48f",stars:!0},morning:{sky:["#061019","#123047","#3f6f8c","#a9cfe2"],sun:"#f6e6c8",sunGlow:.3,haze:"#a8c8d8",ground:"#0a1716",ambient:"#a9cee4",window:"#f1d6a4",stars:!1},day:{sky:["#07131f","#1b4a66","#6ca3bf","#d9edf8"],sun:"#f7f2df",sunGlow:.26,haze:"#cfe6f2",ground:"#0b1a17",ambient:"#cfe6f2",window:"#f2e1b5",stars:!1},afternoon:{sky:["#080f16","#2a3b45","#7c6a58","#d69a63"],sun:"#f2c27f",sunGlow:.32,haze:"#d8a77c",ground:"#0c1714",ambient:"#d8b18a",window:"#f2cf93",stars:!1},evening:{sky:["#06080f","#1a1722","#4a3040","#a05a52"],sun:"#e88f6c",sunGlow:.3,haze:"#b0786c",ground:"#08100f",ambient:"#c99a8c",window:"#f0c08a",stars:!0},night:{sky:["#02050a","#06101d","#0a1c2e","#1c354b"],sun:"#cfe4f3",sunGlow:.22,haze:"#7fa6c2",ground:"#050d10",ambient:"#8fb6c9",window:"#e8c48a",stars:!0},break:{sky:["#071019","#183246","#4c7389","#b9d4e2"],sun:"#e6f2fa",sunGlow:.24,haze:"#b8d2df",ground:"#0a1716",ambient:"#b8d2df",window:"#ecd7a6",stars:!1}};function oe(e){return Ue[e]??Ue.day}function Ze(e,t=70){const r=$e(e);return Array.from({length:t},()=>{const s=r()*1600,a=r()*400,i=.5+r()*1.3,n=.12+r()*.5;return`<circle cx="${s.toFixed(1)}" cy="${a.toFixed(1)}" r="${i.toFixed(2)}" fill="#d8ebf7" opacity="${n.toFixed(2)}"/>`}).join("")}function ae(e,{x:t,y:r,cols:s,rows:a,width:i,height:n,gapX:l,gapY:p,color:w="#e8c48a",opacity:x=.5}){const d=$e(e);let m="";for(let u=0;u<a;u+=1)for(let v=0;v<s;v+=1){if(d()>.52)continue;const k=t+v*(i+l),I=r+u*(n+p);m+=`<rect x="${k.toFixed(1)}" y="${I.toFixed(1)}" width="${i}" height="${n}" rx="1" fill="${w}" opacity="${(x*(.5+d()*.7)).toFixed(2)}"/>`}return m}function ut(e,t,r,s){return`
    <g transform="translate(${e} ${t}) scale(${r})" opacity="0.9">
      <ellipse cx="3" cy="4" rx="46" ry="9" fill="#000" opacity="0.32"/>
      <g fill="#02060b">
        <ellipse cx="0" cy="-196" rx="16" ry="19"/>
        <path d="M-16 -194 C-19 -214 -8 -223 2 -221 C14 -218 19 -208 17 -194 C9 -202 -7 -203 -16 -194Z"/>
        <path d="M-13 -178 C-22 -160 -25 -132 -21 -102 L-28 -18 L-17 -15 L-5 -82 L-1 3 L11 3 L14 -78 L26 -16 L37 -19 L29 -102 C33 -132 27 -160 18 -178 C10 -170 -6 -170 -13 -178Z"/>
        <path d="M-18 -170 C-30 -150 -38 -118 -40 -86 L-32 -84 C-27 -117 -21 -143 -11 -162Z"/>
        <path d="M18 -170 C31 -149 39 -118 41 -86 L33 -84 C27 -117 21 -142 11 -162Z"/>
      </g>
      <path d="M18 -178 C27 -160 33 -132 29 -102 L37 -19" fill="none" stroke="${s}" stroke-width="1.5" opacity="0.28"/>
      <ellipse cx="0" cy="-196" rx="16" ry="19" fill="none" stroke="${s}" stroke-width="1.1" opacity="0.24"/>
    </g>`}function Pt({idPrefix:e="street",variant:t="day",seed:r=7,accent:s="#7fb6d9"}={}){const a=e.replace(/[^a-zA-Z0-9_-]/g,""),i=oe(t);return`
  <svg class="scene__svg scene__svg--street" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${a}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.sky[0]}"/>
        <stop offset="0.4" stop-color="${i.sky[1]}"/>
        <stop offset="0.72" stop-color="${i.sky[2]}"/>
        <stop offset="1" stop-color="${i.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${a}-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.ambient}" stop-opacity="0.28"/>
        <stop offset="1" stop-color="${i.ground}" stop-opacity="0.9"/>
      </linearGradient>
      <linearGradient id="${a}-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a141c"/>
        <stop offset="0.5" stop-color="#060c12"/>
        <stop offset="1" stop-color="#02050a"/>
      </linearGradient>
      <linearGradient id="${a}-house" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0c151d"/>
        <stop offset="1" stop-color="#04080d"/>
      </linearGradient>
      <radialGradient id="${a}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${i.sun}" stop-opacity="0.9"/>
        <stop offset="0.22" stop-color="${i.sun}" stop-opacity="0.35"/>
        <stop offset="1" stop-color="${i.sun}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${a}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${i.window}" stop-opacity="0.55"/>
        <stop offset="1" stop-color="${i.window}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${a}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="26"/>
      </filter>
      <filter id="${a}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${a}-sky)"/>
    ${i.stars?`<g>${Ze(r+2)}</g>`:""}
    <ellipse cx="1180" cy="430" rx="420" ry="330" fill="url(#${a}-sun)" filter="url(#${a}-blur)"/>
    <circle cx="1180" cy="430" r="34" fill="${i.sun}" opacity="0.55"/>
    <ellipse cx="760" cy="510" rx="900" ry="120" fill="${i.haze}" opacity="0.12" filter="url(#${a}-blur)"/>

    <rect x="0" y="438" width="1600" height="120" fill="url(#${a}-sea)"/>
    <g fill="none" stroke="${i.ambient}" stroke-opacity="0.16" stroke-width="1.4">
      <path d="M0 470 Q200 462 400 470 T800 468 T1200 472 T1600 466"/>
      <path d="M0 500 Q260 492 520 500 T1040 498 T1600 502"/>
      <path d="M0 530 Q300 522 600 530 T1200 528 T1600 532"/>
    </g>

    <path d="M0 470 L70 452 L130 464 L196 438 L260 458 L340 446 L430 462 L520 440 L620 460 L700 448 L790 462 L880 442 L980 460 L1080 446 L1180 462 L1280 444 L1380 460 L1480 448 L1600 464 L1600 570 L0 570Z" fill="#04090f" opacity="0.88"/>
    <g opacity="0.6">
      ${ae(r+7,{x:100,y:470,cols:5,rows:2,width:9,height:12,gapX:26,gapY:22,color:i.window,opacity:.4})}
      ${ae(r+9,{x:900,y:468,cols:7,rows:2,width:9,height:12,gapX:30,gapY:22,color:i.window,opacity:.34})}
    </g>

    <g>
      <path d="M-60 306 L150 250 L360 306 L360 700 L-60 700Z" fill="url(#${a}-house)"/>
      <path d="M-80 312 L150 238 L382 312 L360 330 L150 266 L-58 330Z" fill="#03070b"/>
      <path d="M-60 306 L150 250 L360 306" fill="none" stroke="${i.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      ${ae(r+12,{x:22,y:360,cols:3,rows:3,width:42,height:54,gapX:26,gapY:30,color:i.window,opacity:.62})}
      <rect x="236" y="430" width="66" height="118" rx="2" fill="#02060a"/>
      <rect x="248" y="444" width="42" height="48" fill="${i.window}" opacity="0.16"/>
      <path d="M-60 690 L360 690 L360 700 L-60 700Z" fill="#010407"/>
    </g>

    <g>
      <path d="M1240 316 L1450 258 L1660 316 L1660 700 L1240 700Z" fill="url(#${a}-house)"/>
      <path d="M1218 322 L1450 246 L1682 322 L1660 340 L1450 274 L1240 340Z" fill="#03070b"/>
      <path d="M1240 316 L1450 258 L1660 316" fill="none" stroke="${i.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      ${ae(r+15,{x:1290,y:370,cols:3,rows:3,width:42,height:54,gapX:28,gapY:30,color:i.window,opacity:.58})}
      <rect x="1270" y="440" width="64" height="112" rx="2" fill="#02060a"/>
      <rect x="1282" y="454" width="40" height="44" fill="${i.window}" opacity="0.14"/>
      <path d="M1240 690 L1660 690 L1660 700 L1240 700Z" fill="#010407"/>
    </g>

    <path d="M0 1000 L610 566 L990 566 L1600 1000Z" fill="url(#${a}-road)"/>
    <path d="M0 1000 L560 620 L610 566 L640 566 L760 1000Z" fill="#0a1118" opacity="0.8"/>
    <path d="M1600 1000 L1040 620 L990 566 L960 566 L840 1000Z" fill="#0a1118" opacity="0.8"/>
    <g stroke="${i.ambient}" stroke-opacity="0.18" stroke-width="2">
      <path d="M0 1000 L610 566"/>
      <path d="M1600 1000 L990 566"/>
      <path d="M400 1000 L640 566" stroke-dasharray="30 26"/>
      <path d="M1200 1000 L960 566" stroke-dasharray="30 26"/>
    </g>

    <g>
      <rect x="416" y="404" width="7" height="258" fill="#02060a"/>
      <path d="M382 404 L457 404 L450 420 L389 420Z" fill="#050b12"/>
      <ellipse cx="419" cy="414" rx="70" ry="58" fill="url(#${a}-lamp)" opacity="0.6"/>
      <circle cx="419" cy="414" r="5" fill="${i.window}" opacity="0.85"/>
    </g>
    <g>
      <rect x="1178" y="420" width="7" height="240" fill="#02060a"/>
      <path d="M1144 420 L1219 420 L1212 436 L1151 436Z" fill="#050b12"/>
      <ellipse cx="1181" cy="430" rx="70" ry="58" fill="url(#${a}-lamp)" opacity="0.55"/>
      <circle cx="1181" cy="430" r="5" fill="${i.window}" opacity="0.8"/>
    </g>

    ${ut(800,856,1.02,s)}
    <g class="scene-dust">${Y(r+4,22)}</g>
  </svg>`}function Dt({idPrefix:e="home",variant:t="morning",seed:r=7,accent:s="#c9aa79"}={}){const a=e.replace(/[^a-zA-Z0-9_-]/g,""),i=oe(t);return`
  <svg class="scene__svg scene__svg--home" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${a}-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1218"/>
        <stop offset="0.62" stop-color="#0a1015"/>
        <stop offset="1" stop-color="#050a0e"/>
      </linearGradient>
      <linearGradient id="${a}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a0d0f"/>
        <stop offset="1" stop-color="#030608"/>
      </linearGradient>
      <linearGradient id="${a}-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.sky[1]}"/>
        <stop offset="0.55" stop-color="${i.sky[2]}"/>
        <stop offset="1" stop-color="${i.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${a}-light" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.window}" stop-opacity="0.2"/>
        <stop offset="1" stop-color="${i.window}" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${a}-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${i.window}" stop-opacity="0.5"/>
        <stop offset="1" stop-color="${i.window}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${a}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${a}-wall)"/>
    <rect x="0" y="742" width="1600" height="258" fill="url(#${a}-floor)"/>
    <path d="M0 742 L1600 742" stroke="${i.ambient}" stroke-opacity="0.1" stroke-width="2"/>

    <g>
      <rect x="1036" y="150" width="356" height="404" rx="4" fill="#03070b" stroke="#0d1a22" stroke-width="10"/>
      <rect x="1052" y="166" width="324" height="372" fill="url(#${a}-window)"/>
      <path d="M1052 430 Q1180 404 1376 424 L1376 538 L1052 538Z" fill="${i.ground}" opacity="0.82"/>
      <path d="M1052 420 L1376 404" stroke="${i.ambient}" stroke-opacity="0.24" stroke-width="2"/>
      <circle cx="1280" cy="248" r="30" fill="${i.sun}" opacity="0.35"/>
      <g fill="none" stroke="${i.ambient}" stroke-opacity="0.18" stroke-width="1.5">
        <path d="M1052 458 Q1190 440 1376 452"/>
        <path d="M1052 486 Q1190 468 1376 480"/>
        <path d="M1052 514 Q1190 496 1376 508"/>
      </g>
      <path d="M1214 166 L1214 538 M1052 348 L1376 348" stroke="#03070b" stroke-width="8"/>
      <path d="M1018 150 Q1030 330 1018 560 L1052 540 L1052 170Z" fill="#050a0e"/>
      <path d="M1410 150 Q1398 330 1410 560 L1376 540 L1376 170Z" fill="#050a0e"/>
      <path d="M1046 170 L960 742 L1140 742 L1070 170Z" fill="url(#${a}-light)"/>
      <path d="M1382 170 L1500 742 L1280 742 L1360 170Z" fill="url(#${a}-light)" opacity="0.6"/>
    </g>

    <g>
      <path d="M812 0 L812 44" stroke="#02060a" stroke-width="3"/>
      <path d="M748 44 L876 44 L900 84 L724 84Z" fill="#050b12"/>
      <ellipse cx="812" cy="78" rx="130" ry="90" fill="url(#${a}-lamp)" filter="url(#${a}-blur)"/>
      <ellipse cx="812" cy="78" rx="18" ry="8" fill="${i.window}" opacity="0.75"/>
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
      <g fill="${i.window}" opacity="0.2">
        <rect x="162" y="230" width="4" height="52"/>
        <rect x="206" y="222" width="4" height="60"/>
        <rect x="252" y="234" width="4" height="48"/>
      </g>
      <rect x="330" y="202" width="86" height="84" rx="3" fill="#050b12" stroke="${i.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M344 270 L362 240 L382 258 L398 226" fill="none" stroke="${i.ambient}" stroke-opacity="0.2" stroke-width="2"/>
      <circle cx="356" cy="226" r="6" fill="${i.window}" opacity="0.24"/>
    </g>

    <g>
      <rect x="700" y="664" width="470" height="26" rx="3" fill="#0a1116"/>
      <rect x="720" y="690" width="18" height="170" fill="#060c10"/>
      <rect x="1132" y="690" width="18" height="170" fill="#060c10"/>
      <rect x="700" y="664" width="470" height="8" fill="${i.window}" opacity="0.08"/>
      <g>
        <rect x="792" y="612" width="96" height="52" rx="6" fill="#0c151b"/>
        <rect x="806" y="624" width="68" height="28" rx="3" fill="${i.window}" opacity="0.16"/>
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
        <path d="M-14 28 Q-4 14 8 22" fill="none" stroke="${i.ambient}" stroke-opacity="0.16" stroke-width="2"/>
        <path d="M-14 74 L18 74 L12 100 L-8 100Z" fill="#080f14"/>
      </g>
    </g>

    <g opacity="0.5">
      <rect x="0" y="0" width="1600" height="1000" fill="none"/>
      <path d="M0 742 L1600 742" stroke="${i.window}" stroke-opacity="0.06" stroke-width="40"/>
    </g>
    <g class="scene-dust">${Y(r+6,24)}</g>
  </svg>`}function Qt({idPrefix:e="gate",variant:t="morning",seed:r=7,accent:s="#8fb6c9"}={}){const a=e.replace(/[^a-zA-Z0-9_-]/g,""),i=oe(t);return`
  <svg class="scene__svg scene__svg--gate" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${a}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.sky[0]}"/>
        <stop offset="0.46" stop-color="${i.sky[1]}"/>
        <stop offset="0.78" stop-color="${i.sky[2]}"/>
        <stop offset="1" stop-color="${i.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${a}-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1a16"/>
        <stop offset="1" stop-color="#03080a"/>
      </linearGradient>
      <linearGradient id="${a}-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b1218"/>
        <stop offset="1" stop-color="#020509"/>
      </linearGradient>
      <radialGradient id="${a}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${i.sun}" stop-opacity="0.8"/>
        <stop offset="0.24" stop-color="${i.sun}" stop-opacity="0.28"/>
        <stop offset="1" stop-color="${i.sun}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${a}-crest" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${s}" stop-opacity="0.5"/>
        <stop offset="1" stop-color="${s}" stop-opacity="0.08"/>
      </linearGradient>
      <filter id="${a}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
      <filter id="${a}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${a}-sky)"/>
    ${i.stars?`<g>${Ze(r+3)}</g>`:""}
    <ellipse cx="480" cy="380" rx="420" ry="320" fill="url(#${a}-sun)" filter="url(#${a}-blur)"/>
    <circle cx="480" cy="380" r="30" fill="${i.sun}" opacity="0.5"/>
    <ellipse cx="800" cy="520" rx="900" ry="130" fill="${i.haze}" opacity="0.14" filter="url(#${a}-blur)"/>

    <path d="M0 500 L180 474 L340 492 L520 468 L700 490 L880 466 L1060 490 L1240 468 L1420 492 L1600 470 L1600 760 L0 760Z" fill="#050c11" opacity="0.85"/>
    <g opacity="0.5">
      ${ae(r+8,{x:120,y:512,cols:8,rows:2,width:10,height:14,gapX:34,gapY:24,color:i.window,opacity:.36})}
    </g>

    <rect x="0" y="640" width="1600" height="360" fill="url(#${a}-ground)"/>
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
      <circle cx="326" cy="278" r="5" fill="${i.window}" opacity="0.5"/>
      <circle cx="1274" cy="278" r="5" fill="${i.window}" opacity="0.5"/>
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
    <g stroke="${s}" stroke-opacity="0.2" stroke-width="1.4">
      <path d="M362 300 L362 742"/>
      <path d="M670 300 L670 742"/>
      <path d="M978 300 L978 742"/>
      <path d="M1198 300 L1198 742"/>
    </g>

    <g>
      <rect x="706" y="220" width="188" height="118" rx="6" fill="#050b10" stroke="${s}" stroke-opacity="0.22" stroke-width="2"/>
      <path d="M800 238 L844 256 L844 296 Q844 320 800 332 Q756 320 756 296 L756 256Z" fill="url(#${a}-crest)" stroke="${s}" stroke-opacity="0.4" stroke-width="1.6"/>
      <text x="800" y="300" text-anchor="middle" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="42" fill="${i.ambient}" opacity="0.8">A</text>
      <text x="800" y="360" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" letter-spacing="4" fill="${i.ambient}" opacity="0.4">CLUBE ATLÂNTICO</text>
    </g>

    <path d="M0 1000 L600 742 L1000 742 L1600 1000Z" fill="url(#${a}-road)"/>
    <g stroke="${i.ambient}" stroke-opacity="0.14" stroke-width="2">
      <path d="M0 1000 L600 742"/>
      <path d="M1600 1000 L1000 742"/>
      <path d="M420 1000 L700 742" stroke-dasharray="26 24"/>
      <path d="M1180 1000 L900 742" stroke-dasharray="26 24"/>
    </g>

    <g opacity="0.8">
      <rect x="1420" y="330" width="6" height="412" fill="#02060a"/>
      <rect x="1388" y="318" width="70" height="26" rx="3" fill="#050b12"/>
      <ellipse cx="1423" cy="332" rx="80" ry="60" fill="${i.window}" opacity="0.08" filter="url(#${a}-blur-sm)"/>
      <circle cx="1423" cy="332" r="4" fill="${i.window}" opacity="0.6"/>
    </g>

    ${ut(806,892,.86,s)}
    <g class="scene-dust">${Y(r+10,22)}</g>
  </svg>`}function Ht({idPrefix:e="locker",variant:t="morning",seed:r=7,accent:s="#8fb6c9"}={}){const a=e.replace(/[^a-zA-Z0-9_-]/g,""),i=oe(t);return`
  <svg class="scene__svg scene__svg--locker" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${a}-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0a1218"/>
        <stop offset="1" stop-color="#04080c"/>
      </linearGradient>
      <linearGradient id="${a}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#080d10"/>
        <stop offset="1" stop-color="#020507"/>
      </linearGradient>
      <linearGradient id="${a}-locker" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#101b22"/>
        <stop offset="1" stop-color="#060d12"/>
      </linearGradient>
      <linearGradient id="${a}-window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.sky[2]}"/>
        <stop offset="1" stop-color="${i.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${a}-shaft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.window}" stop-opacity="0.22"/>
        <stop offset="1" stop-color="${i.window}" stop-opacity="0"/>
      </linearGradient>
      <filter id="${a}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="24"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${a}-wall)"/>
    <rect x="0" y="760" width="1600" height="240" fill="url(#${a}-floor)"/>
    <path d="M0 760 L1600 760" stroke="${i.ambient}" stroke-opacity="0.1" stroke-width="2"/>

    <g>
      <rect x="1160" y="108" width="300" height="196" rx="3" fill="#03070b" stroke="#0d1a22" stroke-width="8"/>
      <rect x="1174" y="122" width="272" height="168" fill="url(#${a}-window)"/>
      <path d="M1174 210 Q1280 190 1446 206 L1446 290 L1174 290Z" fill="${i.ground}" opacity="0.8"/>
      <path d="M1320 122 L1320 290 M1174 206 L1446 206" stroke="#03070b" stroke-width="7"/>
      <path d="M1170 122 L980 760 L1180 760 L1240 122Z" fill="url(#${a}-shaft)"/>
      <path d="M1440 122 L1600 760 L1420 760 L1360 122Z" fill="url(#${a}-shaft)" opacity="0.6"/>
    </g>

    <g>
      ${Array.from({length:7},(n,l)=>{const p=120+l*140,w=String(l+1).padStart(2,"0");return`
          <g>
            <rect x="${p}" y="300" width="124" height="330" rx="3" fill="url(#${a}-locker)" stroke="#0d1a22" stroke-width="2"/>
            <rect x="${p+10}" y="314" width="104" height="302" rx="2" fill="none" stroke="${i.ambient}" stroke-opacity="0.08"/>
            <g fill="${i.ambient}" opacity="0.16">
              <rect x="${p+18}" y="330" width="40" height="4" rx="2"/>
              <rect x="${p+18}" y="342" width="66" height="4" rx="2"/>
              <rect x="${p+18}" y="354" width="30" height="4" rx="2"/>
            </g>
            <text x="${p+62}" y="420" text-anchor="middle" font-family="Manrope, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${i.ambient}" opacity="0.28">${w}</text>
            <circle cx="${p+98}" cy="470" r="4" fill="${i.ambient}" opacity="0.24"/>
            <rect x="${p+18}" y="520" width="88" height="3" rx="1" fill="${i.ambient}" opacity="0.1"/>
          </g>`}).join("")}
    </g>

    <g>
      <rect x="620" y="290" width="6" height="220" fill="#03070b"/>
      <path d="M574 290 L672 290 L690 312 L556 312Z" fill="#0a1319"/>
      <path d="M588 312 Q623 340 623 470 L623 620 L608 620 L608 470 Q608 360 588 322Z" fill="#0c1a1f"/>
      <path d="M658 312 Q623 340 623 470 L623 620 L638 620 L638 470 Q638 360 658 322Z" fill="#0c1a1f"/>
      <path d="M608 470 L638 470" stroke="${s}" stroke-opacity="0.16" stroke-width="2"/>
      <text x="623" y="410" text-anchor="middle" font-family="Manrope, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="${i.ambient}" opacity="0.16">10</text>
    </g>

    <g>
      <rect x="760" y="300" width="6" height="210" fill="#03070b"/>
      <path d="M714 300 L812 300 L830 322 L696 322Z" fill="#0a1319"/>
      <path d="M728 322 Q763 350 763 460 L763 600 L748 600 L748 460 Q748 360 728 332Z" fill="#0c1a1f"/>
      <path d="M798 322 Q763 350 763 460 L763 600 L778 600 L778 460 Q778 360 798 332Z" fill="#0c1a1f"/>
      <path d="M748 460 L778 460" stroke="${s}" stroke-opacity="0.16" stroke-width="2"/>
    </g>

    <g>
      <rect x="280" y="660" width="900" height="34" rx="4" fill="#0a1116"/>
      <rect x="280" y="694" width="900" height="8" fill="#050a0e"/>
      <rect x="340" y="702" width="16" height="120" fill="#050a0e"/>
      <rect x="1110" y="702" width="16" height="120" fill="#050a0e"/>
      <rect x="280" y="660" width="900" height="6" fill="${i.window}" opacity="0.06"/>
    </g>

    <g>
      <ellipse cx="1000" cy="822" rx="42" ry="10" fill="#020507"/>
      <circle cx="1000" cy="790" r="32" fill="#0b141a" stroke="${i.ambient}" stroke-opacity="0.12" stroke-width="2"/>
      <path d="M972 780 Q1000 766 1028 780 M982 798 Q1000 806 1018 798" fill="none" stroke="${i.ambient}" stroke-opacity="0.14" stroke-width="2"/>
    </g>

    <g>
      <rect x="180" y="700" width="110" height="84" rx="6" fill="#080f14"/>
      <path d="M204 700 Q235 680 266 700" fill="none" stroke="#080f14" stroke-width="6"/>
      <rect x="200" y="724" width="70" height="4" rx="2" fill="${i.ambient}" opacity="0.12"/>
    </g>

    <g class="scene-dust">${Y(r+8,20)}</g>
  </svg>`}function Ft({idPrefix:e="field",variant:t="day",seed:r=7,accent:s="#9fbfae"}={}){const a=e.replace(/[^a-zA-Z0-9_-]/g,""),i=oe(t),n=["night","evening","dawn"].includes(t);return`
  <svg class="scene__svg scene__svg--field" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="presentation">
    <defs>
      <linearGradient id="${a}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.sky[0]}"/>
        <stop offset="0.44" stop-color="${i.sky[1]}"/>
        <stop offset="0.76" stop-color="${i.sky[2]}"/>
        <stop offset="1" stop-color="${i.sky[3]}"/>
      </linearGradient>
      <linearGradient id="${a}-grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#123028"/>
        <stop offset="0.4" stop-color="#0d241f"/>
        <stop offset="1" stop-color="#04100d"/>
      </linearGradient>
      <linearGradient id="${a}-stripe" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#163a2f" stop-opacity="0.55"/>
        <stop offset="1" stop-color="#163a2f" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${a}-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${i.sun}" stop-opacity="0.8"/>
        <stop offset="0.24" stop-color="${i.sun}" stop-opacity="0.26"/>
        <stop offset="1" stop-color="${i.sun}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${a}-flood" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#eaf6ff" stop-opacity="0.55"/>
        <stop offset="1" stop-color="#eaf6ff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${a}-mist" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${i.haze}" stop-opacity="0"/>
        <stop offset="0.6" stop-color="${i.haze}" stop-opacity="0.16"/>
        <stop offset="1" stop-color="${i.haze}" stop-opacity="0"/>
      </linearGradient>
      <filter id="${a}-blur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="30"/>
      </filter>
      <filter id="${a}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#${a}-sky)"/>
    ${i.stars?`<g>${Ze(r+4)}</g>`:""}
    <ellipse cx="1180" cy="360" rx="420" ry="330" fill="url(#${a}-sun)" filter="url(#${a}-blur)"/>
    <circle cx="1180" cy="360" r="32" fill="${i.sun}" opacity="0.5"/>
    <ellipse cx="780" cy="470" rx="920" ry="120" fill="${i.haze}" opacity="0.12" filter="url(#${a}-blur)"/>

    <path d="M0 420 L120 400 L260 414 L420 392 L560 410 L720 388 L880 408 L1040 386 L1200 408 L1360 388 L1500 410 L1600 396 L1600 520 L0 520Z" fill="#050d10" opacity="0.82"/>
    <g fill="none" stroke="${i.ambient}" stroke-opacity="0.1" stroke-width="1.4">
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

    <path d="M0 620 Q400 590 800 596 T1600 620 L1600 1000 L0 1000Z" fill="url(#${a}-grass)"/>
    <g opacity="0.55">
      <path d="M0 680 Q400 650 800 656 T1600 680 L1600 760 Q1180 720 800 724 T0 764Z" fill="url(#${a}-stripe)"/>
      <path d="M0 820 Q400 790 800 796 T1600 820 L1600 900 Q1180 860 800 864 T0 904Z" fill="url(#${a}-stripe)"/>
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
      <rect x="140" y="420" width="150" height="58" rx="3" fill="#050b12" stroke="${i.ambient}" stroke-opacity="0.14" stroke-width="2"/>
      <g fill="${n?"#eaf6ff":"#8a9aa4"}">
        <rect x="152" y="430" width="22" height="13" rx="1"/>
        <rect x="182" y="430" width="22" height="13" rx="1"/>
        <rect x="212" y="430" width="22" height="13" rx="1"/>
        <rect x="152" y="450" width="22" height="13" rx="1"/>
        <rect x="182" y="450" width="22" height="13" rx="1"/>
        <rect x="212" y="450" width="22" height="13" rx="1"/>
      </g>
      ${n?`<ellipse cx="214" cy="450" rx="230" ry="190" fill="url(#${a}-flood)" filter="url(#${a}-blur)"/>`:""}
    </g>
    <g>
      <rect x="1380" y="462" width="8" height="308" fill="#02060a"/>
      <rect x="1310" y="412" width="150" height="58" rx="3" fill="#050b12" stroke="${i.ambient}" stroke-opacity="0.14" stroke-width="2"/>
      <g fill="${n?"#eaf6ff":"#8a9aa4"}">
        <rect x="1322" y="422" width="22" height="13" rx="1"/>
        <rect x="1352" y="422" width="22" height="13" rx="1"/>
        <rect x="1382" y="422" width="22" height="13" rx="1"/>
        <rect x="1322" y="442" width="22" height="13" rx="1"/>
        <rect x="1352" y="442" width="22" height="13" rx="1"/>
        <rect x="1382" y="442" width="22" height="13" rx="1"/>
      </g>
      ${n?`<ellipse cx="1384" cy="442" rx="240" ry="190" fill="url(#${a}-flood)" filter="url(#${a}-blur)" opacity="0.8"/>`:""}
    </g>

    <g>
      <rect x="132" y="700" width="7" height="70" fill="#02060a"/>
      <rect x="1260" y="700" width="7" height="70" fill="#02060a"/>
      <path d="M80 700 L196 700 L196 720 L80 720Z" fill="#050b12" stroke="${i.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M1200 700 L1316 700 L1316 720 L1200 720Z" fill="#050b12" stroke="${i.ambient}" stroke-opacity="0.16" stroke-width="2"/>
      <path d="M84 704 L192 704 L192 716 L84 716Z" fill="none" stroke="${i.ambient}" stroke-opacity="0.1"/>
      <path d="M1204 704 L1312 704 L1312 716 L1204 716Z" fill="none" stroke="${i.ambient}" stroke-opacity="0.1"/>
    </g>

    <g fill="${s}" opacity="0.4">
      <path d="M520 780 L540 750 L560 780Z"/>
      <path d="M1000 800 L1020 770 L1040 800Z"/>
      <path d="M1180 850 L1200 820 L1220 850Z"/>
    </g>
    <circle cx="870" cy="880" r="13" fill="#d8ebf7" opacity="0.5"/>
    <circle cx="870" cy="880" r="13" fill="none" stroke="#02060a" stroke-opacity="0.4" stroke-width="3"/>

    <rect x="0" y="600" width="1600" height="160" fill="url(#${a}-mist)" filter="url(#${a}-blur-sm)"/>
    <g class="scene-dust">${Y(r+7,22)}</g>
  </svg>`}const Bt={stadium:ft,tunnel:Ot,street:Pt,home:Dt,gate:Qt,locker:Ht,field:Ft};function ne({kind:e="stadium",idPrefix:t="scene",variant:r="night",seed:s=7,accent:a="#7fb6d9",veil:i="left",className:n=""}={}){const p=(Bt[e]??ft)({idPrefix:t,variant:r,seed:s,accent:a});return`
    <div class="scene ${n}" aria-hidden="true">
      ${p}
      <div class="scene__veil scene__veil--${i}"></div>
      <div class="scene__vignette"></div>
      <div class="scene__grain"></div>
    </div>`}async function zt(){const e=document.createElement("main");return e.className="screen screen--splash",e.dataset.screen="splash",e.innerHTML=`
    ${ne({kind:"stadium",variant:"splash",idPrefix:"splash",seed:12,veil:"left",className:"scene--splash"})}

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
          ${g("arrowRight")}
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
  `,{element:e,title:null,cleanup(){}}}const Re="journey";function Vt(e){return!!(e&&typeof e=="object"&&e.version===1&&typeof e.storyId=="string"&&e.storyId&&e.character&&typeof e.character.name=="string"&&e.character.name&&Number.isInteger(e.character.age))}function ee(){const e=Ae(Re,null);return Vt(e)?e:null}function Yt(e){const t={...e,version:1,updatedAt:new Date().toISOString()};return{persisted:Te(Re,t),journey:t}}function Ut(){return ot(Re)}const ht="run",me=1;function P(e){return Array.isArray(e)?[...new Set(e.filter(t=>typeof t=="string"&&t))]:[]}function yt(e){return!e||typeof e!="object"||e.version!==me||typeof e.storyId!="string"||!e.storyId?null:{version:me,storyId:e.storyId,chapterId:typeof e.chapterId=="string"&&e.chapterId?e.chapterId:"chapter-01",sceneId:typeof e.sceneId=="string"&&e.sceneId?e.sceneId:null,lineIndex:Number.isInteger(e.lineIndex)&&e.lineIndex>=0?e.lineIndex:0,flags:P(e.flags),choices:P(e.choices),visitedScenes:P(e.visitedScenes),completedChapters:P(e.completedChapters),nextChapterId:typeof e.nextChapterId=="string"&&e.nextChapterId?e.nextChapterId:null,chapterComplete:e.chapterComplete===!0,endingId:typeof e.endingId=="string"&&e.endingId?e.endingId:null,endingComplete:e.endingComplete===!0,startedAt:typeof e.startedAt=="string"?e.startedAt:new Date().toISOString(),updatedAt:typeof e.updatedAt=="string"?e.updatedAt:new Date().toISOString()}}function q(e=null){const t=yt(Ae(ht,null));return!t||e&&t.storyId!==e?null:t}function U(e){const t=yt({...e,version:me,updatedAt:new Date().toISOString()});return t?(Te(ht,t),t):null}function Ie(e,t="chapter-01"){const r=new Date().toISOString();return U({version:me,storyId:e,chapterId:t,sceneId:null,lineIndex:0,flags:[],choices:[],visitedScenes:[],completedChapters:[],nextChapterId:null,chapterComplete:!1,endingId:null,endingComplete:!1,startedAt:r,updatedAt:r})}function Ce(e,t,r=[]){const s=q();return s?U({...s,sceneId:e,lineIndex:t,flags:P([...s.flags,...r]),visitedScenes:P([...s.visitedScenes,e])}):null}function Kt(e,t=[]){const r=q();return r?U({...r,choices:P([...r.choices,e]),flags:P([...r.flags,...t])}):null}function Jt(e,t=null){const r=q();return r?U({...r,chapterComplete:!0,completedChapters:P([...r.completedChapters,e]),nextChapterId:t,sceneId:null,lineIndex:0}):null}function Xt(e){const t=q();return t?U({...t,chapterId:e,sceneId:null,lineIndex:0,nextChapterId:null,chapterComplete:!1}):null}function Wt(e,t){const r=q();return r?U({...r,endingId:e,endingComplete:!1,sceneId:t,lineIndex:0,completedChapters:P([...r.completedChapters,"chapter-06"]),nextChapterId:null,chapterComplete:!1}):null}function ea(){const e=q();return e?U({...e,endingComplete:!0,sceneId:null,lineIndex:0}):null}let pe=null,ta=0;function aa(e){return[...e.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(t=>t.offsetParent!==null||t===document.activeElement)}function mt({title:e,eyebrow:t="",body:r="",actions:s=[],dismissible:a=!0,onClose:i=null,tone:n="default"}={}){pe?.close({silent:!0});const l=document.getElementById("overlay-root"),p=document.activeElement,x=`${`modal-${++ta}`}-title`,d=document.createElement("div");d.className="modal-backdrop",d.dataset.modalBackdrop="";const m=s.map(($,T)=>`
      <button
        class="btn ${$.variant==="primary"?"btn--primary":$.variant==="danger"?"btn--danger":"btn--ghost"}"
        type="button"
        data-modal-action="${T}"
      >${$.icon?g($.icon):""}${f($.label)}</button>`).join("");d.innerHTML=`
    <div class="modal modal--${n}" role="dialog" aria-modal="true" aria-labelledby="${x}" tabindex="-1">
      <button class="modal__close" type="button" data-modal-close aria-label="Fechar">${g("close")}</button>
      ${t?`<p class="eyebrow">${f(t)}</p>`:""}
      <h2 id="${x}">${f(e)}</h2>
      <div class="modal__body">${r}</div>
      ${m?`<div class="modal__actions">${m}</div>`:""}
    </div>`,l.append(d),document.body.classList.add("has-modal");const u=d.querySelector(".modal"),v=d.querySelector("[data-modal-close]");let k=!1;function I(){k||(k=!0,d.classList.remove("is-visible"),document.body.classList.remove("has-modal"),window.removeEventListener("keydown",R),window.setTimeout(()=>{d.remove(),p instanceof HTMLElement&&p.focus({preventScroll:!0})},200))}function E({silent:$=!1}={}){k||(pe?.element===d&&(pe=null),I(),$||i?.())}function R($){if($.key==="Escape"&&a){$.preventDefault(),E();return}if($.key!=="Tab")return;const T=aa(u);if(!T.length){$.preventDefault(),u.focus();return}const A=T[0],N=T.at(-1);$.shiftKey&&document.activeElement===A?($.preventDefault(),N.focus()):!$.shiftKey&&document.activeElement===N&&($.preventDefault(),A.focus())}return d.addEventListener("click",$=>{$.target===d&&a&&E()}),v.addEventListener("click",()=>E()),v.hidden=!a,d.querySelectorAll("[data-modal-action]").forEach($=>{$.addEventListener("click",()=>{s[Number($.dataset.modalAction)]?.onClick?.()!==!1&&E()})}),window.addEventListener("keydown",R),pe={element:d,close:E},requestAnimationFrame(()=>{d.classList.add("is-visible"),(d.querySelector(".btn--primary")??v??u).focus({preventScroll:!0})}),{close:E}}function fe({index:e,href:t,action:r,title:s,description:a,iconName:i,muted:n=!1}){const l=t?"a":"button",p=t?`href="${t}"`:`type="button" data-action="${r}"`;return`
    <${l} class="menu-item ${n?"menu-item--muted":""}" ${p}>
      <span class="menu-item__index">${e}</span>
      <span class="menu-item__content">
        <span class="menu-item__title">${f(s)}</span>
        <span class="menu-item__description">${f(a)}</span>
      </span>
      <span class="menu-item__icon">${g(i)}</span>
    </${l}>`}function Ke(e){if(!e)return"Capítulo I · pronto para começar";if(e.endingComplete)return"Final concluído";if(e.endingId)return"Final em andamento";const t=Number(String(e.chapterId??"").split("-").pop())||1,r=["","I","II","III","IV","V","VI"][t]??t;return e.chapterComplete?`Fim do Capítulo ${r}`:`Capítulo ${r} em andamento`}async function ra(){const e=ee(),t=e?q(e.storyId):null,r=!!e,s=r?`${e.character.name} · ${Ke(t)}`:"Nenhuma jornada salva",a=document.createElement("main");a.className="screen screen--menu",a.dataset.screen="menu";const i=r?`
      <div class="resume-panel">
        <p class="eyebrow">Em andamento</p>
        <p class="resume-panel__story">${f(e.storyTitle)}</p>
        <p class="resume-panel__name">${f(e.character.name)}, ${e.character.age} anos</p>
        <p class="resume-panel__stage">${f(Ke(t))}</p>
        <a class="text-link" href="#/journey">Retomar jornada ${g("arrowRight")}</a>
      </div>`:`
      <div class="resume-panel resume-panel--empty">
        <p class="eyebrow">Antes de começar</p>
        <p class="resume-panel__quote">“Nenhuma história começa no primeiro capítulo. Ela começa quando você decide vivê-la.”</p>
        <a class="text-link" href="#/stories">Descobrir histórias ${g("arrowRight")}</a>
      </div>`;return a.innerHTML=`
    ${ne({kind:"tunnel",idPrefix:"menu",seed:21,veil:"left",className:"scene--menu"})}

    <div class="menu__shell">
      ${V({backHref:"#/",backLabel:"Tela inicial",meta:"Menu principal"})}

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
            ${fe({index:"01",href:"#/stories",title:"Nova jornada",description:"Encontre a história que vai viver",iconName:"plus"})}
            ${fe({index:"02",action:"continue",title:"Continuar",description:s,iconName:"bookmark",muted:!r})}
            ${fe({index:"03",href:"#/stories",title:"Histórias",description:"Explore o catálogo de jornadas",iconName:"stories"})}
            ${fe({index:"04",href:"#/settings",title:"Configurações",description:"Ajuste a experiência ao seu ritmo",iconName:"settings"})}
          </nav>
        </section>

        <aside class="menu__aside reveal" style="--delay:360ms" aria-label="Estado da jornada">
          ${i}
          <div class="menu__aside-foot">
            <span class="menu__aside-line"></span>
            <p>LIFE: YOUR STORY</p>
          </div>
        </aside>
      </div>
    </div>
  `,a.querySelector('[data-action="continue"]').addEventListener("click",()=>{if(!ee()){mt({title:"Nenhuma jornada encontrada",eyebrow:"Continuar",body:"<p>Você ainda não preparou um personagem. Comece uma nova jornada para que seu progresso apareça aqui.</p>",actions:[{label:"Explorar histórias",variant:"primary",icon:"stories",onClick:()=>{window.location.hash="#/stories"}},{label:"Agora não",variant:"ghost"}]});return}window.location.hash="#/journey"}),{element:a,title:"Menu principal",cleanup(){}}}const ia="modulepreload",sa=function(e,t){return new URL(e,t).href},Je={},O=function(t,r,s){let a=Promise.resolve();if(r&&r.length>0){let w=function(x){return Promise.all(x.map(d=>Promise.resolve(d).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const n=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),p=l?.nonce||l?.getAttribute("nonce");a=w(r.map(x=>{if(x=sa(x,s),x in Je)return;Je[x]=!0;const d=x.endsWith(".css"),m=d?'[rel="stylesheet"]':"";if(s)for(let v=n.length-1;v>=0;v--){const k=n[v];if(k.href===x&&(!d||k.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${x}"]${m}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":ia,d||(u.as="script"),u.crossOrigin="",u.href=x,p&&u.setAttribute("nonce",p),document.head.appendChild(u),d)return new Promise((v,k)=>{u.addEventListener("load",v),u.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${x}`)))})}))}function i(n){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=n,window.dispatchEvent(l),!l.defaultPrevented)throw n}return a.then(n=>{for(const l of n||[])l.status==="rejected"&&i(l.reason);return t().catch(i)})},oa=Object.assign({"../data/stories/rumo-a-base/story.json":()=>O(()=>import("./story-CHzmNvq0.js"),[],import.meta.url)}),na=["id","title","category","description","objective","duration","availability","cover","intro","origins","traits","ageRange"];let ue=null;function la(e){if(!e||typeof e!="object")throw new Error("Uma história foi carregada em formato inválido.");const t=na.filter(a=>{const i=e[a];return Array.isArray(i)?i.length===0:i==null||i===""});if(t.length)throw new Error(`A história "${e.id??"sem id"}" está incompleta: ${t.join(", ")}.`);if(!["available","coming-soon","locked"].includes(e.availability))throw new Error(`A história "${e.id}" tem um status de disponibilidade inválido.`);if(!Array.isArray(e.intro)||e.intro.some(a=>typeof a!="string"))throw new Error(`A história "${e.id}" precisa ter uma introdução em parágrafos.`);const{min:r,max:s}=e.ageRange;if(!Number.isInteger(r)||!Number.isInteger(s)||r<1||r>s)throw new Error(`A história "${e.id}" tem um intervalo de idade inválido.`);return e}async function ca(){return(await Promise.all(Object.entries(oa).map(async([t,r])=>{try{const s=await r();return la(s.default)}catch(s){return console.error(`Não foi possível carregar ${t}:`,s),null}}))).filter(Boolean).sort((t,r)=>(t.order??99)-(r.order??99))}async function gt(){return ue||(ue=ca().catch(e=>{throw ue=null,e})),ue}async function qe(e){return(await gt()).find(r=>r.id===e)??null}function da(e,t){const r=e.availability==="available",s=r?`#/story/${e.id}`:null,a=s?"a":"div",i=s?`href="${s}" aria-label="Explorar ${f(e.title)}"`:'aria-hidden="true"';return`
    <article class="story-card ${r?"":"story-card--locked"} reveal" style="--delay:${120+t*80}ms">
      <${a} class="story-card__cover" ${i}>
        ${ne({kind:e.cover.scene??"stadium",idPrefix:`cover-${e.id}`,variant:e.cover.variant??"night",seed:e.cover.seed??7,accent:e.cover.accent,veil:"bottom"})}
        <div class="story-card__cover-top">
          ${pt(e)}
          <span class="story-card__index">Jornada ${String(t+1).padStart(2,"0")}</span>
        </div>
        <div class="story-card__cover-bottom">
          <span class="story-card__category">${f(e.category)}</span>
          <span class="story-card__cover-cue">${r?"Explorar história":"Em preparação"} ${g("arrowRight")}</span>
        </div>
      </${a}>

      <div class="story-card__body">
        <p class="eyebrow">${f(e.category)}</p>
        <h2>
          ${s?`<a href="${s}">${f(e.title)}</a>`:f(e.title)}
        </h2>
        <p class="story-card__tagline">${f(e.tagline??"")}</p>
        <p class="story-card__description">${f(e.description)}</p>

        <div class="story-card__meta">
          <div class="story-card__meta-item">
            <span class="story-card__meta-label">${g("target")} Objetivo</span>
            <span class="story-card__meta-value">${f(e.objective)}</span>
          </div>
          <div class="story-card__meta-item">
            <span class="story-card__meta-label">${g("clock")} Duração do desafio</span>
            <span class="story-card__meta-value">${f(e.duration)}</span>
          </div>
        </div>

        <div class="story-card__actions">
          ${r?`<a class="btn btn--primary" href="${s}">Explorar história ${g("arrowRight")}</a>`:`<span class="btn btn--disabled">${g("lock")} Em breve</span>`}
          <span class="story-card__note">${r?"Personagem em 3 etapas":"Ainda em produção"}</span>
        </div>
      </div>
    </article>`}async function pa(){const e=await gt(),t=e.filter(s=>s.availability==="available").length,r=document.createElement("main");return r.className="screen screen--library",r.dataset.screen="library",r.innerHTML=`
    <div class="page-shell">
      ${V({backHref:"#/menu",backLabel:"Menu",meta:"Catálogo de histórias"})}

      <header class="page-head reveal">
        <div class="page-head__main">
          <p class="eyebrow"><span class="eyebrow__line"></span> Catálogo</p>
          <h1 tabindex="-1" data-autofocus>Histórias</h1>
          <p class="page-head__lead">
            Cada jornada tem seu próprio mundo, seus personagens e o peso de suas consequências. Escolha por onde começar.
          </p>
        </div>
        <div class="page-head__count" aria-label="${t} histórias disponíveis">
          <span class="page-head__count-number">${String(t).padStart(2,"0")}</span>
          <span class="page-head__count-label">${t===1?"disponível":"disponíveis"}</span>
        </div>
      </header>

      ${e.length?`<section class="catalog ${e.length===1?"catalog--single":""}" aria-label="Histórias disponíveis">
              ${e.map(da).join("")}
             </section>`:`<div class="state-panel">
              <span class="state-panel__icon">${g("stories")}</span>
              <h2>Nenhuma história no catálogo</h2>
              <p>Novas jornadas serão adicionadas em breve.</p>
              <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
            </div>`}

      <footer class="catalog-footer reveal" style="--delay:260ms">
        <span class="catalog-footer__icon">${g("spark")}</span>
        <p>O catálogo cresce com o tempo. Novas histórias ocuparão este espaço sem apagar as que já existem.</p>
        <span class="catalog-footer__line"></span>
      </footer>
    </div>
  `,{element:r,title:"Histórias",cleanup(){}}}function fa(){const e=document.createElement("main");return e.className="screen screen--centered",e.dataset.screen="story",e.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${g("stories")}</span>
      <h2>História não encontrada</h2>
      <p>Esta jornada não existe no catálogo ou ainda não está disponível.</p>
      <a class="btn btn--primary" href="#/stories">Voltar ao catálogo</a>
    </div>`,{element:e,title:"História não encontrada",cleanup(){}}}async function ua({params:e}){const t=await qe(e.id);if(!t)return fa();const r=t.availability==="available",s=ee()?.storyId===t.id,a=t.intro.map(l=>`<p>${f(l)}</p>`).join(""),i=t.ageRange?`${t.ageRange.min} a ${t.ageRange.max} anos`:"—",n=document.createElement("main");return n.className="screen screen--story",n.dataset.screen="story",n.innerHTML=`
    <section class="story-hero" aria-labelledby="story-title">
      ${ne({kind:t.cover.scene??"stadium",idPrefix:`hero-${t.id}`,variant:t.cover.variant??"night",seed:t.cover.seed??7,accent:t.cover.accent,veil:"bottom",className:"scene--story-hero"})}

      <div class="page-shell story-hero__shell">
        ${V({backHref:"#/stories",backLabel:"Histórias",meta:t.category})}

        <div class="story-hero__content reveal">
          <div class="story-hero__badges">
            ${pt(t)}
            <span class="story-hero__category">${f(t.category)}</span>
          </div>
          <h1 id="story-title" tabindex="-1" data-autofocus>${f(t.title)}</h1>
          <p class="story-hero__tagline">${f(t.tagline??"")}</p>
          <p class="story-hero__description">${f(t.description)}</p>

          <div class="story-hero__meta">
            <div class="story-hero__meta-item">
              <span>${g("clock")} Duração</span>
              <strong>${f(t.duration)}</strong>
            </div>
            <div class="story-hero__meta-item">
              <span>${g("user")} Idade do personagem</span>
              <strong>${f(i)}</strong>
            </div>
            <div class="story-hero__meta-item">
              <span>${g("stories")} Estrutura</span>
              <strong>${t.journey?.chapters??1} capítulos</strong>
            </div>
          </div>

          <div class="story-hero__actions">
            ${r?s?`<a class="btn btn--primary btn--large" href="#/journey">Continuar jornada ${g("arrowRight")}</a>
                     <a class="btn btn--quiet" href="#/create/${t.id}">Recomeçar do início</a>`:`<a class="btn btn--primary btn--large" href="#/create/${t.id}">Começar jornada ${g("arrowRight")}</a>
                     <a class="btn btn--quiet" href="#/stories">Voltar ao catálogo</a>`:`<span class="btn btn--disabled btn--large">${g("lock")} ${f(t.availabilityLabel??"Em breve")}</span>`}
          </div>
        </div>
      </div>
    </section>

    <section class="story-content page-shell">
      <div class="story-content__main reveal">
        <p class="eyebrow">A história</p>
        <div class="story-prose">${a}</div>

        <blockquote class="story-quote">
          <span class="story-quote__mark">“</span>
          <p>${f(t.journey?.opening??"")}</p>
        </blockquote>

        <div class="story-context">
          <p class="eyebrow">Contexto do personagem</p>
          <p>${f(t.context??t.characterBrief??"")}</p>
        </div>
      </div>

      <aside class="story-aside reveal" style="--delay:160ms" aria-label="Detalhes da jornada">
        <div class="story-aside__block">
          <p class="eyebrow">Objetivo principal</p>
          <p class="story-aside__objective">${f(t.objective)}</p>
        </div>

        <div class="story-aside__block">
          <p class="eyebrow">O que espera por você</p>
          <dl class="detail-list">
            <div><dt>Duração do desafio</dt><dd>${f(t.duration)}</dd></div>
            <div><dt>Cenário</dt><dd>${f(t.journey?.setting??"A definir")}</dd></div>
            <div><dt>Tom da jornada</dt><dd>${f(t.journey?.tone??"A definir")}</dd></div>
            <div><dt>Disponibilidade</dt><dd>${f(t.availabilityLabel??"Indisponível")}</dd></div>
          </dl>
        </div>

        <div class="story-aside__block story-aside__block--quote">
          <p>${f(t.journey?.promise??"")}</p>
        </div>

        ${r?s?`<a class="btn btn--primary btn--wide" href="#/journey">Continuar jornada ${g("arrowRight")}</a>
                 <p class="story-aside__footnote">Sua jornada está salva neste dispositivo.</p>`:`<a class="btn btn--primary btn--wide" href="#/create/${t.id}">Preparar personagem ${g("arrowRight")}</a>
                 <p class="story-aside__footnote">Nenhum caminho é definitivo até você escolher.</p>`:`<span class="btn btn--disabled btn--wide">${g("lock")} Em preparação</span>`}
      </aside>
    </section>
  `,{element:n,title:t.title,cleanup(){}}}const ie=[{id:"azul",name:"Azul-noite",value:"#7fb6d9",deep:"#1c3c55",note:"Silencioso e constante."},{id:"dourado",name:"Dourado",value:"#c9aa79",deep:"#4a3a23",note:"Feito para os refletores."},{id:"prata",name:"Prata",value:"#b7c6d4",deep:"#333f4b",note:"Discreto, mas impossível de ignorar."},{id:"vinho",name:"Vinho",value:"#bc7c83",deep:"#482a2f",note:"Tudo o que não se diz em voz alta."}],se=[{id:"chama",name:"Chama",icon:"flame",note:"Intensidade"},{id:"montanha",name:"Montanha",icon:"mountain",note:"Persistência"},{id:"estrela",name:"Estrela",icon:"star",note:"Ambição"},{id:"onda",name:"Onda",icon:"wave",note:"Adaptação"}];function vt(e){return ie.find(t=>t.id===e)??ie[0]}function $t(e){return se.find(t=>t.id===e)??se[0]}const ha=/^[\p{L}][\p{L}\p{M}' -]*$/u;function ya(e,t){const r={},s=String(e.name??"").trim().replace(/\s+/g," "),a=Number(e.age),i=t?.ageRange?.min??16,n=t?.ageRange?.max??21;s?s.length<2?r.name="Use pelo menos 2 caracteres.":s.length>24?r.name="Use no máximo 24 caracteres.":ha.test(s)||(r.name="Use apenas letras, espaços, apóstrofos e hífens."):r.name="Digite o nome do seu personagem.",e.age===""||e.age===null||e.age===void 0?r.age="Informe a idade.":Number.isInteger(a)?(a<i||a>n)&&(r.age=`Para esta história, a idade deve estar entre ${i} e ${n} anos.`):r.age="A idade deve ser um número inteiro.",(!e.originId||!t.origins.some(p=>p.id===e.originId))&&(r.origin="Escolha uma origem.");const l=(e.traitIds??[]).filter(p=>t.traits.some(w=>w.id===p));return l.length!==2&&(r.traits="Escolha exatamente 2 traços."),{valid:Object.keys(r).length===0,errors:r,normalized:{...e,name:s,age:a,traitIds:l}}}let ma=0;function Xe({name:e="",accentId:t="azul",emblemId:r="chama",className:s=""}={}){const a=vt(t),i=$t(r),n=f(e.trim()||"Seu personagem"),l=f(dt(e)),p=`portrait-${++ma}`;return`
  <div class="portrait ${s}" style="--accent:${a.value};--accent-deep:${a.deep}" role="img" aria-label="Retrato de ${n}">
    <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${p}-bg" cx="52%" cy="30%" r="75%">
          <stop offset="0" stop-color="${a.deep}" stop-opacity="0.8"/>
          <stop offset="0.52" stop-color="#0a1420"/>
          <stop offset="1" stop-color="#03070c"/>
        </radialGradient>
        <linearGradient id="${p}-shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0b131e"/>
          <stop offset="0.55" stop-color="#070d15"/>
          <stop offset="1" stop-color="#03060a"/>
        </linearGradient>
        <linearGradient id="${p}-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${a.value}" stop-opacity="0"/>
          <stop offset="0.45" stop-color="${a.value}" stop-opacity="0.85"/>
          <stop offset="1" stop-color="${a.value}" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="${p}-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="${a.value}" stop-opacity="0.28"/>
          <stop offset="0.55" stop-color="${a.value}" stop-opacity="0.08"/>
          <stop offset="1" stop-color="${a.value}" stop-opacity="0"/>
        </radialGradient>
        <filter id="${p}-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18"/>
        </filter>
        <linearGradient id="${p}-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${a.value}" stop-opacity="0.16"/>
          <stop offset="1" stop-color="${a.value}" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <rect width="520" height="640" fill="url(#${p}-bg)"/>
      <path d="M225 0 L295 0 L350 640 L170 640Z" fill="url(#${p}-ray)" opacity="0.55"/>
      <ellipse cx="260" cy="242" rx="218" ry="230" fill="url(#${p}-halo)"/>
      <text x="260" y="360" text-anchor="middle" fill="${a.value}" opacity="0.055" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="330" font-weight="500">${l}</text>

      <g opacity="0.7" filter="url(#${p}-blur)">
        <ellipse cx="360" cy="250" rx="130" ry="190" fill="${a.value}" opacity="0.12"/>
      </g>

      <g>
        <path d="M236 276 L286 276 L294 380 L228 380Z" fill="#080e16"/>
        <path d="M68 640 C76 516 124 434 206 398 L260 374 L314 398 C396 434 444 516 452 640Z" fill="url(#${p}-shirt)"/>
        <path d="M218 360 C238 398 282 398 302 360 L294 344 L260 334 L226 344Z" fill="#04090f"/>
        <path d="M218 360 C238 398 282 398 302 360" fill="none" stroke="${a.value}" stroke-opacity="0.36" stroke-width="2.2"/>
        <path d="M72 618 C82 514 126 446 198 412" fill="none" stroke="${a.value}" stroke-opacity="0.2" stroke-width="2"/>
        <path d="M448 618 C438 514 394 446 322 412" fill="none" stroke="${a.value}" stroke-opacity="0.1" stroke-width="2"/>

        <path d="M259 124 C296 124 323 153 325 193 C326 219 318 242 304 259 C293 273 278 283 260 286 C242 283 227 273 216 259 C202 242 194 219 195 193 C197 153 224 124 259 124Z" fill="#0a111a"/>
        <path d="M195 195 C191 152 222 118 260 118 C299 118 328 151 325 194 C321 169 306 151 284 145 C266 140 244 147 229 160 C216 172 205 185 195 195Z" fill="#02060b"/>
        <path d="M195 195 C198 171 212 153 233 144 C222 158 214 177 212 200 C204 202 199 201 195 195Z" fill="#04090f"/>
        <path d="M324 204 C335 201 340 209 337 222 C334 235 327 241 320 238" fill="#080e16" opacity="0.9"/>
        <path d="M260 286 C280 282 297 269 307 253 C316 237 322 217 322 197 C321 229 308 259 288 275 C279 281 270 284 260 286Z" fill="#04090f" opacity="0.6"/>
        <path d="M197 193 C198 164 214 140 239 129" fill="none" stroke="${a.value}" stroke-opacity="0.4" stroke-width="2.4"/>
        <path d="M199 205 C202 237 216 260 238 275" fill="none" stroke="${a.value}" stroke-opacity="0.26" stroke-width="1.8"/>
        <path d="M240 286 C251 291 265 290 276 283" fill="none" stroke="${a.value}" stroke-opacity="0.18" stroke-width="1.4"/>
        <path d="M205 170 C220 145 244 131 271 132" fill="none" stroke="${a.value}" stroke-opacity="0.2" stroke-width="1.2"/>
        <path d="M211 322 C233 340 287 340 309 322" fill="none" stroke="${a.value}" stroke-opacity="0.12" stroke-width="1.4"/>
        <path d="M84 640 C88 534 130 454 200 418" fill="none" stroke="url(#${p}-rim)" stroke-width="2.4" opacity="0.7"/>
      </g>

      <g transform="translate(354 512)">
        <circle r="37" fill="#050a11" stroke="${a.value}" stroke-opacity="0.4" stroke-width="1.4"/>
        <circle r="30" fill="none" stroke="${a.value}" stroke-opacity="0.16"/>
        <g transform="translate(-13 -13) scale(1.08)" fill="none" stroke="${a.value}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">${Zt(i.icon)}</g>
      </g>

      <g fill="${a.value}" opacity="0.4">
        <circle cx="88" cy="184" r="1.3"/>
        <circle cx="408" cy="128" r="1.7" opacity="0.5"/>
        <circle cx="440" cy="318" r="1.1"/>
        <circle cx="116" cy="392" r="1.5" opacity="0.3"/>
        <circle cx="356" cy="80" r="1.1" opacity="0.35"/>
      </g>
      <path d="M70 640 C80 548 116 468 182 426" fill="none" stroke="#d8e9f5" stroke-opacity="0.045" stroke-width="26"/>
    </svg>
    <div class="portrait__frame"></div>
  </div>`}let H=null;function ga(){return H||(H=document.createElement("div"),H.className="toast-stack",H.setAttribute("role","status"),H.setAttribute("aria-live","polite"),document.getElementById("overlay-root")?.append(H),H)}function ge(e,{tone:t="info",duration:r=4200}={}){const s=ga(),a=document.createElement("div"),i=t==="success"?"check":t==="error"?"close":"spark";a.className=`toast toast--${t}`,a.innerHTML=`${g(i)}<span>${f(e)}</span>`,s.append(a),requestAnimationFrame(()=>a.classList.add("is-visible"));const n=window.setTimeout(()=>{a.classList.remove("is-visible"),window.setTimeout(()=>a.remove(),320)},r);a.addEventListener("click",()=>{window.clearTimeout(n),a.classList.remove("is-visible"),window.setTimeout(()=>a.remove(),320)})}function We(e="Esta história ainda não está pronta para receber um personagem."){const t=document.createElement("main");return t.className="screen screen--centered",t.dataset.screen="create",t.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${g("lock")}</span>
      <h2>Criação indisponível</h2>
      <p>${f(e)}</p>
      <a class="btn btn--primary" href="#/stories">Voltar ao catálogo</a>
    </div>`,{element:t,title:"Criação indisponível",cleanup(){}}}async function va({params:e}){const t=await qe(e.id);if(!t)return We("A história informada não foi encontrada no catálogo.");if(t.availability!=="available")return We();const r=Math.round((t.ageRange.min+t.ageRange.max)/2),s={accentId:ie[0].id,emblemId:se[0].id},a=document.createElement("main");a.className="screen screen--create",a.dataset.screen="create",a.innerHTML=`
    <div class="page-shell">
      ${V({backHref:`#/story/${t.id}`,backLabel:"História",meta:`Criação de personagem · ${t.title}`})}

      <div class="create-layout">
        <aside class="identity-preview reveal" aria-label="Prévia do personagem">
          <div class="identity-preview__portrait" data-preview-portrait>
            ${Xe({name:"",accentId:s.accentId,emblemId:s.emblemId})}
          </div>
          <div class="identity-preview__caption">
            <p class="eyebrow">Prévia do personagem</p>
            <h2 data-preview-name>Seu nome</h2>
            <p class="identity-preview__meta" data-preview-meta>${r} anos · Origem a definir</p>
            <div class="identity-preview__traits" data-preview-traits>
              <span class="trait-chip trait-chip--empty">Escolha dois traços</span>
            </div>
            <p class="identity-preview__story">${f(t.title)}</p>
          </div>
        </aside>

        <div class="create-main">
          <header class="create-head reveal" style="--delay:80ms">
            <p class="eyebrow"><span class="eyebrow__line"></span> Preparação · ${f(t.title)}</p>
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
                      min="${t.ageRange.min}"
                      max="${t.ageRange.max}"
                      value="${r}"
                      aria-describedby="age-hint age-error"
                    />
                    <button class="stepper__button" type="button" data-age-step="1" aria-label="Aumentar idade">+</button>
                  </div>
                  <p class="field__hint" id="age-hint">Nesta história, entre ${t.ageRange.min} e ${t.ageRange.max} anos.</p>
                  <p class="field__error" id="age-error" data-error-for="age"></p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="origin">
                <legend class="field__label">Origem</legend>
                <p class="field__hint">De onde vem sua relação com o futebol?</p>
                <div class="origin-grid">
                  ${t.origins.map(y=>`
                      <label class="origin-card">
                        <input type="radio" name="origin" value="${y.id}" />
                        <span class="origin-card__marker" aria-hidden="true"></span>
                        <span class="origin-card__content">
                          <span class="origin-card__name">${f(y.name)}</span>
                          <span class="origin-card__description">${f(y.description)}</span>
                          <span class="origin-card__note">${f(y.note)}</span>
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
                  ${t.traits.map(y=>`
                      <button class="trait-card" type="button" data-trait="${y.id}" aria-pressed="false">
                        <span class="trait-card__icon">${g(y.icon??"spark")}</span>
                        <span class="trait-card__name">${f(y.name)}</span>
                        <span class="trait-card__description">${f(y.description)}</span>
                        <span class="trait-card__check" aria-hidden="true">${g("check")}</span>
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
                  ${ie.map(y=>`
                      <label class="accent-choice" title="${f(y.note)}">
                        <input type="radio" name="accent" value="${y.id}" ${y.id===s.accentId?"checked":""} />
                        <span class="accent-choice__swatch" style="--swatch:${y.value};--swatch-deep:${y.deep}"></span>
                        <span class="accent-choice__name">${f(y.name)}</span>
                      </label>`).join("")}
                </div>
              </div>

              <div class="field">
                <span class="field__label">Emblema</span>
                <div class="emblem-grid" role="radiogroup" aria-label="Emblema pessoal">
                  ${se.map(y=>`
                      <label class="emblem-choice">
                        <input type="radio" name="emblem" value="${y.id}" ${y.id===s.emblemId?"checked":""} />
                        <span class="emblem-choice__icon">${g(y.icon)}</span>
                        <span class="emblem-choice__text">
                          <span>${f(y.name)}</span>
                          <small>${f(y.note)}</small>
                        </span>
                      </label>`).join("")}
                </div>
              </div>
            </section>

            <div class="create-actions reveal" style="--delay:320ms">
              <button class="btn btn--primary btn--large" type="submit">
                Iniciar jornada
                ${g("arrowRight")}
              </button>
              <a class="btn btn--quiet" href="#/story/${t.id}">Rever a história</a>
            </div>
            <p class="create-footnote">Personagem e ponto de partida ficam salvos neste dispositivo.</p>
          </form>
        </div>
      </div>
    </div>
  `;const i=a.querySelector("#character-form"),n=i.elements.name,l=i.elements.age,p=[...a.querySelectorAll("[data-trait]")],w=a.querySelector("[data-trait-count]"),x=a.querySelector("[data-preview-portrait]"),d=a.querySelector("[data-preview-name]"),m=a.querySelector("[data-preview-meta]"),u=a.querySelector("[data-preview-traits]"),v=a.querySelector("#form-alert"),k=i.querySelector('[type="submit"]'),I=new Set;let E="";function R(){return{name:n.value,age:l.value,originId:i.querySelector('input[name="origin"]:checked')?.value??"",traitIds:[...I],accentId:i.querySelector('input[name="accent"]:checked')?.value??ie[0].id,emblemId:i.querySelector('input[name="emblem"]:checked')?.value??se[0].id}}function $(){const y=R(),M=t.origins.find(L=>L.id===y.originId),S=t.traits.filter(L=>I.has(L.id)).map(L=>L.name);n.value=n.value.replace(/\s{2,}/g," "),d.textContent=y.name.trim()||"Seu nome",m.textContent=`${y.age||"—"} anos · ${M?.name??"Origem a definir"}`,u.innerHTML=S.length?S.map(L=>`<span class="trait-chip">${f(L)}</span>`).join(""):'<span class="trait-chip trait-chip--empty">Escolha dois traços</span>';const o=`${y.name}|${y.accentId}|${y.emblemId}`;o!==E&&(E=o,x.innerHTML=Xe({name:y.name,accentId:y.accentId,emblemId:y.emblemId})),w.textContent=`${I.size} / 2 selecionados`}function T(){if(![...a.querySelectorAll(".field__error")].some(M=>M.textContent.trim())){v.hidden=!0,v.innerHTML="";return}v.hidden&&(v.innerHTML=`${g("spark")} <span>Revise os campos destacados antes de continuar.</span>`,v.hidden=!1)}function A(y,M=""){const S=a.querySelector(`[data-error-for="${y}"]`);S&&(S.textContent=M),a.querySelector(`[data-field="${y}"]`)?.classList.toggle("has-error",!!M),y==="name"&&n.setAttribute("aria-invalid",M?"true":"false"),y==="age"&&l.setAttribute("aria-invalid",M?"true":"false"),y==="origin"&&a.querySelectorAll('input[name="origin"]').forEach(L=>L.setAttribute("aria-invalid",M?"true":"false")),T()}function N(y){["name","age","origin","traits"].forEach(M=>A(M,y[M]??"")),Object.keys(y).length?(v.innerHTML=`${g("spark")} <span>Revise os campos destacados antes de continuar.</span>`,v.hidden=!1):v.hidden=!0}function le(y){if(I.has(y))I.delete(y),A("traits","");else if(I.size>=2){ge("Você já escolheu 2 traços. Remova um para trocar.",{tone:"info",duration:2600});const M=p.find(S=>S.dataset.trait===y);M?.classList.add("is-denied"),window.setTimeout(()=>M?.classList.remove("is-denied"),360);return}else I.add(y),A("traits","");p.forEach(M=>{const S=I.has(M.dataset.trait);M.classList.toggle("is-selected",S),M.setAttribute("aria-pressed",String(S))}),$()}return n.addEventListener("input",()=>{A("name",""),$()}),l.addEventListener("input",()=>{A("age",""),$()}),l.addEventListener("blur",()=>{if(l.value==="")return;const y=Number(l.value);Number.isFinite(y)&&(l.value=String(Math.min(Math.max(Math.round(y),t.ageRange.min),t.ageRange.max)),$())}),a.querySelectorAll("[data-age-step]").forEach(y=>{y.addEventListener("click",()=>{const M=Number(y.dataset.ageStep),S=Number(l.value),o=Number.isFinite(S)?S:r,L=Math.min(Math.max(o+M,t.ageRange.min),t.ageRange.max);l.value=String(L),A("age",""),$()})}),i.querySelectorAll('input[name="origin"]').forEach(y=>{y.addEventListener("change",()=>{A("origin",""),$()})}),p.forEach(y=>{y.addEventListener("click",()=>le(y.dataset.trait))}),i.querySelectorAll('input[name="accent"], input[name="emblem"]').forEach(y=>{y.addEventListener("change",$)}),i.addEventListener("submit",y=>{y.preventDefault();const M=R(),{valid:S,errors:o,normalized:L}=ya(M,t);if(N(o),!S){const j=["name","age","origin","traits"].find(ce=>o[ce]);j==="name"?n.focus():j==="age"?l.focus():j==="origin"?i.querySelector('input[name="origin"]')?.focus():j==="traits"&&p[0]?.focus();return}const G=t.origins.find(j=>j.id===L.originId),Z=t.traits.filter(j=>L.traitIds.includes(j.id)),D=vt(L.accentId),K=$t(L.emblemId),we=new Date().toISOString();k.disabled=!0,k.innerHTML=`${g("refresh")} Preparando jornada…`;const{persisted:xe}=Yt({storyId:t.id,storyTitle:t.title,stage:"prologue",createdAt:we,character:{name:L.name,age:L.age,originId:G.id,originName:G.name,traitIds:Z.map(j=>j.id),traitNames:Z.map(j=>j.name),accentId:D.id,accentName:D.name,accentValue:D.value,emblemId:K.id,emblemName:K.name,emblemIcon:K.icon}});xe||ge("O ponto de partida não pôde ser salvo permanentemente neste navegador.",{tone:"error",duration:6e3}),Ie(t.id,"chapter-01"),window.location.hash="#/journey"}),$(),{element:a,title:"Criação de personagem",cleanup(){}}}const $a=["stadium","tunnel","street","home","gate","locker","field"],ba=["narration","dialogue","thought"];function wa(e,t){return Array.isArray(e)?e.every(r=>t.has(r)):!0}function et(e,t){return Array.isArray(e)?e.some(r=>t.has(r)):!1}function xa(e,t){return Array.isArray(e)?e.includes(t):!1}function Ne(e,t={}){if(!e||typeof e!="object")return!0;const r=new Set(t.flags??[]),s=t.originId??"",a=t.traitIds??[];return!(e.flags&&!wa(e.flags,r)||e.anyFlags&&!et(e.anyFlags,r)||e.notFlags&&et(e.notFlags,r)||e.origins&&!xa(e.origins,s)||e.traits&&!e.traits.some(i=>a.includes(i)))}function J(e,t={}){const r=String(t.name??t.first??"você"),a={first:String(t.first??r.split(/\s+/).filter(Boolean)[0]??"você"),name:r,age:String(t.age??""),origin:String(t.originName??"")};return String(e??"").replace(/\{\{(\w+)\}\}/g,(i,n)=>Object.prototype.hasOwnProperty.call(a,n)?a[n]:i)}function La(e,t={}){return(Array.isArray(e?.lines)?e.lines:[]).filter(s=>Ne(s.when,t))}function _a(e,t={}){return(Array.isArray(e?.choices)?e.choices:[]).filter(s=>Ne(s.when,t))}function ka(e,t={}){return(Array.isArray(e?.echoes)?e.echoes:[]).filter(s=>Ne(s.when,t))}function b(e){throw new Error(`Estrutura narrativa inválida: ${e}`)}function Ma(e,t,r){(!e||typeof e!="object")&&b(`cena "${t}" tem uma linha inválida.`),ba.includes(e.type)||b(`cena "${t}" tem linha com tipo inválido: ${e.type}.`),(typeof e.text!="string"||!e.text.trim())&&b(`cena "${t}" tem uma linha sem texto.`),(e.type==="dialogue"||e.type==="thought")&&(!e.speaker||!r.has(e.speaker))&&b(`cena "${t}" fala de um personagem desconhecido: ${e.speaker??"sem speaker"}.`)}function tt(e,t,r,s){(typeof e!="string"||!t.has(e))&&b(`${s} da cena "${r}" aponta para uma cena inexistente: ${e}.`)}function bt(e,{characterIds:t=[],title:r="conteúdo"}={}){(!e||typeof e!="object")&&b(`${r} não é um objeto.`),(typeof e.id!="string"||!e.id.trim())&&b(`${r} sem id.`),(typeof e.title!="string"||!e.title.trim())&&b(`${r} sem título.`),(!Array.isArray(e.scenes)||e.scenes.length===0)&&b(`${r} não possui cenas.`);const s=new Set(t),a=e.scenes,i=new Set,n=new Map;for(const d of a)(!d||typeof d!="object")&&b(`${r} tem uma cena inválida.`),(typeof d.id!="string"||!d.id.trim())&&b(`${r} tem uma cena sem id.`),i.has(d.id)&&b(`${r} repete a cena "${d.id}".`),i.add(d.id),n.set(d.id,d),(typeof d.title!="string"||!d.title.trim())&&b(`cena "${d.id}" sem título.`),(typeof d.location!="string"||!d.location.trim())&&b(`cena "${d.id}" sem localização.`),(typeof d.time!="string"||!d.time.trim())&&b(`cena "${d.id}" sem horário.`),(!d.background||typeof d.background!="object")&&b(`cena "${d.id}" sem cenário.`),$a.includes(d.background.kind)||b(`cena "${d.id}" usa cenário desconhecido: ${d.background.kind}.`),(!Array.isArray(d.lines)||d.lines.length===0)&&b(`cena "${d.id}" não possui texto narrativo.`),d.lines.forEach(m=>Ma(m,d.id,s));for(const d of a)if(d.next!==void 0&&tt(d.next,i,d.id,"O próximo passo"),d.choices!==void 0){(!Array.isArray(d.choices)||d.choices.length<2)&&b(`cena "${d.id}" precisa ter pelo menos duas escolhas.`);const m=new Set;for(const u of d.choices)(!u||typeof u!="object")&&b(`cena "${d.id}" tem escolha inválida.`),(typeof u.id!="string"||!u.id.trim())&&b(`cena "${d.id}" tem escolha sem id.`),m.has(u.id)&&b(`cena "${d.id}" repete a escolha "${u.id}".`),m.add(u.id),(typeof u.text!="string"||!u.text.trim())&&b(`cena "${d.id}" tem escolha sem texto.`),tt(u.next,i,d.id,`A escolha "${u.id}"`),(!Array.isArray(u.effects)||u.effects.some(v=>typeof v!="string"))&&b(`cena "${d.id}" tem escolha "${u.id}" com efeitos inválidos.`)}(typeof e.start!="string"||!i.has(e.start))&&b(`${r} tem cena inicial inexistente: ${e.start}.`);const l=new Set,p=[e.start];for(;p.length;){const d=p.shift();if(l.has(d))continue;l.add(d);const m=n.get(d);m&&(m.next&&p.push(m.next),Array.isArray(m.choices)&&m.choices.forEach(u=>p.push(u.next)))}const w=[...i].filter(d=>!l.has(d));return w.length&&b(`${r} tem cenas inalcançáveis: ${w.join(", ")}.`),a.some(d=>!d.next&&!d.choices)||b(`${r} não possui uma cena de encerramento.`),!e.ending&&!e.final&&b(`${r} não possui um painel de encerramento.`),!0}function Ca(e,{characterIds:t=[],flagIds:r=[]}={}){(!e||typeof e!="object")&&b("O arquivo de finais não é um objeto."),(!Array.isArray(e.endings)||e.endings.length<5)&&b("É necessário registrar pelo menos cinco finais.");const s=new Set(r),a=new Set,i=new Set;for(const n of e.endings){(!n||typeof n!="object")&&b("Há um final inválido."),(typeof n.id!="string"||!n.id.trim())&&b("Há um final sem id."),a.has(n.id)&&b(`O final "${n.id}" está repetido.`),a.add(n.id),(typeof n.letter!="string"||!n.letter.trim())&&b(`O final "${n.id}" não possui letra.`),i.has(n.letter)&&b(`A letra de final "${n.letter}" está repetida.`),i.add(n.letter),bt(n,{characterIds:t,title:`final ${n.letter}`}),(!n.weights||typeof n.weights!="object"||Array.isArray(n.weights))&&b(`O final "${n.id}" não possui pesos de trajetória.`);for(const[l,p]of Object.entries(n.weights))Number.isFinite(p)||b(`O final "${n.id}" tem peso inválido para "${l}".`),s.size&&!s.has(l)&&b(`O final "${n.id}" usa uma flag não registrada: "${l}".`);(!n.final||typeof n.final!="object")&&b(`O final "${n.id}" não possui painel final.`)}return e.fallback&&!a.has(e.fallback)&&b(`O final de reserva "${e.fallback}" não existe.`),!0}function Ea(e,t){const r=t?.endings;if(!Array.isArray(r)||r.length===0)throw new Error("Não há finais disponíveis para resolver esta jornada.");const s=new Set(e??[]),a=t.fallback??r[0].id,i=r.map((p,w)=>{const d=Object.entries(p.weights??{}).reduce((m,[u,v])=>m+(s.has(u)?v:0),0);return{ending:p,score:d,index:w,priority:p.priority??w}}).sort((p,w)=>w.score-p.score||p.priority-w.priority||p.index-w.index),n=i[0],l=i.find(p=>p.ending.id===a)??i[0];return n.score<=0?{ending:l.ending,score:l.score,scores:i}:{ending:n.ending,score:n.score,scores:i}}const Sa=Object.assign({"../data/stories/rumo-a-base/chapters/chapter-01.json":()=>O(()=>import("./chapter-01-VdlSOrZO.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-02.json":()=>O(()=>import("./chapter-02-CVpgobrO.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-03.json":()=>O(()=>import("./chapter-03-iBJUxmHM.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-04.json":()=>O(()=>import("./chapter-04-jc3OBM9-.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-05.json":()=>O(()=>import("./chapter-05-XtOwJuFv.js"),[],import.meta.url),"../data/stories/rumo-a-base/chapters/chapter-06.json":()=>O(()=>import("./chapter-06-BimhpMMg.js"),[],import.meta.url)}),Ia=Object.assign({"../data/stories/rumo-a-base/characters.json":()=>O(()=>import("./characters-CtMd3iYx.js"),[],import.meta.url)}),Aa=Object.assign({"../data/stories/rumo-a-base/endings/endings.json":()=>O(()=>import("./endings-D8cs5FPR.js"),[],import.meta.url)}),Ta=Object.assign({"../data/stories/rumo-a-base/consequences.json":()=>O(()=>import("./consequences-C7XnY6Ta.js"),[],import.meta.url)}),he=new Map;function be(e,t){if(!he.has(e)){const r=t().catch(s=>{throw he.delete(e),s});he.set(e,r)}return he.get(e)}function ja(e,t){return`../data/stories/${e}/chapters/${t}.json`}function Ga(e){return`../data/stories/${e}/characters.json`}function Za(e){return`../data/stories/${e}/endings/endings.json`}function Ra(e){return`../data/stories/${e}/consequences.json`}async function Oe(e){return be(`characters:${e}`,async()=>{const t=Ia[Ga(e)];if(!t)throw new Error(`Os personagens da história "${e}" não foram encontrados.`);const s=(await t()).default;if(!s||!Array.isArray(s.characters)||s.characters.length===0)throw new Error(`Os personagens da história "${e}" estão em formato inválido.`);for(const a of s.characters)if(!a?.id||!a?.name)throw new Error(`Há um personagem sem id ou nome na história "${e}".`);return s.characters})}async function at(e,t){return be(`chapter:${e}:${t}`,async()=>{const r=Sa[ja(e,t)];if(!r)return null;const a=(await r()).default,i=await Oe(e);return bt(a,{characterIds:i.map(n=>n.id),title:`capítulo ${a?.number??t}`}),a})}async function qa(e){return be(`consequences:${e}`,async()=>{const t=Ta[Ra(e)];return t?(await t()).default:null})}async function Ee(e){return be(`endings:${e}`,async()=>{const t=Aa[Za(e)];if(!t)throw new Error(`Os finais da história "${e}" não foram encontrados.`);const s=(await t()).default,a=await Oe(e),i=await qa(e),n=i?.flags?Object.keys(i.flags):[];return Ca(s,{characterIds:a.map(l=>l.id),flagIds:n}),s})}let Na=0;const rt={short:`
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
    <path d="M196 196 C199 170 213 152 235 143 C223 158 215 178 213 201 C204 203 199 202 196 196Z" fill="#04090f"/>`};function Oa(e={}){return rt[e.hair]??rt.short}function Pa(e={},t="#7fb6d9"){return e.accessory==="whistle"?`
      <g transform="translate(214 402)">
        <path d="M0 0 Q-28 18 -22 44" fill="none" stroke="${t}" stroke-opacity="0.4" stroke-width="2"/>
        <circle cx="-22" cy="48" r="7" fill="none" stroke="${t}" stroke-opacity="0.5" stroke-width="2"/>
      </g>`:e.accessory==="notebook"?`
      <g transform="translate(320 432) rotate(-6)">
        <rect width="46" height="62" rx="3" fill="#060d13" stroke="${t}" stroke-opacity="0.32" stroke-width="1.6"/>
        <path d="M8 12 H38 M8 22 H38 M8 32 H30" stroke="${t}" stroke-opacity="0.26" stroke-width="1.4"/>
      </g>`:e.accessory==="headphones"?`
      <g fill="none" stroke="${t}" stroke-opacity="0.45" stroke-width="3">
        <path d="M196 214 C196 160 226 132 261 132 C297 132 326 160 326 214"/>
        <rect x="186" y="204" width="18" height="34" rx="7" fill="#050b12"/>
        <rect x="318" y="204" width="18" height="34" rx="7" fill="#050b12"/>
      </g>`:e.accessory==="apron"?`
      <g>
        <path d="M218 430 L304 430 L316 560 L206 560Z" fill="#0a1116" stroke="${t}" stroke-opacity="0.18" stroke-width="1.6"/>
        <path d="M236 430 L236 402 M286 430 L286 402" stroke="${t}" stroke-opacity="0.18" stroke-width="2"/>
      </g>`:""}function Da(e){return`
    <g fill="none" stroke="${e}" stroke-opacity="0.42" stroke-width="1.8">
      <rect x="222" y="210" width="34" height="24" rx="6"/>
      <rect x="268" y="210" width="34" height="24" rx="6"/>
      <path d="M256 222 H268 M222 218 L208 214 M302 218 L316 214"/>
    </g>`}function Qa({name:e="",role:t="",accent:r="#7fb6d9",deep:s="#1c3c55",portrait:a={},className:i="",caption:n=!0}={}){const l=`cast-${++Na}`,p=f(e||"Personagem"),w=f(dt(e));return`
  <figure class="cast-portrait ${i}" style="--cast-accent:${r};--cast-deep:${s}">
    <div class="cast-portrait__frame" role="img" aria-label="Retrato de ${p}">
      <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="${l}-bg" cx="50%" cy="26%" r="78%">
            <stop offset="0" stop-color="${s}" stop-opacity="0.92"/>
            <stop offset="0.55" stop-color="#080f18"/>
            <stop offset="1" stop-color="#02050a"/>
          </radialGradient>
          <linearGradient id="${l}-shirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#0b131e"/>
            <stop offset="0.6" stop-color="#060c13"/>
            <stop offset="1" stop-color="#02060a"/>
          </linearGradient>
          <linearGradient id="${l}-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="${r}" stop-opacity="0"/>
            <stop offset="0.48" stop-color="${r}" stop-opacity="0.72"/>
            <stop offset="1" stop-color="${r}" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="${l}-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="${r}" stop-opacity="0.24"/>
            <stop offset="0.55" stop-color="${r}" stop-opacity="0.06"/>
            <stop offset="1" stop-color="${r}" stop-opacity="0"/>
          </radialGradient>
          <filter id="${l}-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="20"/>
          </filter>
        </defs>

        <rect width="520" height="640" fill="url(#${l}-bg)"/>
        <ellipse cx="260" cy="250" rx="220" ry="240" fill="url(#${l}-halo)"/>
        <text x="260" y="366" text-anchor="middle" fill="${r}" opacity="0.05" font-family="'Cormorant Garamond Variable', Georgia, serif" font-size="330" font-weight="500">${w}</text>
        <g opacity="0.7" filter="url(#${l}-blur)">
          <ellipse cx="360" cy="252" rx="120" ry="180" fill="${r}" opacity="0.1"/>
        </g>

        <g>
          <path d="M236 276 L286 276 L294 380 L228 380Z" fill="#080e16"/>
          <path d="M68 640 C76 516 124 434 206 398 L260 374 L314 398 C396 434 444 516 452 640Z" fill="url(#${l}-shirt)"/>
          <path d="M218 360 C238 398 282 398 302 360 L294 344 L260 334 L226 344Z" fill="#04090f"/>
          <path d="M218 360 C238 398 282 398 302 360" fill="none" stroke="${r}" stroke-opacity="0.34" stroke-width="2.2"/>
          ${Pa(a,r)}

          <path d="M259 124 C296 124 323 153 325 193 C326 219 318 242 304 259 C293 273 278 283 260 286 C242 283 227 273 216 259 C202 242 194 219 195 193 C197 153 224 124 259 124Z" fill="#0a111a"/>
          ${Oa(a)}
          <path d="M324 204 C335 201 340 209 337 222 C334 235 327 241 320 238" fill="#080e16" opacity="0.9"/>
          <path d="M260 286 C280 282 297 269 307 253 C316 237 322 217 322 197 C321 229 308 259 288 275 C279 281 270 284 260 286Z" fill="#04090f" opacity="0.6"/>
          ${a.glasses?Da(r):""}
          <path d="M197 193 C198 164 214 140 239 129" fill="none" stroke="${r}" stroke-opacity="0.38" stroke-width="2.4"/>
          <path d="M199 205 C202 237 216 260 238 275" fill="none" stroke="${r}" stroke-opacity="0.24" stroke-width="1.8"/>
          <path d="M211 322 C233 340 287 340 309 322" fill="none" stroke="${r}" stroke-opacity="0.1" stroke-width="1.4"/>
          <path d="M84 640 C88 534 130 454 200 418" fill="none" stroke="url(#${l}-rim)" stroke-width="2.4" opacity="0.65"/>
        </g>

        <g fill="${r}" opacity="0.36">
          <circle cx="88" cy="184" r="1.3"/>
          <circle cx="408" cy="128" r="1.7" opacity="0.5"/>
          <circle cx="440" cy="318" r="1.1"/>
          <circle cx="116" cy="392" r="1.5" opacity="0.3"/>
        </g>
        <path d="M70 640 C80 548 116 468 182 426" fill="none" stroke="#d8e9f5" stroke-opacity="0.04" stroke-width="26"/>
      </svg>
      <span class="cast-portrait__glow"></span>
    </div>
    ${n?`<figcaption class="cast-portrait__caption">
            ${t?`<span class="cast-portrait__role">${f(t)}</span>`:""}
            <span class="cast-portrait__name">${p}</span>
          </figcaption>`:""}
  </figure>`}function wt(e,t,{speedMs:r=32,onDone:s}={}){if(!e)return{stop(){},restart(){}};const a=Array.from(t);let i=0,n=null,l=!1;e.classList.add("typewriter"),e.innerHTML='<span class="typewriter__text"></span><span class="typewriter__caret" aria-hidden="true"></span>';const p=e.querySelector(".typewriter__text");function w(){window.clearTimeout(n),n=null,p.textContent=t,l=!0,e.classList.add("is-complete"),s?.()}function x(){if(l)return;if(i>=a.length){w();return}p.textContent+=a[i];const m=a[i];i+=1;const u=".!?".includes(m)?r*6:",;:".includes(m)?r*3:r;n=window.setTimeout(x,u)}function d(){if(window.clearTimeout(n),n=null,i=0,l=!1,e.classList.remove("is-complete"),p.textContent="",!r){w();return}n=window.setTimeout(x,240)}return d(),{stop(){window.clearTimeout(n),n=null,l=!0},restart:d,complete:w}}const Se=["","I","II","III","IV","V","VI"],Ha={street:"Rua",home:"Casa",gate:"Portão",locker:"Vestiário",field:"Campo",stadium:"Estádio",tunnel:"Túnel"},Fa={street:"target",home:"user",gate:"lock",locker:"bookmark",field:"target",stadium:"star",tunnel:"arrowRight"};function Ba(){const e=document.createElement("main");return e.className="screen screen--centered",e.dataset.screen="journey",e.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${g("bookmark")}</span>
      <h2>Nenhuma jornada preparada</h2>
      <p>Escolha uma história e crie seu personagem para começar o Capítulo I.</p>
      <a class="btn btn--primary" href="#/stories">Explorar histórias</a>
    </div>`,{element:e,title:"Jornada",cleanup(){}}}function it(e){const t=document.createElement("main");return t.className="screen screen--centered",t.dataset.screen="journey",t.innerHTML=`
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${g("lock")}</span>
      <h2>Não foi possível retomar</h2>
      <p>${f(e)}</p>
      <a class="btn btn--primary" href="#/stories">Ver histórias disponíveis</a>
    </div>`,{element:t,title:"Jornada indisponível",cleanup(){}}}async function za(){const e=ee();if(!e)return Ba();const t=await qe(e.storyId);if(!t)return it("A história vinculada a esta jornada não está mais no catálogo.");if(t.availability!=="available")return it("A história vinculada a esta jornada está temporariamente indisponível.");const r=await Oe(t.id),s=z(),a=e.character,i=r.find(c=>c.id==="player")??{},n=new Map(r.map(c=>[c.id,{id:c.id,name:c.id==="player"?a.name:c.name,role:c.role??"",accent:c.id==="player"?a.accentValue??c.accent:c.accent,deep:c.deep??"#1c3c55",portrait:c.id==="player"?i.portrait??{}:c.portrait??{}}]));n.set("player",{...n.get("player")??{},name:a.name,role:"Você",accent:a.accentValue??"#7fb6d9",deep:"#1c3c55",portrait:i.portrait??{}});const l=document.createElement("main");l.className="screen screen--reader",l.dataset.screen="reader",l.innerHTML=`
    <div class="reader" data-reader>
      <div class="reader__backdrop" data-backdrop></div>
      <div class="reader__atmosphere" aria-hidden="true"></div>

      <header class="reader__top">
        <a class="reader__exit" href="#/menu" aria-label="Voltar ao menu">
          ${g("arrowLeft")}<span>Menu</span>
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
            Continuar ${g("arrowRight")}
          </button>
        </div>
      </section>

      <div class="reader__overlay" data-overlay hidden>
        <div class="reader__overlay-inner" data-overlay-inner></div>
      </div>
    </div>
  `;const p=l.querySelector("[data-reader]"),w=l.querySelector("[data-backdrop]"),x=l.querySelector("[data-chapter-label]"),d=l.querySelector("[data-chapter-title]"),m=l.querySelector("[data-progress-wrap]"),u=l.querySelector("[data-progress]"),v=l.querySelector("[data-scene-meta]"),k=l.querySelector("[data-location]"),I=l.querySelector("[data-time]"),E=l.querySelector("[data-portrait]"),R=l.querySelector("[data-panel]"),$=l.querySelector("[data-speaker]"),T=l.querySelector("[data-counter]"),A=l.querySelector("[data-text]"),N=l.querySelector("[data-actions]"),le=l.querySelector("[data-hint]"),y=l.querySelector("[data-next]"),M=l.querySelector("[data-overlay]"),S=l.querySelector("[data-overlay-inner]"),o={story:t,journey:e,character:a,castById:n,container:null,chapter:null,ending:null,isEnding:!1,scene:null,sceneId:null,lines:[],lineIndex:0,mode:"loading",typewriter:null,typed:!1,busy:!1,flags:new Set};let L=q(t.id)??Ie(t.id,"chapter-01");function G(){return L=q(t.id)??L,o.flags=new Set(L.flags),L}function Z(){return{name:a.name,first:a.name.split(/\s+/).filter(Boolean)[0]??a.name,age:a.age,originId:a.originId,originName:a.originName,traitIds:a.traitIds??[],flags:o.flags}}function D(){if(o.isEnding&&o.ending){x.textContent=`Final ${o.ending.letter}`,d.textContent=o.ending.title;return}o.chapter&&(x.textContent=`Capítulo ${Se[o.chapter.number]??o.chapter.number}`,d.textContent=o.chapter.title)}function K(){if(!o.container)return;const c=o.container.scenes??[],h=Math.max(0,c.findIndex(Q=>Q.id===o.scene?.id)),_=o.lines.length?(o.lineIndex+1)/o.lines.length:1,C=o.mode==="final"?100:Math.round(ze((h+_)/Math.max(c.length,1),0,1)*100);u.style.width=`${C}%`,m.setAttribute("aria-valuenow",String(C))}function we(){if(!o.lines.length){T.textContent="";return}T.textContent=`${String(o.lineIndex+1).padStart(2,"0")} / ${String(o.lines.length).padStart(2,"0")}`}function xe(c){const h=c.background?.kind??"field";return`
      <div class="reader-sigil">
        <span class="reader-sigil__icon">${g(Fa[h]??"spark")}</span>
        <span class="reader-sigil__kind">${f(Ha[h]??"Cena")}</span>
        <span class="reader-sigil__location">${f(c.location)}</span>
      </div>`}function j(c){if(c.type==="narration")return{label:"Narração",tone:"narration",cast:null};if(c.type==="thought")return{label:a.name,tone:"thought",cast:o.castById.get("player")};const h=o.castById.get(c.speaker)??{name:c.speaker??"Alguém",role:"",accent:"#8fb6c9",deep:"#233d4a",portrait:{}};return{label:h.name,tone:"dialogue",cast:h}}function ce(){const c=o.scene;if(!c||!o.lines.length){ke();return}const h=o.lines[o.lineIndex],_=J(h.text,Z()),C=j(h);$.className=`reader__speaker reader__speaker--${C.tone}`,$.textContent=C.label,A.className=`reader__text reader__text--${C.tone}`,C.cast?E.innerHTML=Qa({...C.cast,caption:!0,className:"cast-portrait--reader"}):E.innerHTML=xe(c),N.hidden=!0,N.innerHTML="",le.hidden=!1,y.hidden=!1,o.mode="scene",o.typed=!1,o.typewriter?.stop(),o.typewriter=wt(A,_,{speedMs:s.reducedMotion?0:ct(s.textSpeed),onDone:()=>{o.typed=!0,y.classList.add("is-ready")}}),y.classList.remove("is-ready"),we(),K(),Ce(c.id,o.lineIndex),G()}function xt(c){k.textContent=c.location,I.textContent=c.time,v.hidden=!1,p.style.setProperty("--reader-accent",c.background?.accent??"#7fb6d9")}function Lt(c){w.innerHTML=ne({kind:c.background?.kind??"field",idPrefix:`reader-${c.id}`,variant:c.background?.variant??"day",seed:c.background?.seed??7,accent:c.background?.accent??"#7fb6d9",veil:"bottom",className:"scene--reader"})}function te(c){const h=o.container?.scenes??[],_=h.find(C=>C.id===c)??h[0];_&&(o.scene=_,o.sceneId=_.id,o.lines=La(_,Z()),o.lineIndex=ze(o.lineIndex,0,Math.max(o.lines.length-1,0)),Lt(_),xt(_),ce())}function Pe(c){o.sceneId=c,o.lineIndex=0,o.mode="scene",Ce(c,0),G(),te(c)}function _t(c){o.mode="choice",N.hidden=!1,N.innerHTML=`
      <p class="reader__prompt">${g("spark")} O que você faz?</p>
      <div class="reader__choices">
        ${c.map((h,_)=>`
            <button class="reader-choice" type="button" data-choice="${f(h.id)}">
              <span class="reader-choice__index">${String(_+1).padStart(2,"0")}</span>
              <span class="reader-choice__text">${f(J(h.text,Z()))}</span>
              <span class="reader-choice__icon">${g("arrowRight")}</span>
            </button>`).join("")}
      </div>`,le.hidden=!0,y.hidden=!0,N.querySelectorAll("[data-choice]").forEach(h=>{h.addEventListener("click",_=>{_.stopPropagation();const C=c.find(Q=>Q.id===h.dataset.choice);C&&(Kt(C.id,C.effects??[]),G(),Pe(C.next))})})}function B(c,h=""){S.innerHTML=c,M.hidden=!1,p.classList.add("is-overlay"),h&&p.classList.add(`is-${h}`)}function Le(){M.hidden=!0,S.innerHTML="",p.classList.remove("is-overlay","is-interlude","is-final","is-loading")}function _e(c="Abrindo o próximo capítulo…"){B(`<div class="reader-loading">
        <span class="reader-loading__ring" aria-hidden="true"></span>
        <p>${f(c)}</p>
      </div>`,"loading")}function De(){const c=o.container,h=c.ending;if(!h)return;Jt(c.id,h.next??null),G(),o.mode="interlude";const _=ka(h,Z()),Q=o.story.chapters?.find(Me=>Me.id===h.next)?.number??"";B(`<div class="reader-interlude">
        <div class="reader-interlude__body">
          <p class="eyebrow"><span class="eyebrow__line"></span> ${f(h.eyebrow??"Fim do capítulo")}</p>
          <h2>${f(h.title??c.title)}</h2>
          <p class="reader-interlude__text">${f(J(h.text??"",Z()))}</p>
          ${_.length?`<ul class="reader-echoes">
                  ${_.map(Me=>`<li>${g("spark")}<span>${f(J(Me.text,Z()))}</span></li>`).join("")}
                </ul>`:""}
          ${h.nextTease?`<p class="reader-interlude__tease">${f(J(h.nextTease,Z()))}</p>`:""}
          <div class="reader-interlude__actions">
            ${h.resolveEnding?`<button class="btn btn--primary btn--large" type="button" data-resolve>
                    Ver o resultado ${g("arrowRight")}
                  </button>`:`<button class="btn btn--primary btn--large" type="button" data-advance-chapter>
                    Continuar para o Capítulo ${f(String(Q))} ${g("arrowRight")}
                  </button>`}
            <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
          </div>
        </div>
      </div>`,"interlude"),S.querySelector("[data-advance-chapter]")?.addEventListener("click",()=>Ct(h.next)),S.querySelector("[data-resolve]")?.addEventListener("click",()=>Et())}function Qe(c){ea(),G(),o.mode="final",K();const h=a.name,_=o.ending?.letter??c.letter??"?";B(`<div class="reader-final">
        <p class="reader-final__letter" aria-hidden="true">${f(_)}</p>
        <div class="reader-final__body">
          <p class="eyebrow"><span class="eyebrow__line"></span> ${f(c.eyebrow??"Final")}</p>
          <h2>${f(c.title??"O nome na lista")}</h2>
          <p class="reader-final__text">${f(J(c.text??"",Z()))}</p>
          <p class="reader-final__tone">${f(c.tone??"")}</p>
          <div class="reader-final__summary">
            <span>${f(h)}</span>
            <span aria-hidden="true">·</span>
            <span>${a.age} anos</span>
            <span aria-hidden="true">·</span>
            <span>${f(o.story.title)}</span>
          </div>
          <div class="reader-final__actions">
            <button class="btn btn--primary btn--large" type="button" data-replay>
              Jogar novamente ${g("refresh")}
            </button>
            <a class="btn btn--quiet" href="#/story/${f(o.story.id)}">Rever a história</a>
            <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
          </div>
        </div>
      </div>`,"final"),document.title=`Final ${_} · ${c.title??"Final"} · LIFE: YOUR STORY`,S.querySelector("[data-replay]")?.addEventListener("click",()=>St())}async function He(c){const h=await at(t.id,c);if(!h)throw new Error(`Capítulo "${c}" não encontrado.`);q(t.id)?.chapterId!==c&&Xt(c),G(),o.container=h,o.chapter=h,o.ending=null,o.isEnding=!1,o.sceneId=h.start,o.lineIndex=0,o.mode="scene",Ce(h.start,0),G(),D(),te(h.start)}async function kt(c,h=null){const C=(await Ee(t.id)).endings.find(Q=>Q.id===c);if(!C)throw new Error("O final desta jornada não foi encontrado.");o.container=C,o.ending=C,o.isEnding=!0,o.mode="ending",o.sceneId=h&&C.scenes.some(Q=>Q.id===h)?h:C.start,o.lineIndex=q(t.id)?.lineIndex??0,D(),te(o.sceneId)}async function Mt(c){const _=(await Ee(t.id)).endings.find(C=>C.id===c);if(!_)throw new Error("O final desta jornada não foi encontrado.");o.ending=_,o.container=_,o.isEnding=!0,D(),Qe(_.final)}async function Ct(c){if(!(o.busy||!c)){o.busy=!0,_e(`Abrindo o Capítulo ${Se[o.story.chapters?.find(h=>h.id===c)?.number]??""}…`);try{await He(c),Le(),document.title=`${o.chapter.title} · LIFE: YOUR STORY`}catch(h){console.error(h),B(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível abrir o próximo capítulo.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{o.busy=!1}}}async function Et(){if(!o.busy){o.busy=!0,_e("Lendo a lista…");try{const c=await Ee(t.id),{ending:h}=Ea([...o.flags],c);Wt(h.id,h.start),G(),o.container=h,o.ending=h,o.isEnding=!0,o.sceneId=h.start,o.lineIndex=0,o.mode="ending",Le(),D(),te(h.start),document.title=`${h.title} · LIFE: YOUR STORY`}catch(c){console.error(c),B(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível abrir o resultado.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{o.busy=!1}}}async function St(){if(!o.busy){o.busy=!0,_e("Voltando ao primeiro apito…");try{Ie(t.id,"chapter-01"),G(),o.isEnding=!1,o.ending=null,Le(),await He("chapter-01"),document.title=`${o.chapter.title} · LIFE: YOUR STORY`}catch(c){console.error(c),B(`<div class="reader-loading reader-loading--error">
          <p>Não foi possível reiniciar a jornada.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,"loading")}finally{o.busy=!1}}}function ke(){const c=o.scene;if(!c)return;const h=_a(c,Z());if(h.length){_t(h);return}if(c.next){Pe(c.next);return}if(o.isEnding){Qe(o.container.final);return}De()}function de(){if(o.mode==="scene"){if(!o.lines.length){ke();return}if(!o.typed){o.typewriter?.complete();return}if(o.lineIndex<o.lines.length-1){o.lineIndex+=1,ce();return}ke()}}async function It(){if(G(),L.endingComplete&&L.endingId){await Mt(L.endingId);return}if(L.endingId){await kt(L.endingId,L.sceneId);return}const c=L.chapterId??"chapter-01",h=await at(t.id,c);if(!h)throw new Error(`Capítulo "${c}" não encontrado.`);if(o.container=h,o.chapter=h,o.isEnding=!1,D(),L.chapterComplete){o.sceneId=h.scenes[0]?.id??h.start,De();return}const _=L.sceneId&&h.scenes.some(C=>C.id===L.sceneId)?L.sceneId:h.start;o.sceneId=_,o.lineIndex=L.lineIndex??0,te(_)}R.addEventListener("click",c=>{c.target.closest("button, a, [data-actions]")||de()}),p.addEventListener("click",c=>{c.target.closest("a, button, [data-overlay], .reader__top, .reader__scene-meta, .reader__portrait")||de()}),y.addEventListener("click",c=>{if(c.stopPropagation(),!o.typed){o.typewriter?.complete();return}de()});function Fe(c){c.defaultPrevented||c.target?.closest?.('input, textarea, select, [contenteditable="true"], button, a')||o.mode==="scene"&&(c.key===" "||c.key==="Enter"||c.key==="ArrowRight")&&(c.preventDefault(),de())}window.addEventListener("keydown",Fe);try{await It()}catch(c){console.error(c),B(`<div class="reader-loading reader-loading--error">
        <p>Não foi possível carregar esta parte da história.</p>
        <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
      </div>`,"loading")}const At=o.chapter?`Capítulo ${Se[o.chapter.number]??o.chapter.number} · ${o.chapter.title}`:o.ending?`Final ${o.ending.letter} · ${o.ending.title}`:t.title;return{element:l,title:At,cleanup(){o.typewriter?.stop(),window.removeEventListener("keydown",Fe)}}}const Va="Toda escolha deixa uma marca. Algumas, para sempre.",Ya=[{value:"slow",label:"Lenta"},{value:"normal",label:"Normal"},{value:"fast",label:"Rápida"},{value:"instant",label:"Instantânea"}];async function Ua(){const e=z(),t=ee();let r=null;const s=document.createElement("main");s.className="screen screen--settings",s.dataset.screen="settings",s.innerHTML=`
    <div class="page-shell">
      ${V({backHref:"#/menu",backLabel:"Menu",meta:"Configurações"})}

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
              ${g("refresh")} Reproduzir novamente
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
                ${Ya.map(m=>`
                    <label class="segmented__option">
                      <input type="radio" name="textSpeed" value="${m.value}" ${e.textSpeed===m.value?"checked":""} />
                      <span>${m.label}</span>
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
                <p data-journey-status>${t?`${f(t.character.name)} · ${f(t.storyTitle)}`:"Nenhuma jornada preparada neste navegador."}</p>
              </div>
              <div class="setting-row__action" data-journey-action>
                ${t?`<button class="btn btn--danger btn--small" type="button" data-clear-journey>${g("trash")} Apagar jornada</button>`:'<span class="settings-empty">Nenhum dado</span>'}
              </div>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Preferências</h3>
                <p>Retorna velocidade, movimento e atmosfera aos valores originais.</p>
              </div>
              <button class="btn btn--ghost btn--small" type="button" data-reset-settings>
                ${g("refresh")} Restaurar padrões
              </button>
            </div>
          </section>

          <p class="settings-saved" data-saved-note>
            ${g("check")} Alterações salvas automaticamente
          </p>
        </div>
      </div>
    </div>
  `;const a=s.querySelector("[data-settings-preview]"),i=s.querySelector("[data-replay-preview]"),n=s.querySelector("[data-journey-status]"),l=s.querySelector("[data-journey-action]");function p(){return z()}function w({replay:m=!0}={}){const u=p();r?.stop(),a.innerHTML='<span class="typewriter__text"></span><span class="typewriter__caret" aria-hidden="true"></span>';const v=u.reducedMotion?0:ct(u.textSpeed);r=wt(a,Va,{speedMs:v}),m&&r.restart()}function x(m){const u=p(),v=s.querySelector(`[data-toggle="${m}"]`),k=s.querySelector(`[data-switch-label="${m}"]`);v&&(v.setAttribute("aria-checked",String(u[m])),k&&(k.textContent=u[m]?"Ativado":"Desativado"))}s.querySelectorAll('input[name="textSpeed"]').forEach(m=>{m.addEventListener("change",()=>{m.checked&&(Be({textSpeed:m.value}),w())})}),s.querySelectorAll("[data-toggle]").forEach(m=>{m.addEventListener("click",()=>{const u=m.dataset.toggle,v=p();Be({[u]:!v[u]}),x(u),u==="reducedMotion"&&w()})}),i.addEventListener("click",()=>{w()}),s.querySelector("[data-reset-settings]").addEventListener("click",()=>{Gt();const m=p();s.querySelectorAll('input[name="textSpeed"]').forEach(u=>{u.checked=u.value===m.textSpeed}),x("reducedMotion"),x("atmosphere"),w(),ge("Configurações restauradas.",{tone:"success"})});function d(){s.querySelector("[data-clear-journey]")?.addEventListener("click",()=>{const m=ee();m&&mt({title:"Apagar jornada?",eyebrow:"Dados salvos",tone:"danger",body:`<p>O personagem <strong>${f(m.character.name)}</strong> e o ponto de partida de <strong>${f(m.storyTitle)}</strong> serão removidos deste dispositivo.</p><p class="modal__warning">Esta ação não pode ser desfeita.</p>`,actions:[{label:"Apagar jornada",variant:"danger",icon:"trash",onClick:()=>{Ut(),n.textContent="Nenhuma jornada preparada neste navegador.",l.innerHTML='<span class="settings-empty">Nenhum dado</span>',ge("Jornada apagada.",{tone:"success"})}},{label:"Manter jornada",variant:"ghost"}]})})}return d(),w({replay:!1}),{element:s,title:"Configurações",cleanup(){r?.stop()}}}async function Ka({path:e=""}={}){const t=document.createElement("main");return t.className="screen screen--not-found",t.dataset.screen="not-found",t.innerHTML=`
    <div class="page-shell">
      ${V({backHref:"#/menu",backLabel:"Menu",meta:"Página não encontrada"})}
      <div class="not-found">
        <p class="eyebrow"><span class="eyebrow__line"></span> Caminho interrompido</p>
        <p class="not-found__code" aria-hidden="true">404</p>
        <h1 tabindex="-1" data-autofocus>Esta página ainda não foi escrita.</h1>
        <p class="not-found__lead">
          O endereço <code>${f(e||"/")}</code> não faz parte desta jornada. Volte ao menu ou explore o catálogo.
        </p>
        <div class="not-found__actions">
          <a class="btn btn--primary" href="#/menu">Voltar ao menu ${g("arrowRight")}</a>
          <a class="btn btn--quiet" href="#/stories">Ver histórias</a>
        </div>
      </div>
    </div>
  `,{element:t,title:"Página não encontrada",cleanup(){}}}const Ja=[{pattern:"/",screen:zt},{pattern:"/menu",screen:ra},{pattern:"/stories",screen:pa},{pattern:"/story/:id",screen:ua},{pattern:"/create/:id",screen:va},{pattern:"/journey",screen:za},{pattern:"/settings",screen:Ua}];function st(){const e=window.location.hash.replace(/^#/,"");if(!e)return"/";const t=e.split("?")[0];return t.startsWith("/")?t:`/${t}`}function Xa(e){try{return decodeURIComponent(e)}catch{return e}}function Wa(e){const t=e.split("/").filter(Boolean);for(const r of Ja){const s=r.pattern.split("/").filter(Boolean);if(s.length!==t.length)continue;const a={};let i=!0;for(let n=0;n<s.length;n+=1){const l=s[n],p=t[n];if(l.startsWith(":"))a[l.slice(1)]=Xa(p);else if(l!==p){i=!1;break}}if(i)return{screen:r.screen,params:a}}return null}function er({path:e,error:t,retry:r}){console.error(`Falha ao renderizar ${e}:`,t);const s=document.createElement("main");return s.className="screen screen--error",s.dataset.screen="error",s.innerHTML=`
    <div class="page-shell">
      ${V({backHref:"#/menu",backLabel:"Menu",meta:"Erro de carregamento"})}
      <div class="state-panel state-panel--wide state-panel--error" role="alert">
        <span class="state-panel__icon">${g("refresh")}</span>
        <p class="eyebrow">Algo saiu do caminho</p>
        <h1 tabindex="-1" data-autofocus>Não foi possível carregar esta tela.</h1>
        <p>O conteúdo encontrou um problema inesperado. Você pode tentar novamente ou voltar ao menu.</p>
        <div class="state-panel__actions">
          <button class="btn btn--primary" type="button" data-retry>${g("refresh")} Tentar novamente</button>
          <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
      </div>
    </div>`,s.querySelector("[data-retry]").addEventListener("click",r),{element:s,title:"Erro de carregamento",cleanup(){}}}function tr({root:e,onNavigate:t}){let r=0,s=null,a=!0,i=!1;const n=document.createElement("p");n.className="sr-only",n.id="route-live",n.setAttribute("aria-live","polite"),document.body.append(n);const l=document.createElement("div");l.className="route-progress",l.setAttribute("aria-hidden","true"),document.body.append(l);function p(u){n.textContent="",window.setTimeout(()=>{n.textContent=u},80)}function w(u){const v=u.querySelector("[data-autofocus]")??u.querySelector("h1");v&&(v.hasAttribute("tabindex")||v.setAttribute("tabindex","-1"),v.focus({preventScroll:!0}))}async function x(){const u=st(),v=++r,k=Wa(u);e.setAttribute("aria-busy","true");const I=window.setTimeout(()=>{v===r&&l.classList.add("is-active")},160);try{const E=k?await k.screen({params:k.params,path:u}):await Ka({path:u});if(v!==r)return;window.clearTimeout(I),l.classList.remove("is-active");const R=document.documentElement.dataset.motion==="reduced",$=e.firstElementChild;if(!!$&&!a&&!R&&($.classList.add("is-leaving"),e.classList.add("is-transitioning"),await Ve(240),v!==r))return;s?.cleanup?.(),e.replaceChildren(E.element),e.classList.remove("is-transitioning"),e.setAttribute("aria-busy","false"),E.element.classList.add("screen--enter"),Ye(E.title),p(E.title??"Tela inicial"),window.scrollTo({top:0,left:0,behavior:"auto"}),s=E,a?a=!1:window.setTimeout(()=>{v===r&&w(E.element)},R?0:90),t?.(E,u)}catch(E){if(v!==r)return;window.clearTimeout(I),l.classList.remove("is-active"),e.setAttribute("aria-busy","false");const $=er({path:u,error:E,retry:()=>x()}),T=e.firstElementChild,A=document.documentElement.dataset.motion==="reduced";if(T&&!A&&(T.classList.add("is-leaving"),await Ve(240),v!==r))return;s?.cleanup?.(),e.replaceChildren($.element),$.element.classList.add("screen--enter"),Ye($.title),p($.title),s=$,w($.element),t?.($,u)}}function d(){return i?Promise.resolve():(i=!0,window.addEventListener("hashchange",()=>{x()}),x())}function m(u,{replace:v=!1}={}){const k=u.startsWith("#")?u:`#${u}`;if(window.location.hash===k){x();return}v?(window.history.replaceState(null,"",k),x()):window.location.hash=k}return{start:d,render:x,navigate:m,refresh:x,get currentPath(){return st()}}}function ar(){Ge();const e=document.getElementById("app"),t=document.getElementById("boot");if(!e)throw new Error("Elemento #app não encontrado.");const r=tr({root:e,onNavigate:()=>{!t||t.classList.contains("is-hidden")||window.setTimeout(()=>{t.classList.add("is-hidden"),document.body.classList.add("is-ready"),window.setTimeout(()=>t.remove(),760)},320)}});return r.start(),r}ar();
