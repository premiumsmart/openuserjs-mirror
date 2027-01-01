// ==UserScript==
// @name         OLX Porównywarka
// @name:pl      OLX Porównywarka
// @name:en      OLX Compare
// @homepageURL  https://greasyfork.org/pl/scripts/585174
// @namespace    https://www.olx.pl/
// @version      1.2.3
// @description  Porównanie 2–5 ofert, różnice parametrów, koszty najmu ze źródłami i prywatne notatki. Statystyki cen, sortowanie listy oraz opcjonalny tryb ciemny całego OLX.
// @description:pl Porównanie 2–5 ofert, różnice parametrów, koszty najmu ze źródłami i prywatne notatki. Statystyki cen, sortowanie listy oraz opcjonalny tryb ciemny całego OLX.
// @description:en Compare 2–5 OLX.pl listings, category-specific details and rental costs with sources and corrections. List price statistics, private notes and optional dark mode. Polish interface.
// @author       Oskar
// @license      MIT
// @match        https://www.olx.pl/*
// @icon         data:image/x-icon;base64,AAABAAEAQEAAAAEAIAB5BwAAFgAAAIlQTkcNChoKAAAADUlIRFIAAABAAAAAQAgGAAAAqmlx3gAAB0BJREFUeJztW2lwFEUU3mySTUIuyEEgXJudWYLyg0ihEAQUgRiCHCGgBUShQKQwHClAuYpI+UMMN0KEKtASSrBQ7lPAIIUGKbkiBAjZ2eXc2VLxAC2tEqF9PbMbJjs7PTObycygdtX3Z3f6+L5+/d7rnh6L5f/S9CXb57bSLENRXlceYAJgDmARYDlgJWAxYAGgBFBIs64cJ8vEGT3usAv9gycCSGQBmYmArYCfAUgl7gG+AswF5Dp9jM1oXrIFZjnZP8N7AT+GQVoKfwBOARbSXibbaJ6iAsQTYHAzAbWABxoSD4XbgA+xhRnN20J7XTa/mTM6EA/GHcD7IH5LQ8hTLOOEARwB3NeZeDC8FOsaCk7TqgtxJ+uxQqfj/TNgJHEh8CRsAv+Q3KTkKZ87HjoqN8GsSwGiBtOpScg7WXcUdLDDBCTlcA18U2dNycN6bwENHzIBOaXwwZh7akPe546l+GTGaFJqcQNEaNxyoFl3JDS0wQRkwsVVECEj/NlnXeMo/eO71tgFIqhPo6HS41D5NxMQ0AKl6sh7GbzuD5tg4FoBNmNMjgoBXJMo88b6cHGY9rkjZclDbt2cwh7U+AFrDby9Hqxk9mfrPbjMz/eg1rs/E6FdVaXWfX0DExwrTZ5l0uGhOl0FuFmHop8vQJYu3URInDVT6/7+AhSRZv9VSu+wp68AGNtJAqjy/PaaUyh19UqUUFKCYopGouiCwcg2ZBiKGzsOJS+YjzIP7DKjAPh4TpwhgvlnUwrP7uyXz6GkuXNQRLceIQcuhK2wCGXu32kmATDEeQHFn8jKVm69dzuy5vaWJS4i88Ys5Lh22SwCVIUSQHarm/HJJhTRtbtq8gE0Gz8BRLhkBgEeQDRIrSdP+zzRlEza26byAJh8btjkhaQc1y+rFiBj80eo+dsL65G6ahnKYi40GGP6hnUNnklZWt6wr4bIE85+R/KaP4tiho9oNHkMbEEZWz9WLUDCtGkN/895EiWUlqIs13nu/9QVS0XWGdm3P8pyX5DiNV0owECSAOnr12pCPoDY0cXI4a5pnAB+EeJfL0EpS95Flq5Pif6XEWCNUIDXpMg7rl5EsWOKZUlZe/ZB0YOGoKh+ecjyhHgwwQOvjwyNEUDQXqjfZQSoFAowT0qAdiePkcMdNsUpU1CH898i6lYdJ1jGlo0osndfogh4jaoRIGn2m6otLbrgBW48EtxcQgHKpQRotW0LsROc9Dg8NSEjBqlezMiXVAlgv3AKxRW/rJh81ICBqO2xQ6RIcFcowArJ9Q+eldRRWsWq0B3cvIKsTz9DGGA+eOhaVWHQfvE0+I8x8uTzBqI2R/bLhcJ7ygSQcYBYIKm6kX0HSA+yfz6fGKnJA2CJJc2fJysAdrJZtdWqBJBcAnKmnFA6nZvt4HptKg8S69mGFnKEFAsAfTRfWCbp8EItTXvtOZIAdxQ5QbyOiJ1C7E1bV8GT8ddpf6aKI0gaYD05hQK0KH9HMfl6EV4Zyy+z0NwYoQATpQTAiYZt2HDZzvAuMHHGDC7dtXbvJft8q083axcGJSATBr8QClBAWi8tyhep7pyE6PxBXHaphQDY28eOCu0YZQSoEArgJAnQ4dwJFPWctENTi7S1qwVrO3wBbEMKUfvTX3P5fvykSWoFmPZwM8S68WboV5IIeDMim+EpXJdZV6pVC5CybDFXN4D4yZNRuxNHHy5V5jz3vPAZfFBDSIT6B2+HdxHDBji55LIFjSIfBUQ7VJ9s2K7iKFDHRxshQoxR9hke92E7nB4swGSiAADHjdqQuy4lwJlf+7MnxO0acx5w3BJc4MfHAL8oaaD1nm0oprBIUVjC2WDyW2WQLkuYojECzBAJkP29OwL+OKi0Eex48Nk9dk74MDSy17PI2qMXsub24Rxm7KjRKGX5EmSvOU1uS38BfqK9rtBX7Sh+W6z6lRg+5sLeuO3xI+CYvkT2S2eV19dfgJ0hyfMCMKnwgKeJzM4MAvwNeFFSAL8VzNJVAPDcLTd+ALnBGhEy9+3Qur8q2sfEEAWA8JBI/TtfjuLZzyeSF1gBfkfwqN8MCcZRmFz51+OcFXi5zPBRuhUmhzu02vuDFOvqTIV3zd1swJY81ellIlQJ4F8KeJv8qN8U2UeR7gSQCpgNvh1aYQIS4eIKIPxrcpwI/LcA20xARi1wJOvSKPKB4r8qu9sEpJTiFviw7pqQDxSwhCRoeDtl/vCIP97opin5hyJ4YqDx90xAUgrVsNFxNgl5YYGOigF3TUBYiPVgpc2anHygQGcO6PSkCZbEbdjEjdCNuLB09DFWcDajKWP2Dn8CluOLnYaQFxba546j+Jcrbh2I45ssGyEy0UbzFhWnj/usBlsE/nDydw1J42z0DKAMZjzNaJ6yBfbceDOFr91N5GbL6/qO4m9pKiWM/cp1wB6K/3S2J826Eo3mFXaBweMcAr98CXw8PVUC+GR6GCAHwlnLTj6PPt8C/pfLP0jaXmwtxpgUAAAAAElFTkSuQmCC
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @noframes
// @downloadURL https://openuserjs.org/install/premiumsmart/OLX_Por%C3%B3wnywarka.user.js
// @updateURL https://openuserjs.org/meta/premiumsmart/OLX_Por%C3%B3wnywarka.meta.js
// ==/UserScript==

(function startOlxModule() {
  'use strict';

// ==OLX-THEME-START-START==
/* Wczesne tło przed startem aplikacji. Bez tokenów OLX i bez skanowania strony. */
function bootstrapOlxTheme() {
  const THEME_KEY = 'olxpt:v2:theme';
  const STYLE_ID = 'olxs-page-early-style';
  const ATTRIBUTE = 'data-olxs-early-theme';
  const READY_EVENT = 'olxs:page-theme:ready';
  const media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let disposed = false, observer = null, style = null, markedRoot = null;

  function isDark() {
    try {
      const choice = JSON.parse(localStorage.getItem(THEME_KEY));
      return choice === 'dark' || (choice === 'system' && media?.matches === true);
    } catch { return false; }
  }
  function fullThemeStarted() {
    // Markery modułów istnieją także przy oryginalnym motywie. Później
    // wstrzyknięty skrypt nie może odtworzyć zakończonego bootstrapu.
    return !!document.querySelector('#olxs-page-style,meta[name="olxs-page-module"]');
  }
  function cleanup() {
    if (disposed) return;
    disposed = true;
    observer?.disconnect(); observer = null;
    document.removeEventListener(READY_EVENT, cleanup);
    window.removeEventListener('olxpt:storage', onLocalStorage);
    window.removeEventListener('storage', onStorage);
    media?.removeEventListener?.('change', onMedia);
    // Instancja usuwa wyłącznie własny węzeł. Pozostałe skrypty są pasywne.
    style?.remove(); style = null;
    if (markedRoot?.getAttribute(ATTRIBUTE) === 'dark') markedRoot.removeAttribute(ATTRIBUTE);
    markedRoot = null;
  }
  function mount() {
    if (disposed) return;
    if (!isDark() || fullThemeStarted()) { cleanup(); return; }
    const root = document.documentElement, head = document.head;
    const existing = document.getElementById(STYLE_ID);
    if (existing && existing !== style) { cleanup(); return; }
    if (root) {
      if (!style) {
        style = document.createElement('style'); style.id = STYLE_ID;
        style.setAttribute('data-olxpt-ui', '');
        style.textContent = `html[${ATTRIBUTE}="dark"],html[${ATTRIBUTE}="dark"] body { background-color:#121212 !important; color-scheme:dark; }`;
      }
      const parent = head || root;
      if (style.parentNode !== parent) parent.appendChild(style);
      if (markedRoot && markedRoot !== root && markedRoot.getAttribute(ATTRIBUTE) === 'dark') markedRoot.removeAttribute(ATTRIBUTE);
      markedRoot = root;
      if (root.getAttribute(ATTRIBUTE) !== 'dark') root.setAttribute(ATTRIBUTE, 'dark');
    }
    if (root && head) { observer?.disconnect(); observer = null; }
    else if (!observer) {
      // document-start może wyprzedzić utworzenie html/head. Obserwacja
      // kończy się natychmiast po ich pojawieniu; nie tworzymy ich ręcznie.
      observer = new MutationObserver(mount);
      observer.observe(document, { childList:true, subtree:true });
    }
  }
  function onStorage(event) { if (event.key === THEME_KEY || event.key === null) mount(); }
  function onLocalStorage(event) { if (event.detail?.key === THEME_KEY) mount(); }
  function onMedia() { mount(); }

  if (!isDark() || fullThemeStarted() || document.getElementById(STYLE_ID)) return cleanup;
  document.addEventListener(READY_EVENT, cleanup);
  window.addEventListener('olxpt:storage', onLocalStorage);
  window.addEventListener('storage', onStorage);
  media?.addEventListener?.('change', onMedia);
  mount();
  return cleanup;
}

  // Tło przed pierwszym renderem; narzędzia dopiero po zbudowaniu dokumentu.
  if (document.readyState === 'loading') {
    bootstrapOlxTheme();
    document.addEventListener('DOMContentLoaded', startOlxModule, { once: true });
    return;
  }
// ==OLX-THEME-START-END==

// ==OLX-SUITE-SHARED-START==
/* Motyw natywnej strony OLX. Jeden właściciel niezależnie od izolacji userscriptów. */
function installOlxPageTheme({ moduleId, read, listen }) {
  const THEME_KEY = 'olxpt:v2:theme';
  const PRIORITIES = ['assistant', 'compare', 'seller'];
  const MARKER_NAME = 'olxs-page-module';
  const CHANGE_EVENT = 'olxs:page-theme:modules';
  const STYLE_ID = 'olxs-page-style';
  const ATTR_PREFIX = 'data-olxs-page-';
  const PAINT_ATTRIBUTES = ['bg', 'ink', 'gradient', 'border-top', 'border-right', 'border-bottom', 'border-left', 'icon-fill', 'icon-stroke'].map(name => ATTR_PREFIX + name);
  const BASE_SKIP = '[data-testid="app-header"],[data-testid="olx-logo-link"],[data-olxpt-ui],.olxs-root,script,style,link,meta,noscript,img,picture,video,audio,canvas,iframe,object,embed,[data-testid="map-container"],[data-testid="map-view"],[data-cy="map"]';
  const SKIP = BASE_SKIP + ',svg,[role="img"]';
  const MAX_FRAME_NODES = 220;
  const MAX_FRAME_MS = 7;
  const root = document.documentElement;
  const head = document.head;
  if (!PRIORITIES.includes(moduleId) || !root || !head) return { refresh() {}, dispose() {}, get owner() { return null; }, get active() { return false; } };

  const token = `${moduleId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  const marker = document.createElement('meta');
  marker.setAttribute('name', MARKER_NAME);
  marker.setAttribute('content', moduleId);
  marker.setAttribute('data-olxs-instance', token);
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let owns = false, active = false, disposed = false, frame = null;
  let elected = null, queue = [], queueIndex = 0;
  const queued = new Set();
  const marked = new Set();
  const preservedMaps = new WeakSet();
  // Obie nazwy tokenów są obecne w aktualnym OLX (Nexus i nowszy frontend).
  // Dzięki nim podstawowy tekst/tła nie czekają na skan starszych komponentów.
  const nativeRoles = { BackgroundPrimary: '#1B1B1B', BackgroundSecondary: '#121212', BackgroundElevated: '#262626', ForegroundPrimary: '#E7E7E7', ForegroundSecondary: '#B5B5B5', ForegroundPlaceholder: '#B5B5B5', ForegroundActionPrimary: '#D4D4D4', BorderStrong: '#737373', BorderMedium: '#626262', BorderSubtle: '#424242' };
  let nativeTokens = null;

  /* Neutralne i jasne pastelowe powierzchnie; zdjęcia i nagłówek mają osobne wyjątki. */
  function rgba(value) {
    if (typeof value !== 'string') return null;
    const match = value.trim().match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
    if (!match) return null;
    const rgb = match.slice(1, 4).map(Number);
    if (rgb.some(n => !Number.isFinite(n) || n < 0 || n > 255)) return null;
    const alpha = match[4] == null ? 1 : match[4].endsWith('%') ? Number(match[4].slice(0, -1)) / 100 : Number(match[4]);
    if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) return null;
    const max = Math.max(...rgb), min = Math.min(...rgb);
    const light = (rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722) / 255;
    const neutral = max - min <= 32 || (min >= 210 && max - min <= 45);
    const brandInk = max <= 115 && rgb[1] >= rgb[0] && rgb[2] >= rgb[0] && Math.abs(rgb[1] - rgb[2]) <= 38;
    return { rgb, alpha, light, neutral, brandInk };
  }
  function backgroundKind(color) {
    if (!color || color.alpha < .12) return null;
    // Ciemna zieleń kontrolek przechodzi na grafit; nagłówek marki jest pomijany.
    // Nie przejmujemy półprzezroczystych czarnych zasłon ani kolorów mediów.
    if (color.brandInk && color.alpha >= .85 && color.light < .30 && Math.max(...color.rgb) - Math.min(...color.rgb) >= 12) return 'surface';
    // Np. #C8F8F6 w „Zapisz to wyszukiwanie” i „Popularne wyszukiwania”.
    // Globalne tokeny tekstu są już ciemnego motywu, więc pozostawienie tego tła
    // tworzyłoby jasny tekst na jasnej powierzchni. Nasycone barwy marki nie pasują.
    if (color.light > .75 && Math.min(...color.rgb) >= 150 && Math.max(...color.rgb) - Math.min(...color.rgb) <= 105 && !color.neutral) return 'alternate';
    if (!color.neutral || color.light < .30) return null;
    return color.light > .98 ? 'surface' : color.light > .78 ? 'ground' : 'alternate';
  }
  function inkKind(color) {
    if (!color || color.alpha < .08 || (!color.neutral && !color.brandInk)) return null;
    return color.light >= .32 && color.light < .75 ? 'muted' : 'text';
  }
  function neutralGradient(value) {
    if (!value || value === 'none' || /url\(/i.test(value) || !/gradient\(/i.test(value)) return false;
    const colors = [...value.matchAll(/rgba?\([^)]*\)/gi)].map(match => rgba(match[0])).filter(color => color && color.alpha >= .1);
    return colors.length >= 2 && colors.every(color => backgroundKind(color));
  }
  function functionalIcon(svg) {
    if (!svg || svg.closest(BASE_SKIP)) return false;
    const rect = svg.getBoundingClientRect();
    if (!(rect.width > 0 && rect.height > 0 && rect.width <= 48 && rect.height <= 48)) return false;
    const identity = [svg.getAttribute('data-testid'), svg.getAttribute('data-cy'), svg.getAttribute('id'), svg.getAttribute('aria-label'), svg.querySelector('title')?.textContent].filter(Boolean).join(' ');
    const parentLabel = [svg.parentElement?.getAttribute('aria-label'), svg.parentElement?.getAttribute('data-testid')].filter(Boolean).join(' ');
    const description = identity + ' ' + parentLabel;
    if (/logo|logotyp|brand|illustrat|ilustrac|avatar|\bolx\b/i.test(identity) || /logo|logotyp|brand/i.test(parentLabel)) return false;
    return !!svg.closest('button,a,summary,label,form,[role="button"],[role="combobox"],[role="checkbox"],[role="search"]') ||
      !!svg.closest('[data-testid="map-aside-section"],[data-testid="ad-location"],[data-testid="location-date"]') ||
      /search|location|chevron|arrow|close|cross|filter|sort|check|magnif|icon/i.test(description);
  }
  function clearIconMarks(svg) {
    for (const element of [svg, ...svg.querySelectorAll('[data-olxs-page-icon-fill],[data-olxs-page-icon-stroke]')]) {
      element.removeAttribute('data-olxs-page-icon-fill'); element.removeAttribute('data-olxs-page-icon-stroke');
      marked.delete(element);
    }
  }
  function skip(element) {
    if (!element || element.nodeType !== 1) return true;
    const map = element.closest('[data-testid="open-dialog"]');
    if (map && map.querySelector('[aria-roledescription="mapa"],[aria-roledescription="map"]')) {
      if (!preservedMaps.has(map)) {
        for (const node of [map, ...map.querySelectorAll(PAINT_ATTRIBUTES.map(name => `[${name}]`).join(','))]) {
          for (const name of PAINT_ATTRIBUTES) node.removeAttribute(name);
          marked.delete(node);
        }
        preservedMaps.add(map);
      }
      return true;
    }
    const svg = element.closest('svg');
    if (!svg) return !!element.closest(SKIP);
    const usable = functionalIcon(svg);
    if (!usable && element === svg) clearIconMarks(svg);
    return !usable;
  }
  function themeIsDark() {
    const preference = read(THEME_KEY, 'original');
    return preference === 'dark' || (preference === 'system' && media.matches);
  }
  function ownerMarker() {
    const markers = [...head.querySelectorAll(`meta[name="${MARKER_NAME}"]`)];
    return markers.filter(item => PRIORITIES.includes(item.getAttribute('content')))
      .sort((a, b) => PRIORITIES.indexOf(a.getAttribute('content')) - PRIORITIES.indexOf(b.getAttribute('content')))[0] || null;
  }
  function isOurStyle(style) { return style?.getAttribute('data-olxs-owner') === token; }
  function ensureStyle() {
    if (!nativeTokens) {
      const source = document.querySelector?.('[data-testid="app-header"]') || root;
      const computed = getComputedStyle(source);
      nativeTokens = [];
      for (const [role, darkValue] of Object.entries(nativeRoles)) {
        const kebab = role.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
        for (const name of ['--colors' + role, '--color' + kebab]) {
          const original = computed.getPropertyValue?.(name)?.trim();
          if (original && (/^#[a-f\d]{3,8}$/i.test(original) || rgba(original))) nativeTokens.push({ name, original, darkValue });
        }
      }
    }
    let style = document.getElementById(STYLE_ID);
    if (!style) { style = document.createElement('style'); style.id = STYLE_ID; head.appendChild(style); }
    style.setAttribute('data-olxs-owner', token);
    const dark = 'html[data-olxs-page-theme="dark"]';
    const css = `
      ${dark} { color-scheme:dark; background:#121212 !important; }
      ${dark} body { background-color:#121212 !important; color:#E7E7E7; }
      ${dark} { ${nativeTokens.map(item => `${item.name}:${item.darkValue} !important;`).join(' ')} }
      ${dark} [data-testid="app-header"] { ${nativeTokens.map(item => `${item.name}:${item.original} !important;`).join(' ')} }
      ${dark} [data-olxs-page-bg="surface"] { background-color:#1B1B1B !important; }
      ${dark} [data-olxs-page-bg="ground"] { background-color:#121212 !important; }
      ${dark} [data-olxs-page-bg="alternate"] { background-color:#262626 !important; }
      ${dark} [data-olxs-page-bg="illustration"] { background-color:#E7E7E7 !important; border-radius:12px; }
      ${dark} [data-olxs-page-ink="text"] { color:#E7E7E7 !important; }
      ${dark} [data-olxs-page-ink="muted"] { color:#B5B5B5 !important; }
      ${dark} [data-olxs-page-ink="accent"] { color:#D4D4D4 !important; }
      ${dark} [data-olxs-page-ink="on-light"] { color:#1B1B1B !important; }
      ${dark} [data-olxs-page-icon-fill="light"] { fill:#E7E7E7 !important; }
      ${dark} [data-olxs-page-icon-stroke="light"] { stroke:#E7E7E7 !important; }
      ${dark} [data-olxs-page-icon-fill="dark"] { fill:#1B1B1B !important; }
      ${dark} [data-olxs-page-icon-stroke="dark"] { stroke:#1B1B1B !important; }
      ${dark} [data-olxs-page-gradient="neutral"] { background-image:none !important; }
      ${dark} [data-olxs-page-border-top] { border-top-color:#424242 !important; }
      ${dark} [data-olxs-page-border-right] { border-right-color:#424242 !important; }
      ${dark} [data-olxs-page-border-bottom] { border-bottom-color:#424242 !important; }
      ${dark} [data-olxs-page-border-left] { border-left-color:#424242 !important; }
      ${dark} [data-olxs-page-border-top="strong"] { border-top-color:#737373 !important; }
      ${dark} [data-olxs-page-border-right="strong"] { border-right-color:#737373 !important; }
      ${dark} [data-olxs-page-border-bottom="strong"] { border-bottom-color:#737373 !important; }
      ${dark} [data-olxs-page-border-left="strong"] { border-left-color:#737373 !important; }
      ${dark} :is(input,textarea):not([data-olxpt-ui])::placeholder { color:#B5B5B5; opacity:1; }
      ${dark} :is(input,select,textarea) { accent-color:#D4D4D4; }
      ${dark} :is(input,textarea) { caret-color:currentColor; }
      ${dark} [data-testid="ad-report-button"] { color:#FFB4B4 !important; }
      ${dark} :is([data-testid="trader-tooltip"],[data-nx-name="Tooltip"]) { background-color:#262626 !important; border:1px solid #626262 !important; box-shadow:0 8px 24px #00000080; }
      /* Statyczna ikona lokalizacji jest plikiem SVG w img, nie zdjęciem oferty.
         Kontrastowa podkładka zachowuje jej oryginalny kolor i nie używa filtra. */
      ${dark} img[alt="Location"][src^="/app/static/media/location."][src$=".svg"] { background-color:#E7E7E7; padding:2px; border-radius:50%; box-sizing:border-box; }
      ${dark} [data-testid="seo-popular-searches"] img[src^="/app/static/media/happy."][src$=".svg"] { background-color:#E7E7E7; border-radius:8px; }
    `;
    if (style.textContent !== css) style.textContent = css;
    root.setAttribute('data-olxs-page-theme', 'dark');
    // Pełny styl już maluje to samo tło. Oddanie startowego stylu w tym samym
    // zadaniu nie zostawia jasnej klatki i nie zmienia natywnych tokenów OLX.
    document.getElementById('olxs-page-early-style')?.remove();
    root.removeAttribute('data-olxs-early-theme');
    document.dispatchEvent(new Event('olxs:page-theme:ready'));
  }
  function contrastBackdrop(element, ownStyle) {
    // Odczytuj najbliższe nieprzezroczyste tło. Samo pominięcie koloru tekstu
    // nie wystarcza: jego odziedziczony token mógł już zostać rozjaśniony.
    let ancestor = element, style = ownStyle;
    for (let depth = 0; ancestor && ancestor !== root && depth < 10; depth++, ancestor = ancestor.parentElement) {
      if (depth) style = getComputedStyle(ancestor);
      if (/url\(/i.test(style.backgroundImage || '')) return 'image';
      const color = rgba(style.backgroundColor);
      if (color && color.alpha >= .8) return !backgroundKind(color) && !color.neutral && color.light > .5 ? 'light' : null;
    }
    return null;
  }
  function paint(element) {
    if (element === root || element === document.body) return;
    // Usuń wyłącznie własne znaczniki przed ponownym odczytem. Nigdy nie
    // zmieniamy inline style, href, src, srcset, filtrów obrazów ani klas OLX.
    for (const name of PAINT_ATTRIBUTES) if (element.hasAttribute(name)) element.removeAttribute(name);
    const style = getComputedStyle(element);
    const svg = element.closest('svg');
    if (svg) {
      const backdrop = contrastBackdrop(svg, getComputedStyle(svg));
      if (backdrop !== 'image') {
        for (const property of ['fill', 'stroke']) {
          const color = rgba(style[property]);
          if (color && color.alpha >= .12 && (color.neutral || color.brandInk) && (backdrop === 'light' || color.light < .48)) {
            element.setAttribute(`${ATTR_PREFIX}icon-${property}`, backdrop === 'light' ? 'dark' : 'light'); marked.add(element);
          }
        }
      }
      return;
    }
    const bg = rgba(style.backgroundColor);
    const values = {};
    const background = backgroundKind(bg);
    if (background && !/url\(/i.test(style.backgroundImage || '')) values.bg = background;
    // Mała dekoracja OLX zachowuje oryginalny plik oraz kolory. Jasna podkładka
    // utrzymuje widoczność jej ciemnego konturu po przyciemnieniu panelu.
    if (/\/app\/static\/media\/happy_(?:desktop|mobile)\.[a-z\d]+\.svg/i.test(style.backgroundImage || '') &&
        parseFloat(style.width) <= 128 && parseFloat(style.height) <= 128) values.bg = 'illustration';
    const text = inkKind(rgba(style.color));
    const backdrop = text && contrastBackdrop(element, style);
    if (text && backdrop !== 'image') values.ink = backdrop === 'light' ? 'on-light' : element.matches('a[href]') ? 'accent' : text;
    if (neutralGradient(style.backgroundImage)) values.gradient = 'neutral';
    for (const side of ['top', 'right', 'bottom', 'left']) {
      const title = side[0].toUpperCase() + side.slice(1);
      const color = rgba(style[`border${title}Color`]);
      if (parseFloat(style[`border${title}Width`]) > 0 && (color?.neutral || color?.brandInk) && color.alpha >= .12) values[`border-${side}`] = element.matches('input,select,textarea,button,[role="button"],[role="combobox"],summary') ? 'strong' : 'line';
    }
    for (const [name, value] of Object.entries(values)) element.setAttribute(ATTR_PREFIX + name, value);
    if (Object.keys(values).length) marked.add(element); else marked.delete(element);
  }
  function enqueue(element) {
    if (!active || !element?.isConnected || skip(element) || queued.has(element)) return;
    queued.add(element); queue.push(element);
    if (frame === null) frame = requestAnimationFrame(drain);
  }
  function drain() {
    frame = null;
    if (!active || !owns || disposed) return;
    const started = performance.now();
    let visited = 0;
    while (queueIndex < queue.length && visited < MAX_FRAME_NODES && performance.now() - started < MAX_FRAME_MS) {
      const element = queue[queueIndex++]; queued.delete(element);
      if (!element.isConnected || skip(element)) continue;
      visited++; paint(element);
      for (const child of element.children) {
        if (!queued.has(child) && !skip(child)) { queued.add(child); queue.push(child); }
      }
    }
    if (queueIndex < queue.length) frame = requestAnimationFrame(drain);
    else {
      queue = []; queueIndex = 0;
      for (const element of marked) if (!element.isConnected) marked.delete(element);
    }
  }
  function cancelQueue() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null; queue = []; queueIndex = 0; queued.clear();
  }
  function isModuleMutation(record) {
    return record.type === 'childList' && [...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === 1 && node.matches(`meta[name="${MARKER_NAME}"]`));
  }
  function relevantMutation(record) {
    if (record.type === 'attributes') return !record.attributeName.startsWith(ATTR_PREFIX) && !skip(record.target);
    if (record.type !== 'childList' || skip(record.target)) return false;
    return [...record.addedNodes].some(node => node.nodeType === 1 && !skip(node));
  }
  const contentObserver = new MutationObserver(records => {
    if (!active || !owns) return;
    if (!document.getElementById(STYLE_ID)) ensureStyle();
    for (const record of records) {
      if (!relevantMutation(record)) continue;
      if (record.type === 'attributes') enqueue(record.target);
      else for (const node of record.addedNodes) if (node.nodeType === 1) enqueue(node);
    }
  });
  // Obserwator koordynacji widzi jedynie bezpośrednie meta w head. Pasywne
  // skrypty nie obserwują ani nie skanują zawartości strony.
  const markerObserver = new MutationObserver(records => {
    if (records.some(isModuleMutation)) elect();
  });
  function deactivate({ cleanup = false } = {}) {
    active = false; contentObserver.disconnect(); cancelQueue();
    const style = document.getElementById(STYLE_ID);
    if (isOurStyle(style)) {
      root.removeAttribute('data-olxs-page-theme');
      style.remove();
    }
    if (cleanup) {
      // Uwzględnij także znaczniki pozostawione w trakcie oddania własności,
      // zanim nowy właściciel zdążył dojść do nich w swojej kolejce.
      for (const element of document.querySelectorAll(PAINT_ATTRIBUTES.map(name => `[${name}]`).join(','))) {
        for (const name of PAINT_ATTRIBUTES) element.removeAttribute(name);
      }
    }
    marked.clear();
  }
  function applyTheme() {
    if (!owns || disposed) return;
    if (!themeIsDark()) {
      deactivate({ cleanup: true });
      document.getElementById('olxs-page-early-style')?.remove();
      root.removeAttribute('data-olxs-early-theme');
      document.dispatchEvent(new Event('olxs:page-theme:ready'));
      return;
    }
    if (active) return;
    active = true; ensureStyle();
    contentObserver.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'data-testid', 'data-cy', 'width', 'height', 'fill', 'stroke', 'aria-label', 'role'] });
    enqueue(document.body || root);
  }
  function elect() {
    if (disposed) return;
    const previousOwner = elected;
    const candidate = ownerMarker();
    elected = candidate?.getAttribute('content') || null;
    const nextOwns = candidate === marker;
    if (owns && !nextOwns) deactivate();
    owns = nextOwns;
    if (owns) applyTheme();
    if (previousOwner !== elected) document.dispatchEvent(new Event('olxs:page-theme:owner'));
  }
  const onMedia = () => { if (read(THEME_KEY, 'original') === 'system') applyTheme(); };
  const onModules = () => elect();
  document.addEventListener(CHANGE_EVENT, onModules);
  markerObserver.observe(head, { childList: true });
  media.addEventListener('change', onMedia);
  const unsubscribe = listen([THEME_KEY], () => { elect(); if (owns) applyTheme(); });
  head.appendChild(marker);
  document.dispatchEvent(new Event(CHANGE_EVENT));
  elect();

  return {
    refresh() { elect(); if (active) enqueue(document.body || root); },
    dispose() {
      if (disposed) return;
      deactivate({ cleanup: owns }); disposed = true; owns = false;
      markerObserver.disconnect(); document.removeEventListener(CHANGE_EVENT, onModules);
      media.removeEventListener('change', onMedia); unsubscribe?.(); marker.remove();
      document.dispatchEvent(new Event(CHANGE_EVENT));
    },
    get owner() { return elected; },
    get active() { return active && owns; },
  };
}

/* Wspólne dane i UI. Osadzane lokalnie w każdym userscripcie, bez zewnętrznej biblioteki. */
function createOlxSuite({ id: moduleId, name }) {
  const PREFIX = 'olxpt:v2:', THEME = PREFIX + 'theme', NOTE = PREFIX + 'note:', OFFER = PREFIX + 'offer:';
  const INDEX = PREFIX + 'offerIndex', MAX_NOTES = 500, MAX_OFFERS = 400, MAX_IMPORT_BYTES = 32 * 1024 * 1024;
  const warn = (...args) => console.warn('[Zestaw OLX]', ...args);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  // Jeden zestaw prostych ikon; bez fontów ikon, żądań sieciowych i animacji.
  function icon(kind) {
    const shapes = {
      assistant: '<path d="M4 7h16M4 17h16"></path><circle cx="9" cy="7" r="3"></circle><circle cx="15" cy="17" r="3"></circle>',
      compare: '<rect x="3" y="5" width="7" height="14" rx="2"></rect><rect x="14" y="5" width="7" height="14" rx="2"></rect><path d="M6 9h1m10 6h1"></path>',
      seller: '<circle cx="10" cy="10" r="6"></circle><path d="m15 15 5 5M7 12c1-2 5-2 6 0"></path><circle cx="10" cy="8" r="1"></circle>',
      photo: '<rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="8" cy="9" r="1"></circle><path d="m3 16 5-4 4 3 4-5 5 6"></path>',
      note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5"></path>',
      search: '<circle cx="10" cy="10" r="6"></circle><path d="m15 15 6 6"></path>',
      close: '<path d="m6 6 12 12M18 6 6 18"></path>',
      arrow: '<path d="M5 12h14m-6-6 6 6-6 6"></path>',
      external: '<path d="M14 4h6v6m0-6-10 10M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"></path>',
    };
    return `<svg class="olxs-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${shapes[kind] || shapes.note}</svg>`;
  }
  const id = value => {
    if (!['string', 'number'].includes(typeof value) || !/^\d+$/.test(String(value))) return null;
    const number = Number(value);
    return Number.isSafeInteger(number) && number > 0 ? String(number) : null;
  };
  const url = value => {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const parsed = new URL(value, 'https://www.olx.pl');
      if (parsed.protocol !== 'https:' || parsed.hostname !== 'www.olx.pl' || parsed.port || parsed.username || parsed.password) return null;
      parsed.hash = '';
      for (const key of [...parsed.searchParams.keys()]) if (/^(utm_|search_reason$|reason$|srsltid$)/i.test(key)) parsed.searchParams.delete(key);
      return parsed.href;
    } catch { return null; }
  };
  const offerURL = value => { const safe = url(value); return safe && /^\/(d\/)?oferta\//.test(new URL(safe).pathname) ? safe : null; };
  const read = (key, fallback) => { try { const parsed = JSON.parse(localStorage.getItem(key)); return parsed ?? fallback; } catch { return fallback; } };
  function emit(key) { queueMicrotask(() => window.dispatchEvent(new CustomEvent('olxpt:storage', { detail: { key } }))); }
  /* Magazyn z budżetem, pomiarem i eksmisją.

     Wcześniej `write` przy przepełnieniu localStorage tylko logowało ostrzeżenie i zwracało
     false. Nic nie zwalniało miejsca, więc stan był trwale zakleszczony: automatycznie
     zbierane migawki ofert zajmowały budżet, a użytkownik nie mógł zapisać własnej notatki
     ani jej zaimportować. Komunikat kazał przy tym eksportować notes, choć notes nie był
     winny. Interfejs nie dawał żadnego sposobu usunięcia migawek.

     Zasada: dane NIEODTWARZALNE (notatki, ustawienia, profile) nie są nigdy eksmitowane
     automatycznie. Eksmitowalne jest wyłącznie to, co da się pobrać ponownie z OLX albo
     odtworzyć przeglądaniem — migawki ofert, cache i historie. */
  const EVICTABLE = [
    { nazwa: 'cache ofert', test: key => /^olxpt:(v2:)?offerInfo/.test(key) || /^olxpt:cache/.test(key) },
    { nazwa: 'migawki ofert', test: key => key.startsWith(OFFER) },
    { nazwa: 'historia przeglądania', test: key => /^olxpt:(v2:)?(seen|searchHistory)/.test(key) },
  ];
  const PROTECTED = key => key.startsWith(NOTE) || /^olxpt:(v2:)?(profiles?|config|sgConfig|theme|blockedSellers|keywords)/.test(key);

  let lastFailure = null;

  function entrySize(key, value) {
    // Chrome liczy quotę w jednostkach UTF-16, czyli po dwa bajty na znak klucza i wartości.
    return (key.length + String(value ?? '').length) * 2;
  }
  function usage() {
    let total = 0, mine = 0;
    const perKategoria = new Map();
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key === null) continue;
        const size = entrySize(key, localStorage.getItem(key));
        total += size;
        if (!key.startsWith('olxpt:')) continue;
        mine += size;
        const kategoria = EVICTABLE.find(group => group.test(key));
        const nazwa = kategoria ? kategoria.nazwa : PROTECTED(key) ? 'dane własne' : 'inne';
        perKategoria.set(nazwa, (perKategoria.get(nazwa) || 0) + size);
      }
    } catch (error) { warn('Nie udało się zmierzyć zużycia danych:', error); }
    return { total, mine, perKategoria: Object.fromEntries(perKategoria) };
  }

  /* Zwalnia co najmniej `potrzeba` bajtów, zaczynając od najtańszej kategorii.
     Zwraca liczbę zwolnionych bajtów i nazwy ruszonych kategorii. */
  function sweep(potrzeba) {
    let zwolnione = 0;
    const ruszone = [];
    for (const grupa of EVICTABLE) {
      if (zwolnione >= potrzeba) break;
      let klucze = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key !== null && grupa.test(key) && !PROTECTED(key)) klucze.push(key);
        }
      } catch (error) { warn('Nie udało się wylistować danych do zwolnienia:', error); break; }
      if (!klucze.length) continue;
      // Najstarsze najpierw: indeks migawek trzyma najświeższe na początku listy.
      if (grupa.nazwa === 'migawki ofert') {
        const kolejnosc = read(INDEX, []);
        const pozycja = new Map((Array.isArray(kolejnosc) ? kolejnosc : []).map((value, i) => [OFFER + value, i]));
        klucze.sort((a, b) => (pozycja.get(b) ?? -1) - (pozycja.get(a) ?? -1));
      }
      for (const key of klucze) {
        if (zwolnione >= potrzeba) break;
        const size = entrySize(key, localStorage.getItem(key));
        try { localStorage.removeItem(key); zwolnione += size; } catch { /* nie przerywamy sprzątania */ }
      }
      if (zwolnione > 0 && !ruszone.includes(grupa.nazwa)) ruszone.push(grupa.nazwa);
    }
    if (zwolnione > 0) {
      // Indeks musi przestać wskazywać migawki, których już nie ma.
      const kolejnosc = read(INDEX, []);
      if (Array.isArray(kolejnosc)) {
        const zostaly = kolejnosc.filter(value => localStorage.getItem(OFFER + value) !== null);
        if (zostaly.length !== kolejnosc.length) {
          try { localStorage.setItem(INDEX, JSON.stringify(zostaly)); } catch { /* indeks naprawi kolejny zapis */ }
        }
      }
      emit(null);
    }
    return { zwolnione, ruszone };
  }

  function write(key, value) {
    const serialized = JSON.stringify(value);
    try { localStorage.setItem(key, serialized); emit(key); lastFailure = null; return true; }
    catch (error) {
      const potrzeba = entrySize(key, serialized) * 2 + 64 * 1024;
      const { zwolnione, ruszone } = sweep(potrzeba);
      if (zwolnione > 0) {
        try {
          localStorage.setItem(key, serialized);
          emit(key);
          lastFailure = null;
          warn(`Zwolniono miejsce (${ruszone.join(', ')}) i zapisano dane:`, key);
          return true;
        } catch (second) { error = second; }
      }
      // Po zwolnieniu wszystkiego, co wolno ruszyć, nadal brakuje miejsca.
      lastFailure = { key, przyczyna: 'brak miejsca', zwolnione, ruszone, zuzycie: usage() };
      warn('Nie udało się zapisać danych nawet po zwolnieniu miejsca:', key, error);
      return false;
    }
  }

  /* Prawdziwy powód ostatniej nieudanej próby zapisu — do komunikatu dla użytkownika.
     Wcześniej każdy taki błąd obwiniał notes, niezależnie od tego, co zajmowało miejsce. */
  function storageAdvice() {
    if (!lastFailure) return null;
    const { perKategoria, mine } = lastFailure.zuzycie;
    const najwieksza = Object.entries(perKategoria).sort((a, b) => b[1] - a[1])[0];
    const mb = bytes => (bytes / 1024 / 1024).toFixed(1).replace('.', ',');
    return {
      ...lastFailure,
      opis: najwieksza
        ? `Pamięć przeglądarki dla OLX jest pełna. Dane zestawu zajmują ${mb(mine)} MB, najwięcej: ${najwieksza[0]} (${mb(najwieksza[1])} MB).`
        : 'Pamięć przeglądarki dla OLX jest pełna, a dane zestawu zajmują w niej niewiele — miejsce zajmuje sam serwis.',
    };
  }
  function remove(key) {
    try { localStorage.removeItem(key); emit(key); return true; }
    catch (error) { warn('Nie udało się usunąć danych:', key, error); return false; }
  }
  function listen(keys, callback) {
    const matches = key => key === null || (typeof keys === 'function' ? keys(key) : keys.includes(key));
    const local = event => { const key = event.detail?.key; if (typeof key === 'string' && matches(key)) callback(key); };
    const remote = event => { if ((!event.storageArea || event.storageArea === localStorage) && matches(event.key)) callback(event.key); };
    window.addEventListener('olxpt:storage', local); window.addEventListener('storage', remote);
    return () => { window.removeEventListener('olxpt:storage', local); window.removeEventListener('storage', remote); };
  }
  function keysWith(prefix) {
    const keys = [];
    try { for (let i = 0; i < localStorage.length; i++) { const key = localStorage.key(i); if (key?.startsWith(prefix)) keys.push(key); } }
    catch (error) { warn('Nie udało się odczytać indeksu danych:', error); }
    return keys;
  }
  function plain(value, limit = 10000) {
    if (typeof value !== 'string') return '';
    return value.replace(/<br\s*\/?\s*>/gi, '\n').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim().slice(0, limit);
  }
  function normalizeOffer(data) {
    const offerId = id(data?.id), safe = offerURL(data?.url);
    if (!offerId || !safe) return null;
    const priceParam = data.params?.find?.(param => param.key === 'price')?.value;
    const price = priceParam?.value;
    const photos = Array.isArray(data.photos) ? data.photos.slice(0, 40).flatMap(photo => {
      if (typeof photo?.link !== 'string') return [];
      const width = Number(photo.width), height = Number(photo.height);
      if (!(width > 0 && width <= 50000 && height > 0 && height <= 50000)) return [];
      const link = photo.link.replaceAll('{width}', String(width)).replaceAll('{height}', String(height));
      try { const u = new URL(link); if (u.protocol !== 'https:' || !/(^|\.)olxcdn\.com$/.test(u.hostname)) return []; } catch { return []; }
      return [{ id: String(photo.filename || new URL(link).pathname.split('/files/')[1]?.split('/')[0] || '').slice(0, 250), url: link, width, height }];
    }) : [];
    return {
      id: offerId, url: safe, title: plain(data.title, 300), price: typeof price === 'number' && Number.isFinite(price) && price >= 0 ? price : null,
      currency: typeof priceParam?.currency === 'string' ? priceParam.currency : 'PLN', sellerId: id(data.user?.id), categoryId: id(data.category?.id),
      location: [data.location?.city?.name, data.location?.district?.name].filter(v => typeof v === 'string').join(', ').slice(0, 250),
      params: Array.isArray(data.params) ? data.params.slice(0, 100).filter(param => param && typeof param.key === 'string').map(param => ({ key: param.key.slice(0, 100), label: plain(param.name || param.label || param.key, 150), value: plain(String(param.value?.label ?? param.value?.value ?? ''), 1000) })) : [],
      photos, createdAt: typeof data.created_time === 'string' && Number.isFinite(Date.parse(data.created_time)) ? data.created_time : null,
      description: plain(data.description, 18000), updatedAt: Date.now(), status: 'active'
    };
  }
  function validSnapshot(snapshot) {
    if (!snapshot || id(snapshot.id) !== String(snapshot.id) || !offerURL(snapshot.url) || typeof snapshot.title !== 'string' || !Array.isArray(snapshot.params) || !Array.isArray(snapshot.photos)) return false;
    return Number.isFinite(snapshot.updatedAt) && snapshot.params.length <= 100 && snapshot.photos.length <= 40
      && (snapshot.price === null || (typeof snapshot.price === 'number' && Number.isFinite(snapshot.price) && snapshot.price >= 0))
      && snapshot.params.every(param => param && ['key', 'label', 'value'].every(key => typeof param[key] === 'string'))
      && snapshot.photos.every(photo => { try { const parsed = new URL(photo.url); return parsed.protocol === 'https:' && /(^|\.)olxcdn\.com$/.test(parsed.hostname); } catch { return false; } });
  }
  function getOffer(offerId) { const key = id(offerId), snapshot = key && read(OFFER + key, null); return validSnapshot(snapshot) && snapshot.id === key ? snapshot : null; }
  function putOffer(snapshot) {
    if (!validSnapshot(snapshot)) return false;
    const istniala = localStorage.getItem(OFFER + snapshot.id) !== null;
    if (!write(OFFER + snapshot.id, snapshot)) return false;
    const previous = read(INDEX, []);
    const index = [String(snapshot.id), ...(Array.isArray(previous) ? previous.map(id).filter(Boolean).filter(key => key !== String(snapshot.id)) : [])];
    const unique = [...new Set(index)], keep = unique.slice(0, MAX_OFFERS);
    if (!write(INDEX, keep)) {
      // Bez tego migawka zostawała w localStorage poza indeksem i nic nigdy jej nie przycinało,
      // bo trymowanie idzie po indeksie — każda taka porażka pogłębiała przepełnienie.
      if (!istniala) remove(OFFER + snapshot.id);
      return false;
    }
    for (const stale of unique.slice(MAX_OFFERS)) remove(OFFER + stale);
    return true;
  }
  function knownOffers() { const index = read(INDEX, []); return Array.isArray(index) ? index.slice(0, MAX_OFFERS).map(getOffer).filter(Boolean) : []; }
  /* ⚠️⚠️ OLX oddaje 403 („Request blocked” z CloudFronta) na `/api/v1/offers/{id}/` od 9.11.2026.
     Sprawdzone na łączu domowym BEZ VPN i na pięciu różnych ofertach — to nie jest limit tempa
     ani blokada adresu IP, bo `?query=` i `/api/v1/users/{id}/` z tego samego adresu dają 200.
     Strona oferty OLX sama już tego endpointu nie woła.

     Zamiennik: wyszukiwarka po numerze oferty. Oddaje wpisy o DOKŁADNIE tym samym kształcie
     (`user`, `params` z `previous_value`, `photos`, `description`, `category`, `map`,
     `created_time`), więc `normalizeOffer` nie wymaga zmian.
     ⛔ To jest wyszukiwanie tekstowe, więc NIGDY nie bierz `data[0]` w ciemno — tożsamość
     potwierdzaj po `id`, tak jak robił to stary endpoint. Do tego służy `pickOffer`. */
  const offerQueryPath = offerId => `/api/v1/offers/?query=${encodeURIComponent(id(offerId) || '')}&limit=10`;
  function pickOffer(body, offerId) {
    const key = id(offerId); if (!key) return null;
    const entries = Array.isArray(body?.data) ? body.data : body?.data ? [body.data] : [];
    return entries.find(entry => id(entry?.id) === key) || null;
  }
  async function fetchOffer(offerId, { signal } = {}) {
    const key = id(offerId); if (!key) throw new Error('Nieprawidłowe ID oferty.');
    const controller = new AbortController();
    const abort = () => controller.abort(signal?.reason);
    if (signal?.aborted) abort(); else signal?.addEventListener('abort', abort, { once: true });
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(offerQueryPath(key), { signal: controller.signal, credentials: 'same-origin' });
      if (!response.ok) {
        /* 403 to odmowa OLX, nie awaria zestawu ani brak miejsca — komunikat musi to rozróżniać,
           inaczej użytkownik szuka winy u siebie. */
        const error = new Error(response.status === 403
          ? 'OLX odmówił dostępu do danych tego ogłoszenia (403).'
          : `OLX zwrócił błąd ${response.status}.`);
        error.status = response.status; error.retryAfter = response.headers.get('Retry-After'); throw error;
      }
      const body = await response.json();
      const entry = pickOffer(body, key);
      if (!entry) { const error = new Error('OLX nie zwrócił tego ogłoszenia — mogło zostać zakończone lub usunięte.'); error.status = 404; throw error; }
      const snapshot = normalizeOffer(entry);
      if (!snapshot || snapshot.id !== key) throw new Error('OLX zwrócił dane innej oferty.');
      return snapshot;
    } finally { clearTimeout(timeout); signal?.removeEventListener('abort', abort); }
  }

  const noteKey = (kind, entityId) => ['offer', 'seller'].includes(kind) && id(entityId) ? NOTE + kind + ':' + id(entityId) : null;
  function normalizeNote(value) {
    const record = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    return { text: typeof record.text === 'string' ? record.text.slice(0, 10000) : '',
      tags: Array.isArray(record.tags) ? [...new Set(record.tags.filter(tag => typeof tag === 'string').map(tag => tag.trim().toLocaleLowerCase('pl-PL').slice(0, 40)).filter(Boolean))].slice(0, 12) : [],
      label: typeof record.label === 'string' ? record.label.slice(0, 300) : '', updatedAt: Number.isFinite(record.updatedAt) ? record.updatedAt : 0,
      revision: typeof record.revision === 'string' ? record.revision : '', deleted: record.deleted === true };
  }
  function note(kind, entityId) { const key = noteKey(kind, entityId); const record = normalizeNote(key ? read(key, {}) : {}); return record.deleted ? { ...record, text: '', tags: [] } : record; }
  function notes() {
    return keysWith(NOTE).flatMap(key => {
      const match = key.slice(NOTE.length).match(/^(offer|seller):(\d+)$/); if (!match || !id(match[2])) return [];
      const record = note(match[1], match[2]);
      return record.deleted || (!record.text && !record.tags.length) ? [] : [{ kind: match[1], id: match[2], ...record }];
    }).sort((a, b) => b.updatedAt - a.updatedAt);
  }
  function saveNote(kind, entityId, draft, expectedRevision) {
    const key = noteKey(kind, entityId); if (!key) return { ok: false, reason: 'Nieprawidłowy identyfikator notatki.' };
    const current = note(kind, entityId);
    if (expectedRevision !== undefined && current.revision !== expectedRevision) return { ok: false, conflict: true, reason: 'Notatka zmieniła się w innym panelu. Wczytaj aktualną treść przed zapisem.' };
    if (!current.text && !current.tags.length && notes().length >= MAX_NOTES) return { ok: false, reason: 'Notes mieści 500 wpisów. Wyeksportuj dane i usuń niepotrzebne wpisy.' };
    const record = { ...normalizeNote(draft), updatedAt: Date.now(), revision: `${Date.now()}-${Math.random().toString(36).slice(2)}` };
    if (!write(key, record)) {
      const rada = storageAdvice();
      return { ok: false, reason: rada
        ? `${rada.opis} Notatka nie została zapisana. Wyeksportuj notes, zanim zwolnisz miejsce.`
        : 'Nie udało się zapisać notatki. Wyeksportuj notes, zanim zwolnisz miejsce.' };
    }
    return { ok: true, record };
  }
  function parseImport(text) {
    if (typeof text !== 'string' || text.length > MAX_IMPORT_BYTES) throw new Error('Plik jest zbyt duży. Limit wynosi 32 MB.');
    let payload; try { payload = JSON.parse(text); } catch { throw new Error('To nie jest poprawny plik JSON z notesem.'); }
    if (payload?.format !== 'olx-private-notes' || payload.version !== 1 || !Array.isArray(payload.entries) || payload.entries.length > MAX_NOTES) throw new Error('Nieobsługiwany format notesu lub więcej niż 500 wpisów.');
    const seen = new Set();
    return payload.entries.map(entry => {
      const key = noteKey(entry?.kind, entry?.id);
      if (!key || seen.has(key) || typeof entry.text !== 'string' || entry.text.length > 10000 || !Array.isArray(entry.tags) || entry.tags.length > 12 || entry.tags.some(tag => typeof tag !== 'string' || tag.length > 40)) throw new Error('Plik zawiera nieprawidłowy lub powtórzony wpis. Nie zaimportowano danych.');
      seen.add(key); return { kind: entry.kind, id: id(entry.id), ...normalizeNote(entry), deleted: false };
    });
  }
  function previewImport(entries) {
    return entries.map(entry => ({ ...entry, baseline: note(entry.kind, entry.id).revision, exists: Boolean(note(entry.kind, entry.id).text || note(entry.kind, entry.id).tags.length) }));
  }
  function applyImport(preview, replaceExisting) {
    const eligible = preview.filter(entry => replaceExisting || !entry.exists);
    if (notes().length + eligible.filter(entry => !entry.exists).length > MAX_NOTES) return { ok: false, reason: 'Po imporcie notes przekroczyłby 500 wpisów.' };
    for (const entry of eligible) if (note(entry.kind, entry.id).revision !== entry.baseline) return { ok: false, reason: 'Notes zmienił się od podglądu. Wybierz plik ponownie, aby scalić aktualne dane.' };
    let saved = 0;
    for (const entry of eligible) { const result = saveNote(entry.kind, entry.id, entry, entry.baseline); if (!result.ok) return { ok: false, reason: `Zapisano ${saved} wpisów. ${result.reason}`, saved }; saved++; }
    return { ok: true, saved };
  }

  const normalizeTheme = value => value === 'dark' || (value === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) ? 'dark' : 'original';
  const themeChoice = () => normalizeTheme(read(THEME, 'original'));
  const theme = () => themeChoice() === 'dark' ? 'dark' : 'light';
  function themeOwner() {
    const installed = [...document.querySelectorAll('meta[name="olxs-page-module"]')].map(marker => marker.getAttribute('content'));
    return ['assistant', 'compare', 'seller'].find(value => installed.includes(value)) || moduleId;
  }
  function syncThemeControls() {
    const owner = themeOwner();
    for (const label of document.querySelectorAll('.olxs-theme[data-olxs-module]')) label.hidden = label.dataset.olxsModule !== owner;
  }
  function decorate(element) {
    element.classList.add('olxs-root'); element.setAttribute('data-olxpt-ui', '');
    if (!element.hasAttribute('data-olxs-app')) element.setAttribute('data-olxs-app', moduleId);
    const value = theme(); if (value === 'system') element.removeAttribute('data-theme'); else element.setAttribute('data-theme', value);
    return element;
  }
  function syncTheme() {
    const stored = read(THEME, 'original');
    if (stored !== themeChoice()) write(THEME, themeChoice());
    for (const element of document.querySelectorAll('.olxs-root')) decorate(element);
    for (const select of document.querySelectorAll('[data-olxs-theme]')) if (select.value !== themeChoice()) select.value = themeChoice();
    syncThemeControls();
  }
  function themeControl() {
    const label = document.createElement('label'); label.className = 'olxs-field olxs-theme';
    label.dataset.olxsModule = moduleId;
    label.hidden = themeOwner() !== moduleId;
    label.innerHTML = '<span>Wygląd OLX</span><select data-olxs-theme aria-label="Wygląd strony OLX i narzędzi"><option value="original">Oryginalny OLX</option><option value="dark">Ciemny</option></select>';
    const select = label.querySelector('select'); select.value = themeChoice();
    select.addEventListener('change', () => { if (write(THEME, select.value)) syncTheme(); else select.value = themeChoice(); });
    return label;
  }
  function installStyle() {
    if (document.getElementById('olxs-shared-style')) return;
    const style = document.createElement('style'); style.id = 'olxs-shared-style';
    style.textContent = `
      .olxs-root { --olxs-bg:#f4f5f7; --olxs-surface:#ffffff; --olxs-ink:#25272c; --olxs-muted:#60646d; --olxs-line:#dadde3; --olxs-accent:#176b58; --olxs-accent-soft:#e3f3ec; --olxs-on-accent:#ffffff; --olxs-assistant-accent:#176b58; --olxs-assistant-soft:#e3f3ec; --olxs-compare-accent:#176b58; --olxs-compare-soft:#e3f3ec; --olxs-seller-accent:#176b58; --olxs-seller-soft:#e3f3ec; --olxs-warning:#805100; --olxs-warning-bg:#fff3d4; --olxs-danger:#a92b39; --olxs-danger-bg:#ffedf0; --olxs-good:#166445; --olxs-good-bg:#e0f3e8; --olxs-panel-high:#ffffff; --olxs-panel-low:#f1f2f5; --olxs-panel-edge:#c8cbd2; --olxs-edge-light:#ffffff; --olxs-shadow-color:#25272c22; --olxs-shadow:inset 0 1px 0 var(--olxs-edge-light),0 14px 44px var(--olxs-shadow-color); --olxs-panel-fill:linear-gradient(145deg,var(--olxs-panel-high),var(--olxs-panel-low)); --olxs-radius-panel:24px; --olxs-radius-group:18px; --olxs-radius-control:12px; --olxs-body-font:'Segoe UI Variable Text','Segoe UI',Tahoma,system-ui,sans-serif; --olxs-heading-font:Bahnschrift,'Segoe UI Variable Display','Segoe UI',system-ui,sans-serif; color-scheme:light; }
      @media(prefers-color-scheme:dark) { .olxs-root:not([data-theme="light"]) { --olxs-bg:#141414; --olxs-surface:#232323; --olxs-ink:#efefef; --olxs-muted:#b9b9b9; --olxs-line:#454545; --olxs-accent:#87dec5; --olxs-accent-soft:#223d34; --olxs-on-accent:#191919; --olxs-assistant-accent:#87dec5; --olxs-assistant-soft:#223d34; --olxs-compare-accent:#87dec5; --olxs-compare-soft:#223d34; --olxs-seller-accent:#87dec5; --olxs-seller-soft:#223d34; --olxs-warning:#f3ca80; --olxs-warning-bg:#493a21; --olxs-danger:#ffadb7; --olxs-danger-bg:#492c35; --olxs-good:#9fdfbd; --olxs-good-bg:#1e4035; --olxs-panel-high:#2d2d2d; --olxs-panel-low:#202020; --olxs-panel-edge:#5b5b5b; --olxs-edge-light:#ffffff24; --olxs-shadow-color:#00000066; color-scheme:dark; } }
      .olxs-root[data-theme="dark"] { --olxs-bg:#141414; --olxs-surface:#232323; --olxs-ink:#efefef; --olxs-muted:#b9b9b9; --olxs-line:#454545; --olxs-accent:#87dec5; --olxs-accent-soft:#223d34; --olxs-on-accent:#191919; --olxs-assistant-accent:#87dec5; --olxs-assistant-soft:#223d34; --olxs-compare-accent:#87dec5; --olxs-compare-soft:#223d34; --olxs-seller-accent:#87dec5; --olxs-seller-soft:#223d34; --olxs-warning:#f3ca80; --olxs-warning-bg:#493a21; --olxs-danger:#ffadb7; --olxs-danger-bg:#492c35; --olxs-good:#9fdfbd; --olxs-good-bg:#1e4035; --olxs-panel-high:#2d2d2d; --olxs-panel-low:#202020; --olxs-panel-edge:#5b5b5b; --olxs-edge-light:#ffffff24; --olxs-shadow-color:#00000066; color-scheme:dark; }
      .olxs-root { --olxs-radius-pill:999px; }
      .olxs-root[data-olxs-app="assistant"] { --olxs-accent:var(--olxs-assistant-accent); --olxs-accent-soft:var(--olxs-assistant-soft); }
      .olxs-root[data-olxs-app="compare"] { --olxs-accent:var(--olxs-compare-accent); --olxs-accent-soft:var(--olxs-compare-soft); }
      .olxs-root[data-olxs-app="seller"] { --olxs-accent:var(--olxs-seller-accent); --olxs-accent-soft:var(--olxs-seller-soft); }
      .olxs-icon { display:block; flex:none; width:22px; height:22px; pointer-events:none; }
      .olxs-modal { position:fixed; inset:0; margin:auto; padding:0; width:min(640px,calc(100vw - 32px)); max-width:none; max-height:calc(100dvh - 32px); border:1px solid var(--olxs-panel-edge); border-radius:var(--olxs-radius-panel); background:var(--olxs-panel-fill); color:var(--olxs-ink); box-shadow:var(--olxs-shadow); font:14px/1.5 var(--olxs-body-font); overflow:hidden; }
      .olxs-modal[open] { display:flex; flex-direction:column; }
      .olxs-modal { background-color:var(--olxs-surface); }
      .olxs-modal.olxs-wide { width:min(1280px,calc(100vw - 32px)); }
      .olxs-modal::backdrop { background:#12121288; }
      .olxs-modal *, .olxs-modal *::before, .olxs-modal *::after { box-sizing:border-box; }
      .olxs-modal-header { display:flex; align-items:flex-start; gap:20px; justify-content:space-between; padding:24px; border-bottom:1px solid var(--olxs-line); background:var(--olxs-panel-fill); flex-shrink:0; }
      .olxs-modal-header > div { display:grid; gap:7px; min-width:0; }
      .olxs-modal-header h2 { margin:0; font:600 22px/1.2 var(--olxs-heading-font); letter-spacing:-.015em; text-wrap:balance; }
      .olxs-modal-header p { margin:0; max-width:65ch; color:var(--olxs-muted); font-size:13px; line-height:1.5; }
      /* UWAGA: prefiks .olxs-root jest konieczny. Bez niego ta reguła ma tę samą specyficzność
         co późniejsza reguła .olxs-root .olxs-btn i przegrywa z nią padding. Przycisk dostawał
         wtedy padding 16 px, przez co ikona 22 px nie mieściła się w 10-pikselowym polu treści.
         Wyglądało poprawnie (nadmiar rozkładał się symetrycznie w szerokości 44 px), ale Firefox
         raportował przepełnienie w 176 pomiarach macierzy układu.
         Ten blok to CSS wewnątrz szablonu JS, więc w komentarzach nie wolno używać apostrofu
         odwrotnego ani sekwencji z dolarem i klamrą — zamykają literał. */
      .olxs-root .olxs-modal-header [data-olxs-close] { flex:none; width:44px; padding:0; border-radius:50%; background:var(--olxs-surface); box-shadow:inset 0 1px 0 var(--olxs-edge-light); }
      .olxs-modal-body { padding:24px; overflow:auto; overscroll-behavior:contain; min-height:0; background:var(--olxs-bg); }
      .olxs-status { margin:0; padding:0 24px; color:var(--olxs-muted); flex-shrink:0; }
      .olxs-status:not(:empty) { padding-bottom:16px; }
      .olxs-status[data-error="true"] { color:var(--olxs-danger); }
      .olxs-stack { display:grid; gap:16px; }
      .olxs-row { display:flex; align-items:center; flex-wrap:wrap; gap:8px; }
      .olxs-field { display:grid; gap:6px; font-size:13px; color:var(--olxs-ink); min-width:0; }
      .olxs-field > span { font-weight:600; }
      .olxs-root .olxs-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:10px 16px; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-control); background:var(--olxs-surface); color:var(--olxs-ink); font:600 14px/1.35 var(--olxs-body-font); cursor:pointer; text-decoration:none; text-align:center; touch-action:manipulation; transition:background-color .16s,color .16s,border-color .16s; }
      .olxs-root .olxs-btn:hover { background:var(--olxs-accent-soft); border-color:var(--olxs-accent); }
      .olxs-root .olxs-btn-primary { background:var(--olxs-accent); color:var(--olxs-on-accent); border-color:var(--olxs-accent); }
      .olxs-root .olxs-btn-primary:hover { background:var(--olxs-accent); box-shadow:inset 0 0 0 2px var(--olxs-on-accent); }
      .olxs-root .olxs-btn-danger { color:var(--olxs-danger); }
      .olxs-root button:disabled { opacity:.55; cursor:wait; }
      .olxs-root :is(button,a,input,textarea,select,summary):focus-visible { outline:3px solid var(--olxs-accent); outline-offset:3px; }
      .olxs-modal :is(input,textarea,select),.olxs-root .olxs-field :is(input,textarea,select) { font:14px/1.5 var(--olxs-body-font); border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-control); background:var(--olxs-surface); color:var(--olxs-ink); padding:10px 12px; max-width:100%; min-width:0; }
      .olxs-modal :is(input,textarea)::placeholder { color:var(--olxs-muted); opacity:1; }
      .olxs-modal textarea { width:100%; resize:vertical; min-height:120px; }
      .olxs-modal input[type="checkbox"] { accent-color:var(--olxs-accent); }
      .olxs-help { color:var(--olxs-muted); font-size:12px; line-height:1.55; max-width:65ch; margin:0; }
      .olxs-chip { display:inline-flex; gap:4px; padding:4px 9px; border-radius:999px; background:var(--olxs-accent-soft); color:var(--olxs-ink); font:600 12px/1.5 var(--olxs-body-font); overflow-wrap:anywhere; }
      .olxs-empty { padding:28px 20px; background:var(--olxs-surface); color:var(--olxs-muted); text-align:left; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-group); }
      .olxs-scroll { overflow:auto; max-width:100%; min-width:0; }
      .olxs-table { border-collapse:collapse; width:100%; font-variant-numeric:tabular-nums; font-size:13px; }
      .olxs-table :is(th,td) { text-align:left; vertical-align:top; border-bottom:1px solid var(--olxs-line); padding:12px; }
      .olxs-table th { background:var(--olxs-bg); font-weight:600; }
      .olxs-difference { background:var(--olxs-accent-soft); }
      .olxs-note-list { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr)); align-items:start; gap:14px; }
      .olxs-note-card { display:grid; gap:12px; background:var(--olxs-surface); color:var(--olxs-ink); border:1px solid var(--olxs-line); padding:20px; border-radius:var(--olxs-radius-group); min-width:0; }
      .olxs-note-card h3 { font:600 16px/1.35 var(--olxs-heading-font); margin:0; overflow-wrap:anywhere; }
      .olxs-note-card p { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; max-width:65ch; display:-webkit-box; -webkit-line-clamp:4; -webkit-box-orient:vertical; overflow:hidden; }
      .olxs-note-list a { color:var(--olxs-accent); }
      .olxs-theme { min-width:150px; }
      .olxs-theme[hidden] { display:none !important; }
      .olxs-modal [hidden] { display:none !important; }
      /* Strefy bezpieczne telefonu: bez nich modal wchodzi pod zaokraglone rogi i pasek
         gestow. Zapis z max() dziala tez tam, gdzie env() nie istnieje. */
      .olxs-modal { margin-bottom:max(0px, env(safe-area-inset-bottom, 0px)); }
      @media(max-width:600px) { .olxs-modal,.olxs-modal.olxs-wide { width:calc(100vw - 16px); max-height:calc(100dvh - 16px - max(0px, env(safe-area-inset-bottom, 0px))); } .olxs-modal-header { padding:20px 16px; } .olxs-modal-body { padding:16px; } .olxs-status { padding-inline:16px; } .olxs-modal :is(input:not([type="checkbox"]),textarea,select) { font-size:16px; } }
      @media(min-width:1600px) { .olxs-modal.olxs-wide { width:min(1440px,calc(100vw - 64px)); } .olxs-table { font-size:14px; } }
      @media(prefers-reduced-motion:reduce) { .olxs-root,.olxs-root * { animation:none !important; transition:none !important; scroll-behavior:auto !important; } }
    `;
    document.head.appendChild(style);
    // WebKit nie zawsze ustawia fokus na przycisku klikniętym myszą. Zapamiętanie
    // prawdziwego wyzwalacza pozwala wrócić do niego po zamknięciu dialogu.
    document.addEventListener('click', event => {
      const trigger = event.target.closest?.('button,a[href]');
      if (trigger && !trigger.disabled && trigger.closest('.olxs-root')) trigger.focus({ preventScroll: true });
    }, true);
  }
  function open({ id: dialogId, title, subtitle = '', wide = false, content = '', onClose, beforeClose }) {
    const existing = document.getElementById(dialogId);
    if (existing) { existing.focus(); return existing._olxsDialog; }
    const previousFocus = document.activeElement;
    const previousDialog = previousFocus?.closest?.('dialog');
    const previousNote = previousFocus?.getAttribute?.('data-note-edit');
    const el = decorate(document.createElement('dialog')); el.id = dialogId; el.classList.add('olxs-modal'); if (wide) el.classList.add('olxs-wide');
    el.setAttribute('aria-labelledby', dialogId + '-title');
    el.innerHTML = `<header class="olxs-modal-header"><div><h2 id="${esc(dialogId)}-title">${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</div><button type="button" class="olxs-btn" data-olxs-close aria-label="Zamknij panel">${icon('close')}</button></header><div class="olxs-modal-body">${content}</div><p class="olxs-status" role="status" aria-live="polite"></p>`;
    const body = el.querySelector('.olxs-modal-body'), status = el.querySelector('.olxs-status');
    let closed = false;
    const close = (force = false) => {
      if (closed || (!force && beforeClose && beforeClose() === false)) return;
      closed = true; el.close(); el.remove();
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
      else if (previousDialog?.isConnected) {
        const replacement = previousNote && /^(offer|seller):\d+$/.test(previousNote) ? previousDialog.querySelector(`[data-note-edit="${previousNote}"]`) : null;
        (replacement || previousDialog.querySelector('input,button,select,textarea,a[href]') || previousDialog).focus({ preventScroll: true });
      }
      onClose?.();
    };
    const setStatus = (message, error = false) => { status.textContent = message; status.dataset.error = String(error); };
    el._olxsDialog = { el, body, close, setStatus };
    el.querySelector('[data-olxs-close]').addEventListener('click', () => close());
    el.addEventListener('cancel', event => { event.preventDefault(); close(); });
    el.addEventListener('click', event => { if (event.target !== el) return; const rect = el.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close(); });
    document.body.appendChild(el); el.showModal();
    (body.querySelector('[autofocus]') || el.querySelector('[data-olxs-close]')).focus();
    return el._olxsDialog;
  }
  function noteEditor(kind, entityId, label = '') {
    const key = noteKey(kind, entityId); if (!key) return null;
    const existing = document.getElementById(`olxs-note-${kind}-${id(entityId)}`);
    if (existing) { existing.focus(); return existing._olxsDialog; }
    let baseline = note(kind, entityId), dirty = false, deleted = null;
    const title = kind === 'seller' ? 'Notatka do sprzedawcy' : 'Notatka do oferty';
    const modal = open({ id: `olxs-note-${kind}-${id(entityId)}`, title, subtitle: label || `${kind === 'seller' ? 'Sprzedawca' : 'Oferta'} #${id(entityId)}`,
      beforeClose: () => { if (!dirty) return true; modal.body.querySelector('[data-note-discard]').hidden = false; modal.setStatus('Masz niezapisane zmiany. Zapisz je albo wybierz „Odrzuć zmiany”.', true); return false; },
      content: `<form class="olxs-stack" data-note-form><p class="olxs-help">Twój prywatny wpis. Zapisujemy go tylko w tej przeglądarce; nie trafia do ocen OLX.</p><label class="olxs-field"><span>Notatka</span><textarea data-note-text maxlength="10000" rows="7" autofocus placeholder="Wpisz własne ustalenia…">${esc(baseline.text)}</textarea></label><label class="olxs-field"><span>Tagi, oddzielone przecinkami</span><input data-note-tags maxlength="500" value="${esc(baseline.tags.join(', '))}" placeholder="zadzwonić, do porównania"></label><p class="olxs-help">Do 12 tagów po 40 znaków. Tagi pomogą filtrować Twój notes.</p><div class="olxs-row"><button type="submit" class="olxs-btn olxs-btn-primary">Zapisz notatkę</button><button type="button" class="olxs-btn olxs-btn-danger" data-note-delete>Usuń wpis</button><button type="button" class="olxs-btn" data-note-undo hidden>Cofnij usunięcie</button><button type="button" class="olxs-btn" data-note-reload hidden>Wczytaj aktualną treść</button><button type="button" class="olxs-btn olxs-btn-danger" data-note-discard hidden>Odrzuć zmiany</button></div></form>` });
    if (!modal) return null;
    const form = modal.body.querySelector('form'), text = form.querySelector('[data-note-text]'), tags = form.querySelector('[data-note-tags]');
    form.addEventListener('input', () => { dirty = true; });
    const showFailure = result => { modal.setStatus(result.reason, true); if (result.conflict) form.querySelector('[data-note-reload]').hidden = false; };
    form.addEventListener('submit', event => {
      event.preventDefault();
      const rawTags = tags.value.split(',').map(value => value.trim()).filter(Boolean);
      if (rawTags.length > 12 || rawTags.some(tag => tag.length > 40)) { modal.setStatus('Użyj najwyżej 12 tagów, każdy do 40 znaków.', true); return; }
      const result = saveNote(kind, entityId, { text: text.value.trim(), tags: rawTags, label: label || baseline.label }, baseline.revision);
      if (!result.ok) { showFailure(result); return; }
      baseline = result.record; dirty = false; deleted = null; form.querySelector('[data-note-undo]').hidden = true;
      modal.setStatus('Zapisano notatkę.');
    });
    form.querySelector('[data-note-delete]').addEventListener('click', () => {
      const previous = note(kind, entityId);
      const result = saveNote(kind, entityId, { text: '', tags: [], label: label || baseline.label, deleted: true }, baseline.revision);
      if (!result.ok) { showFailure(result); return; }
      deleted = previous; baseline = result.record; text.value = ''; tags.value = ''; dirty = false;
      form.querySelector('[data-note-undo]').hidden = false; modal.setStatus('Usunięto wpis. Możesz cofnąć tę czynność.');
    });
    form.querySelector('[data-note-undo]').addEventListener('click', () => {
      if (!deleted) return;
      const result = saveNote(kind, entityId, { ...deleted, deleted: false }, baseline.revision);
      if (!result.ok) { showFailure(result); return; }
      baseline = result.record; deleted = null; text.value = baseline.text; tags.value = baseline.tags.join(', '); dirty = false;
      form.querySelector('[data-note-undo]').hidden = true; modal.setStatus('Przywrócono wpis.');
    });
    form.querySelector('[data-note-reload]').addEventListener('click', () => {
      baseline = note(kind, entityId); text.value = baseline.text; tags.value = baseline.tags.join(', '); dirty = false; deleted = null;
      form.querySelector('[data-note-undo]').hidden = true;
      form.querySelector('[data-note-reload]').hidden = true; modal.setStatus('Wczytano aktualny wpis.');
    });
    form.querySelector('[data-note-discard]').addEventListener('click', () => modal.close(true));
    return modal;
  }
  function openNotebook() {
    const modal = open({ id: 'olxs-notebook', title: 'Mój notes OLX', subtitle: 'Twoje ustalenia dotyczące ofert i sprzedawców.', content: `<div class="olxs-stack"><div class="olxs-row"><label class="olxs-field"><span>Szukaj w notesie</span><input data-notebook-search type="search" placeholder="Treść, tytuł lub tag"></label><label class="olxs-field"><span>Rodzaj wpisu</span><select data-notebook-kind><option value="">Wszystkie wpisy</option><option value="offer">Oferty</option><option value="seller">Sprzedawcy</option></select></label><label class="olxs-field"><span>Tag</span><select data-notebook-tag><option value="">Wszystkie tagi</option></select></label></div><div class="olxs-row" data-notebook-tools><button class="olxs-btn" data-notebook-export>Eksportuj notes</button><label class="olxs-field"><span>Importuj notes JSON</span><input type="file" accept="application/json,.json" data-notebook-file></label></div><div data-notebook-preview hidden></div><div class="olxs-note-list" data-notebook-list></div></div>` });
    if (!modal || modal.el.dataset.notebookBound) return modal;
    modal.el.dataset.notebookBound = 'true';
    const search = modal.body.querySelector('[data-notebook-search]'), kind = modal.body.querySelector('[data-notebook-kind]'), tag = modal.body.querySelector('[data-notebook-tag]'), list = modal.body.querySelector('[data-notebook-list]');
    modal.body.querySelector('[data-notebook-tools]').appendChild(themeControl());
    function render() {
      const all = notes(), previousTag = tag.value;
      const available = [...new Set(all.flatMap(entry => entry.tags))].sort((a, b) => a.localeCompare(b, 'pl'));
      const options = `<option value="">Wszystkie tagi</option>${available.map(value => `<option value="${esc(value)}">${esc(value)}</option>`).join('')}`;
      if (tag.innerHTML !== options) { tag.innerHTML = options; tag.value = available.includes(previousTag) ? previousTag : ''; }
      const query = search.value.trim().toLocaleLowerCase('pl-PL');
      const visible = all.filter(entry => (!kind.value || entry.kind === kind.value) && (!tag.value || entry.tags.includes(tag.value)) && `${entry.label} ${entry.text} ${entry.tags.join(' ')} ${entry.id}`.toLocaleLowerCase('pl-PL').includes(query));
      list.innerHTML = visible.length ? visible.map(entry => {
        const offer = entry.kind === 'offer' ? getOffer(entry.id) : null;
        return `<article class="olxs-note-card"><div class="olxs-row"><span class="olxs-chip">${entry.kind === 'offer' ? 'Oferta' : 'Sprzedawca'} #${esc(entry.id)}</span><span class="olxs-help">${new Date(entry.updatedAt).toLocaleDateString('pl-PL')}</span></div><h3>${esc(entry.label || offer?.title || 'Własny wpis')}</h3><p>${esc(entry.text)}</p><div class="olxs-row">${entry.tags.map(value => `<span class="olxs-chip">${esc(value)}</span>`).join('')}</div><div class="olxs-row"><button class="olxs-btn" data-note-edit="${esc(entry.kind)}:${esc(entry.id)}">Edytuj wpis</button>${offer ? `<a class="olxs-btn" href="${esc(offerURL(offer.url))}" target="_blank" rel="noopener">Otwórz ofertę</a>` : ''}</div></article>`;
      }).join('') : `<div class="olxs-empty">${all.length ? 'Brak wpisów pasujących do filtrów.' : 'Twój notes jest pusty. Otwórz ofertę i dodaj własną notatkę lub tag.'}</div>`;
    }
    for (const control of [search, kind, tag]) control.addEventListener('input', render);
    list.addEventListener('click', event => { const button = event.target.closest('[data-note-edit]'); if (!button) return; const [type, entityId] = button.dataset.noteEdit.split(':'); noteEditor(type, entityId, note(type, entityId).label); });
    const stop = listen(key => key.startsWith(NOTE), () => { if (modal.el.isConnected) render(); });
    modal.el.addEventListener('close', stop, { once: true });
    modal.body.querySelector('[data-notebook-export]').addEventListener('click', () => {
      const payload = { format: 'olx-private-notes', version: 1, exportedAt: new Date().toISOString(), entries: notes().map(({ kind: type, id: entityId, text, tags, label, updatedAt }) => ({ kind: type, id: entityId, text, tags, label, updatedAt })) };
      const href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
      const anchor = document.createElement('a'); anchor.href = href; anchor.download = 'olx-moj-notes.json'; anchor.click(); setTimeout(() => URL.revokeObjectURL(href), 1000);
      modal.setStatus('Przygotowano plik notesu do pobrania.');
    });
    const fileInput = modal.body.querySelector('[data-notebook-file]'), previewEl = modal.body.querySelector('[data-notebook-preview]');
    let importGeneration = 0;
    fileInput.addEventListener('change', async () => {
      const generation = ++importGeneration, file = fileInput.files[0]; fileInput.value = ''; previewEl.hidden = true;
      if (!file) return;
      try {
        if (file.size > MAX_IMPORT_BYTES) throw new Error('Plik jest zbyt duży. Limit wynosi 32 MB.');
        const entries = parseImport(await file.text());
        if (!modal.el.isConnected || generation !== importGeneration) return;
        const preview = previewImport(entries), added = preview.filter(entry => !entry.exists).length;
        previewEl.hidden = false; previewEl.className = 'olxs-stack';
        previewEl.innerHTML = `<p class="olxs-help">Podgląd: ${added} nowych wpisów, ${preview.length - added} już istnieje. Domyślnie zachowamy Twoje obecne wpisy.</p><label class="olxs-row"><input type="checkbox" data-import-replace> Zastąp także istniejące wpisy wersjami z pliku</label><div class="olxs-scroll"><table class="olxs-table"><thead><tr><th>Wpis</th><th>Treść z pliku</th><th>Stan</th></tr></thead><tbody>${preview.map(entry => `<tr><td>${esc(entry.label || entry.id)}</td><td>${esc(entry.text.slice(0, 180))}</td><td>${entry.exists ? 'Już istnieje' : 'Nowy'}</td></tr>`).join('')}</tbody></table></div><button class="olxs-btn olxs-btn-primary" data-import-confirm>Scal wpisy</button>`;
        previewEl.querySelector('[data-import-confirm]').addEventListener('click', () => {
          const result = applyImport(preview, previewEl.querySelector('[data-import-replace]').checked);
          modal.setStatus(result.ok ? `Zaimportowano ${result.saved} wpisów.` : result.reason, !result.ok);
          if (result.ok) { previewEl.hidden = true; fileInput.value = ''; render(); }
        });
      } catch (error) { if (modal.el.isConnected && generation === importGeneration) modal.setStatus(error.message, true); }
    });
    render(); return modal;
  }
  installStyle(); listen([THEME], syncTheme);
  document.addEventListener('olxs:page-theme:owner', syncThemeControls);
  document.addEventListener('olxs:page-theme:modules', syncThemeControls);
  syncTheme();
  if (typeof installOlxPageTheme === 'function') installOlxPageTheme({ moduleId, read, listen });
  return { moduleId, name, id, url, esc, icon, read, write, remove, listen, usage, sweep, storageAdvice, decorate, themeControl, themeOwner, open, note, notes, saveNote, noteEditor, openNotebook, normalizeOffer, fetchOffer, offerQueryPath, pickOffer, putOffer, getOffer, knownOffers, parseImport, previewImport, applyImport };
}

/* Wspólny pasek zestawu OLX — jedna pigułka zamiast osobnego przycisku w każdym skrypcie.

   Problem, który rozwiązuje: trzy userscripty rysowały własne przyciski pływające w trzech
   rogach strony (Asystent prawy dół, Porównywarka lewy dół, Notes nad nią, Sprzedawca po
   prawej). Menedżer userscriptów izoluje skrypty, więc żaden nie wiedział o pozostałych
   i nie mógł ich ułożyć.

   Rozwiązanie: ten sam wzorzec koordynacji co `installOlxPageTheme` — znaczniki w <head>
   zamiast zmiennej globalnej, bo `window` bywa izolowane. Pierwszy obecny moduł według
   priorytetu rysuje pasek i czyta znaczniki pozostałych; klik w zakładkę rozsyła zdarzenie,
   a właściciel zakładki otwiera swój panel u siebie.

   Wygląd: wzorzec ~/.claude/wzorce/pasek-ios/ (kształt „C”, świecąca soczewka w kolorze
   akcentu, przeciąganie). Funkcja `przeciaganieSoczewki` jest skopiowana z wzorca bez zmian;
   zmieniony jest wyłącznie kolor akcentu na jadeit zestawu. */
function installOlxDock({ moduleId, label, launcher, replaces = [], onActivate, onNotes, read, listen }) {
  const PRIORITIES = ['assistant', 'compare', 'seller'];
  const MARKER_NAME = 'olxs-dock-tab';
  const CHANGE_EVENT = 'olxs:dock:modules';
  const ACTIVATE_EVENT = 'olxs:dock:activate';
  const STATE_EVENT = 'olxs:dock:state';
  const DOCK_ID = 'olxs-dock';
  const STYLE_ID = 'olxs-dock-style';
  const HIDE_KEY = 'olxpt:v2:dockHidden';
  const HIDE_ATTR = 'data-olxs-dock-replaced';

  const head = document.head;
  const noop = { setOpen() {}, refresh() {}, dispose() {}, get owner() { return null; }, get owns() { return false; } };
  if (!PRIORITIES.includes(moduleId) || !head) return noop;

  /* Zamknięty zbiór zakładek: wykonawca rysuje je sam, więc ikony nie muszą
     przechodzić przez znaczniki. Notes jest wspólny dla całego zestawu. */
  const TABS = {
    assistant: { nazwa: 'Asystent', d: 'M3 6h18M6 12h12M10 18h4' },
    compare: { nazwa: 'Porównaj', d: 'M5 4v16M19 4v16M5 9h14M5 15h14' },
    seller: { nazwa: 'Sprzedawca', d: 'M12 3l7 3v5c0 4.2-2.9 7.6-7 8.9C7.9 18.6 5 15.2 5 11V6l7-3z' },
    notes: { nazwa: 'Notes', d: 'M6 3h9l4 4v14H6z M9 11h7 M9 15h5' },
  };

  const token = `${moduleId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  const marker = document.createElement('meta');
  marker.setAttribute('name', MARKER_NAME);
  marker.setAttribute('content', moduleId);
  marker.setAttribute('data-olxs-instance', token);
  if (typeof label === 'string' && label) marker.setAttribute('data-olxs-label', label.slice(0, 40));

  let owns = false, disposed = false, dock = null, lens = null;
  let elected = null, aktywna = moduleId, otwarty = null;

  /* Launcher modułu jest ukryty dokładnie wtedy, gdy pasek jest widoczny. Każda instancja
     czyta ten sam klucz, więc kolejność powiadomień nie ma znaczenia — i wyłączenie paska
     nie zostawia użytkownika bez żadnego wejścia do narzędzi. */
  /* ⚠️ Sam atrybut `hidden` NIE wystarcza: launchery mają własne `display: flex` w CSS skryptu,
     a reguła autorska wygrywa z `[hidden] { display: none }` z arkusza przeglądarki. Przez to
     pasek nie zastępował przycisków, tylko dokładał trzeci w środku ekranu (zmierzone na
     pikselach: fab 1304×940, launcher 16×940, pasek 573×922).

     Dlatego element zastąpiony przez pasek dostaje TRWAŁY atrybut, a o widoczności decyduje
     reguła `body:has(#olxs-dock:not([hidden]))` w arkuszu paska. To rozwiązuje trzy rzeczy
     naraz: kolejność instalacji modułów nie ma znaczenia, element utworzony później (przycisk
     notesu powstaje dopiero z panelem) jest objęty od razu, a wyłączenie paska przywraca
     stare przyciski bez żadnej synchronizacji. */
  function oznaczZastapione() {
    if (launcher) launcher.setAttribute(HIDE_ATTR, '');
    for (const element of Array.isArray(replaces) ? replaces : [replaces]) {
      if (element && element.setAttribute) element.setAttribute(HIDE_ATTR, '');
    }
  }

  function obecneModuly() {
    const widziane = new Set();
    return [...head.querySelectorAll(`meta[name="${MARKER_NAME}"]`)]
      .map(m => ({ id: m.getAttribute('content'), label: m.getAttribute('data-olxs-label') }))
      .filter(m => PRIORITIES.includes(m.id) && !widziane.has(m.id) && widziane.add(m.id))
      .sort((a, b) => PRIORITIES.indexOf(a.id) - PRIORITIES.indexOf(b.id));
  }
  function ownerMarker() {
    const markers = [...head.querySelectorAll(`meta[name="${MARKER_NAME}"]`)]
      .filter(m => PRIORITIES.includes(m.getAttribute('content')));
    markers.sort((a, b) => PRIORITIES.indexOf(a.getAttribute('content')) - PRIORITIES.indexOf(b.getAttribute('content')));
    return markers[0] || null;
  }

  function wstrzyknijStyl() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    /* Pasek jest ciemnym szkłem niezależnie od motywu strony — tak jak galeria,
       która też ma świadomie ciemny świat wizualny (AGENTS.md). */
    style.textContent = `
      body:has(#${DOCK_ID}:not([hidden])) [${HIDE_ATTR}] { display: none !important; }
      /* Element, który przejmuje cały ekran (lightbox zdjęć), wyłącza pasek. Pasek ma wysoki
         z-index, więc bez tego przechwytywał kliknięcia w pasek miniatur na telefonie. */
      body:has([data-olxs-fullscreen]) #${DOCK_ID} { display: none !important; }
      /* Miejsce, które pasek zajmuje u dołu ekranu. Własne panele dolne (statystyki Radaru)
         doliczają je do swojego odstępu; bez tego pasek leżał na panelu statystyk —
         zmierzone na 1440 px: pasek y 922–986, panel y 900–984. */
      body:has(#${DOCK_ID}:not([hidden])) { --olxs-dock-space: calc(90px + env(safe-area-inset-bottom, 0px)); }
      #${DOCK_ID} {
        --dock-akcent: #87dec5;
        --dock-n: 4;
        position: fixed; left: 0; right: 0; bottom: calc(14px + env(safe-area-inset-bottom, 0px));
        width: min(calc(var(--dock-n) * 70px + 14px), calc(100% - 32px));
        margin: 0 auto; height: 64px; border-radius: 32px; z-index: 2147483000;
        display: flex; padding: 6px; box-sizing: border-box;
        background: linear-gradient(180deg, rgba(30,30,30,.88), rgba(16,16,16,.92));
        border: 1px solid rgba(255,255,255,.16);
        box-shadow: inset 0 1px rgba(255,255,255,.22), 0 18px 44px rgba(0,0,0,.6);
        backdrop-filter: blur(36px) saturate(190%); -webkit-backdrop-filter: blur(36px) saturate(190%);
        touch-action: none; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none;
      }
      #${DOCK_ID}[hidden] { display: none; }
      #${DOCK_ID} .olxs-dock-lens {
        position: absolute; top: 6px; bottom: 6px; left: 6px;
        width: calc((100% - 12px) / var(--dock-n));
        border-radius: 25px; z-index: 0; pointer-events: none;
        background: linear-gradient(168deg, rgba(135,222,197,.27), rgba(255,255,255,.09));
        border: 1px solid rgba(135,222,197,.48);
        box-shadow: 0 0 26px -8px var(--dock-akcent), 0 6px 18px rgba(0,0,0,.45);
        transition: transform .44s cubic-bezier(.34,1.46,.5,1);
      }
      #${DOCK_ID}.ciagnie .olxs-dock-lens { transform: scale(1.08); }
      #${DOCK_ID} .olxs-dock-tab {
        position: relative; z-index: 1; flex: 1 1 0; min-width: 0;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        background: none; border: 0; padding: 0; cursor: pointer; border-radius: 25px;
        color: rgba(255,255,255,.5);
        font: 600 10px/1 'Segoe UI Variable Text','Segoe UI',system-ui,sans-serif;
        transition: color .18s, transform .18s;
      }
      #${DOCK_ID} .olxs-dock-tab svg { width: 21px; height: 21px; flex: 0 0 auto; }
      #${DOCK_ID} .olxs-dock-tab[aria-current="true"] { color: #fff; transform: translateY(-1px); }
      #${DOCK_ID} .olxs-dock-tab.pod { color: #fff; }
      #${DOCK_ID} .olxs-dock-tab:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(135,222,197,.6); }
      @media (hover: hover) and (pointer: fine) {
        #${DOCK_ID} .olxs-dock-tab:hover { color: rgba(255,255,255,.82); }
      }
      @media (prefers-reduced-motion: reduce) {
        #${DOCK_ID} .olxs-dock-lens, #${DOCK_ID} .olxs-dock-tab { transition: none; }
      }
    `;
    head.appendChild(style);
  }

  function ikona(d) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${
      d.split(' M').map((part, i) => `<path d="${i ? 'M' + part : part}"/>`).join('')
    }</svg>`;
  }

  function rysuj() {
    if (!owns || disposed || !document.body) return;
    const moduly = obecneModuly();
    const zakladki = moduly.map(m => ({ id: m.id, nazwa: m.label || TABS[m.id].nazwa, d: TABS[m.id].d }));
    zakladki.push({ id: 'notes', nazwa: TABS.notes.nazwa, d: TABS.notes.d });

    if (!dock) {
      dock = document.createElement('nav');
      dock.id = DOCK_ID;
      dock.setAttribute('data-olxpt-ui', '');
      dock.setAttribute('aria-label', 'Narzędzia OLX');
      /* ⚠️ Jedyne odejście od wzorca paska: tam strzałka od razu klika zakładkę, bo przełącza
         sekcję tej samej aplikacji. Tutaj zakładka otwiera modal z pułapką fokusu, więc samo
         przejście strzałką zabierałoby fokus i otwierało panel po drodze. Strzałki przenoszą
         fokus, aktywuje Enter albo Spacja — to też konwencja ARIA dla paska przycisków.
         Faza przechwytywania wyprzedza obsługę wzorca, która jest na tym samym elemencie. */
      dock.addEventListener('keydown', (event) => {
        const kierunki = { ArrowRight: 1, ArrowLeft: -1, Home: 'first', End: 'last' };
        if (!(event.key in kierunki) || event.altKey || event.ctrlKey || event.metaKey) return;
        const lista = [...dock.querySelectorAll('[data-olxs-tab]')].filter(b => !b.hidden && b.offsetWidth > 0);
        const i = lista.indexOf(document.activeElement);
        if (i < 0) return;
        const krok = kierunki[event.key];
        const n = krok === 'first' ? 0 : krok === 'last' ? lista.length - 1 : Math.min(Math.max(i + krok, 0), lista.length - 1);
        event.preventDefault();
        event.stopImmediatePropagation();
        if (n !== i) lista[n].focus();
      }, true);
      document.body.appendChild(dock);
    }
    if (read && read(HIDE_KEY, false) === true) { dock.hidden = true; return; }
    dock.hidden = false;
    dock.style.setProperty('--dock-n', String(zakladki.length));

    const podpis = zakladki.map(z => z.id).join('|');
    if (dock.getAttribute('data-olxs-tabs') !== podpis) {
      dock.setAttribute('data-olxs-tabs', podpis);
      dock.innerHTML = '<span class="olxs-dock-lens"></span>' + zakladki.map(z =>
        `<button type="button" class="olxs-dock-tab" data-olxs-tab="${z.id}" aria-current="false">${ikona(z.d)}<span>${z.nazwa}</span></button>`
      ).join('');
      lens = dock.querySelector('.olxs-dock-lens');
      dock.querySelectorAll('[data-olxs-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-olxs-tab');
          document.dispatchEvent(new CustomEvent(ACTIVATE_EVENT, { detail: { moduleId: id } }));
        });
      });
      przeciaganieSoczewki(dock, lens, '.olxs-dock-tab');
    }
    ustawSoczewke(zakladki.map(z => z.id));
  }

  function ustawSoczewke(idy) {
    if (!dock || !lens) return;
    const i = Math.max(0, idy.indexOf(otwarty || aktywna));
    dock.querySelectorAll('[data-olxs-tab]').forEach(btn => {
      btn.setAttribute('aria-current', String(btn.getAttribute('data-olxs-tab') === idy[i]));
    });
    lens.style.transform = `translateX(${i * 100}%)`;
  }

  function elect() {
    if (disposed) return;
    const previousOwner = elected;
    const candidate = ownerMarker();
    elected = candidate?.getAttribute('content') || null;
    const nextOwns = candidate === marker;
    if (owns && !nextOwns && dock) { dock.remove(); dock = null; lens = null; }
    owns = nextOwns;
    if (owns) { wstrzyknijStyl(); rysuj(); }
    if (previousOwner !== elected) document.dispatchEvent(new Event('olxs:dock:owner'));
  }

  const isModuleMutation = (record) => record.type === 'childList'
    && [...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === 1 && node.matches?.(`meta[name="${MARKER_NAME}"]`));
  const markerObserver = new MutationObserver(records => { if (records.some(isModuleMutation)) elect(); });

  const onModules = () => elect();
  const onActivateEvent = (event) => {
    const id = event.detail?.moduleId;
    if (!id) return;
    /* Soczewka pokazuje ostatnio wybraną zakładkę. ⛔ Żadnego przełączania na null przy
       powtórnym kliknięciu: `suite.open` istniejącego modala go nie zamyka, tylko fokusuje,
       więc cofnięcie soczewki pokazywałoby inną zakładkę niż otwarty panel. */
    if (owns && aktywna !== id) { aktywna = id; rysuj(); }
    /* Notes jest wspólny dla zestawu, więc otwiera go wykonawca paska — nie moduł,
       którego `onActivate` otwiera własny panel i argument i tak ignoruje. */
    if (id === 'notes') { if (owns && typeof onNotes === 'function') onNotes(); return; }
    if (id === moduleId && typeof onActivate === 'function') onActivate();
  };
  const onStateEvent = (event) => {
    if (!owns) return;
    const { moduleId: id, open } = event.detail || {};
    if (!id) return;
    otwarty = open ? id : (otwarty === id ? null : otwarty);
    rysuj();
  };

  document.addEventListener(CHANGE_EVENT, onModules);
  document.addEventListener(ACTIVATE_EVENT, onActivateEvent);
  document.addEventListener(STATE_EVENT, onStateEvent);
  markerObserver.observe(head, { childList: true });
  const unsubscribe = typeof listen === 'function' ? listen([HIDE_KEY], () => { if (owns) rysuj(); }) : null;

  oznaczZastapione();
  head.appendChild(marker);
  document.dispatchEvent(new Event(CHANGE_EVENT));
  elect();

  return {
    /* Moduł zgłasza, że jego panel się otworzył lub zamknął — soczewka podąża za stanem. */
    setOpen(open) {
      document.dispatchEvent(new CustomEvent(STATE_EVENT, { detail: { moduleId, open: !!open } }));
    },
    refresh() { elect(); },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (owns && dock) { dock.remove(); dock = null; lens = null; }
      owns = false;
      markerObserver.disconnect();
      document.removeEventListener(CHANGE_EVENT, onModules);
      document.removeEventListener(ACTIVATE_EVENT, onActivateEvent);
      document.removeEventListener(STATE_EVENT, onStateEvent);
      if (typeof unsubscribe === 'function') unsubscribe();
      marker.remove();
      if (launcher) launcher.removeAttribute(HIDE_ATTR);
      document.dispatchEvent(new Event(CHANGE_EVENT));
    },
    get owner() { return elected; },
    get owns() { return owns; },
  };
}

/* Wejście modułu do fokusu: zakładka paska, gdy pasek jest widoczny, inaczej własny launcher.
   ⚠️ Launcher ukryty przez pasek ma `hidden`, a `hidden.focus()` nie robi NIC — fokus ląduje
   na <body> i użytkownik klawiatury traci miejsce. Każda ścieżka, która przywracała fokus
   na launcher, musi pytać tę funkcję. */
function olxDockEntry(moduleId, launcher) {
  return document.querySelector(`#olxs-dock:not([hidden]) [data-olxs-tab="${moduleId}"]`) || launcher || null;
}

/* Pasek zakladek iOS 26/27 Liquid Glass - przeciaganie soczewki.
   Wzorzec wspolny Mini Appow (GrokBot, Premus, panel VIP, Nagrywarka):
   ~/.claude/wzorce/pasek-ios/ (pasek.css, pasek.js, demo.html, test_pasek.cjs, wstaw.cjs).
   Funkcje kopiuj bez zmian; aplikacja dodaje tylko wywolanie i swoje kolory w CSS. */
function przeciaganieSoczewki(pasek, soczewka, selektor) {
  var tg = window.Telegram && window.Telegram.WebApp;
  var PROG = 8;          // px w poziomie, od ktorych stukniecie staje sie przeciaganiem
  var PRZYTRZYMAJ = 260; // ms bez ruchu, po ktorych soczewka unosi sie pod palcem
  var GUMKA = 14;        // px, o ile soczewka moze wyjechac za skrajna zakladke
  var cichy = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var s = null;          // biezacy gest
  var zjedzKlik = 0;     // do kiedy (ms) zjadac natywny klik po przeciagnieciu

  function zakladki() {
    return Array.prototype.filter.call(pasek.querySelectorAll(selektor), function (b) {
      return !b.hidden && b.offsetWidth > 0;
    });
  }

  function wibruj() {
    try {
      if (tg && tg.HapticFeedback && (!tg.isVersionAtLeast || tg.isVersionAtLeast("6.1"))) {
        tg.HapticFeedback.selectionChanged();
      }
    } catch (e) { /* haptyka nie moze psuc paska */ }
  }

  function wPasku(clientX) {
    return clientX - pasek.getBoundingClientRect().left - pasek.clientLeft;
  }

  function najblizsza(lista, srodek) {
    var i = 0, best = Infinity;
    lista.forEach(function (b, k) {
      var d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - srodek);
      if (d < best) { best = d; i = k; }
    });
    return i;
  }

  function przesun() {
    var lista = s.lista, w = soczewka.offsetWidth;
    var a = lista[0], z = lista[lista.length - 1];
    var min = a.offsetLeft + (a.offsetWidth - w) / 2;
    var max = z.offsetLeft + (z.offsetWidth - w) / 2;
    var l = s.x - w / 2;
    if (l < min) l = min - Math.min(GUMKA, (min - l) / 4);
    if (l > max) l = max + Math.min(GUMKA, (l - max) / 4);
    soczewka.style.transform = "translateX(" + (l - soczewka.offsetLeft) + "px) scale(1.08)";
    var i = najblizsza(lista, l + w / 2);
    if (i !== s.pod) {
      if (s.pod >= 0) { lista[s.pod].classList.remove("pod"); wibruj(); }
      lista[i].classList.add("pod");
      s.pod = i;
    }
  }

  function unies() {
    clearTimeout(s.zegar);
    var r = soczewka.getBoundingClientRect();
    s.start = najblizsza(s.lista, wPasku(r.left + r.width / 2));
    s.ciagnie = true;
    s.byloTransform = soczewka.style.transform;
    s.byloTransition = soczewka.style.transition;
    try { pasek.setPointerCapture(s.id); } catch (e) { /* wskaznik juz puszczony */ }
    pasek.classList.add("ciagnie");
    soczewka.style.transition = cichy && cichy.matches ? "none" : "transform .16s cubic-bezier(.2, .8, .2, 1)";
    przesun();
  }

  function zakoncz(wybierz) {
    var g = s;
    s = null;
    clearTimeout(g.zegar);
    if (!g.ciagnie) return;
    pasek.classList.remove("ciagnie");
    if (g.pod >= 0) g.lista[g.pod].classList.remove("pod");
    soczewka.style.transition = g.byloTransition;
    soczewka.style.transform = g.byloTransform;
    if (wybierz && g.pod >= 0 && g.pod !== g.start) g.lista[g.pod].click();
    zjedzKlik = Date.now() + 400;
  }

  pasek.addEventListener("pointerdown", function (e) {
    if (!e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
    var lista = zakladki();
    if (lista.length < 2) return;
    if (s) zakoncz(false);
    zjedzKlik = 0;
    s = { id: e.pointerId, x0: e.clientX, x: wPasku(e.clientX), lista: lista, pod: -1, start: -1, ciagnie: false };
    s.zegar = setTimeout(function startOlxModule() { if (s && !s.ciagnie) unies(); }, PRZYTRZYMAJ);
  });
  pasek.addEventListener("pointermove", function (e) {
    if (!s || e.pointerId !== s.id) return;
    s.x = wPasku(e.clientX);
    if (s.ciagnie) przesun();
    else if (Math.abs(e.clientX - s.x0) > PROG) unies();
  });
  pasek.addEventListener("pointerup", function (e) { if (s && e.pointerId === s.id) zakoncz(true); });
  pasek.addEventListener("pointercancel", function (e) { if (s && e.pointerId === s.id) zakoncz(false); });
  // tylko utrata przechwycenia przez sam pasek; przy dotyku przycisk traci swoje
  // niejawne przechwycenie w chwili setPointerCapture, a to zdarzenie wyplywa do paska
  pasek.addEventListener("lostpointercapture", function (e) {
    if (e.target === pasek && s && s.ciagnie && e.pointerId === s.id) zakoncz(false);
  });
  // dlugie przytrzymanie na Androidzie nie moze otwierac menu kontekstowego
  pasek.addEventListener("contextmenu", function (e) { if (s) e.preventDefault(); });
  // natywny klik po przeciagnieciu bylby drugim wyborem zakladki
  window.addEventListener("click", function (e) {
    if (Date.now() < zjedzKlik && pasek.contains(e.target)) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  pasek.addEventListener("keydown", function (e) {
    var lista = zakladki(), i = lista.indexOf(document.activeElement), n = -1;
    if (i < 0) return;
    if (e.key === "ArrowRight") n = Math.min(i + 1, lista.length - 1);
    else if (e.key === "ArrowLeft") n = Math.max(i - 1, 0);
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = lista.length - 1;
    if (n < 0 || n === i) return;
    e.preventDefault();
    lista[n].focus();
    lista[n].click();
  });
}
// ==OLX-SUITE-SHARED-END==

// ==OLX-CARD-COMPARISON-START==
/* Dyskretne kontrolki porównania we własnych wierszach metadanych OLX.
 * Natywne elementy pozostają na miejscu. Reconcile odtwarza wyłącznie własne UI. */
function installOlxCardComparison({ suite, getEntries, getSelection, toggle, limit = 5 }) {
  const records = new Map(), pending = new Map();
  const maximum = Number.isInteger(limit) && limit > 0 ? limit : 5;
  const selectedAttribute = 'data-olxc-selected';
  let disposed = false, scheduled = false, observedParents = new Set();
  const layer = document.createElement('div'); layer.id = 'olxc-card-controls'; suite.decorate(layer);
  const style = document.createElement('style'); style.setAttribute('data-olxpt-ui', '');
  style.textContent = `
    [data-olxc-card-slot] { box-sizing:border-box; display:flex; align-items:center; gap:8px; width:100%; min-width:0; flex:0 0 auto; padding:4px 44px 0 0; }
    [data-olxc-card-slot] .olxc-card-control { position:relative; z-index:1; appearance:none; display:inline-flex; align-items:center; justify-content:flex-start; gap:7px; box-sizing:border-box; width:auto; min-width:0; min-height:32px; margin:0; padding:0; border:0; border-radius:0; background:transparent; color:var(--olxs-muted); box-shadow:none; font:400 13px/1.3 var(--olxs-body-font); cursor:pointer; touch-action:manipulation; }
    [data-olxc-card-slot] .olxc-card-control[aria-pressed="true"] { color:var(--olxs-accent); }
    [data-olxc-card-slot] .olxc-card-control:hover { color:var(--olxs-accent); }
    [data-olxc-card-slot] .olxc-card-check { display:grid; place-items:center; box-sizing:border-box; width:18px; height:18px; flex:0 0 18px; border:1px solid currentColor; border-radius:4px; }
    [data-olxc-card-slot] .olxc-card-check svg { display:block; width:14px; height:14px; visibility:hidden; }
    [data-olxc-card-slot] .olxc-card-control[aria-pressed="true"] .olxc-card-check { color:var(--olxs-on-accent); border-color:var(--olxs-accent); background:var(--olxs-accent); }
    [data-olxc-card-slot] .olxc-card-control[aria-pressed="true"] svg { visibility:visible; }
    [data-olxc-card-slot] .olxc-card-control[aria-busy="true"] { cursor:progress; }
    [data-olxc-card-slot] .olxc-card-control:focus-visible { outline:2px solid var(--olxs-accent); outline-offset:3px; }
    #olxc-card-controls .olxc-card-message { position:fixed; z-index:2147483000; left:50%; top:calc(96px + env(safe-area-inset-top,0px)); transform:translateX(-50%); display:flex; align-items:center; gap:12px; box-sizing:border-box; width:max-content; max-width:calc(100vw - 32px); max-height:calc(100dvh - 120px); overflow:auto; padding:10px 10px 10px 16px; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-group,18px); color:var(--olxs-ink); background:var(--olxs-surface); font:14px/1.45 var(--olxs-body-font); box-shadow:var(--olxs-shadow); }
    #olxc-card-controls .olxc-card-message button { width:44px; height:44px; flex:0 0 44px; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-control,12px); color:var(--olxs-ink); background:var(--olxs-surface); font:20px var(--olxs-body-font); cursor:pointer; }
    #olxc-card-controls button:focus-visible { outline:3px solid var(--olxs-accent); outline-offset:3px; }
    #olxc-card-controls [hidden] { display:none !important; }
    #olxc-card-controls .olxc-card-announcer { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
    @media(pointer:coarse),(max-width:650px) { [data-olxc-card-slot] .olxc-card-control { min-height:44px; } }
    @media(prefers-reduced-motion:reduce) { [data-olxc-card-slot] *,#olxc-card-controls * { animation:none !important; transition:none !important; } }
  `;
  const message = document.createElement('div'); message.className = 'olxc-card-message'; message.hidden = true;
  const messageText = document.createElement('span'); messageText.setAttribute('role', 'status'); messageText.setAttribute('aria-live', 'polite');
  const closeMessage = document.createElement('button'); closeMessage.type = 'button'; closeMessage.textContent = '×'; closeMessage.setAttribute('aria-label', 'Zamknij komunikat');
  message.append(messageText, closeMessage); layer.appendChild(message);
  const announcer = document.createElement('div'); announcer.className = 'olxc-card-announcer'; announcer.setAttribute('role', 'status'); announcer.setAttribute('aria-live', 'polite'); layer.appendChild(announcer);
  document.head.appendChild(style); document.body.appendChild(layer);
  const attr = (element, name, value) => { if (value == null) { if (element.hasAttribute(name)) element.removeAttribute(name); } else if (element.getAttribute(name) !== String(value)) element.setAttribute(name, String(value)); };
  const selection = () => new Set((getSelection() || []).map(String));
  const idOf = entry => entry?.id == null ? '' : String(entry.id);
  const titleOf = entry => String(entry?.title || `Oferta ${idOf(entry)}`).trim().slice(0, 300);
  let messageOrigin = null, lastFocused = null;
  const onFocus = event => { lastFocused = event.target.closest?.('[data-olxc-card-control]') || null; };
  const onPointer = event => { if (!event.target.closest?.('[data-olxc-card-control]')) lastFocused = null; };
  document.addEventListener('focusin', onFocus);
  document.addEventListener('pointerdown', onPointer, true);
  function notify(text, origin) { if (messageText.textContent !== text) messageText.textContent = text; messageOrigin = origin; message.hidden = false; }
  function recoverFocus(record) {
    if (document.activeElement !== record.button && !(lastFocused === record.button && !record.button.isConnected && document.activeElement === document.body)) return;
    const next = [...records.values()].find(item => item !== record && item.button.isConnected && !item.card.hidden && !item.card.classList.contains('olxpt-hide'));
    const target = next?.button || document.querySelector('#olxc-launcher,#olxc-fab,[data-olxc-open]');
    if (target) target.focus({ preventScroll: true }); else record.button.blur();
  }
  closeMessage.addEventListener('click', event => { event.stopPropagation(); message.hidden = true; if (messageOrigin?.isConnected) messageOrigin.focus({ preventScroll: true }); });
  function release(record) {
    recoverFocus(record); record.slot.remove();
    if (record.card.getAttribute(selectedAttribute) === '1' && record.wroteSelected) attr(record.card, selectedAttribute, record.originalSelected);
    records.delete(record.card);
  }
  function schedule() {
    if (disposed || scheduled) return;
    scheduled = true; queueMicrotask(() => { scheduled = false; if (!disposed) reconcile(); });
  }
  const isOwn = node => node.nodeType === 1 && node.matches('[data-olxpt-ui],.olxs-root');
  const mutation = new MutationObserver(changes => {
    // React may delete the very node marked as our UI. An OWN removed slot
    // still needs repair; our connected additions and internal updates do not.
    if ([...records.values()].some(record => !record.slot.isConnected || !record.slot.contains(record.button))) { schedule(); return; }
    if (changes.some(change => !change.target.closest?.('[data-olxpt-ui],.olxs-root') &&
      (change.type !== 'childList' || [...change.addedNodes, ...change.removedNodes].some(node => !isOwn(node))))) schedule();
  });
  function mountFor(card) {
    const metadata = card.querySelector('[data-testid="location-date"]')?.parentElement;
    if (metadata && card.contains(metadata) && !metadata.closest('a,button,[role="link"],[role="button"]')) return metadata;
    return null;
  }
  function createRecord(entry) {
    const slot = document.createElement('div'); suite.decorate(slot); slot.setAttribute('data-olxc-card-slot', idOf(entry));
    const button = document.createElement('button'); button.type = 'button'; button.className = 'olxc-card-control'; button.setAttribute('data-olxc-card-control', idOf(entry));
    button.innerHTML = '<span class="olxc-card-check" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span class="olxc-card-label">Porównaj</span>';
    const record = { id: idOf(entry), card: entry.card, entry, slot, button, originalSelected: entry.card.getAttribute(selectedAttribute), wroteSelected: false };
    for (const event of ['pointerdown', 'mousedown', 'keydown', 'keyup']) button.addEventListener(event, action => action.stopPropagation());
    button.addEventListener('click', async event => {
      event.preventDefault(); event.stopImmediatePropagation(); if (disposed || pending.has(record.id)) return;
      const current = (getEntries() || []).find(candidate => candidate.card === record.card && idOf(candidate) === record.id && candidate.signature === record.entry.signature);
      if (!current || !record.card.isConnected) { notify('Oferta zmieniła się na stronie. Wybierz ją ponownie.', button); schedule(); return; }
      const chosen = selection(), removing = chosen.has(record.id);
      const reserved = [...pending].filter(([id, adding]) => adding && !chosen.has(id)).length;
      if (!removing && chosen.size + reserved >= maximum) { notify(`Porównujesz już ${maximum} ofert. Usuń jedną, aby dodać kolejną.`, button); return; }
      pending.set(record.id, !removing); attr(button, 'aria-busy', 'true');
      try {
        const result = await toggle(current);
        if (disposed) return;
        if (result?.error) notify(String(result.error), button);
        else { message.hidden = true; announcer.textContent = `${selection().has(record.id) ? 'Dodano do porównania' : 'Usunięto z porównania'}: ${titleOf(current)}.`; }
      } catch (error) { if (!disposed) notify(error?.message || 'Nie udało się zmienić wyboru. Spróbuj ponownie.', button); }
      finally { pending.delete(record.id); if (!disposed) { attr(button, 'aria-busy', null); schedule(); } }
    });
    slot.appendChild(button); return record;
  }
  function reconcile() {
    const found = new Set(), parents = new Set(), chosen = selection();
    for (const entry of getEntries() || []) {
      if (!idOf(entry) || !entry.card?.isConnected || found.has(entry.card)) continue;
      const parent = entry.card.closest('[data-testid="listing-grid"]') || entry.card.parentElement; if (parent) parents.add(parent);
      const mount = mountFor(entry.card); if (!mount) continue;
      found.add(entry.card);
      let record = records.get(entry.card);
      if (record && record.id !== idOf(entry)) { release(record); record = null; }
      if (!record) { record = createRecord(entry); records.set(entry.card, record); }
      record.entry = entry;
      const repairing = record.button.parentElement !== record.slot || record.slot.parentElement !== mount;
      if (record.button.parentElement !== record.slot) record.slot.appendChild(record.button);
      if (record.slot.parentElement !== mount) mount.appendChild(record.slot);
      if (repairing && lastFocused === record.button && document.activeElement === document.body) record.button.focus({ preventScroll:true });
      const selected = chosen.has(record.id), label = selected ? 'Dodano' : 'Porównaj';
      if (selected) { attr(record.card, selectedAttribute, '1'); record.wroteSelected = true; }
      else if (record.wroteSelected) { attr(record.card, selectedAttribute, record.originalSelected); record.wroteSelected = false; }
      attr(record.button, 'aria-pressed', selected); attr(record.button, 'aria-label', `${selected ? 'Usuń z porównania' : 'Dodaj do porównania'}: ${titleOf(entry)}`);
      attr(record.button, 'title', record.button.getAttribute('aria-label')); attr(record.button, 'aria-busy', pending.has(record.id) ? 'true' : null);
      const text = record.button.querySelector('.olxc-card-label'); if (text.textContent !== label) text.textContent = label;
    }
    for (const record of [...records.values()]) if (!found.has(record.card)) release(record);
    if (!found.size) { message.hidden = true; messageOrigin = null; if (announcer.textContent) announcer.textContent = ''; }
    if (parents.size !== observedParents.size || [...parents].some(parent => !observedParents.has(parent))) {
      mutation.disconnect(); observedParents = parents;
      for (const parent of parents) mutation.observe(parent, { subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['class','style','hidden','id','href','data-testid','data-cy'] });
    }
  }
  schedule();
  return {
    sync() { schedule(); },
    dispose() { if (disposed) return; disposed = true; mutation.disconnect(); document.removeEventListener('focusin', onFocus); document.removeEventListener('pointerdown', onPointer, true); for (const record of [...records.values()]) release(record); layer.remove(); style.remove(); pending.clear(); observedParents.clear(); },
  };
}
// ==OLX-CARD-COMPARISON-END==

  const suite = createOlxSuite({ id: 'compare', name: 'OLX Porównywarka' });
  const TAG = '[OLX Porównywarka]';
  const warn = (...a) => console.warn(TAG, ...a);

  GM_addStyle(`
    /* Panele mają własne tło i tokeny z suite, poza drzewem Reacta OLX. */
    #olx-radar { position:fixed; bottom:calc(16px + var(--olxs-dock-space, 0px)); left:50%; transform:translateX(-50%); z-index:9998; display:grid; gap:14px; width:max-content; max-width:min(900px,calc(100vw - 32px)); max-height:calc(100dvh - 32px); overflow:auto; overscroll-behavior:contain; box-sizing:border-box; padding:16px; border:1px solid var(--olxs-panel-edge); border-radius:var(--olxs-radius-panel); background:var(--olxs-panel-fill); color:var(--olxs-ink); box-shadow:var(--olxs-shadow); font-family:var(--olxs-body-font); }
    #olx-radar *,#olx-radar *::before,#olx-radar *::after { box-sizing:border-box; }
    #olx-radar.hidden,#olx-radar [hidden] { display:none; }
    #olx-radar .r-main { display:grid; grid-template-columns:max-content minmax(0,1fr) max-content; align-items:center; gap:20px; }
    #olx-radar .r-brand { display:grid; gap:5px; }
    #olx-radar .r-brand>b { font:600 15px/1.25 var(--olxs-heading-font); }
    #olx-radar .r-sample { display:inline-flex; align-items:center; justify-self:start; gap:3px; padding:3px 7px; border-radius:999px; background:var(--olxs-bg); color:var(--olxs-muted); font-size:12px; line-height:1.4; white-space:nowrap; }
    #olx-radar .r-sample b { font-variant-numeric:tabular-nums; }
    #olx-radar .r-stat-grid { display:grid; grid-template-columns:repeat(3,max-content); align-items:center; gap:20px; }
    #olx-radar .r-item { display:grid; gap:5px; min-width:0; }
    #olx-radar .r-label { font-size:12px; color:var(--olxs-muted); font-weight:500; }
    #olx-radar .r-item>b { font-size:17px; line-height:1.3; font-weight:600; font-variant-numeric:tabular-nums; white-space:nowrap; }
    #olx-radar .r-primary>b { font-size:22px; font-weight:700; }
    #olx-radar .r-range>b { display:flex; flex-wrap:wrap; gap:5px; }
    #olx-radar .r-ctrl { display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between; padding-top:12px; border-top:1px solid var(--olxs-line); }
    #olx-radar .r-chk { display:flex; gap:8px; align-items:center; min-height:44px; cursor:pointer; font-size:13px; font-weight:600; user-select:none; }
    #olx-radar .r-chk input { width:18px; height:18px; margin:0; accent-color:var(--olxs-accent); cursor:pointer; }
    #olx-radar .r-seg { display:flex; gap:2px; background:var(--olxs-bg); border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-group); padding:3px; }
    #olx-radar button { min-height:44px; padding:10px 12px; background:var(--olxs-surface); color:var(--olxs-ink); border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-control); cursor:pointer; font:600 13px/1.3 var(--olxs-body-font); }
    #olx-radar .r-seg button { background:transparent; border:1px solid transparent; }
    #olx-radar .r-seg button.active { background:var(--olxs-surface); color:var(--olxs-accent); border-color:var(--olxs-panel-edge); box-shadow:0 2px 5px color-mix(in srgb,var(--olxs-ink) 12%,transparent); }
    #olx-radar button:hover:not(.active) { background:var(--olxs-accent-soft); }
    #olx-radar .r-warn { font-size:13px; color:var(--olxs-warning); max-width:65ch; line-height:1.5; }
    #olx-radar .r-warn:empty { display:none; }
    #olx-radar .r-note { max-width:65ch; margin:0; font-size:12px; line-height:1.55; color:var(--olxs-muted); }
    #olx-radar .r-reopen { display:none; }
    #olx-radar .r-settings { display:none; }
    #olx-radar .r-settings[aria-expanded="true"] { background:var(--olxs-accent-soft); color:var(--olxs-accent); }
    #olx-radar.collapsed { padding:0; gap:0; }
    #olx-radar.collapsed > :not(.r-reopen) { display:none; }
    #olx-radar.collapsed .r-reopen { display:flex; justify-content:space-between; align-items:center; gap:20px; width:100%; padding:12px 16px; border:0; border-radius:var(--olxs-radius-panel); text-align:left; background:var(--olxs-panel-fill); }
    #olx-radar .r-compact-values { display:grid; gap:4px; min-width:0; }
    #olx-radar .r-compact-values>span { font-size:12px; font-weight:500; color:var(--olxs-muted); }
    #olx-radar .r-compact-values>strong { font-size:16px; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
    #olx-radar .r-open-action { font-size:12px; color:var(--olxs-accent); }
    #olx-radar :focus-visible { outline:3px solid var(--olxs-accent); outline-offset:2px; }
    /* Znaczniki na natywnych kartach są osobną, stałą parą koloru/tła. */
    [data-cy="l-card"].olx-deal-good [data-testid="ad-price"] { box-shadow:inset 4px 0 0 #087990; padding-left:8px !important; border-radius:3px; }
    [data-cy="l-card"].olx-deal-bad [data-testid="ad-price"] { box-shadow:inset 4px 0 0 #986000; padding-left:8px !important; border-radius:3px; }
    [data-cy="l-card"] { position:relative; }
    /* ::after zajmuje wiek z Asystenta; promowane nie dostają oznaczenia mediany. */
    [data-cy="l-card"][data-olx-deal]::before { content:attr(data-olx-deal); position:absolute; bottom:6px; right:6px; z-index:3; font:700 10px/15px system-ui,sans-serif; padding:1px 6px; border-radius:4px; pointer-events:none; color:#fff; }
    [data-cy="l-card"][data-olx-dealcls="g"]::before { background:#087990; }
    [data-cy="l-card"][data-olx-dealcls="b"]::before { background:#986000; }
    @media (min-width:1101px) { #olx-radar .r-main { grid-template-columns:max-content minmax(0,1fr) max-content max-content; gap:16px; } #olx-radar .r-settings { display:inline-flex; align-items:center; justify-content:center; } #olx-radar:not(.details-open) .r-stat-grid { grid-template-columns:repeat(2,max-content); } #olx-radar:not(.details-open) .r-average,#olx-radar:not(.details-open) .r-ctrl,#olx-radar:not(.details-open) .r-note { display:none; } }
    @media (max-width:1100px) { #olx-radar { bottom:calc(16px + var(--olxs-dock-space, 104px)); max-height:calc(100dvh - 144px); max-width:calc(100vw - 24px); } }
    @media (max-width:700px) { #olx-radar { width:min(430px,calc(100vw - 24px)); padding:14px; } #olx-radar .r-main { grid-template-columns:minmax(0,1fr) max-content; gap:16px; } #olx-radar .r-stat-grid { grid-column:1/-1; grid-row:2; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; } #olx-radar .r-range { grid-column:1/-1; order:3; } #olx-radar .r-ctrl { justify-content:stretch; gap:10px; } #olx-radar .r-chk { flex:1 1 100%; } #olx-radar .r-seg { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); width:100%; } #olx-radar .r-seg button { padding-inline:7px; } #olx-radar .r-method { width:100%; } #olx-radar.collapsed { width:max-content; padding:0; } }
  `);

  /* Czysta logika cen i kolejności; wszystkie liczby cenowe są w złotych. */
  function parsePrice(text) {
    if (typeof text !== 'string') return null;
    const value = text.replace(/[\u00a0\u202f]/g, ' ').trim();
    if (/^za darmo(?:\s|$)/i.test(value)) return 0;
    // Dopasowanie od początku zapobiega odczytaniu samych groszy po błędzie formatu.
    const match = value.match(/^(\d[\d .,]*)\s*zł/i);
    if (!match) return null;
    let amount = match[1].trim();
    let fraction = '00';
    if (amount.includes(',')) {
      if (!/,\d{1,2}$/.test(amount) || amount.indexOf(',') !== amount.lastIndexOf(',')) return null;
      [amount, fraction] = amount.split(',');
    } else if (/\.\d{1,2}$/.test(amount)) {
      const point = amount.lastIndexOf('.');
      fraction = amount.slice(point + 1);
      amount = amount.slice(0, point);
    }
    if (!/^(?:\d+|\d{1,3}(?: \d{3})+|\d{1,3}(?:\.\d{3})+)$/.test(amount)) return null;
    const cents = Number(amount.replace(/[ .]/g, '')) * 100 + Number(fraction.padEnd(2, '0'));
    return Number.isSafeInteger(cents) ? cents / 100 : null;
  }
  const median = (arr) => {
    if (!arr.length) return null;
    const s = [...arr].sort((a, b) => a - b), mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  };
  const fmt = (n) => n == null ? '—' : n.toLocaleString('pl-PL', { maximumFractionDigits: 2 }) + ' zł';

  // IQR ogranicza wpływ ekstremów; nie rozpoznaje modelu, stanu ani rodzaju towaru.
  const MIN_SAMPLE = 8;
  const MAX_SPREAD = 1.2;
  function robustStats(prices) {
    const s = prices.filter(v => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
    const q1 = s[Math.floor((s.length - 1) * .25)];
    const q3 = s[Math.floor((s.length - 1) * .75)];
    const iqr = q3 - q1;
    const core = s.length >= MIN_SAMPLE ? s.filter(v => v >= q1 - 1.5 * iqr && v <= q3 + 1.5 * iqr) : s;
    const med = median(core);
    const spread = med ? iqr / med : Infinity;
    const why = core.length < MIN_SAMPLE ? `za mała próbka (${core.length}/${MIN_SAMPLE})` : spread > MAX_SPREAD ? 'próbka niejednorodna' : '';
    return {
      med, n: core.length, core, excluded: s.length - core.length, reliable: !why, why,
      min: core.length ? core[0] : null,
      max: core.length ? core[core.length - 1] : null,
      avg: core.length ? core.reduce((sum, value) => sum + value, 0) / core.length : null,
    };
  }

  function priceComparison(price, st) {
    if (!st.reliable || !st.med || !st.core.includes(price)) return null;
    if (price <= st.med * .8) return { cls: 'g', label: `−${Math.round((1 - price / st.med) * 100)}% poniżej mediany` };
    if (price >= st.med * 1.3) return { cls: 'b', label: `+${Math.round((price / st.med - 1) * 100)}% powyżej mediany` };
    return null;
  }

  function radarPriceLabels(rental) {
    return rental ? {
      title: 'Odstępne / cena OLX', asc: 'Odstępne ↑', desc: 'Odstępne ↓',
      sort: 'Sortowanie odstępnego / ceny OLX, bez doliczania opłat',
      note: 'Statystyki i sortowanie dotyczą ceny z ogłoszenia, bez doliczania osobnego czynszu i stałych opłat. Suma miesięczna na karcie jest osobnym wyliczeniem.',
      price: 'Odstępne / cena OLX',
    } : { title: 'Ceny listy', asc: 'Cena ↑', desc: 'Cena ↓', sort: 'Kolejność cen na liście', note: '', price: 'Cena OLX' };
  }

  // Zachowaj sloty reklam i innych dzieci. Sortujemy tylko karty między ich slotami.
  function sortPlan(children, rows, direction) {
    const byCard = new Map(rows.map(row => [row.card, row]));
    const cards = children.filter(child => byCard.has(child));
    cards.sort((a, b) => {
      const x = byCard.get(a), y = byCard.get(b);
      if (x.promoted !== y.promoted) return x.promoted ? -1 : 1;
      if (x.price == null) return y.price == null ? 0 : 1;
      if (y.price == null) return -1;
      return direction === 'asc' ? x.price - y.price : y.price - x.price;
    });
    let index = 0;
    return children.map(child => byCard.has(child) ? cards[index++] : child);
  }
  /* Koniec czystej logiki. */

  /* Logika porównania: bez DOM, sieci i zapisu. */
  const COMPARE_LIMIT = 5;
  const RENT_FIELDS = ['base', 'admin', 'fixed', 'deposit', 'commission', 'area'];
  const RENT_LABELS = { base: 'Miesięczne odstępne', admin: 'Czynsz administracyjny', fixed: 'Stałe opłaty / media', deposit: 'Kaucja (zwykle zwrotna)', commission: 'Prowizja jednorazowa', area: 'Powierzchnia (m²)' };
  const positiveId = value => /^(?:[1-9]\d*)$/.test(String(value)) && Number.isSafeInteger(Number(value)) ? String(value) : null;
  function selectionIds(value) {
    return [...new Set((Array.isArray(value) ? value : []).map(positiveId).filter(Boolean))].slice(0, COMPARE_LIMIT);
  }
  function addSelection(value, id) {
    const ids = selectionIds(value), valid = positiveId(id);
    if (!valid) return { ids, error: 'Nieprawidłowe ID ogłoszenia.' };
    if (ids.includes(valid)) return { ids, error: '' };
    if (ids.length >= COMPARE_LIMIT) return { ids, error: 'Możesz porównać najwyżej 5 ofert. Usuń jedną, aby dodać kolejną.' };
    return { ids: [...ids, valid], error: '' };
  }
  function offerReference(value) {
    const text = String(value || '').trim();
    const id = positiveId(text);
    if (id) return { id, url: null };
    try {
      const url = new URL(text);
      if (url.protocol !== 'https:' || url.hostname !== 'www.olx.pl' || url.username || url.password || url.port || !/^\/(?:d\/)?oferta\/[^/]+\.html$/.test(url.pathname)) return null;
      return { id: null, url: url.origin + url.pathname };
    } catch { return null; }
  }
  function sameOfferUrl(a, b) {
    const left = offerReference(a)?.url, right = offerReference(b)?.url;
    if (!left || !right) return false;
    const token = url => url.match(/-ID([a-zA-Z0-9]+)\.html$/)?.[1];
    return left === right || (!!token(left) && token(left) === token(right));
  }
  // Referencje partnerów pochodzą wyłącznie z kart OLX. Nie są akceptowane
  // przez formularz URL, a sieć nadal korzysta tylko z API OLX po numerycznym ID.
  function listingReference(idValue, href, price = null) {
    const id = positiveId(idValue);
    if (!id) return null;
    const native = offerReference(href)?.url;
    if (native) return { id, url: native, externalRef: null, sourceHref: String(href), price };
    try {
      const url = new URL(href);
      if (url.protocol !== 'https:' || url.port || url.username || url.password) return null;
      const externalRef = url.hostname === 'www.otodom.pl' && /^\/pl\/oferta\/[^/]+$/.test(url.pathname) ? 'otodom' :
        url.hostname === 'www.otomoto.pl' && /^\/osobowe\/oferta\/[^/]+$/.test(url.pathname) ? 'otomoto' : null;
      return externalRef ? { id, url: null, externalRef, sourceHref: url.href, price } : null;
    } catch { return null; }
  }
  function snapshotMatchesReference(snapshot, reference) {
    if (!snapshot || snapshot.id !== reference.id) return false;
    if (!reference.externalRef) return sameOfferUrl(snapshot.url, reference.url);
    const canonical = offerReference(snapshot.url)?.url;
    return !!canonical && /-ID[a-zA-Z0-9]+\.html$/.test(canonical) && !!positiveId(snapshot.categoryId) &&
      reference.price != null && snapshot.price === reference.price && snapshot.currency === 'PLN';
  }
  function comparisonNeedsRead(snapshot, reference) {
    return !snapshot || !!reference && !snapshotMatchesReference(snapshot, reference);
  }
  const folded = value => String(value || '').toLocaleLowerCase('pl-PL').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').trim();
  const moneyCents = value => Math.round((value + Number.EPSILON * Math.max(1, value)) * 100);
  function numericAmount(value, area = false) {
    if (typeof value === 'number') return Number.isFinite(value) && value >= 0 && value <= 1e9 ? area ? value : moneyCents(value) / 100 : null;
    const text = String(value ?? '').replace(/[\u00a0\u202f]/g, ' ').trim();
    if (!text) return null;
    const withoutUnit = text.replace(area ? /\s*m(?:²|2)?\s*$/i : /\s*(?:zł|pln)\s*$/i, '').trim();
    if (!/^[\d\s.,]+$/.test(withoutUnit)) return null;
    const amount = parsePrice(`${withoutUnit} zł`);
    return amount != null && amount <= 1e9 ? amount : null;
  }
  function correctedValue(snapshot, correction, key, fallback) {
    return typeof correction?.[key] === 'string' && correction[key].trim() ? { text: correction[key].trim().slice(0, 250), manual: true } : { text: fallback || 'Brak danych', manual: false };
  }
  function parameterRows(offers) {
    const aliases = { state: 'condition', stan: 'condition', condition: 'condition', model: 'model', brand: 'brand', marka: 'brand', m: 'area', area: 'area', powierzchnia: 'area', rooms: 'rooms', room_count: 'rooms', year: 'year', year_of_production: 'year', mileage: 'mileage', engine: 'engine', petrol: 'fuel', fuel: 'fuel', capacity: 'capacity', built_in_memory: 'capacity' };
    const labels = { condition: 'Stan', model: 'Model / wariant', brand: 'Marka', area: 'Powierzchnia', rooms: 'Liczba pokoi', year: 'Rok produkcji', mileage: 'Przebieg', engine: 'Silnik', fuel: 'Paliwo', capacity: 'Pamięć / pojemność' };
    const rows = new Map([['model', { key: 'model', label: labels.model, values: offers.map(() => '') }], ['condition', { key: 'condition', label: labels.condition, values: offers.map(() => '') }]]);
    offers.forEach((offer, index) => {
      (offer?.params || []).forEach(param => {
        const raw = folded(param.key), label = String(param.label || param.key || '').slice(0, 100);
        if (['price', 'price_per_m', 'rent'].includes(raw) || !label || !param.value) return;
        const key = aliases[raw] || `param:${raw || folded(label)}`;
        if (!rows.has(key)) rows.set(key, { key, label: labels[key] || label, values: offers.map(() => '') });
        const row = rows.get(key), text = String(param.value).slice(0, 350);
        row.values[index] = row.values[index] && row.values[index] !== text ? `${row.values[index]}; ${text}` : text;
      });
    });
    return [...rows.values()].slice(0, 30);
  }
  function distinctValues(values) { return new Set(values.map(value => String(value ?? '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('pl-PL'))).size > 1; }
  function rentalEligibility(offer) {
    const category = positiveId(offer?.categoryId);
    return { eligible: category === '15', reason: category === '15' ? '' : category ? 'To nie jest potwierdzone mieszkanie na wynajem.' : 'Brak potwierdzonej kategorii — użyj „Odśwież dane”.' };
  }
  function comparisonCategories(offers) {
    const ids = offers.map(offer => positiveId(offer?.categoryId));
    return { confirmed: ids.length > 0 && ids.every(Boolean), mixed: new Set(ids.filter(Boolean)).size > 1 };
  }
  function comparisonSnapshotState(offer, now = Date.now()) {
    if (offer?.status !== 'active') return { stale: true, label: 'Zapisana migawka / brak aktualnych danych' };
    if (!Number.isFinite(offer.updatedAt) || offer.updatedAt > now + 60000 || now - offer.updatedAt > 15 * 60 * 1000) {
      return { stale: true, label: 'Starszy zapis — odśwież dane, aby sprawdzić cenę i dostępność.' };
    }
    return { stale: false, label: '' };
  }
  const rentalFieldKey = field => JSON.stringify([field.value == null ? null : field.value, !!field.included]);
  function rentalTotalKey(cost, start = false) {
    return JSON.stringify([start ? cost.start : cost.monthly, start ? cost.startIncomplete : cost.incomplete, cost.variable, [...(start ? cost.startMissing : cost.missing)].sort(), cost.period?.blocked ? cost.period.kind : 'monthly']);
  }

  function rentalPricePeriod(offer, overrides) {
    const units = 'doba|dobe|dobowo|dobowa|dobowy|dzien|dziennie|dzienna|dni|noc|noce|tydzien|tygodniowo|tygodnie|tygodni|tygodniowa|tygodniowy|weekend|miesiac|miesiace|miesiecy|miesiecznie|miesieczna|rok|rocznie|lata|godzina|godzine|godziny|godzin|godz|godzinowa|godzinowy|osoba|osobe|osoby|osob|os|kwartal|pobyt|turnus';
    const moneyRate = new RegExp('\\b\\d[\\d\\s.,]{0,24}\\s*(?:zl|pln)\\s*(?:(?:za|na)\\s*|/\\s*)?(\\d+\\s*)?(' + units + ')\\b', 'g');
    const namedRate = new RegExp('\\b(?:cena|stawka|odstepne)(?:\\s+najmu)?\\s*[:=]?\\s*(?:\\d[\\d\\s.,]{0,24})?\\s*(?:za\\s+|na\\s+|/\\s*)?(\\d+\\s*)?(' + units + ')\\b', 'g');
    const adjectiveRate = /\b(?:cena|stawka|wynajem|najem)\s+(dobowa|dobowy|dzienna|tygodniowa|tygodniowy|miesieczna|godzinowa|godzinowy)\b/g;
    // Jawne określenia okresu najmu spotkane w ofertach ru/uk. Nie szukamy
    // ogólnego „dnia”, „tygodnia” ani całodobowej ochrony czy sprzątania.
    const explicitPeriods = { посуточно: 'daily', понедельно: 'weekly', помесячно: 'monthly', подобово: 'daily', потижнево: 'weekly', помісячно: 'monthly' };
    const matches = [];
    const classify = (unit, count = 1) => /^(?:osob|os$)/.test(unit) ? 'person' : /^mies/.test(unit) && count === 1 ? 'monthly' :
      /^(?:dob|dzien|dni|noc)/.test(unit) && count === 1 ? 'daily' : /^(?:tyd|tygod)/.test(unit) && count === 1 ? 'weekly' : 'other';
    const add = (kind, quote) => { if (matches.length < 30) matches.push({ kind, quote: quote.slice(0, 180) }); };
    const texts = [offer?.title, offer?.description, ...(offer?.params || []).filter(p => /^(?:price|rent|admin_rent|fixed_fees|utilities_fixed)$/.test(p.key)).map(p => p.value)];
    for (const raw of texts) {
      const text = folded(String(raw || '').slice(0, 60000).replace(/<[^>]*>/g, ' '));
      for (const regex of [moneyRate, namedRate]) for (const match of text.matchAll(regex)) {
        add(classify(match[2], match[1] ? Number(match[1].trim()) : 1), match[0]);
        if (/^\s*(?:\/|za\s+)(?:osobe|osoba|osob|os)\b/.test(text.slice(match.index + match[0].length))) add('person', match[0] + ' za osobę');
      }
      for (const match of text.matchAll(adjectiveRate)) {
        if (!/\b(?:minimaln(?:y|a|e)|nie(?:\s+\S+){0,4})\s*$/.test(text.slice(Math.max(0, match.index - 60), match.index))) add(classify(match[1]), match[0]);
      }
      for (const match of text.matchAll(/\bna\s+(doby|godziny)\b/g)) {
        if (!/\bnie(?:\s+\S+){0,4}\s*$/.test(text.slice(Math.max(0, match.index - 60), match.index))) add(match[1] === 'doby' ? 'daily' : 'other', match[0]);
      }
      for (const match of text.matchAll(/(^|[^\p{L}])(посуточно|понедельно|помесячно|подобово|потижнево|помісячно)(?=$|[^\p{L}])/gu)) {
        const before = text.slice(Math.max(0, match.index - 70), match.index);
        const after = text.slice(match.index + match[0].length, match.index + match[0].length + 35);
        const negative = /(?:^|[^\p{L}])(?:не|ні)(?:\s+[\p{L}'’ʼ-]+){0,4}\s*$/u.test(before) || /^\s+(?:не|ні)(?=$|[^\p{L}])/u.test(after);
        if (!negative) add(explicitPeriods[match[2]], match[2]);
      }
    }
    for (const param of offer?.params || []) {
      if (!/^(?:price_period|price_unit|rate_period|billing_period)$/.test(param.key) && !/^(?:okres ceny|okres rozliczen|jednostka ceny|stawka za)$/.test(folded(param.label))) continue;
      const raw = folded(param.value); if (!raw) continue;
      const aliases = { daily: 'doba', weekly: 'tydzien', monthly: 'miesiac', yearly: 'rok', hourly: 'godzina' };
      const text = aliases[raw] || raw;
      const match = new RegExp('^(?:za\\s+|/\\s*)?(\\d+\\s*)?(' + units + ')\\.?$').exec(text);
      add(match ? classify(match[2], match[1] ? Number(match[1].trim()) : 1) : 'other', `${param.label || param.key}: ${param.value}`);
    }
    const kinds = [...new Set(matches.map(match => match.kind))], nonMonthly = kinds.filter(kind => kind !== 'monthly');
    const kind = kinds.includes('person') ? 'person' : kinds.length > 1 && nonMonthly.length ? 'mixed' : nonMonthly[0] || 'monthly';
    const labels = { daily: 'stawka dobowa', weekly: 'za tydzień', person: 'za osobę', mixed: 'różne okresy', other: 'inny okres', monthly: 'miesięcznie' };
    const manual = Object.prototype.hasOwnProperty.call(overrides, 'base') && numericAmount(overrides.base) != null;
    const blocked = nonMonthly.length > 0 && !manual;
    return { kind, blocked, manual, label: labels[kind], listedPrice: offer?.currency === 'PLN' ? numericAmount(offer.price) : null,
      quote: [...new Set(matches.filter(match => match.kind !== 'monthly').map(match => match.quote))].slice(0, 3).join(' / '),
      reason: blocked ? `Ogłoszenie zawiera stawkę: ${labels[kind]}. Koszt miesięczny wymaga potwierdzenia; wpisz miesięczne odstępne w Porównywarce. Nie przeliczamy dni ani tygodni automatycznie.` :
        manual ? 'Miesięczne odstępne potwierdzone ręcznie przez użytkownika.' : 'Przyjmujemy miesięczny okres ceny. Przy innym okresie wpisz potwierdzone miesięczne odstępne; nie przeliczamy stawek dziennych ani tygodniowych.' };
  }

  function wholeFlatAreas(text) {
    const matches = [...String(text || '').matchAll(/\b(\d+(?:[,.]\d+)?)\s*m(?:²|2)(?!\d)/gi)];
    const auxiliary = '(?:piwnic[a-z]*|balkon[a-z]*|taras[a-z]*|garaz[a-z]*|pokoj(?:u|em|ami|ach)?|salon[a-z]*|kuchni[a-z]*|lazienk[a-z]*|przedpokoj[a-z]*|garderob[a-z]*|komork[a-z]*(?:\\s+lokatorsk[a-z]*)?)';
    const bridge = '[\\s,:()–—-]*(?:(?:o|powierzchni|powierzchnie|pow|ok|okolo|ma|wynosi|liczy|zajmuje)\\.?[\\s,:()–—-]*)*';
    const prefix = new RegExp('\\b' + auxiliary + bridge + '$');
    const suffix = new RegExp('^[\\s(:–—-]*' + auxiliary + '\\b');
    const wholePrefix = /\b(?:mieszkanie|mieszkania|lokal|lokalu|powierzchnia)[\s:()–—-]*(?:(?:ma|wynosi|o|powierzchni)\s*)*$/;
    return matches.filter((match, index) => {
      const previous = matches[index - 1], next = matches[index + 1], end = match.index + match[0].length;
      const before = folded(String(text).slice(Math.max(previous ? previous.index + previous[0].length : 0, match.index - 90), match.index));
      const after = folded(String(text).slice(end, Math.min(next ? next.index : Infinity, end + 70)));
      // Tylko nazwana powierzchnia pomocnicza przy samej liczbie. Nie wybieramy
      // największego metrażu i pozostawiamy niejasne liczby jako możliwy konflikt.
      const namedBefore = prefix.test(before);
      const namedAfter = suffix.test(after) && !wholePrefix.test(before) && !(next && prefix.test(after));
      return !namedBefore && !namedAfter;
    }).map(match => numericAmount(match[1], true)).filter(value => value != null);
  }
  function rentalCosts(offer, overrides = {}) {
    if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) overrides = {};
    const period = rentalPricePeriod(offer, overrides);
    const description = String(offer?.description || '').slice(0, 60000);
    const foldedDescription = folded(description);
    const field = (value, source, quote = '') => ({ value, source, quote, included: false });
    const fields = Object.fromEntries(RENT_FIELDS.map(key => [key, field(null, 'Brak danych')]));
    const warnings = [];
    if (offer?.currency !== 'PLN') {
      warnings.push('Waluta ceny jest inna niż PLN lub nieznana. Wpisz składniki w PLN; automatycznie odczytujemy tylko kwoty jawnie podane w zł/PLN.');
    } else fields.base = field(numericAmount(offer?.price), 'Cena OLX');

    const paramKeys = { admin: /^(?:rent|admin_rent|administrative_rent|czynsz)$/, fixed: /^(?:utilities_fixed|fixed_fees)$/, deposit: /^(?:deposit|security_deposit|kaucja)$/, commission: /^(?:commission|prowizja)$/, area: /^(?:m|area|surface)$/ };
    const paramLabels = { admin: /^czynsz(?: administracyjny)?$/, fixed: /^(?:oplaty stale|stale oplaty|media stale)$/, deposit: /^kaucja$/, commission: /^prowizja$/, area: /^powierzchnia(?: uzytkowa)?(?: \(m2\))?$/ };
    for (const key of Object.keys(paramKeys)) {
      const candidates = (offer?.params || []).filter(p => paramKeys[key].test(folded(p.key)) || paramLabels[key].test(folded(p.label)));
      const values = candidates.filter(p => key === 'area' || offer?.currency === 'PLN' || /(?:zł|pln)\s*$/i.test(String(p.value))).map(p => numericAmount(p.value, key === 'area')).filter(v => v != null);
      if (new Set(values).size === 1) fields[key] = field(values[0], 'Parametr OLX', candidates.map(p => `${p.label}: ${p.value}`).join('; ').slice(0, 300));
      else if (values.length) warnings.push(`Sprzeczne parametry: ${RENT_LABELS[key]}. Wpisz poprawną wartość.`);
    }

    // Odczyt tylko jawnej kwoty tuż po nazwie składnika. Zakres, procent lub
    // kilka sprzecznych kwot pozostają nieznane. Zdania zachowujemy jako źródło.
    const patterns = {
      admin: /(?:czynsz administracyjny|oplaty administracyjne|czynsz do (?:spoldzielni|wspolnoty))\s*(?:wynosi|w wysokosci)?\s*[:=+\-]?\s*(\d[\d\s.,]*?)\s*(?:zl|pln)\b/g,
      fixed: /(?:stale oplaty|oplaty stale|ryczalt za media|media ryczaltem)\s*(?:wynosza|wynosi)?\s*[:=+\-]?\s*(\d[\d\s.,]*?)\s*(?:zl|pln)\b/g,
      deposit: /kaucja(?: zwrotna)?\s*(?:wynosi|w wysokosci)?\s*[:=+\-]?\s*(\d[\d\s.,]*?)\s*(?:zl|pln)\b/g,
      commission: /prowizja(?: jednorazowa)?\s*(?:wynosi|w wysokosci)?\s*[:=+\-]?\s*(\d[\d\s.,]*?)\s*(?:zl|pln)\b/g,
    };
    for (const [key, regex] of Object.entries(patterns)) {
      const matches = [...foldedDescription.matchAll(regex)].map(m => {
        const sentenceTail = foldedDescription.slice(m.index + m[0].length, m.index + m[0].length + 180).split(/[;\n]|[.!?](?:\s|$)/)[0];
        const includesAdmin = key === 'fixed' && /(?:obejmuja|obejmuje|zawieraja|zawiera|uwzgledniaja|uwzglednia|w tym)\s+(?:(?:takze|rowniez)\s+)?(?:czynsz administracyjny|oplaty administracyjne|czynsz do (?:spoldzielni|wspolnoty))/.test(sentenceTail);
        const tail = sentenceTail.split(/\b(?:czynsz|kaucja|prowizja|stale oplaty)\b/)[0];
        const compound = /(?:\d[\d .,]*\s*(?:zl|pln)\b|\+\s*\d)/.test(tail);
        const period = rentalPricePeriod({ description: m[0] + tail }, {});
        return { value: numericAmount(m[1]), compound, includesAdmin, period, quote: description.slice(Math.max(0, m.index - 15), m.index + m[0].length + (includesAdmin ? sentenceTail.length : compound ? tail.length : 25)).trim() };
      }).filter(m => m.value != null);
      const values = [...new Set(matches.map(m => m.value))];
      if (matches.some(m => m.period.blocked)) {
        fields[key] = field(null, 'Okres lub jednostka składnika wymaga potwierdzenia', matches.map(m => m.quote).join(' / ').slice(0, 400));
        if (numericAmount(overrides[key]) == null && overrides[key + 'Included'] !== true) warnings.push(`„${RENT_LABELS[key]}” podano za osobę albo za inny okres. Potwierdź i wpisz osobno miesięczną kwotę tego składnika; samo poprawienie odstępnego jej nie potwierdza.`);
      } else if (matches.some(m => m.includesAdmin)) {
        fields.fixed = field(null, 'Opłaty obejmują czynsz administracyjny', matches.map(m => m.quote).join(' / ').slice(0, 400));
        warnings.push('Podane stałe opłaty obejmują czynsz administracyjny. Nie doliczamy tej zbiorczej kwoty drugi raz ani nie odejmujemy czynszu bez potwierdzenia. Wpisz osobno pozostałe stałe opłaty; jeśli ich nie ma, potwierdź 0.');
      } else if (matches.some(m => m.compound)) {
        fields[key] = field(null, 'Kilka opłat w jednym opisie', matches.map(m => m.quote).join(' / ').slice(0, 400));
        warnings.push(`Opis „${RENT_LABELS[key]}” zawiera więcej niż jedną kwotę. Wpisz potwierdzoną sumę tego składnika.`);
      } else if (values.length > 1 || (fields[key].value != null && values.length === 1 && fields[key].value !== values[0])) {
        fields[key] = field(null, 'Sprzeczne dane', matches.map(m => m.quote).join(' / ').slice(0, 400));
        warnings.push(`Różne kwoty dla „${RENT_LABELS[key]}”. Potrzebna korekta.`);
      } else if (values.length === 1 && fields[key].value == null) fields[key] = field(values[0], 'Opis ogłoszenia', matches[0].quote);
    }
    const includedAdmin = /(?:czynsz(?: administracyjny)?\s+(?:jest\s+)?(?:juz\s+)?(?:w cenie|wliczony w cene)|cena (?:zawiera|obejmuje) czynsz administracyjny)/.test(foldedDescription);
    const includedFixed = /(?:media\s+(?:sa\s+)?(?:juz\s+)?(?:w cenie|wliczone w cene)|cena (?:zawiera|obejmuje) media|bez dodatkowych oplat za media)/.test(foldedDescription);
    /* „W cenie” wolno przyjąć za 0 tylko wtedy, gdy kwota tego składnika NIE jest znana.
       Wcześniej ta gałąź nadpisywała odczytaną wartość bezwarunkowo, więc parametr OLX
       „Czynsz: 700 zł” plus zdanie „czynsz jest w cenie” dawały 0 zł bez jednego ostrzeżenia,
       a `missing` zostawało puste — suma prezentowała się jako pełna i potwierdzona.
       Zaniżenie kwoty jest gorsze niż jej brak, bo użytkownik podejmuje na niej decyzję. */
    const wliczone = (key, zrodlo, komunikat) => {
      const znana = numericAmount(fields[key].value);
      if (znana != null && znana > 0) {
        fields[key] = field(null, 'Sprzeczne dane', `Opis mówi „w cenie”, a podano kwotę ${znana} zł`);
        warnings.push(komunikat);
        return;
      }
      fields[key] = { ...field(0, zrodlo), included: true };
    };
    if (includedAdmin) wliczone('admin', 'Opis: czynsz w cenie',
      `Opis mówi, że czynsz administracyjny jest w cenie, ale „${RENT_LABELS.admin}” ma podaną kwotę. Potwierdź, która informacja jest aktualna — do czasu potwierdzenia nie wliczamy tego składnika do sumy.`);
    if (includedFixed) wliczone('fixed', 'Opis: media w cenie',
      `Opis mówi, że media są w cenie, ale „${RENT_LABELS.fixed}” ma podaną kwotę. Potwierdź, która informacja jest aktualna — do czasu potwierdzenia nie wliczamy tego składnika do sumy.`);
    if (/\bbez prowizji\b/.test(foldedDescription) && fields.commission.value == null) fields.commission = field(0, 'Opis: bez prowizji');
    if (/\bbez kaucji\b/.test(foldedDescription) && fields.deposit.value == null) fields.deposit = field(0, 'Opis: bez kaucji');
    let variable = /(?:wedlug zuzycia|wg\.? zuzycia|wedlug licznikow|wg\.? licznikow|media dodatkowo|media osobno|(?:energia elektryczna|prad|gaz|woda)[^.\n]{0,65}(?:oddzielnie|osobno|z rachunkow))/.test(foldedDescription);
    const areasInText = [...new Set([...wholeFlatAreas(offer?.title), ...wholeFlatAreas(description)])];
    /* ⚠️ Mniej niż 1 m² różnicy to zaokrąglenie tej samej powierzchni („40,37 m²” w parametrze
       i „40 m²” w opisie), a nie sprzeczność. Traktowanie tego jak konfliktu kasowało metraż
       i cenę za m² w ofertach, w których nic nie było nie tak. */
    const sprzecznyMetraz = areasInText.filter(value => Math.abs(value - fields.area.value) >= 1);
    if (fields.area.value != null && sprzecznyMetraz.length) {
      warnings.push('Metraż w parametrze OLX różni się od tytułu lub opisu. Potwierdź powierzchnię przed porównaniem ceny za m².');
      fields.area = field(null, 'Sprzeczny metraż', `Parametr: ${fields.area.value} m²; tytuł lub opis: ${sprzecznyMetraz.join(', ')} m²`);
    }
    for (const key of RENT_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(overrides, key)) {
        const value = numericAmount(overrides[key], key === 'area');
        fields[key] = field(value, value == null ? 'Użytkownik: brak danych' : 'Użytkownik');
      }
    }
    if (overrides.adminIncluded === true) fields.admin = { ...field(0, 'Użytkownik: czynsz w cenie'), included: true };
    if (overrides.fixedIncluded === true) fields.fixed = { ...field(0, 'Użytkownik: media w cenie'), included: true };
    if (typeof overrides.variable === 'boolean') variable = overrides.variable;
    if (period.blocked) {
      fields.base = field(null, 'Okres ceny wymaga potwierdzenia', period.quote);
      warnings.push(period.reason);
    } else if (period.manual) fields.base.source = 'Użytkownik: miesięczne odstępne';
    const monthlyFields = ['base', 'admin', 'fixed'];
    const missing = monthlyFields.filter(key => fields[key].value == null);
    const monthly = fields.base.value == null ? null : monthlyFields.reduce((sum, key) => sum + moneyCents(fields[key].value || 0), 0) / 100;
    const startMissing = [...missing, ...['deposit', 'commission'].filter(key => fields[key].value == null)];
    const start = monthly == null ? null : (moneyCents(monthly) + moneyCents(fields.deposit.value || 0) + moneyCents(fields.commission.value || 0)) / 100;
    return { fields, monthly, start, perM2: monthly != null && fields.area.value > 0 ? monthly / fields.area.value : null, incomplete: !!missing.length || variable, startIncomplete: !!startMissing.length || variable, missing, startMissing, variable, warnings, period };
  }
  function rentalBudget(cost, budget, incompleteMode = 'show') {
    if (!(Number.isFinite(budget) && budget > 0)) return { show: true, label: '' };
    if (cost.monthly != null && cost.monthly > budget) return { show: false, label: 'Powyżej budżetu' };
    if (cost.incomplete || cost.monthly == null) return { show: incompleteMode !== 'hide', label: 'Niepełny koszt — budżet niepotwierdzony' };
    return { show: true, label: 'W budżecie' };
  }
  const RENT_LIST_TTL = 15 * 60 * 1000;
  function rentListingUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && url.hostname === 'www.olx.pl' && !url.port && !url.username && !url.password &&
        /^\/nieruchomosci\/mieszkania\/wynajem(?:\/|$)/.test(url.pathname);
    } catch { return false; }
  }
  function rentSnapshotUsable(snapshot, id, reference, nativePrice, now = Date.now()) {
    const expected = typeof reference === 'string' ? { id, url:reference } : reference;
    return !!snapshot && !!expected && snapshotMatchesReference(snapshot, expected) && snapshot.categoryId === '15' && snapshot.status === 'active' &&
      snapshot.price === nativePrice && Number.isFinite(snapshot.updatedAt) && now - snapshot.updatedAt <= RENT_LIST_TTL && snapshot.updatedAt <= now + 60000;
  }
  /* Jedno źródło opisu sumy miesięcznej. ⛔ Karta i tabela nie mogą liczyć „niepełności”
     inaczej: karta brała samą listę brakujących kwot, tabela `incomplete`, więc przy mediach
     według zużycia ta sama oferta była raz „3200 zł/mies.”, a raz „Co najmniej 3200 zł”. */
  function rentMonthlyPrefix(cost) { return cost.incomplete && cost.monthly != null ? 'Co najmniej ' : ''; }
  function rentListCaption(cost) {
    if (cost.period?.blocked) return `${cost.period.listedPrice == null ? 'Cena' : fmt(cost.period.listedPrice)} · sprawdź okres`;
    if (cost.monthly == null) return 'Cena z czynszem: brak danych';
    // „+ czynsz” samo nazywa brak, więc nie dokłada się do tego jeszcze „Co najmniej”.
    if (cost.missing.includes('admin')) return `${fmt(cost.monthly)} + czynsz`;
    return `${rentMonthlyPrefix(cost)}${fmt(cost.monthly)}/mies.`;
  }
  function rentListParts(cost) {
    if (cost.period?.blocked) return `Koszt miesięczny niepotwierdzony\nW ogłoszeniu: ${cost.period.label}`;
    const lines = [], parts = [], missing = [], { base, admin, fixed } = cost.fields;
    /* ⚠️ Potwierdzona ręcznie kwota powstaje właśnie po to, by zastąpić cenę o innym okresie
       (dobowym, tygodniowym). Podpis stoi tuż obok ceny z ogłoszenia, więc musi powiedzieć,
       że liczy co innego — inaczej wygląda jak suma, która tamtej ceny nie pokrywa. */
    if (cost.period?.manual && cost.period.listedPrice != null && base.value != null
        && moneyCents(base.value) !== moneyCents(cost.period.listedPrice)) {
      lines.push(`Twoje potwierdzone odstępne, nie cena z ogłoszenia (${fmt(cost.period.listedPrice)})`);
    }
    if (admin.value == null) missing.push('czynsz');
    if (fixed.value == null) missing.push('stałe opłaty');
    if (base.value == null) missing.push('odstępne');
    const notice = [cost.variable ? '+ media wg zużycia' : '', missing.length ? `Brak kwot: ${missing.join(', ')}` : ''].filter(Boolean);
    if (notice.length) lines.push(notice.join(' · '));
    if (cost.monthly != null && base.value !== cost.monthly) parts.push(`${fmt(base.value)} odstępne`);
    if (admin.included) parts.push('czynsz w cenie');
    else if (admin.value != null) parts.push(`${fmt(admin.value)} czynsz`);
    if (fixed.included) parts.push('media w cenie');
    else if (fixed.value != null) parts.push(fixed.value > 0 ? `${fmt(fixed.value)} opłaty stałe` : 'opłaty stałe 0 zł');
    if (parts.length) lines.push(parts.join(' · '));
    return lines.join('\n');
  }
  function mergeCorrection(current = {}, baseline = {}, edited = {}, scope = 'offer') {
    const left = scope === 'rent' ? current.rent || {} : current;
    const before = scope === 'rent' ? baseline.rent || {} : baseline;
    const desired = scope === 'rent' ? edited.rent || {} : edited;
    const keys = scope === 'rent' ? [...RENT_FIELDS, 'adminIncluded', 'fixedIncluded', 'variable'] : ['title', 'model', 'condition', 'exclude'];
    const result = { ...left };
    const equal = (a, b, key) => Object.prototype.hasOwnProperty.call(a, key) === Object.prototype.hasOwnProperty.call(b, key) && a[key] === b[key];
    for (const key of keys) {
      if (equal(before, desired, key)) continue;
      if (!equal(before, left, key) && !equal(left, desired, key)) return { error: 'Ten składnik zmienił się w innej karcie. Wczytaj zapisane dane, a następnie nanieś swoją poprawkę.' };
      if (Object.prototype.hasOwnProperty.call(desired, key)) result[key] = desired[key]; else delete result[key];
    }
    return { value: scope === 'rent' ? { ...current, rent: result } : result, error: '' };
  }
  const jobCurrent = (task, generation, ids) => !task.signal.aborted && task.generation === generation && ids.includes(task.id);
  /* Koniec logiki porównania. */

  const COMPARE_KEY = 'olxpt:v2:comparison';
  const correctionKey = id => `olxpt:v2:comparisonCorrection:${id}`;
  const RENT_PREFS_KEY = 'olxpt:v2:rentPreferences';
  let comparisonDialog = null;
  let comparisonGeneration = 0;
  let comparisonController = null;
  let comparisonBusy = false;
  let comparisonMode = 'offers';
  let onlyDifferences = false;
  let lastRemoved = null;
  const comparisonErrors = new Map();
  const correctionDrafts = new Map();
  const correctionBaselines = new Map();
  const correctionFormKey = form => form?.dataset.olxcCorrection ? `offer:${form.dataset.olxcCorrection}` : form?.dataset.olxcRent ? `rent:${form.dataset.olxcRent}` : null;
  const readSelection = () => selectionIds(suite.read(COMPARE_KEY, []));
  const readCorrection = id => {
    const value = suite.read(correctionKey(id), {});
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  };
  const getSelectedOffer = id => suite.getOffer(id) || { id, title: `Ogłoszenie ${id}`, params: [], price: null, currency: null, updatedAt: null, status: 'unknown' };
  const esc = value => suite.esc(value);
  const money = (value, currency = 'PLN') => value == null ? 'Brak danych' : `${Number(value).toLocaleString('pl-PL', { maximumFractionDigits: 2 })} ${currency === 'PLN' ? 'zł' : currency || ''}`;
  const dateLabel = value => value && Number.isFinite(new Date(value).getTime()) ? new Date(value).toLocaleString('pl-PL') : 'Brak danych';

  GM_addStyle(`
    #olxc-launcher { position:fixed; left:16px; bottom:16px; z-index:9999; display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:10px 15px; border:1px solid var(--olxs-panel-edge); border-radius:999px; background:var(--olxs-panel-fill); color:var(--olxs-accent); box-shadow:var(--olxs-shadow); font:600 13px var(--olxs-body-font); cursor:pointer; }
    #olxc-launcher:focus-visible { outline:3px solid var(--olxs-accent); outline-offset:3px; }
    /* Wariant B: jeden pasek narzędzi zamiast czterech osobnych grup w pionie.
       Przy wąskim oknie wiersze zawijają się same, a każda grupa zostaje w całości. */
    #olxc-panel .olxc-toolbar { display:flex; flex-wrap:wrap; gap:10px 12px; align-items:center; padding-bottom:14px; border-bottom:1px solid var(--olxs-line); }
    #olxc-panel .olxc-toolbar>form { display:flex; gap:10px; flex-wrap:wrap; align-items:end; flex:0 1 340px; padding:0; background:none; border:0; }
    #olxc-panel .olxc-toolbar>form .olxs-field { flex:1 1 150px; }
    #olxc-panel .olxc-toolbar>details { flex:1 1 100%; }
    #olxc-panel .olxc-rent-options { display:flex; gap:12px; flex-wrap:wrap; align-items:end; }
    #olxc-panel .olxc-rent-options .olxs-field { flex:0 1 190px; }
    #olxc-panel .olxc-tabs { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
    /* „Tylko różnice” czyta się jak przełącznik, ale zostaje polem wyboru: czytniki
       ekranu i klawiatura dostają zachowanie, które znają. */
    #olxc-panel .olxc-tabs>label.olxs-row { min-height:44px; padding:0 13px; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-control); background:var(--olxs-surface); font-weight:600; font-size:12.5px; gap:8px; }
    #olxc-panel .olxc-tabs>label.olxs-row:has(input:checked) { border-color:var(--olxs-accent); background:var(--olxs-accent-soft); color:var(--olxs-accent); }
    #olxc-panel .olxc-mode-switch { display:inline-flex; gap:3px; padding:3px; max-width:100%; background:var(--olxs-bg); border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-group); }
    #olxc-panel .olxc-mode-switch button { min-height:44px; min-width:0; background:transparent; border-color:transparent; }
    #olxc-panel .olxc-mode-switch button[aria-pressed="true"] { background:var(--olxs-surface); color:var(--olxs-accent); border-color:var(--olxs-panel-edge); box-shadow:0 2px 5px color-mix(in srgb,var(--olxs-ink) 12%,transparent); }
    #olxc-panel .olxc-toolbar>details { border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-group); }
    #olxc-panel .olxc-toolbar>details>summary { min-height:44px; box-sizing:border-box; padding:12px 14px; font-weight:600; }
    #olxc-panel .olxc-pick { display:grid; gap:8px; max-height:250px; overflow:auto; padding-inline:14px; }
    #olxc-panel .olxc-pick-row { display:flex; align-items:center; justify-content:space-between; gap:14px; padding:10px 0; border-bottom:1px solid var(--olxs-line); }
    #olxc-panel .olxc-pick-row span { min-width:0; overflow-wrap:anywhere; }
    #olxc-panel .olxc-pick-row button { flex-shrink:0; }
    /* Wariant B: obszar tabeli ma własne przewijanie w obu osiach, bo tylko wtedy
       nagłówek i kolumna etykiet mogą się przykleić do jego krawędzi. */
    #olxc-panel .olxc-table-wrap { max-width:100%; max-height:min(62vh,620px); overflow:auto; overscroll-behavior:contain; margin-top:16px; }
    #olxc-table thead th { position:sticky; top:0; z-index:3; }
    /* Otwarty edytor poprawek rosnie wyzej niz caly obszar tabeli, a przyklejony naglowek
       zaslanialby wtedy wiersze pod soba (zmierzone: 22 kontrolki nieosiagalne w stanie
       z otwartym edytorem). Na czas edycji naglowek wraca do zwyklego biegu strony. */
    #olxc-table thead:has(details[open]) th { position:static; }
    /* Fokus przewijany Tabem nie może wylądować pod przyklejonym nagłówkiem ani pod
       przyklejoną kolumną etykiet. Wartości ustawia render po zmierzeniu nagłówka. */
    #olxc-table :is(button,a[href],input,select,textarea,summary) {
      scroll-margin-top:calc(var(--olxc-head-h,150px) + 10px);
    }
    /* Kolumna etykiet przykleja sie tylko tam, gdzie jest na to miejsce. Przy 320 px
       zjadalaby 150 z 320 px i tytul oferty nie miescil sie juz na ekranie — zmierzone
       w macierzy ukladu: 40 kontrolek nieosiagalnych na kazdym silniku. */
    @media (min-width:900px) {
      #olxc-table th:first-child { position:sticky; left:0; z-index:2; }
      #olxc-table thead th:first-child { z-index:4; }
      #olxc-table :is(button,a[href],input,select,textarea,summary) { scroll-margin-left:calc(var(--olxc-label-w,190px) + 10px); }
    }
    #olxc-table .olxc-offer { display:flex; gap:11px; align-items:flex-start; }
    #olxc-table .olxc-thumb { width:52px; height:52px; border-radius:11px; flex:0 0 auto; object-fit:cover; background:var(--olxs-bg); border:1px solid var(--olxs-line); }
    #olxc-table .olxc-thumb-pusta { display:block; }
    #olxc-table .olxc-offer-main { display:grid; gap:4px; min-width:0; flex:1 1 auto; }
    #olxc-table .olxc-offer-actions { display:flex; gap:7px; flex-wrap:wrap; align-items:center; margin-top:5px; }
    #olxc-table .olxc-offer-actions>details { min-width:0; }
    #olxc-table .olxc-offer-actions summary { display:inline-flex; align-items:center; min-height:34px; padding:6px 11px; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-control); background:var(--olxs-surface); color:var(--olxs-ink); font:600 12px var(--olxs-body-font); cursor:pointer; }
    #olxc-table .olxc-offer-actions summary::marker,#olxc-table .olxc-offer-actions summary::-webkit-details-marker { content:''; display:none; }
    #olxc-table .olxc-offer-actions .olxs-btn { min-height:34px; padding:6px 11px; font-size:12px; }
    /* ⛔ Bez wlasnego przewijania w otwartym edytorze: zagniezdzony obszar przewijania
       o wysokosci 40vh na telefonie w poziomie (390 px) byl nizszy niz margines
       przewijania kontrolek, wiec pola edytora stawaly sie nieosiagalne. Naglowek
       i tak odkleja sie na czas edycji, wiec edytor plynie w zwyklym biegu. */
    #olxc-panel .olxc-result-heading { display:flex; gap:8px 16px; flex-wrap:wrap; align-items:baseline; padding-top:18px; }
    #olxc-panel .olxc-result-heading h3 { margin:0; font:600 20px/1.3 var(--olxs-heading-font); text-wrap:balance; }
    #olxc-panel .olxc-result-heading+p { max-width:65ch; }
    #olxc-panel .olxc-rent-omitted { display:grid; gap:8px; padding:14px; margin-top:14px; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-group); background:var(--olxs-warning-bg); color:var(--olxs-warning); }
    #olxc-panel .olxc-rent-omitted p,#olxc-panel .olxc-rent-omitted ul { margin:0; }
    #olxc-table { border-collapse:separate; border-spacing:0; min-width:100%; font-size:13px; font-variant-numeric:tabular-nums; }
    #olxc-table th,#olxc-table td { min-width:205px; max-width:330px; padding:12px; vertical-align:top; border-right:1px solid var(--olxs-line); border-bottom:1px solid var(--olxs-line); overflow-wrap:anywhere; color:var(--olxs-ink); background:var(--olxs-surface); }
    #olxc-table th:first-child { min-width:150px; max-width:190px; text-align:left; background:var(--olxs-bg); }
    #olxc-table thead th { text-align:left; border-top:1px solid var(--olxs-line); }
    #olxc-table .olxs-difference td { background:var(--olxs-accent-soft); }
    #olxc-table .olxc-title { font:600 16px var(--olxs-heading-font); color:var(--olxs-accent); text-decoration:underline; text-underline-offset:3px; }
    #olxc-table .olxc-source { display:block; margin-top:5px; color:var(--olxs-muted); font-size:11px; line-height:1.45; }
    #olxc-table .olxc-sum { font:600 18px var(--olxs-heading-font); }
    #olxc-table .olxc-unavailable { color:var(--olxs-warning); }
    #olxc-table .olxc-editor { display:grid; gap:9px; margin-top:10px; }
    #olxc-table .olxc-editor input:not([type="checkbox"]),#olxc-table .olxc-editor select { width:100%; min-width:0; box-sizing:border-box; }
    #olxc-panel .olxc-note { white-space:pre-wrap; overflow-wrap:anywhere; max-height:150px; overflow:auto; }
    #olxc-panel .olxc-empty { padding:20px 0; color:var(--olxs-muted); }
    #olxc-panel summary { cursor:pointer; color:var(--olxs-accent); }
    /* Wariant B: budżet siedzi w pasku narzędzi, nie w osobnej ramce pod nim. */
    /* Bez margin-left:auto — przy zawinietym pasku dosuniecie do prawej zostawialo
       pusty wiersz po lewej. Przy szerokim oknie budzet i tak konczy wiersz. */
    #olxc-panel .olxc-rent-options { padding:0; background:none; border:0; display:flex; align-items:end; flex-wrap:wrap; gap:10px; }
    #olxc-panel .olxc-rent-options>.olxs-help { flex:1 1 100%; margin:0; }
    #olxc-panel .olxc-rent-options[hidden] { display:none; }
    #olxc-panel .olxc-notes-editor { min-width:220px; }
  `);

  function comparisonStatus(message, error = false) { comparisonDialog?.setStatus(message, error); }
  function cancelComparison() {
    comparisonGeneration++;
    comparisonController?.abort();
    comparisonController = null;
    comparisonBusy = false;
  }
  function updateComparisonLauncher() {
    let launcher = document.getElementById('olxc-launcher');
    if (!launcher) {
      launcher = document.createElement('button');
      launcher.id = 'olxc-launcher';
      launcher.type = 'button';
      launcher.innerHTML = `${suite.icon('compare')}<span data-olxc-launch-label></span>`;
      suite.decorate(launcher);
      launcher.addEventListener('click', openComparison);
      document.body.appendChild(launcher);
      /* Wspólny pasek zestawu zastępuje osobny przycisk w lewym dolnym rogu.
         Launcher zostaje jako cel kliknięcia, więc openComparison działa bez zmian. */
      if (typeof installOlxDock === 'function') installOlxDock({
        moduleId: 'compare',
        launcher,
        read: suite.read,
        listen: suite.listen,
        onActivate: () => launcher.click(),
        onNotes: () => suite.openNotebook(),
      });
    }
    const count = readSelection().length;
    const label = `Porównaj (${count}/5)`;
    const accessibleLabel = `Porównaj oferty (${count}/5)`;
    if (launcher.getAttribute('aria-label') !== accessibleLabel) launcher.setAttribute('aria-label', accessibleLabel);
    const labelNode = launcher.querySelector('[data-olxc-launch-label]');
    if (labelNode.textContent !== label) labelNode.textContent = label;
  }
  function availableOffers() {
    const found = new Map();
    document.querySelectorAll(`${GRID} ${CARD}`).forEach(card => {
      const reference = listingReference(card.id, card.querySelector('a[href*="/oferta/"]')?.href, parsePrice(card.querySelector('[data-testid="ad-price"]')?.textContent));
      if (reference) found.set(reference.id, { ...reference, card, signature:`${reference.id}|${reference.sourceHref}|${reference.price}`, title: card.querySelector('[data-testid="ad-card-title"] h4, [data-testid="ad-card-title"] h6')?.textContent?.trim() || `Ogłoszenie ${reference.id}`, priceText: card.querySelector('[data-testid="ad-price"]')?.textContent || '' });
    });
    if (/^\/(?:d\/)?oferta\//.test(location.pathname)) {
      const id = positiveId(document.querySelector('[data-cy="ad-footer-bar-section"]')?.textContent.match(/\bID\s*:\s*(\d+)/i)?.[1]);
      if (id) found.set(id, { id, url: location.href, title: document.querySelector('h1')?.textContent || `Ogłoszenie ${id}`, priceText: 'Bieżąca oferta — dane potwierdzi API' });
    }
    return [...found.values()];
  }
  const selectedReferences = new Map();
  function cardComparisonEntries() {
    if (!isListPage()) return [];
    return availableOffers().filter(offer => offer.card && !offer.card.classList.contains('olxpt-hide'));
  }
  function toggleCardComparison(entry) {
    const current = cardComparisonEntries().find(offer => offer.id === entry.id && offer.card === entry.card && offer.signature === entry.signature);
    if (!current) return { error:'Treść tej karty zmieniła się. Wybierz ponownie aktualną ofertę.' };
    const selected = readSelection();
    if (selected.includes(entry.id) && (correctionDrafts.has(`offer:${entry.id}`) || correctionDrafts.has(`rent:${entry.id}`))) return { error:'Ta oferta ma niezapisane poprawki w Porównywarce. Zapisz je przed usunięciem.' };
    const next = selected.includes(entry.id) ? { ids:selected.filter(id => id !== entry.id) } : addSelection(selected, entry.id);
    if (next.error) return { error:next.error };
    if (!suite.write(COMPARE_KEY, next.ids)) return { error:'Nie udało się zapisać wyboru. Sprawdź miejsce w pamięci przeglądarki.' };
    if (next.ids.includes(entry.id)) selectedReferences.set(entry.id, current); else selectedReferences.delete(entry.id);
    updateComparisonLauncher(); cardComparison?.sync();
    return {};
  }
  const cardComparison = typeof installOlxCardComparison === 'function' ? installOlxCardComparison({ suite, getEntries:cardComparisonEntries, getSelection:readSelection, toggle:toggleCardComparison, limit:COMPARE_LIMIT }) : null;
  function renderPicker() {
    const box = comparisonDialog?.body.querySelector('#olxc-picker');
    if (!box) return;
    const selected = readSelection(), offers = availableOffers();
    box.innerHTML = offers.length ? offers.map(offer => `<div class="olxc-pick-row"><span>${esc(offer.title)}<small class="olxc-source"> ${esc(offer.priceText)}${offer.externalRef ? ' · Oferta partnerska — dane potwierdzi OLX' : ''}</small></span><button class="olxs-btn" type="button" data-olxc-add="${offer.id}" data-olxc-url="${esc(offer.url || '')}" ${selected.includes(offer.id) || selected.length >= 5 || comparisonBusy ? 'disabled' : ''}>${selected.includes(offer.id) ? 'Wybrano' : 'Dodaj'}</button></div>`).join('') : '<p class="olxc-empty">Brak ofert na tej stronie. Otwórz wyniki OLX lub wpisz numeryczne ID ogłoszenia.</p>';
  }
  function readRentPreferences() {
    const value = suite.read(RENT_PREFS_KEY, {});
    return { budget: numericAmount(value?.budget), incomplete: value?.incomplete === 'hide' ? 'hide' : 'show' };
  }
  function openComparison() {
    if (comparisonDialog) { comparisonDialog.el.focus(); return; }
    const preferences = readRentPreferences();
    comparisonDialog = suite.open({ id: 'olxc-panel', title: 'Porównywarka ofert', subtitle: 'Wybierz 2–5 ofert. Dane i własne poprawki są zapisane w tej przeglądarce.', wide: true,
      beforeClose: () => {
        if (!correctionDrafts.size) return true;
        comparisonDialog.body.querySelector('#olxc-discard').hidden = false;
        comparisonStatus('Masz niezapisane poprawki. Zapisz je albo wybierz „Odrzuć poprawki i zamknij”.', true);
        return false;
      },
      onClose: () => { cancelComparison(); comparisonDialog = null; },
      content: `<div class="olxc-toolbar"><div class="olxc-tabs"><div class="olxc-mode-switch" role="group" aria-label="Tryb porównania"><button type="button" class="olxs-btn" data-olxc-mode="offers">Oferty i parametry</button><button type="button" class="olxs-btn" data-olxc-mode="rent">Koszt najmu</button></div><button type="button" class="olxs-btn" id="olxc-refresh">Odśwież dane</button><button type="button" class="olxs-btn" id="olxc-undo" hidden>Cofnij usunięcie</button><label class="olxs-row"><input type="checkbox" id="olxc-differences" ${onlyDifferences ? 'checked' : ''}>Tylko różnice</label></div><form id="olxc-add-form"><label class="olxs-field">Dodaj ofertę<input name="reference" type="text" autocomplete="off" placeholder="Numeryczne ID lub link OLX" required></label><button class="olxs-btn olxs-btn-primary" type="submit">Dodaj do porównania</button></form><details><summary>Wybierz z ofert na tej stronie</summary><div class="olxc-pick" id="olxc-picker"></div></details><div class="olxc-rent-options" id="olxc-rent-options" hidden><label class="olxs-field">Budżet miesięczny (zł)<input id="olxc-budget" type="number" min="0" step="0.01" value="${preferences.budget ?? ''}" placeholder="Bez limitu"></label><label class="olxs-field">Niepełny koszt<select id="olxc-incomplete"><option value="show" ${preferences.incomplete === 'show' ? 'selected' : ''}>Pokazuj z oznaczeniem</option><option value="hide" ${preferences.incomplete === 'hide' ? 'selected' : ''}>Ukryj w filtrze budżetu</option></select></label><span class="olxs-help">Brak opłaty nie oznacza 0 zł. Kwoty w trybie najmu są w PLN.</span></div></div><div id="olxc-results"></div>` });
    const body = comparisonDialog.body;
    body.querySelector('.olxc-toolbar').prepend(suite.themeControl());
    addRentListControls(body);
    const discard = document.createElement('button');
    discard.type = 'button'; discard.className = 'olxs-btn olxs-btn-danger'; discard.id = 'olxc-discard'; discard.hidden = true;
    discard.textContent = 'Odrzuć poprawki i zamknij';
    body.querySelector('.olxc-tabs').appendChild(discard);
    const captureDraft = event => {
      const form = event.target.closest('form[data-olxc-correction],form[data-olxc-rent]');
      const key = correctionFormKey(form);
      if (key) correctionDrafts.set(key, [...new FormData(form).entries()]);
    };
    body.addEventListener('input', captureDraft);
    body.addEventListener('change', captureDraft);
    body.addEventListener('click', handleComparisonClick);
    body.addEventListener('submit', handleComparisonSubmit);
    body.querySelector('#olxc-differences').addEventListener('change', event => { onlyDifferences = event.target.checked; renderComparison(); });
    for (const id of ['olxc-budget', 'olxc-incomplete']) body.querySelector(`#${id}`).addEventListener('change', () => {
      const prefs = { budget: numericAmount(body.querySelector('#olxc-budget').valueAsNumber), incomplete: body.querySelector('#olxc-incomplete').value };
      if (!suite.write(RENT_PREFS_KEY, prefs)) comparisonStatus('Nie udało się zapisać budżetu. Sprawdź miejsce w pamięci przeglądarki.', true);
      renderComparison();
    });
    renderPicker(); renderComparison();
    const entries = availableOffers(), missing = readSelection().filter(id => comparisonNeedsRead(suite.getOffer(id), entries.find(entry => entry.id === id) || selectedReferences.get(id)));
    const expected = new Map();
    for (const id of missing) {
      const reference = entries.find(entry => entry.id === id) || selectedReferences.get(id);
      if (reference) expected.set(id, reference.externalRef ? reference : reference.url);
    }
    if (missing.length) void refreshComparison(missing, expected);
  }
  /* Wysokość przyklejonego nagłówka i szerokość przyklejonej kolumny etykiet zależą
     od treści (długie tytuły, komunikaty o świeżości i błędach), więc mierzymy je po
     renderze zamiast wpisywać stałą. Jeden odczyt na render, bez obserwatora. */
  function zmierzPrzyklejone(results) {
    const wrap = results.querySelector('.olxc-table-wrap');
    const head = results.querySelector('#olxc-table thead th');
    const label = results.querySelector('#olxc-table tbody th');
    if (!wrap || !head) return;
    wrap.style.setProperty('--olxc-head-h', `${Math.round(head.getBoundingClientRect().height)}px`);
    if (label) wrap.style.setProperty('--olxc-label-w', `${Math.round(label.getBoundingClientRect().width)}px`);
  }
  function comparisonRow(label, values, { always = false, raw = false, compareValues = values } = {}) {
    const different = distinctValues(compareValues);
    if (onlyDifferences && !different && !always) return '';
    return `<tr class="${different ? 'olxs-difference' : ''}"><th scope="row">${esc(label)}</th>${values.map(value => `<td>${raw ? value : esc(value || 'Brak danych')}</td>`).join('')}</tr>`;
  }
  /* Miniatura z migawki oferty. CDN OLX przyjmuje rozmiar w adresie (`;s=SZERxWYS`),
     więc prosimy o mały obrazek zamiast skalować pełne zdjęcie w przeglądarce.
     Adres spoza CDN-u OLX odrzucamy — do tabeli nie trafia obraz z obcej domeny. */
  function offerThumb(offer) {
    const photo = Array.isArray(offer?.photos) ? offer.photos[0] : null;
    if (!photo || typeof photo.url !== 'string') return null;
    let url;
    try { url = new URL(photo.url); } catch { return null; }
    if (url.protocol !== 'https:' || !/(^|\.)olxcdn\.com$/.test(url.hostname)) return null;
    return url.href.replace(/;s=\d+x\d+/, ';s=104x104');
  }
  function correctionEditor(offer, correction) {
    if (!correctionDrafts.has(`offer:${offer.id}`)) correctionBaselines.set(`offer:${offer.id}`, structuredClone(correction));
    const names = [['title', 'Własna nazwa'], ['model', 'Model / wariant'], ['condition', 'Stan']];
    return `<details><summary title="Popraw odczytane dane">Popraw</summary><form class="olxc-editor" data-olxc-correction="${offer.id}">${names.map(([key, label]) => `<label class="olxs-field">${label}<input name="${key}" maxlength="250" value="${esc(correction[key] || '')}" placeholder="Bez własnej poprawki"></label>`).join('')}<label class="olxs-row"><input name="exclude" type="checkbox" ${correction.exclude ? 'checked' : ''}>Pomiń w podsumowaniu cen</label><button class="olxs-btn" type="submit">Zapisz poprawki</button><button class="olxs-btn" type="button" data-olxc-reload-form="offer:${offer.id}">Wczytaj zapisane dane</button></form></details>`;
  }
  function rentEditor(offer, correction, cost) {
    if (!correctionDrafts.has(`rent:${offer.id}`)) correctionBaselines.set(`rent:${offer.id}`, structuredClone(correction));
    const rent = correction.rent || {};
    return `<details><summary>Uzupełnij składniki kosztu</summary><form class="olxc-editor" data-olxc-rent="${offer.id}"><p class="olxs-help">Odstępne wpisz za całe mieszkanie i pełny miesiąc, po potwierdzeniu u ogłoszeniodawcy. Puste pole przywraca odczyt OLX. Wpisz 0 tylko po potwierdzeniu, że opłaty nie ma. Pola „brak danych” wyłączają automatyczny odczyt.</p>${RENT_FIELDS.map(key => `<div class="olxs-field"><label class="olxs-field">${key === 'base' ? 'Potwierdzone miesięczne odstępne (zł)' : RENT_LABELS[key]}<input name="${key}" type="number" min="0" max="1000000000" step="0.01" value="${Object.prototype.hasOwnProperty.call(rent, key) && rent[key] != null ? esc(rent[key]) : ''}" placeholder="${cost.fields[key].value ?? 'Brak danych'}"></label><label class="olxs-row"><input type="checkbox" name="unknown_${key}" ${Object.prototype.hasOwnProperty.call(rent, key) && rent[key] == null ? 'checked' : ''}>Brak danych</label></div>`).join('')}<label class="olxs-row"><input type="checkbox" name="adminIncluded" ${rent.adminIncluded ? 'checked' : ''}>Czynsz zawarty w cenie</label><label class="olxs-row"><input type="checkbox" name="fixedIncluded" ${rent.fixedIncluded ? 'checked' : ''}>Stałe media zawarte w cenie</label><label class="olxs-field">Media według zużycia<select name="variable"><option value="auto" ${typeof rent.variable !== 'boolean' ? 'selected' : ''}>Odczytaj z opisu</option><option value="yes" ${rent.variable === true ? 'selected' : ''}>Tak — koszt niepełny</option><option value="no" ${rent.variable === false ? 'selected' : ''}>Nie — potwierdzam</option></select></label><button class="olxs-btn" type="submit">Zapisz koszty</button><button class="olxs-btn" type="button" data-olxc-reset-rent="${offer.id}">Przywróć odczyt OLX</button></form></details>`;
  }
  function notesCell(offer) {
    const note = suite.note('offer', offer.id), seller = offer.sellerId ? suite.note('seller', offer.sellerId) : null;
    const content = `<div class="olxs-stack"><div class="olxc-note">${esc(note.text || 'Brak notatki do oferty')}</div><div class="olxs-row">${(note.tags || []).map(tag => `<span class="olxs-chip">${esc(tag)}</span>`).join('')}</div><button class="olxs-btn" type="button" data-olxc-note="${offer.id}">Notatka do oferty</button>${seller ? `<div class="olxc-note"><b>Sprzedawca:</b> ${esc(seller.text || 'Brak notatki')}</div><div class="olxs-row">${(seller.tags || []).map(tag => `<span class="olxs-chip">${esc(tag)}</span>`).join('')}</div><button class="olxs-btn" type="button" data-olxc-seller-note="${offer.sellerId}">Notatka do sprzedawcy</button>` : ''}<div class="olxc-notes-editor" data-olxc-note-host="${offer.id}"></div></div>`;
    return { content, key: JSON.stringify([note.text || '', [...(note.tags || [])].sort(), seller?.text || '', [...(seller?.tags || [])].sort()]) };
  }
  function captureComparisonUi(results) {
    const active = document.activeElement;
    const form = active?.closest('form[data-olxc-correction],form[data-olxc-rent]');
    const opened = [...results.querySelectorAll('details[open] form')].map(correctionFormKey).filter(Boolean);
    return { opened, focus: form && results.contains(form) ? { key: correctionFormKey(form), name: active.name, start: active.selectionStart, end: active.selectionEnd } : null, scrollLeft: results.querySelector('.olxc-table-wrap')?.scrollLeft || 0 };
  }
  function restoreComparisonUi(results, previous) {
    for (const form of results.querySelectorAll('form[data-olxc-correction],form[data-olxc-rent]')) {
      const key = correctionFormKey(form), draft = correctionDrafts.get(key);
      if (draft) {
        const values = new Map(draft);
        for (const input of form.elements) {
          if (!input.name) continue;
          if (input.type === 'checkbox') input.checked = values.has(input.name);
          else if (values.has(input.name)) input.value = values.get(input.name);
        }
      }
      if (draft || previous.opened.includes(key)) form.closest('details').open = true;
      if (previous.focus?.key === key && previous.focus.name) {
        const input = form.elements.namedItem(previous.focus.name);
        input?.focus({ preventScroll: true });
        if (input && ['text', 'search', 'url', 'tel'].includes(input.type) && previous.focus.start != null) input.setSelectionRange(previous.focus.start, previous.focus.end);
      }
      if (form.dataset.olxcRent) {
        const reload = document.createElement('button'); reload.type = 'button'; reload.className = 'olxs-btn';
        reload.dataset.olxcReloadForm = key; reload.textContent = 'Wczytaj zapisane dane'; form.appendChild(reload);
      }
    }
    const scroll = results.querySelector('.olxc-table-wrap');
    if (scroll) scroll.scrollLeft = previous.scrollLeft;
  }
  function renderComparison() {
    if (!comparisonDialog) return;
    const body = comparisonDialog.body, ids = readSelection(), all = ids.map(getSelectedOffer), prefs = readRentPreferences();
    body.querySelector('#olxc-refresh').disabled = comparisonBusy || !ids.length;
    body.querySelector('#olxc-add-form button').disabled = comparisonBusy || ids.length >= 5;
    body.querySelector('#olxc-undo').hidden = !lastRemoved;
    body.querySelector('#olxc-rent-options').hidden = comparisonMode !== 'rent';
    body.querySelectorAll('[data-olxc-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.olxcMode === comparisonMode)));
    const omitted = comparisonMode === 'rent' ? all.filter(offer => !rentalEligibility(offer).eligible) : [];
    const candidates = comparisonMode === 'rent' ? all.filter(offer => rentalEligibility(offer).eligible) : all;
    const filtered = candidates.filter(offer => comparisonMode !== 'rent' || rentalBudget(rentalCosts(offer, readCorrection(offer.id).rent), prefs.budget, prefs.incomplete).show);
    const omittedNotice = omitted.length ? `<div class="olxc-rent-omitted"><p>W kosztach najmu pomijamy ${omitted.length} ofert. Pozostają w Twoim wyborze i w widoku „Oferty i parametry”.</p><ul>${omitted.map(offer => `<li>${esc(offer.title || `Oferta ${offer.id}`)} · ID ${offer.id}: ${esc(rentalEligibility(offer).reason)}</li>`).join('')}</ul></div>` : '';
    const results = body.querySelector('#olxc-results');
    const previousUi = captureComparisonUi(results);
    if (!filtered.length) {
      results.innerHTML = `${omittedNotice}<p class="olxc-empty">${!ids.length ? 'Dodaj pierwszą ofertę z listy powyżej albo wpisz jej ID. Porównanie działa dla 2–5 ofert.' : !candidates.length ? 'Koszty najmu obliczamy dla potwierdzonych mieszkań na wynajem. Inne oferty możesz porównać w widoku „Oferty i parametry”.' : 'Żadna wybrana oferta nie mieści się w ustawionym filtrze budżetu. Zmień limit lub sposób traktowania niepełnych kosztów.'}</p>`;
      return;
    }
    const corrections = filtered.map(offer => readCorrection(offer.id));
    const costs = comparisonMode === 'rent' ? filtered.map((offer, i) => rentalCosts(offer, corrections[i].rent)) : [];
    const categories = comparisonCategories(filtered);
    const counts = `${filtered.length} z ${ids.length} wybranych ofert${ids.length < 2 ? ' — dodaj drugą, aby zobaczyć różnice' : ''}`;
    const warning = !categories.confirmed ? 'Nie każda oferta ma potwierdzoną kategorię. Wspólny zakres cen pomijamy; odśwież brakujące dane.' : categories.mixed ? 'Różne kategorie OLX: porównuj parametry, cena nie jest oceną podobieństwa.' : '';
    const usable = filtered.filter((offer, i) => !corrections[i].exclude && offer.price != null && offer.currency === 'PLN' && offer.status === 'active');
    const priceSummary = comparisonMode === 'offers' && usable.length >= 2 && categories.confirmed && !categories.mixed ? `Zakres zapisanych cen (${usable.length} ofert w PLN): ${fmt(Math.min(...usable.map(o => o.price)))} – ${fmt(Math.max(...usable.map(o => o.price)))}. Daty odczytu są przy ofertach; zakres nie uwzględnia różnic stanu ani modelu.` : '';
    const head = filtered.map((offer, i) => {
      const title = correctedValue(offer, corrections[i], 'title', offer.title);
      const url = offerReference(offer.url)?.url;
      const error = comparisonErrors.get(offer.id);
      const freshness = comparisonSnapshotState(offer);
      /* Oferta jako karta: miniatura obok tytułu pozwala poznać kolumnę bez czytania.
         Miniatura jest opcjonalna — brak zdjęcia nie może rozjechać układu. */
      const thumb = offerThumb(offer);
      return `<th scope="col"><div class="olxc-offer">${thumb ? `<img class="olxc-thumb" src="${esc(thumb)}" alt="" loading="lazy" decoding="async" width="52" height="52">` : '<span class="olxc-thumb olxc-thumb-pusta" aria-hidden="true"></span>'}<div class="olxc-offer-main">${url ? `<a class="olxc-title" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title.text)}</a>` : `<span class="olxc-title">${esc(title.text)}</span>`}${title.manual ? '<small>Własna nazwa</small>' : ''}<small>ID ${offer.id} · Odczyt: ${esc(dateLabel(offer.updatedAt))}</small>${freshness.label ? `<span class="olxc-unavailable">${esc(freshness.label)}</span>` : ''}${error ? `<span class="olxc-unavailable">${esc(error)}</span>` : ''}<div class="olxc-offer-actions">${correctionEditor(offer, corrections[i])}<button class="olxs-btn" type="button" data-olxc-remove="${offer.id}" aria-label="Usuń z porównania">Usuń</button></div></div></div></th>`;
    }).join('');
    let rows = '';
    if (comparisonMode === 'offers') {
      rows += comparisonRow('Cena OLX', filtered.map(offer => money(offer.price, offer.currency)), { always: true });
      rows += comparisonRow('Lokalizacja', filtered.map(offer => offer.location));
      rows += comparisonRow('Data publikacji', filtered.map(offer => dateLabel(offer.createdAt)));
      rows += comparisonRow('Sprzedawca — ID', filtered.map(offer => offer.sellerId));
      rows += comparisonRow('Kategoria — ID OLX', filtered.map(offer => offer.categoryId));
      for (const row of parameterRows(filtered)) {
        const compareValues = [];
        const values = row.values.map((value, index) => {
          const corrected = ['model', 'condition'].includes(row.key) ? correctedValue(filtered[index], corrections[index], row.key, value) : { text: value || 'Brak danych', manual: false };
          compareValues.push(corrected.text);
          return `${esc(corrected.text)}${corrected.manual ? '<small class="olxc-source">Poprawka użytkownika</small>' : ''}`;
        });
        rows += comparisonRow(row.label, values, { raw: true, compareValues });
      }
    } else {
      rows += comparisonRow('Miesięcznie', costs.map(cost => `<strong class="olxc-sum">${cost.period.blocked ? 'Koszt niepotwierdzony' : `${rentMonthlyPrefix(cost)}${money(cost.monthly)}`}</strong><small class="olxc-source">${cost.period.blocked ? esc(cost.period.reason) : `${cost.variable ? 'Dodatkowo media według zużycia. ' : ''}${cost.missing.length ? `Brakuje: ${esc(cost.missing.map(k => RENT_LABELS[k]).join(', '))}.` : ''}`}</small>`), { raw: true, always: true, compareValues: costs.map(cost => rentalTotalKey(cost)) });
      rows += comparisonRow('Na start', costs.map(cost => `<strong class="olxc-sum">${cost.startIncomplete && cost.start != null ? 'Co najmniej ' : ''}${money(cost.start)}</strong><small class="olxc-source">Pierwszy miesiąc + kaucja + prowizja.${cost.startMissing.length ? ` Brakuje: ${esc(cost.startMissing.map(k => RENT_LABELS[k]).join(', '))}.` : ''}</small>`), { raw: true, always: true, compareValues: costs.map(cost => rentalTotalKey(cost, true)) });
      rows += comparisonRow('Miesięcznie za m²', costs.map(cost => `${cost.incomplete && cost.perM2 != null ? 'Co najmniej ' : ''}${money(cost.perM2)}${cost.perM2 != null ? '/m²' : ''}`));
      for (const key of RENT_FIELDS) rows += comparisonRow(RENT_LABELS[key], costs.map(cost => {
        const f = cost.fields[key];
        return `${f.included ? 'W cenie — nie doliczamy ponownie' : key === 'area' ? f.value == null ? 'Brak danych' : `${esc(f.value)} m²` : money(f.value)}<small class="olxc-source">${esc(f.source)}${f.quote ? ` · „${esc(f.quote)}”` : ''}</small>`;
      }), { raw: true, compareValues: costs.map(cost => rentalFieldKey(cost.fields[key])) });
      rows += comparisonRow('Budżet i braki', costs.map(cost => `${esc(rentalBudget(cost, prefs.budget, prefs.incomplete).label)}${cost.warnings.map(w => `<p class="olxc-unavailable">${esc(w)}</p>`).join('')}`), { raw: true, compareValues: costs.map(cost => JSON.stringify([rentalBudget(cost, prefs.budget, prefs.incomplete).label, cost.missing, cost.variable, cost.warnings])) });
      rows += comparisonRow('Własne składniki', filtered.map((offer, i) => rentEditor(offer, corrections[i], costs[i])), { raw: true, always: true, compareValues: filtered.map(() => '') });
    }
    const notes = filtered.map(notesCell);
    rows += comparisonRow('Prywatne notatki i tagi', notes.map(note => note.content), { raw: true, always: true, compareValues: notes.map(note => note.key) });
    results.innerHTML = `${omittedNotice}<div class="olxc-result-heading"><h3>${comparisonMode === 'rent' ? 'Koszty wybranych ofert' : 'Wybrane oferty'}</h3><span class="olxs-help">${esc(counts)}</span></div>${warning || priceSummary ? `<p class="olxs-help">${esc(warning)} ${esc(priceSummary)}</p>` : ''}${comparisonMode === 'rent' ? '<p class="olxs-help">Kaucja jest osobnym, zwykle zwrotnym zabezpieczeniem. Suma na start obejmuje ujawnione składniki; inne nieopisane opłaty mogą ją zwiększyć. Sprawdź źródła i potwierdź kwoty u ogłoszeniodawcy.</p>' : ''}<div class="olxc-table-wrap" tabindex="0" role="region" aria-label="Tabela porównania ofert, przewijana poziomo"><table id="olxc-table"><thead><tr><th scope="col">${comparisonMode === 'rent' ? 'Koszty i źródła' : 'Parametry'}</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    zmierzPrzyklejone(results);
    restoreComparisonUi(results, previousUi);
  }

  async function addToComparison(id, expectedUrl = null) {
    if (comparisonBusy) { comparisonStatus('Poczekaj na zakończenie pobierania danych.'); return; }
    const next = addSelection(readSelection(), id);
    if (next.error) { comparisonStatus(next.error, true); return; }
    if (readSelection().includes(id)) { comparisonStatus('Ta oferta jest już w porównaniu.'); return; }
    if (!suite.write(COMPARE_KEY, next.ids)) { comparisonStatus('Nie udało się zapisać wyboru. Sprawdź pamięć przeglądarki.', true); return; }
    updateComparisonLauncher(); renderPicker(); renderComparison();
    await refreshComparison([id], expectedUrl ? new Map([[id, expectedUrl]]) : new Map());
  }
  async function refreshComparison(ids = readSelection(), expectedUrls = new Map()) {
    if (!comparisonDialog || comparisonBusy) return;
    cancelComparison();
    const generation = comparisonGeneration, controller = new AbortController();
    comparisonController = controller; comparisonBusy = true;
    renderPicker(); renderComparison();
    comparisonStatus('Pobieranie danych wybranych ofert…');
    const queue = [...ids], errors = [];
    const current = task => comparisonDialog && jobCurrent(task, comparisonGeneration, readSelection());
    async function worker() {
      while (queue.length && !controller.signal.aborted) {
        const id = queue.shift(), task = { id, generation, signal: controller.signal };
        if (!current(task)) continue;
        try {
          const snapshot = await suite.fetchOffer(id, { signal: controller.signal });
          if (!current(task)) continue;
          const expected = expectedUrls.get(id);
          if (snapshot.id !== id || (expected && (typeof expected === 'string' ? !sameOfferUrl(snapshot.url, expected) : !snapshotMatchesReference(snapshot, expected)))) throw new Error('API nie potwierdziło tożsamości, kategorii lub ceny oferty. Odśwież stronę OLX i dodaj ją ponownie.');
          if (!suite.putOffer(snapshot)) throw new Error('Dane pobrane, ale nie udało się zapisać migawki w przeglądarce.');
          comparisonErrors.delete(id);
        } catch (error) {
          if (!current(task)) continue;
          let message = error.status === 404 || error.status === 410 ? 'Oferta niedostępna — pozostała ostatnia migawka.' : error.message || 'Nie udało się pobrać danych. Użyj „Odśwież dane”.';
          const old = suite.getOffer(id);
          if (old && [404, 410].includes(error.status)) suite.putOffer({ ...old, status: 'unavailable' });
          comparisonErrors.set(id, message); errors.push(message);
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(3, queue.length) }, worker));
    if (generation !== comparisonGeneration || controller.signal.aborted || !comparisonDialog) return;
    comparisonBusy = false; comparisonController = null;
    renderPicker(); renderComparison();
    comparisonStatus(errors.length ? `Nie odświeżono ${errors.length} ofert. Przyczyna znajduje się nad ich kolumną; możesz ponowić pobranie.` : 'Dane ofert zapisane. W kolumnach widać datę odczytu.', !!errors.length);
  }
  function handleComparisonClick(event) {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id === 'olxc-discard') { correctionDrafts.clear(); comparisonDialog.close(true); return; }
    if (button.dataset.olxcReloadForm) { correctionDrafts.delete(button.dataset.olxcReloadForm); renderComparison(); comparisonStatus('Wczytano ostatnio zapisane dane.'); return; }
    if (button.dataset.olxcMode) { comparisonMode = button.dataset.olxcMode; renderComparison(); return; }
    if (button.id === 'olxc-refresh') { void refreshComparison(); return; }
    if (button.dataset.olxcAdd) {
      const offer = availableOffers().find(item => item.id === button.dataset.olxcAdd);
      if (!offer) { comparisonStatus('Ta karta nie jest już dostępna. Otwórz aktualne wyniki i wybierz ofertę ponownie.', true); return; }
      void addToComparison(offer.id, offer.externalRef ? offer : offer.url); return;
    }
    if (button.dataset.olxcRemove) {
      const id = button.dataset.olxcRemove, previous = readSelection();
      if (correctionDrafts.has(`offer:${id}`) || correctionDrafts.has(`rent:${id}`)) { comparisonStatus('Ta oferta ma niezapisane poprawki. Zapisz je albo wczytaj zapisane dane przed usunięciem.', true); return; }
      if (!suite.write(COMPARE_KEY, previous.filter(value => value !== id))) { comparisonStatus('Nie udało się zapisać usunięcia.', true); return; }
      lastRemoved = { id, index: previous.indexOf(id) };
      comparisonErrors.delete(id); renderPicker(); renderComparison(); updateComparisonLauncher();
      comparisonStatus('Usunięto z porównania. Migawka i notatki pozostały. Możesz cofnąć.'); return;
    }
    if (button.id === 'olxc-undo' && lastRemoved) {
      const next = addSelection(readSelection(), lastRemoved.id);
      if (next.error) { comparisonStatus(next.error, true); return; }
      if (!suite.write(COMPARE_KEY, next.ids)) { comparisonStatus('Nie udało się cofnąć usunięcia.', true); return; }
      lastRemoved = null; renderPicker(); renderComparison(); updateComparisonLauncher(); return;
    }
    if (button.dataset.olxcNote || button.dataset.olxcSellerNote) {
      const kind = button.dataset.olxcNote ? 'offer' : 'seller', id = button.dataset.olxcNote || button.dataset.olxcSellerNote;
      suite.noteEditor(kind, id, kind === 'offer' ? getSelectedOffer(id).title : `Sprzedawca ${id}`);
      return;
    }
    if (button.dataset.olxcResetRent) {
      const id = button.dataset.olxcResetRent, correction = { ...readCorrection(id) }; delete correction.rent;
      if (suite.write(correctionKey(id), correction)) { correctionDrafts.delete(`rent:${id}`); renderComparison(); comparisonStatus('Przywrócono odczyt kosztów z OLX.'); }
      else comparisonStatus('Nie udało się przywrócić danych.', true);
    }
  }
  function handleComparisonSubmit(event) {
    const form = event.target;
    if (form.id === 'olxc-add-form') {
      event.preventDefault();
      const ref = offerReference(new FormData(form).get('reference'));
      if (!ref) { comparisonStatus('Wpisz numeryczne ID lub pełny adres https://www.olx.pl/d/oferta/…html.', true); return; }
      const matching = ref.id ? null : [...availableOffers(), ...suite.knownOffers()].find(offer => sameOfferUrl(offer.url, ref.url));
      const id = ref.id || matching?.id;
      if (!id) { comparisonStatus('Ten link nie ma jeszcze lokalnego ID. Otwórz tę ofertę na OLX i wybierz ją z listy „na tej stronie”, albo wpisz ID ze stopki ogłoszenia.', true); return; }
      void addToComparison(id, ref.url || matching?.url); return;
    }
    const id = form.dataset.olxcCorrection || form.dataset.olxcRent;
    if (!id) return;
    event.preventDefault();
    const data = new FormData(form), currentCorrection = readCorrection(id), correction = { ...currentCorrection };
    if (form.dataset.olxcCorrection) {
      for (const key of ['title', 'model', 'condition']) {
        const value = String(data.get(key) || '').trim().slice(0, 250);
        if (value) correction[key] = value; else delete correction[key];
      }
      correction.exclude = data.has('exclude');
    } else {
      const rent = {};
      for (const key of RENT_FIELDS) {
        if (data.has(`unknown_${key}`)) rent[key] = null;
        else if (String(data.get(key) || '').trim()) {
          const value = numericAmount(form.elements.namedItem(key).valueAsNumber, key === 'area');
          if (value == null) { comparisonStatus(`Nieprawidłowa kwota: ${RENT_LABELS[key]}. Wpisz liczbę od 0.`, true); return; }
          rent[key] = value;
        }
      }
      if (data.has('adminIncluded')) rent.adminIncluded = true;
      if (data.has('fixedIncluded')) rent.fixedIncluded = true;
      if (['yes', 'no'].includes(data.get('variable'))) rent.variable = data.get('variable') === 'yes';
      correction.rent = rent;
    }
    const key = correctionFormKey(form), baseline = correctionBaselines.get(key) || currentCorrection;
    const merge = mergeCorrection(currentCorrection, baseline, correction, form.dataset.olxcRent ? 'rent' : 'offer');
    if (merge.error) { comparisonStatus(merge.error, true); return; }
    if (!suite.write(correctionKey(id), merge.value)) { comparisonStatus('Nie udało się zapisać poprawki. Sprawdź pamięć przeglądarki.', true); return; }
    correctionDrafts.delete(key);
    renderComparison(); comparisonStatus('Zapisano własne poprawki. Ich źródło jest oznaczone w tabeli.');
  }
  suite.listen(key => key === COMPARE_KEY || key.startsWith('olxpt:v2:note:') || key.startsWith('olxpt:v2:comparisonCorrection:') || (comparisonDialog && key.startsWith('olxpt:v2:offer:') && readSelection().includes(key.slice(key.lastIndexOf(':') + 1))), key => {
    updateComparisonLauncher();
    if (key === COMPARE_KEY || key === null) {
      const selected = readSelection();
      for (const id of selectedReferences.keys()) if (!selected.includes(id)) selectedReferences.delete(id);
      cardComparison?.sync();
    }
    if (comparisonDialog) { renderPicker(); renderComparison(); }
  });

  const state = Object.assign(
    { color: true, sort: null, collapsed: window.innerWidth > 0 && window.innerWidth <= 1100 },
    (() => { try { const stored = GM_getValue('radarState', {}); return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {}; } catch (e) { warn('odczyt ustawień nieudany', e); return {}; } })()
  );
  if (!['asc', 'desc'].includes(state.sort)) state.sort = null;
  state.color = state.color !== false;
  state.collapsed = state.collapsed === true;
  const saveState = () => { try { GM_setValue('radarState', state); } catch (e) { warn('zapis ustawień nieudany', e); } };

  let lastPath = location.pathname + location.search;
  const GRID = '[data-testid="listing-grid"]';
  const CARD = '[data-cy="l-card"]';
  const grid = () => document.querySelector(GRID);
  // Karty l-card budują też karuzelę „podobnych ogłoszeń" na stronie oferty —
  // sam ich fakt istnienia nie oznacza listy wyników.
  const isListPage = () => !/^\/(?:d\/)?oferta\//.test(location.pathname) && !!grid()?.querySelector(CARD);

  /* Sumy najmu na kartach. Własne atrybuty i ::before, bez dzieci Reacta. */
  const RENT_LIST_KEY = 'olxpt:v2:rentListEnabled';
  const RENT_REQUEST_EVENT = 'olxpt:offer-request';
  const RENT_REQUEST_MARKER = 'olxpt-offer-request';
  const RENT_WAIT_LIMIT = 45000;
  let rentListRoute = location.pathname + location.search;
  let rentListGeneration = 0, rentListRunning = 0, rentListTimer = null;
  let rentListObserver = null;
  const rentListVisible = new Set(), rentListObserved = new Set();
  const rentListJobs = new Map(), rentPriceMarks = new Map();
  // Widoczność zmienia kolejkę, ale nie cenę ani źródła gotowej karty. Zachowujemy
  // tylko jej podpis, zamiast na każdym scrollu parsować migawkę i opis od nowa.
  const rentListSummaries = new Map();
  const rentActionVisible = new Set();
  let rentActionObserver = null, rentActionResize = null, rentActionGrid = null, rentActionFrame = null, rentDetailsDialog = null;
  const rentListEnabled = () => suite.read(RENT_LIST_KEY, true) !== false;
  const rentListActive = () => rentListEnabled() && rentListingUrl(location.href) && isListPage();
  GM_addStyle(`
    [data-testid="ad-price"][data-olxc-rent-total] { --olxc-rent-ink:#1d2738; --olxc-rent-muted:#596579; display:block; box-sizing:border-box; width:260px; min-width:0; max-width:100%; text-align:left; }
    html[data-olxs-page-theme="dark"] [data-testid="ad-price"][data-olxc-rent-total] { --olxc-rent-ink:#e7e7e7; --olxc-rent-muted:#b5b5b5; }
    [data-testid="ad-price"][data-olxc-rent-state="ready"] { font-size:0; line-height:0; color:var(--olxc-rent-muted); }
    [data-testid="ad-price"][data-olxc-rent-state="ready"] > span[data-nx-name="Label2"]:empty { display:none; }
    [data-testid="ad-price"][data-olxc-rent-state="ready"] > span[data-nx-name="Label2"]:not(:empty) { display:block; margin:0 0 4px; font:400 12px/1.2 system-ui,sans-serif; white-space:normal; color:var(--olxc-rent-muted); }
    [data-testid="ad-price"][data-olxc-rent-total]::before { content:attr(data-olxc-rent-total); display:block; box-sizing:border-box; max-width:100%; margin-bottom:6px; font:700 18px/1.35 system-ui,sans-serif; font-variant-numeric:tabular-nums; color:var(--olxc-rent-ink); white-space:normal; overflow-wrap:anywhere; }
    [data-testid="ad-price"][data-olxc-rent-state="ready"]::after { content:attr(data-olxc-rent-parts); display:block; box-sizing:border-box; max-width:100%; padding-bottom:48px; font:400 13px/1.45 system-ui,sans-serif; color:var(--olxc-rent-muted); white-space:pre-line; overflow-wrap:anywhere; }
    [data-testid="ad-price"][data-olxc-rent-state="loading"]::before,[data-testid="ad-price"][data-olxc-rent-state="waiting"]::before,[data-testid="ad-price"][data-olxc-rent-state="error"]::before,[data-testid="ad-price"][data-olxc-rent-state="excluded"]::before { font-weight:500; font-size:13px; color:var(--olxc-rent-muted); }
    .olxc-rent-action { position:absolute; z-index:5; box-sizing:border-box; height:44px; display:flex; align-items:center; justify-content:center; padding:0 12px; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-control); background:var(--olxs-surface); color:var(--olxs-accent); font:600 13px var(--olxs-body-font); cursor:pointer; }
    .olxc-rent-action[hidden] { display:none; }
    .olxc-rent-action:focus-visible { outline:3px solid var(--olxs-accent); outline-offset:2px; }
    #olxc-rent-detail .olxc-cost-lines { display:grid; gap:14px; margin:0; }
    #olxc-rent-detail .olxc-cost-line { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:5px 14px; }
    #olxc-rent-detail dt,#olxc-rent-detail dd { margin:0; }
    #olxc-rent-detail dd { font-variant-numeric:tabular-nums; font-weight:600; text-align:right; }
    #olxc-rent-detail .olxc-cost-source { grid-column:1/-1; color:var(--olxs-muted); font-size:12px; line-height:1.5; overflow-wrap:anywhere; }
    #olxc-rent-detail .olxc-cost-group { display:grid; gap:16px; padding:16px; background:var(--olxs-bg); border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-group); }
    #olxc-rent-detail .olxc-cost-group h3,#olxc-rent-detail .olxc-cost-group p { margin:0; }
    #olxc-rent-detail .olxc-cost-sum { font-size:22px; font-weight:700; font-variant-numeric:tabular-nums; }
    #olxc-panel .olxc-list-rent { display:flex; flex-wrap:wrap; align-items:center; gap:10px; padding:12px; border:1px solid var(--olxs-line); border-radius:var(--olxs-radius-group); background:var(--olxs-bg); }
    #olxc-panel .olxc-list-rent p { flex-basis:100%; margin:0; }
  `);
  function rentCardData(card) {
    const priceNode = card?.querySelector('[data-testid="ad-price"]');
    const href = card?.querySelector('a[href*="/oferta/"]')?.href;
    const price = parsePrice(priceNode?.textContent);
    if (!priceNode) return null;
    const reference = listingReference(card?.id, href, price);
    const error = !reference ? 'Nie można potwierdzić ID lub adresu tej karty w OLX. Suma nie została obliczona.' : price == null ? 'Brak jednoznacznej ceny w złotych na karcie. Suma nie została obliczona.' : '';
    return { ...reference, priceNode, price, error, signature: `${card?.id}|${href}|${price}` };
  }
  function clearRentPrice(node) {
    const old = rentPriceMarks.get(node);
    const returnFocus = !!old?.button && (document.activeElement === old.button || rentDetailsDialog?.node === node);
    node.removeAttribute('data-olxc-rent-total'); node.removeAttribute('data-olxc-rent-state'); node.removeAttribute('data-olxc-rent-parts');
    rentActionObserver?.unobserve(node); rentActionVisible.delete(node);
    if (rentDetailsDialog?.node === node) rentDetailsDialog.handle.close();
    old?.button?.remove();
    /* Pasek ukrywa launcher, a `hidden.focus()` nic nie robi — fokus musi iść na zakładkę. */
    if (returnFocus) {
      const cel = document.getElementById('olxc-launcher');
      (typeof olxDockEntry === 'function' ? olxDockEntry('compare', cel) : cel)?.focus({ preventScroll:true });
    }
    if (old) {
      for (const [attribute, original, written] of [['title', old.title, old.writtenTitle], ['aria-description', old.description, old.writtenDescription]]) {
        if (node.getAttribute(attribute) !== written) continue;
        if (original == null) node.removeAttribute(attribute); else node.setAttribute(attribute, original);
      }
    }
    rentPriceMarks.delete(node);
  }
  function showRentPrice(node, label, detail, state, parts = '') {
    let old = rentPriceMarks.get(node);
    if (!old) old = { title: node.getAttribute('title'), description: node.getAttribute('aria-description') };
    if (old.writtenTitle != null && node.getAttribute('title') !== old.writtenTitle) old.title = node.getAttribute('title');
    if (old.writtenDescription != null && node.getAttribute('aria-description') !== old.writtenDescription) old.description = node.getAttribute('aria-description');
    old.writtenTitle = [old.title, detail].filter(Boolean).join('\n');
    old.writtenDescription = [old.description, detail].filter(Boolean).join('. ');
    rentPriceMarks.set(node, old);
    for (const [key, value] of [['data-olxc-rent-total', label], ['data-olxc-rent-state', state], ['title', old.writtenTitle], ['aria-description', old.writtenDescription]]) if (node.getAttribute(key) !== value) node.setAttribute(key, value);
    if (state === 'ready') {
      if (node.getAttribute('data-olxc-rent-parts') !== parts) node.setAttribute('data-olxc-rent-parts', parts);
      if (!old.actionObserved && typeof IntersectionObserver === 'function' && document.body) {
        if (!rentActionObserver) rentActionObserver = new IntersectionObserver(entries => {
          for (const entry of entries) { if (entry.isIntersecting) rentActionVisible.add(entry.target); else rentActionVisible.delete(entry.target); }
          scheduleRentActions();
        });
        rentActionObserver.observe(node); old.actionObserved = true;
      }
    } else {
      node.removeAttribute('data-olxc-rent-parts');
      rentActionObserver?.unobserve(node); old.actionObserved = false; rentActionVisible.delete(node); old.button?.remove(); old.button = null;
    }
  }
  function rentCostDetail(snapshot, cost) {
    const lines = ['Suma najmu: ' + rentListCaption(cost), rentListParts(cost)];
    for (const key of ['base', 'admin', 'fixed']) {
      const field = cost.fields[key];
      lines.push(`${RENT_LABELS[key]}: ${field.included ? 'w cenie, bez ponownego doliczania' : field.value == null ? 'nieznane' : fmt(field.value)} (${field.source})${field.quote ? ' — ' + field.quote : ''}`);
    }
    if (cost.perM2 != null) lines.push(`${cost.incomplete ? 'Co najmniej ' : ''}${fmt(cost.perM2)}/m² miesięcznie.`);
    if (cost.incomplete) lines.push('Kwota niepełna: nieznane składniki lub media według zużycia. Brak danych nie oznacza zera.');
    lines.push(...cost.warnings, 'Odczyt OLX: ' + dateLabel(snapshot.updatedAt), cost.period.reason, 'Kaucja i prowizja są osobno w składzie ceny.');
    return lines.join('\n').slice(0, 2500);
  }
  function scheduleRentActions() {
    if (!document.body || typeof requestAnimationFrame !== 'function' || rentActionFrame !== null) return;
    rentActionFrame = requestAnimationFrame(() => {
      rentActionFrame = null;
      // Mierzymy wyłącznie ceny przecinające viewport. Scroll nie odczytuje
      // migawek ani opisów i nie parsuje kosztów pozostałych kart.
      const placements = [];
      const positionedBody = getComputedStyle(document.body).position !== 'static';
      const origin = positionedBody ? document.body.getBoundingClientRect() : null;
      const leftOrigin = origin ? origin.left + scrollX + document.body.clientLeft : 0;
      const topOrigin = origin ? origin.top + scrollY + document.body.clientTop : 0;
      for (const node of rentActionVisible) {
        const old = rentPriceMarks.get(node);
        if (!old || !node.isConnected || node.getAttribute('data-olxc-rent-state') !== 'ready') continue;
        const rect = node.getBoundingClientRect();
        if (rect.width < 100 || rect.bottom < 0 || rect.top > innerHeight) continue;
        placements.push({ node, old, left:rect.left + scrollX - leftOrigin, top:rect.bottom + scrollY - topOrigin - 44, width:Math.min(140,rect.width) });
      }
      const shown = new Set(placements.map(item => item.node));
      for (const [node, old] of rentPriceMarks) if (old.button && !shown.has(node) && !old.button.hidden) old.button.hidden = true;
      for (const { node, old, left, top, width } of placements) {
        if (!old.button) {
          const button = suite.decorate(document.createElement('button'));
          button.type = 'button'; button.classList.add('olxc-rent-action'); button.textContent = 'Skład ceny';
          button.setAttribute('aria-haspopup', 'dialog');
          button.addEventListener('click', event => { event.stopPropagation(); openRentDetails(node); });
          document.body.appendChild(button); old.button = button;
        }
        const id = node.closest(CARD).id;
        if (old.button.dataset.olxcRentDetails !== id) {
          old.button.dataset.olxcRentDetails = id;
          old.button.setAttribute('aria-label', `Skład ceny oferty ${id}`);
        }
        if (old.button.hidden) old.button.hidden = false;
        for (const [key, value] of [['left', left + 'px'], ['top', top + 'px'], ['width', width + 'px']]) if (old.button.style[key] !== value) old.button.style[key] = value;
      }
    });
  }
  function openRentDetails(node) {
    const card = node.closest(CARD), data = rentCardData(card);
    if (!data || !node.isConnected || !rentListActive() || card.classList.contains('olxpt-hide')) return;
    const snapshot = suite.getOffer(data.id);
    if (!rentSnapshotUsable(snapshot, data.id, data, data.price)) { scheduleRentList(); return; }
    const cost = rentalCosts(snapshot, readCorrection(data.id).rent);
    rentDetailsDialog?.handle.close();
    const line = key => { const field = cost.fields[key]; return `<div class="olxc-cost-line"><dt>${esc(RENT_LABELS[key])}</dt><dd>${field.included ? 'W cenie' : field.value == null ? 'Brak kwoty' : fmt(field.value)}</dd><div class="olxc-cost-source">${esc(field.source)}${field.quote ? ` · „${esc(field.quote)}”` : ''}</div></div>`; };
    const handle = suite.open({ id:'olxc-rent-detail', title:'Skład ceny', subtitle:snapshot.title || `Oferta ${data.id}`, content:`<div class="olxs-stack"><section class="olxc-cost-group"><h3>${cost.period.blocked ? 'Cena wymaga potwierdzenia' : 'Znane koszty miesięczne'}</h3><p class="olxc-cost-sum">${esc(rentListCaption(cost))}</p><p class="olxs-help">${esc(rentListParts(cost))}</p><dl class="olxc-cost-lines">${['base','admin','fixed'].map(line).join('')}</dl>${cost.incomplete && !cost.period.blocked ? '<p class="olxs-help">To niepełny koszt. Nieznane opłaty i media według zużycia mogą zwiększyć sumę; brak danych nie oznacza zera.</p>' : ''}</section><section class="olxc-cost-group"><h3>Osobno na start</h3><dl class="olxc-cost-lines">${['deposit','commission'].map(line).join('')}</dl><p class="olxs-help">Kaucja jest zwykle zwrotna. Nie doliczamy jej do miesięcznej ceny.</p></section><section class="olxc-cost-group"><h3>Okres ceny</h3><p class="olxs-help">${esc(cost.period.reason)}</p>${cost.period.blocked && cost.period.quote ? `<p class="olxs-help">Odczytana stawka: ${esc(cost.period.quote)}</p>` : ''}</section>${cost.warnings.length ? `<p class="olxs-help">${cost.warnings.map(esc).join('<br>')}</p>` : ''}<p class="olxs-help">Odczyt OLX: ${esc(dateLabel(snapshot.updatedAt))}</p><button type="button" class="olxs-btn olxs-btn-primary" data-olxc-open-rent>Popraw kwoty w Porównywarce</button></div>`, onClose:() => { rentDetailsDialog = null; } });
    rentDetailsDialog = { handle, node };
    handle.body.querySelector('[data-olxc-open-rent]').addEventListener('click', () => {
      const next = addSelection(readSelection(), data.id);
      if (next.error) { handle.setStatus('Masz już 5 wybranych ofert. Zwolnij miejsce w Porównywarce, aby dodać tę ofertę.', true); return; }
      if (!readSelection().includes(data.id) && !suite.write(COMPARE_KEY, next.ids)) { handle.setStatus('Nie udało się zapisać wyboru oferty.', true); return; }
      handle.close(); comparisonMode = 'rent'; openComparison();
      comparisonStatus('Uzupełnij składniki tej oferty. Jeśli ukrywa ją budżet, zmień jego limit. Cena odstępnego powinna dotyczyć miesiąca.');
    });
  }
  function emitRentRequest(id, state) { document.dispatchEvent(new CustomEvent(RENT_REQUEST_EVENT, { detail: { id, state } })); }
  function pendingRentMarker(id) { return document.head.querySelector(`meta[name="${RENT_REQUEST_MARKER}"][content="${id}"]`); }
  function releaseRentJob(job, state) {
    clearTimeout(job.waitTimer);
    if (job.marker?.isConnected) { job.marker.remove(); emitRentRequest(job.id, state); }
    job.marker = null;
  }
  function currentRentJob(job) {
    return rentListJobs.get(job.id) === job && job.generation === rentListGeneration && job.route === location.pathname + location.search &&
      rentListActive() && job.card.isConnected && grid().contains(job.card) && !job.card.classList.contains('olxpt-hide') && rentCardData(job.card)?.signature === job.signature;
  }
  function cancelRentList() {
    rentListGeneration++;
    if (rentListTimer !== null) clearTimeout(rentListTimer);
    rentListTimer = null; rentListObserver?.disconnect(); rentListObserver = null;
    rentListVisible.clear(); rentListObserved.clear();
    rentActionObserver?.disconnect(); rentActionObserver = null; rentActionVisible.clear();
    rentActionResize?.disconnect(); rentActionResize = null; rentActionGrid = null;
    if (rentActionFrame !== null) cancelAnimationFrame(rentActionFrame); rentActionFrame = null;
    rentDetailsDialog?.handle.close();
    for (const job of rentListJobs.values()) { job.controller?.abort(); releaseRentJob(job, 'error'); }
    rentListJobs.clear();
    rentListSummaries.clear();
    for (const node of [...rentPriceMarks.keys()]) clearRentPrice(node);
  }
  function scheduleRentList() {
    if (rentListTimer !== null) return;
    rentListTimer = setTimeout(() => { rentListTimer = null; syncRentList(); }, 50);
  }
  function waitingForRentData(job) {
    job.state = 'waiting';
    if (job.waitTimer) return;
    job.waitTimer = setTimeout(() => {
      job.waitTimer = null;
      if (!currentRentJob(job) || job.state !== 'waiting') return;
      job.state = 'error'; job.error = 'Inny skrypt nie zakończył pobierania danych. Otwórz Porównywarkę i wybierz „Ponów sumy na liście”.'; scheduleRentList();
    }, RENT_WAIT_LIMIT);
  }
  function pumpRentList() {
    if (!rentListActive()) return;
    for (const job of rentListJobs.values()) {
      if (rentListRunning >= 3) break;
      if (job.state !== 'queued' || !currentRentJob(job) || !rentListVisible.has(job.card)) continue;
      if (pendingRentMarker(job.id)) { waitingForRentData(job); continue; }
      const marker = document.createElement('meta'); marker.name = RENT_REQUEST_MARKER; marker.content = job.id; marker.setAttribute('data-owner', 'compare');
      document.head.appendChild(marker); job.marker = marker;
      job.state = 'loading'; job.controller = new AbortController(); rentListRunning++;
      emitRentRequest(job.id, 'pending');
      void fetchRentListJob(job);
    }
  }
  async function fetchRentListJob(job) {
    let result = 'error';
    try {
      const snapshot = await suite.fetchOffer(job.id, { signal: job.controller.signal });
      if (!currentRentJob(job)) return;
      if (!snapshotMatchesReference(snapshot, job)) throw new Error('OLX nie potwierdził ID, adresu, kategorii lub ceny tej oferty. Odśwież listę i ponów odczyt.');
      if (snapshot.categoryId !== '15') { job.state = 'excluded'; job.error = 'Kategoria w API nie jest mieszkaniem na wynajem (15). Nie obliczamy miesięcznego kosztu tej oferty.'; result = 'done'; return; }
      if (snapshot.price !== rentCardData(job.card)?.price) throw new Error('Cena w API różni się od ceny karty. Odśwież listę i ponów odczyt.');
      if (!suite.putOffer(snapshot)) throw new Error('Nie udało się zapisać danych. Zwolnij miejsce w pamięci przeglądarki i ponów odczyt.');
      job.state = 'ready'; result = 'done';
    } catch (error) {
      if (currentRentJob(job)) { job.state = 'error'; job.error = error.status ? `OLX zwrócił błąd ${error.status}. Otwórz Porównywarkę i wybierz „Ponów sumy na liście”.` : error.name === 'AbortError' ? 'Przekroczono czas pobierania. Ponów sumy w Porównywarce.' : error.message || 'Nie udało się odczytać czynszu. Ponów sumy w Porównywarce.'; }
    } finally {
      rentListRunning--; releaseRentJob(job, result);
      if (job.generation === rentListGeneration) scheduleRentList();
      pumpRentList();
    }
  }
  function syncRentList() {
    const route = location.pathname + location.search;
    if (route !== rentListRoute) { rentListRoute = route; cancelRentList(); }
    if (!rentListActive()) { if (rentListJobs.size || rentPriceMarks.size || rentListObserver) cancelRentList(); updateRentListControls(); return; }
    if (document.body && typeof ResizeObserver === 'function' && rentActionGrid !== grid()) {
      rentActionResize?.disconnect(); rentActionGrid = grid();
      rentActionResize = new ResizeObserver(scheduleRentActions);
      rentActionResize.observe(rentActionGrid); rentActionResize.observe(document.body);
    }
    if (!rentListObserver && typeof IntersectionObserver === 'function') rentListObserver = new IntersectionObserver(entries => {
      for (const entry of entries) { if (entry.isIntersecting) rentListVisible.add(entry.target); else rentListVisible.delete(entry.target); }
      scheduleRentList();
    }, { rootMargin: '300px 0px' });
    const cards = [...grid().querySelectorAll(CARD)], currentNodes = new Set(), now = Date.now();
    for (const card of cards) {
      const data = rentCardData(card);
      if (!data || card.classList.contains('olxpt-hide')) continue;
      currentNodes.add(data.priceNode);
      if (data.error) {
        for (const [id, oldJob] of rentListJobs) if (oldJob.card === card) { oldJob.controller?.abort(); releaseRentJob(oldJob, 'error'); rentListJobs.delete(id); }
        rentListSummaries.delete(card);
        showRentPrice(data.priceNode, 'Suma niedostępna', data.error, 'error'); continue;
      }
      if (rentListObserver && !rentListObserved.has(card)) { rentListObserver.observe(card); rentListObserved.add(card); }
      if (!rentListObserver && typeof card.getBoundingClientRect === 'function') {
        const rect = card.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.bottom >= -300 && rect.top <= window.innerHeight + 300) rentListVisible.add(card); else rentListVisible.delete(card);
      }
      let job = rentListJobs.get(data.id);
      if (job && (job.signature !== data.signature || !job.card.isConnected)) { job.controller?.abort(); releaseRentJob(job, 'error'); rentListJobs.delete(data.id); job = null; }
      const cached = rentListSummaries.get(card);
      if (cached && cached.signature === data.signature && cached.validFrom <= now && cached.expiresAt >= now) {
        cached.priceNode = data.priceNode;
        showRentPrice(data.priceNode, cached.label, cached.detail, 'ready', cached.parts);
        if (job && job.state !== 'loading') { clearTimeout(job.waitTimer); job.waitTimer = null; job.state = 'ready'; }
        continue;
      }
      rentListSummaries.delete(card);
      const snapshot = suite.getOffer(data.id);
      if (rentSnapshotUsable(snapshot, data.id, data, data.price, now)) {
        const cost = rentalCosts(snapshot, readCorrection(data.id).rent);
        const summary = { id:data.id, signature:data.signature, priceNode:data.priceNode, validFrom:snapshot.updatedAt - 60000, expiresAt:snapshot.updatedAt + RENT_LIST_TTL, label:rentListCaption(cost), parts:rentListParts(cost), detail:rentCostDetail(snapshot, cost) };
        rentListSummaries.set(card, summary);
        showRentPrice(data.priceNode, summary.label, summary.detail, 'ready', summary.parts);
        if (job && job.state !== 'loading') { clearTimeout(job.waitTimer); job.waitTimer = null; job.state = 'ready'; }
        continue;
      }
      // Świeża, potwierdzona oferta innej kategorii nie wymaga ponownego API.
      if (snapshot && snapshot.categoryId !== '15' && rentSnapshotUsable({ ...snapshot, categoryId: '15' }, data.id, data, data.price)) {
        if (job) { job.controller?.abort(); releaseRentJob(job, 'error'); rentListJobs.delete(data.id); }
        showRentPrice(data.priceNode, 'Poza zakresem najmu mieszkań', 'Kategoria w API nie jest mieszkaniem na wynajem (15). Nie obliczamy miesięcznego kosztu tej oferty.', 'excluded'); continue;
      }
      if (!job && rentListVisible.has(card)) {
        job = { ...data, card, state: 'queued', generation: rentListGeneration, route, marker: null, waitTimer: null, controller: null };
        rentListJobs.set(data.id, job);
      }
      if (!job) { clearRentPrice(data.priceNode); continue; }
      if (job.state === 'excluded') { showRentPrice(data.priceNode, 'Poza zakresem najmu mieszkań', job.error, 'excluded'); continue; }
      if (job.state === 'ready') job.state = 'queued'; // wygasła migawka, gdy karta ponownie jest widoczna
      const failure = job.state === 'error';
      showRentPrice(data.priceNode, failure ? 'Cena z czynszem: brak odczytu' : 'Obliczam cenę z czynszem…', failure ? job.error : 'Pobieranie składników ceny najmu. Cena OLX powyżej pozostaje bez zmian.', failure ? 'error' : job.state === 'waiting' ? 'waiting' : 'loading');
    }
    for (const node of [...rentPriceMarks.keys()]) if (!node.isConnected || !currentNodes.has(node)) clearRentPrice(node);
    for (const [card, cached] of rentListSummaries) if (!currentNodes.has(cached.priceNode)) rentListSummaries.delete(card);
    for (const card of [...rentListObserved]) if (!card.isConnected || !grid().contains(card)) { rentListObserver?.unobserve(card); rentListObserved.delete(card); rentListVisible.delete(card); }
    for (const [id, job] of rentListJobs) if (!job.card.isConnected || !grid().contains(job.card) || job.card.classList.contains('olxpt-hide')) { job.controller?.abort(); releaseRentJob(job, 'error'); rentListJobs.delete(id); }
    pumpRentList(); updateRentListControls(); scheduleRentActions();
  }
  function retryRentList() {
    for (const job of rentListJobs.values()) if (job.state === 'error' || job.state === 'waiting') { clearTimeout(job.waitTimer); job.waitTimer = null; job.state = 'queued'; job.error = ''; }
    scheduleRentList();
  }
  function updateRentListControls() {
    const body = comparisonDialog?.body;
    const checkbox = body?.querySelector('#olxc-rent-list-enabled');
    if (checkbox) checkbox.checked = rentListEnabled();
    const status = body?.querySelector('#olxc-rent-list-status');
    if (!status) return;
    const errors = [...rentListJobs.values()].filter(job => job.state === 'error').length;
    const ready = [...rentPriceMarks.keys()].filter(node => node.getAttribute('data-olxc-rent-state') === 'ready').length;
    const label = !rentListEnabled() ? 'Sumy na kartach są wyłączone.' : !rentListingUrl(location.href) ? 'Sumy pojawią się na listach mieszkań na wynajem.' : `${ready} kart z sumą${errors ? ` · ${errors} błędów odczytu — możesz ponowić` : ''}. Dane pobieramy dla widocznych kart; odczyt jest ważny 15 minut.`;
    if (status.textContent !== label) status.textContent = label;
    const retry = body.querySelector('#olxc-rent-list-retry');
    if (retry) retry.disabled = !rentListEnabled() || !rentListingUrl(location.href);
  }
  function addRentListControls(body) {
    const controls = document.createElement('div'); controls.className = 'olxc-list-rent';
    controls.innerHTML = `<label class="olxs-row"><input type="checkbox" id="olxc-rent-list-enabled" ${rentListEnabled() ? 'checked' : ''}>Cena z czynszem na kartach mieszkań</label><button type="button" class="olxs-btn" id="olxc-rent-list-retry">Ponów sumy na liście</button><p class="olxs-help" id="olxc-rent-list-status" role="status"></p>`;
    body.querySelector('.olxc-toolbar').appendChild(controls);
    controls.querySelector('input').addEventListener('change', event => {
      if (!suite.write(RENT_LIST_KEY, event.target.checked)) { event.target.checked = rentListEnabled(); comparisonStatus('Nie zapisano ustawienia sum na kartach.', true); return; }
      syncRentList();
    });
    controls.querySelector('button').addEventListener('click', retryRentList);
    updateRentListControls();
  }
  document.addEventListener(RENT_REQUEST_EVENT, event => {
    const id = positiveId(event.detail?.id), job = id && rentListJobs.get(id);
    if (!job || job.state !== 'waiting' || !currentRentJob(job)) return;
    if (event.detail.state === 'done' || event.detail.state === 'error') {
      clearTimeout(job.waitTimer); job.waitTimer = null;
      if (event.detail.state === 'error') { job.state = 'error'; job.error = 'Wspólne pobieranie danych nie powiodło się. Otwórz Porównywarkę i wybierz „Ponów sumy na liście”.'; }
      else job.state = 'queued';
      scheduleRentList();
    }
  });
  suite.listen(key => key === RENT_LIST_KEY || key?.startsWith('olxpt:v2:offer:') || key?.startsWith('olxpt:v2:comparisonCorrection:'), key => {
    if (key === null || key === RENT_LIST_KEY) rentListSummaries.clear();
    else {
      const id = positiveId(key.slice(key.lastIndexOf(':') + 1));
      for (const [card, cached] of rentListSummaries) if (cached.id === id) rentListSummaries.delete(card);
    }
    scheduleRentList();
  });
  window.addEventListener('scroll', () => { if (!rentListObserver && rentListActive()) scheduleRentList(); if (rentActionVisible.size) scheduleRentActions(); }, { passive: true });
  window.addEventListener('resize', () => { if (rentListActive()) scheduleRentList(); }, { passive: true });

  function isPromoted(card) {
    for (const a of card.querySelectorAll('a[href]')) {
      if (/promoted/i.test(a.getAttribute('href') || '')) return true;
    }
    // ten sam test co w Power Tools — inaczej część promowanych wpadała do mediany
    return [...card.querySelectorAll('[data-nx-name="Tag"]')].some(t => /wyróżnione/i.test(t.textContent));
  }

  let sortedGrid = null;
  const savedOrders = new Map();
  const savedTitles = new Map();

  function restoreOrder(child, entry) {
    // React mógł już ustawić nową wartość — nie nadpisuj jego nowszej zmiany.
    if (child.style.getPropertyValue('order') !== entry.written || child.style.getPropertyPriority('order') !== 'important') return;
    if (entry.value) child.style.setProperty('order', entry.value, entry.priority);
    else child.style.removeProperty('order');
  }

  function restoreOriginal() {
    savedOrders.forEach((entry, child) => restoreOrder(child, entry));
    savedOrders.clear();
    sortedGrid = null;
  }

  function collect() {
    const g = grid();
    if (!g) return [];
    // Bierzemy WSZYSTKIE karty i tylko oznaczamy ukryte. Odfiltrowanie ich już tutaj
    // wypadało z sortowania (zostawały na swoich miejscach, rozbijając kolejność)
    // i z przywracania oryginału. Ze statystyk wypadają dopiero przy liczeniu.
    return [...g.querySelectorAll('[data-cy="l-card"]')].map(c => ({
      card: c,
      price: parsePrice((c.querySelector('[data-testid="ad-price"]') || {}).textContent),
      promoted: isPromoted(c),
      hidden: c.classList.contains('olxpt-hide'),
    }));
  }

  /* ---- pasek: budowany RAZ, potem tylko aktualizacja pól ---- */
  let bar = null;
  function ensureBar() {
    if (bar && bar.isConnected) return bar;
    bar = document.createElement('div');
    bar.id = 'olx-radar';
    suite.decorate(bar);
    bar.innerHTML = `
      <div class="r-main">
        <div class="r-brand"><b data-f="basis">Ceny listy</b><span class="r-sample"><b data-f="n">0</b> ofert w próbce</span></div>
        <div class="r-stat-grid">
          <div class="r-item r-primary"><span class="r-label">Mediana</span><b data-f="med">—</b></div>
          <div class="r-item r-range"><span class="r-label">Zakres cen</span><b><span data-f="min">—</span><span aria-hidden="true">–</span><span data-f="max">—</span></b></div>
          <div class="r-item r-average"><span class="r-label">Średnia</span><b data-f="avg">—</b></div>
        </div>
        <button type="button" class="r-settings" aria-expanded="false" aria-controls="olx-radar-controls">Ustawienia</button>
        <button type="button" class="r-close" title="Zwiń pasek cen" aria-label="Zwiń pasek cen">Zwiń</button>
      </div>
      <div class="r-ctrl" id="olx-radar-controls">
        <label class="r-chk"><input type="checkbox" id="olx-radar-color">Oznacz różnice</label>
        <div class="r-seg" role="group" aria-label="Kolejność cen na liście">
          <button type="button" data-sort="asc" title="Cena rosnąco" aria-label="Cena rosnąco">Cena ↑</button>
          <button type="button" data-sort="desc" title="Cena malejąco" aria-label="Cena malejąco">Cena ↓</button>
          <button type="button" data-sort="off" title="Oryginalna kolejność OLX">Oryginalnie</button>
        </div>
        <button type="button" class="r-method" aria-expanded="false" aria-controls="olx-radar-note">Jak liczymy</button>
      </div>
      <div class="r-warn" data-f="warn"></div>
      <p class="r-note" id="olx-radar-note" data-f="note" hidden>Porównanie cen tej listy, nie wycena produktu. Lista może mieszać modele, stan i akcesoria.</p>
      <button type="button" class="r-reopen" title="Pokaż statystyki cen tej listy" aria-label="Pokaż statystyki cen tej listy"><span class="r-compact-values"><span><span data-f="compactBasis">Ceny listy</span> · <span data-f="compactN">0 ofert</span></span><strong data-f="compactMed">Mediana —</strong></span><span class="r-open-action">Szczegóły</span></button>`;
    document.body.appendChild(bar);

    bar.querySelector('#olx-radar-color').addEventListener('change', (e) => {
      state.color = e.target.checked; saveState(); render();
    });
    bar.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', () => {
      const next = b.dataset.sort === 'off' ? null : b.dataset.sort;
      state.sort = next;
      saveState();
      if (!state.sort) restoreOriginal();
      render();
    }));
    bar.querySelector('.r-close').addEventListener('click', () => { state.collapsed = true; saveState(); render(); bar.querySelector('.r-reopen').focus({ preventScroll:true }); });
    bar.querySelector('.r-reopen').addEventListener('click', () => { state.collapsed = false; saveState(); render(); bar.querySelector('.r-close').focus({ preventScroll:true }); });
    bar.querySelector('.r-settings').addEventListener('click', event => {
      const expanded = bar.classList.toggle('details-open');
      event.currentTarget.setAttribute('aria-expanded', String(expanded));
    });
    bar.querySelector('.r-method').addEventListener('click', event => {
      const note = bar.querySelector('.r-note'); note.hidden = !note.hidden;
      event.currentTarget.setAttribute('aria-expanded', String(!note.hidden));
    });
    return bar;
  }

  function render() {
    updateComparisonLauncher();
    cardComparison?.sync();
    const path = location.pathname + location.search;
    if (path !== lastPath) {
      lastPath = path; cancelComparison(); comparisonDialog?.close();
      if (comparisonDialog) { renderComparison(); renderPicker(); }
      restoreOriginal(); clearColors();
    }
    syncRentList();

    if (!isListPage()) {
      restoreOriginal(); clearColors();
      if (bar) bar.classList.add('hidden');
      return;
    }
    if (sortedGrid && sortedGrid !== grid()) restoreOriginal();
    // Odłączone karty nie powinny trzymać dawnych etykiet ani referencji w pamięci.
    for (const card of savedTitles.keys()) if (!card.isConnected || !grid().contains(card)) clearCardColor(card);

    const b = ensureBar();
    const rows = collect();
    // karty ukryte przez Power Tools nie wchodzą do statystyki — opisywałaby
    // listę, której użytkownik nie widzi
    const prices = rows.filter(r => !r.promoted && !r.hidden && r.price != null && r.price > 0).map(r => r.price);
    const st = robustStats(prices);
    const basis = radarPriceLabels(rentListingUrl(location.href));

    const set = (f, v) => { const el = b.querySelector(`[data-f="${f}"]`); if (el && el.textContent !== String(v)) el.textContent = v; };
    b.classList.remove('hidden');
    b.classList.toggle('collapsed', !!state.collapsed);
    b.classList.toggle('unreliable', !st.reliable);
    set('med', fmt(st.med)); set('avg', fmt(st.avg)); set('min', fmt(st.min)); set('max', fmt(st.max));
    set('n', st.n);
    set('basis', basis.title); set('compactBasis', basis.title);
    set('compactMed', `Mediana ${fmt(st.med)}`); set('compactN', `${st.n} ofert${st.reliable ? '' : ' · ' + st.why}`);
    set('note', `${basis.note ? basis.note + ' ' : ''}Porównanie cen tej listy, nie wycena produktu. Lista może mieszać modele, stan i akcesoria. Pominięte skrajne ceny: ${st.excluded}.`);
    b.querySelector('#olx-radar-color').checked = !!state.color;
    b.querySelectorAll('[data-sort]').forEach(x => {
      const on = x.dataset.sort === 'off' ? !state.sort : x.dataset.sort === state.sort;
      x.classList.toggle('active', on);
      x.setAttribute('aria-pressed', String(on));
      if (x.dataset.sort !== 'off') {
        const label = x.dataset.sort === 'asc' ? basis.asc : basis.desc;
        const description = `${basis.price}, ${x.dataset.sort === 'asc' ? 'rosnąco' : 'malejąco'}`;
        if (x.textContent !== label) x.textContent = label;
        if (x.getAttribute('aria-label') !== description) x.setAttribute('aria-label', description);
        if (x.title !== description) x.title = description;
      }
    });
    const sortGroup = b.querySelector('.r-seg');
    if (sortGroup.getAttribute('aria-label') !== basis.sort) sortGroup.setAttribute('aria-label', basis.sort);

    applyColors(rows, st, basis);
    const sortable = !state.sort || applySort(rows);
    if (!state.sort) restoreOriginal();
    set('warn', [st.reliable ? '' : `${st.why} — oznaczenia wyłączone`, sortable ? '' : 'Ten układ listy nie obsługuje sortowania wizualnego'].filter(Boolean).join('. '));
  }

  function clearCardColor(card) {
    card.classList.remove('olx-deal-good', 'olx-deal-bad');
    delete card.dataset.olxDeal; delete card.dataset.olxDealcls;
    const title = savedTitles.get(card);
    if (title && card.getAttribute('title') === title.written) {
      if (title.value == null) card.removeAttribute('title');
      else card.setAttribute('title', title.value);
    }
    savedTitles.delete(card);
  }

  function clearColors() {
    for (const card of savedTitles.keys()) clearCardColor(card);
  }

  function applyColors(rows, st, basis = radarPriceLabels(false)) {
    for (const r of rows) {
      const comparison = state.color && !r.hidden && !r.promoted ? priceComparison(r.price, st) : null;
      if (!comparison) { clearCardColor(r.card); continue; }
      r.card.classList.toggle('olx-deal-good', comparison.cls === 'g');
      r.card.classList.toggle('olx-deal-bad', comparison.cls === 'b');
      const label = basis.note ? comparison.label.replace('mediany', 'mediany ceny OLX') : comparison.label;
      if (r.card.dataset.olxDeal !== label) r.card.dataset.olxDeal = label;
      if (r.card.dataset.olxDealcls !== comparison.cls) r.card.dataset.olxDealcls = comparison.cls;
      const old = savedTitles.get(r.card);
      const value = old && r.card.getAttribute('title') === old.written ? old.value : r.card.getAttribute('title');
      const written = `Porównywarka: ${basis.price} ${fmt(r.price)} — ${comparison.label} ${fmt(st.med)} (próbka ${st.n}). ${basis.note ? basis.note + ' ' : ''}Porównanie listy, nie wycena produktu.`;
      savedTitles.set(r.card, { value, written });
      if (r.card.getAttribute('title') !== written) r.card.setAttribute('title', written);
    }
  }

  /* CSS order zmienia wyłącznie układ wizualny; DOM i kolejność Tab zostają OLX.
     Zachowujemy wcześniejszą wartość i !important, także przy wejściu z zapamiętanym
     sortowaniem. Reklamy i pozostałe dzieci zachowują swoje sloty w siatce. */
  function applySort(rows) {
    const g = grid();
    if (!g || !state.sort) return false;
    if (!['grid', 'inline-grid', 'flex', 'inline-flex'].includes(getComputedStyle(g).display)) { restoreOriginal(); return false; }
    if (sortedGrid && sortedGrid !== g) restoreOriginal();
    sortedGrid = g;
    for (const [child, entry] of savedOrders) {
      if (child.parentElement !== g) { restoreOrder(child, entry); savedOrders.delete(child); }
    }
    const children = [...g.children];
    const directRows = rows.filter(row => row.card.parentElement === g);
    if (directRows.length !== rows.length) { restoreOriginal(); return false; }
    for (const child of children) {
      const old = savedOrders.get(child);
      const value = child.style.getPropertyValue('order'), priority = child.style.getPropertyPriority('order');
      if (!old || value !== old.written || priority !== 'important') {
        savedOrders.set(child, { value, priority, natural: Number(getComputedStyle(child).order) || 0, written: null });
      }
    }
    const natural = [...children].sort((a, b) => savedOrders.get(a).natural - savedOrders.get(b).natural);
    sortPlan(natural, directRows, state.sort).forEach((child, index) => {
      const order = String(index);
      savedOrders.get(child).written = order;
      if (child.style.getPropertyValue('order') !== order || child.style.getPropertyPriority('order') !== 'important') child.style.setProperty('order', order, 'important');
    });
    return true;
  }

  const debounce = (fn, ms) => { let t; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; };
  const deb = debounce(render, 250);

  const externalClasses = value => (value || '').split(/\s+/).filter(name => name && !/^olx-deal-(?:good|bad)$/.test(name)).sort().join(' ');
  const styleProbe = document.createElement('div');
  const styleWithoutOrder = value => {
    styleProbe.style.cssText = value || '';
    styleProbe.style.removeProperty('order');
    return styleProbe.style.cssText;
  };
  const asElement = node => node.nodeType === 1 ? node : node.parentElement;
  const containsGrid = node => {
    const element = asElement(node);
    return !!element && (element.matches(GRID) || !!element.querySelector(GRID));
  };

  function relevantMutation(record) {
    const element = asElement(record.target);
    if (!element || element.closest('[data-olxpt-ui], #olx-radar, #olxpt-panel, #sg-panel, #sg-lb')) return false;
    if (record.type === 'childList') {
      if (element.closest(GRID)) return true;
      return [...record.addedNodes, ...record.removedNodes].some(node => node === bar || containsGrid(node));
    }
    if (!element.closest(GRID) && !(record.attributeName === 'data-testid' && record.oldValue === 'listing-grid')) return false;
    if (record.type === 'characterData') return true;
    if (record.attributeName === 'class') return externalClasses(record.oldValue) !== externalClasses(element.getAttribute('class'));
    if (record.attributeName === 'style') {
      if (styleWithoutOrder(record.oldValue) !== styleWithoutOrder(element.getAttribute('style'))) return true;
      const entry = savedOrders.get(element);
      return !!entry && (element.style.getPropertyValue('order') !== entry.written || element.style.getPropertyPriority('order') !== 'important');
    }
    return record.oldValue !== element.getAttribute(record.attributeName);
  }

  new MutationObserver(records => { if (records.some(relevantMutation)) deb(); })
    .observe(document.body || document.documentElement, {
      childList: true, characterData: true, subtree: true, attributes: true, attributeOldValue: true,
      attributeFilter: ['class', 'style', 'hidden', 'id', 'href', 'data-cy', 'data-testid', 'data-nx-name'],
    });

  (function hookHistory() {
    ['pushState', 'replaceState'].forEach(type => {
      const o = history[type];
      history[type] = function () { const r = o.apply(this, arguments); deb(); return r; };
    });
    window.addEventListener('popstate', deb);
  })();

  render();
})();
