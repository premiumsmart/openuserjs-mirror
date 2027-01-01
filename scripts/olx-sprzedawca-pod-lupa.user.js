// ==UserScript==
// @name         OLX Sprzedawca pod lupą
// @name:pl      OLX Sprzedawca pod lupą
// @name:en      OLX Seller Insights
// @homepageURL  https://greasyfork.org/pl/scripts/585176
// @namespace    https://www.olx.pl/
// @version      1.5.3
// @description  Informacje o sprzedawcy, prywatne notatki i tagi ofert oraz sprzedawców, historia ceny i pełne zdjęcia. Wspólny notes oraz opcjonalny tryb ciemny całego OLX.
// @description:pl Informacje o sprzedawcy, prywatne notatki i tagi ofert oraz sprzedawców, historia ceny i pełne zdjęcia. Wspólny notes oraz opcjonalny tryb ciemny całego OLX.
// @description:en Seller information, private listing and seller notes, tags, observed price history and full-size photos on OLX.pl. Optional dark mode. Polish interface.
// @author       Oskar
// @license      MIT
// @match        https://www.olx.pl/*
// @icon         data:image/x-icon;base64,AAABAAEAQEAAAAEAIAB5BwAAFgAAAIlQTkcNChoKAAAADUlIRFIAAABAAAAAQAgGAAAAqmlx3gAAB0BJREFUeJztW2lwFEUU3mySTUIuyEEgXJudWYLyg0ihEAQUgRiCHCGgBUShQKQwHClAuYpI+UMMN0KEKtASSrBQ7lPAIIUGKbkiBAjZ2eXc2VLxAC2tEqF9PbMbJjs7PTObycygdtX3Z3f6+L5+/d7rnh6L5f/S9CXb57bSLENRXlceYAJgDmARYDlgJWAxYAGgBFBIs64cJ8vEGT3usAv9gycCSGQBmYmArYCfAUgl7gG+AswF5Dp9jM1oXrIFZjnZP8N7AT+GQVoKfwBOARbSXibbaJ6iAsQTYHAzAbWABxoSD4XbgA+xhRnN20J7XTa/mTM6EA/GHcD7IH5LQ8hTLOOEARwB3NeZeDC8FOsaCk7TqgtxJ+uxQqfj/TNgJHEh8CRsAv+Q3KTkKZ87HjoqN8GsSwGiBtOpScg7WXcUdLDDBCTlcA18U2dNycN6bwENHzIBOaXwwZh7akPe546l+GTGaFJqcQNEaNxyoFl3JDS0wQRkwsVVECEj/NlnXeMo/eO71tgFIqhPo6HS41D5NxMQ0AKl6sh7GbzuD5tg4FoBNmNMjgoBXJMo88b6cHGY9rkjZclDbt2cwh7U+AFrDby9Hqxk9mfrPbjMz/eg1rs/E6FdVaXWfX0DExwrTZ5l0uGhOl0FuFmHop8vQJYu3URInDVT6/7+AhSRZv9VSu+wp68AGNtJAqjy/PaaUyh19UqUUFKCYopGouiCwcg2ZBiKGzsOJS+YjzIP7DKjAPh4TpwhgvlnUwrP7uyXz6GkuXNQRLceIQcuhK2wCGXu32kmATDEeQHFn8jKVm69dzuy5vaWJS4i88Ys5Lh22SwCVIUSQHarm/HJJhTRtbtq8gE0Gz8BRLhkBgEeQDRIrSdP+zzRlEza26byAJh8btjkhaQc1y+rFiBj80eo+dsL65G6ahnKYi40GGP6hnUNnklZWt6wr4bIE85+R/KaP4tiho9oNHkMbEEZWz9WLUDCtGkN/895EiWUlqIs13nu/9QVS0XWGdm3P8pyX5DiNV0owECSAOnr12pCPoDY0cXI4a5pnAB+EeJfL0EpS95Flq5Pif6XEWCNUIDXpMg7rl5EsWOKZUlZe/ZB0YOGoKh+ecjyhHgwwQOvjwyNEUDQXqjfZQSoFAowT0qAdiePkcMdNsUpU1CH898i6lYdJ1jGlo0osndfogh4jaoRIGn2m6otLbrgBW48EtxcQgHKpQRotW0LsROc9Dg8NSEjBqlezMiXVAlgv3AKxRW/rJh81ICBqO2xQ6RIcFcowArJ9Q+eldRRWsWq0B3cvIKsTz9DGGA+eOhaVWHQfvE0+I8x8uTzBqI2R/bLhcJ7ygSQcYBYIKm6kX0HSA+yfz6fGKnJA2CJJc2fJysAdrJZtdWqBJBcAnKmnFA6nZvt4HptKg8S69mGFnKEFAsAfTRfWCbp8EItTXvtOZIAdxQ5QbyOiJ1C7E1bV8GT8ddpf6aKI0gaYD05hQK0KH9HMfl6EV4Zyy+z0NwYoQATpQTAiYZt2HDZzvAuMHHGDC7dtXbvJft8q083axcGJSATBr8QClBAWi8tyhep7pyE6PxBXHaphQDY28eOCu0YZQSoEArgJAnQ4dwJFPWctENTi7S1qwVrO3wBbEMKUfvTX3P5fvykSWoFmPZwM8S68WboV5IIeDMim+EpXJdZV6pVC5CybDFXN4D4yZNRuxNHHy5V5jz3vPAZfFBDSIT6B2+HdxHDBji55LIFjSIfBUQ7VJ9s2K7iKFDHRxshQoxR9hke92E7nB4swGSiAADHjdqQuy4lwJlf+7MnxO0acx5w3BJc4MfHAL8oaaD1nm0oprBIUVjC2WDyW2WQLkuYojECzBAJkP29OwL+OKi0Eex48Nk9dk74MDSy17PI2qMXsub24Rxm7KjRKGX5EmSvOU1uS38BfqK9rtBX7Sh+W6z6lRg+5sLeuO3xI+CYvkT2S2eV19dfgJ0hyfMCMKnwgKeJzM4MAvwNeFFSAL8VzNJVAPDcLTd+ALnBGhEy9+3Qur8q2sfEEAWA8JBI/TtfjuLZzyeSF1gBfkfwqN8MCcZRmFz51+OcFXi5zPBRuhUmhzu02vuDFOvqTIV3zd1swJY81ellIlQJ4F8KeJv8qN8U2UeR7gSQCpgNvh1aYQIS4eIKIPxrcpwI/LcA20xARi1wJOvSKPKB4r8qu9sEpJTiFviw7pqQDxSwhCRoeDtl/vCIP97opin5hyJ4YqDx90xAUgrVsNFxNgl5YYGOigF3TUBYiPVgpc2anHygQGcO6PSkCZbEbdjEjdCNuLB09DFWcDajKWP2Dn8CluOLnYaQFxba546j+Jcrbh2I45ssGyEy0UbzFhWnj/usBlsE/nDydw1J42z0DKAMZjzNaJ6yBfbceDOFr91N5GbL6/qO4m9pKiWM/cp1wB6K/3S2J826Eo3mFXaBweMcAr98CXw8PVUC+GR6GCAHwlnLTj6PPt8C/pfLP0jaXmwtxpgUAAAAAElFTkSuQmCC
// @run-at       document-start
// @grant        GM_addStyle
// @noframes
// @downloadURL https://openuserjs.org/install/premiumsmart/OLX_Sprzedawca_pod_lup%C4%85.user.js
// @updateURL https://openuserjs.org/meta/premiumsmart/OLX_Sprzedawca_pod_lup%C4%85.meta.js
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

  /* Cała nakładka jest dzieckiem <body> (poza Reactem). Kompaktowy panel
     rozwija się na żądanie; lokalizacja/mapa/galeria pozostają nietknięte.

     @match obejmuje CAŁE www.olx.pl, nie tylko /d/oferta/*: Tampermonkey dopasowuje
     adres w chwili tworzenia dokumentu i nie wstrzykuje skryptu ponownie przy
     pushState. Przy wąskim @match skrypt nigdy nie startował w najczęstszym
     przepływie (lista wyników → klik w ogłoszenie), bo dokument powstał na URL-u
     listy. Na stronach nie-ofertowych build() wychodzi od razu. */

  const TAG = '[OLX Sprzedawca pod lupą]';
  const warn = (...a) => console.warn(TAG, ...a);
  const suite = createOlxSuite({ id: 'seller', name: 'OLX Sprzedawca pod lupą' });

  /* Sprzedawca nie ma osobnego przycisku — jego launcherem jest zwinięty panel.
     Zakładka w pasku rozwija go.

     ⚠️ Zakładka istnieje TYLKO na stronie oferty. Na liście wyników mogłaby powiedzieć
     wyłącznie „nie tutaj”, a to nie jest wejście, tylko zajęte miejsce. Moduł zgłasza się
     przy wejściu na ofertę i wypisuje przy wyjściu; wykonawca paska sam przerysowuje
     zakładki po zmianie znaczników w <head>. */
  let dockHandle = null;
  function syncDock() {
    const naOfercie = isOfferPage();
    if (naOfercie && !dockHandle && typeof installOlxDock === 'function') {
      dockHandle = installOlxDock({
        moduleId: 'seller',
        read: suite.read,
        listen: suite.listen,
        onNotes: () => suite.openNotebook(),
        onActivate: () => {
          const panel = document.getElementById('sg-panel');
          if (!panel) {
            /* Panel może jeszcze się wczytywać albo pobieranie mogło paść — komunikat
               mówi o tym, co jest teraz, a nie o zakresie strony.
               ⚠️ `suite.open` przyjmuje `content`, nie `body`: przy złej nazwie modal
               renderuje się z samym nagłówkiem i pustą treścią. */
            suite.open({
              id: 'sg-scope-info',
              title: 'Sprzedawca pod lupą',
              content: '<p>Dane sprzedawcy jeszcze się wczytują albo nie udało się ich pobrać. Odśwież stronę ogłoszenia, jeśli panel nie pojawi się za chwilę.</p>',
            });
            return;
          }
          panel.classList.remove('collapsed');
          panel.querySelector('.sg-head')?.setAttribute('aria-expanded', 'true');
          panel.scrollIntoView({ block: 'nearest' });
        },
      });
    } else if (!naOfercie && dockHandle) {
      dockHandle.dispose();
      dockHandle = null;
    }
  }

  const LS_CFG = 'olxpt:sgConfig';
  const LS_PRICE = 'olxpt:priceHistory';
  const LS_SELLERS = 'olxpt:blockedSellers';
  const PRICE_MAX_OFFERS = 300;

  const lsGet = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; } catch (e) { warn('odczyt localStorage nieudany:', k, e); return fb; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { warn('zapis localStorage nieudany (limit?):', k, e); return false; } };

  const cfg = Object.assign({ clickGallery: true, collapsed: true, v: 3 }, lsGet(LS_CFG, {}));
  const saveCfg = () => lsSet(LS_CFG, cfg);
  // Nowy panel otwiera się świadomie, aby od razu nie zasłaniać treści OLX.
  if (cfg.v < 3) { cfg.collapsed = true; cfg.v = 3; saveCfg(); }

  let currentOfferId = null;
  let currentSnapshot = null, currentPanelTask = null;
  let offerPhotos = [];
  let route = location.pathname, generation = 0, activeTask = null;
  let loadState = { id: null, status: 'idle', attempts: 0 };
  let retryTimer;
  const REQUEST_TIMEOUT = 10000;
  const MAX_ATTEMPTS = 3;
  const UI_SELECTOR = '#sg-panel, #sg-lb, #olx-radar, #olxpt-panel, #olxpt-fab, [data-olxpt-ui]';
  const GALLERY_IMAGES = '[data-testid="ad-photo"] img, img[data-testid="ad-photo"], [data-cy="adPhotos-swiperSlide"] img, [data-testid="image-galery-container"] img';

  const isOfferPage = () => /^\/(d\/)?oferta\//.test(location.pathname);

  GM_addStyle(`
    /* Bez @import zewnętrznych fontów — README deklaruje brak zapytań poza API OLX. */

    #sg-panel {
      position: fixed; right: 12px; bottom: 76px; z-index: 10000;
      width: 384px; max-width: calc(100vw - 24px); max-height: calc(100dvh - 168px);
      box-sizing: border-box; display: flex; flex-direction: column;
      background: var(--olxs-panel-fill, var(--olxs-surface)); color: var(--olxs-ink);
      border: 1px solid var(--olxs-panel-edge, var(--olxs-line)); border-radius: var(--olxs-radius-panel, 24px); overflow: hidden;
      font: 14px/1.5 var(--olxs-body-font); box-shadow: var(--olxs-shadow);
    }
    #sg-panel button, #sg-panel a { touch-action: manipulation; }
    #sg-panel :is(button, a, input, select, summary):focus-visible, #sg-notebook:focus-visible {
      outline: 3px solid var(--olxs-accent); outline-offset: -3px;
    }
    #sg-panel .sg-head {
      display: flex; align-items: center; gap: 12px; padding: 18px 20px; cursor: pointer;
      background: transparent; color: var(--olxs-ink);
      border: none; width: 100%; text-align: left; font: inherit; flex: 0 0 auto;
    }
    #sg-panel .sg-head:hover { background: var(--olxs-bg); }
    #sg-panel .sg-app-icon { flex: 0 0 34px; width: 34px; height: 34px; display: grid; place-items: center; border-radius: 11px; color: var(--olxs-accent); background: var(--olxs-accent-soft); }
    #sg-panel .sg-title { font: 600 20px/1.2 var(--olxs-heading-font); text-wrap: balance; }
    #sg-panel .sg-title small {
      display: block; font: 12px/1.5 var(--olxs-body-font); color: var(--olxs-muted); padding-top: 3px;
    }
    #sg-panel .sg-caret { margin-left: auto; display: grid; place-items: center; flex: 0 0 28px; width: 28px; height: 28px; border-radius: 999px; background: var(--olxs-bg); color: var(--olxs-muted); transform: rotate(90deg); }
    #sg-panel .sg-caret .olxs-icon { width: 16px; height: 16px; }
    #sg-panel.collapsed .sg-head { padding: 13px 16px; }
    #sg-panel.collapsed .sg-title { font-size: 16px; }
    #sg-panel.collapsed .sg-caret { transform: rotate(0); }
    #sg-panel.collapsed .sg-body { display: none; }
    #sg-panel .sg-body { padding: 0 20px 16px; display: grid; gap: 16px; overflow-y: auto; min-height: 0; overscroll-behavior: contain; scrollbar-gutter: stable; }
    #sg-panel .sg-error-body { padding: 20px; }
    #sg-panel .sg-overview { display: grid; gap: 16px; }
    #sg-panel .sg-section-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    #sg-panel .sg-section-head h3 { margin: 0; font: 600 14px/1.35 var(--olxs-heading-font); }
    #sg-panel .sg-section-head small { font-size: 12px; color: var(--olxs-muted); overflow-wrap: anywhere; text-align: right; }
    #sg-panel .sg-status {
      display: flex; align-items: start; gap: 10px; padding: 12px 14px;
      border-radius: var(--olxs-radius-group, 18px); font-weight: 600; font-size: 14px;
    }
    #sg-panel .sg-status .sg-dot { width: 8px; height: 8px; margin-top: 6px; border-radius: 50%; flex: 0 0 auto; background: currentColor; }
    #sg-panel .sg-status small { display: block; font-weight: 400; font-size: 12px; padding-top: 4px; }
    #sg-panel .green { background: var(--olxs-good-bg); color: var(--olxs-good); }
    #sg-panel .amber { background: var(--olxs-warning-bg); color: var(--olxs-warning); }
    #sg-panel .red { background: var(--olxs-danger-bg); color: var(--olxs-danger); }
    #sg-panel .sg-facts { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 16px; margin: 0; }
    #sg-panel .sg-fact { display: grid; gap: 5px; align-content: start; min-width: 0; }
    #sg-panel .sg-fact .k { font-size: 12px; color: var(--olxs-muted); }
    #sg-panel .sg-fact .v { display: grid; gap: 5px; margin: 0; font-size: 15px; font-weight: 600; line-height: 1.35; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
    #sg-panel .sg-fact .sg-total { font: 600 23px/1.1 var(--olxs-heading-font); }
    #sg-panel .sg-chip { display: inline-block; width: fit-content; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 999px; font-variant-numeric: tabular-nums; }
    #sg-panel .sg-hist { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 12px; color: var(--olxs-muted); padding-top: 12px; border-top: 1px solid var(--olxs-line); }
    #sg-panel .sg-hist b { color: var(--olxs-ink); }
    #sg-panel .sg-actions { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 4px 12px; }
    #sg-panel .sg-actions .full { grid-column: 1 / -1; }
    #sg-panel .sg-actions a, #sg-panel .sg-actions button, #sg-panel .sg-note-edit, #sg-panel .sg-media-action {
      display: flex; align-items: center; justify-content: flex-start; gap: 8px; text-align: left;
      font: 500 13px/1.4 var(--olxs-body-font); text-decoration: none; cursor: pointer;
      min-height: 44px; padding: 8px 10px; border-radius: var(--olxs-radius-control, 12px); border: 1px solid transparent;
      background: transparent; color: var(--olxs-accent);
    }
    #sg-panel .sg-actions :is(a, button):hover, #sg-panel .sg-note-edit:hover { background: var(--olxs-accent-soft); }
    #sg-panel .sg-media-action { justify-content: space-between; min-height: 64px; padding: 12px 16px; background: var(--olxs-accent); color: var(--olxs-on-accent); }
    #sg-panel .sg-media-action .sg-media-copy { flex: 1; }
    #sg-panel .sg-media-action > .olxs-icon { width: 24px; height: 24px; flex: 0 0 24px; }
    #sg-panel .sg-media-action .sg-media-arrow .olxs-icon { width: 18px; height: 18px; }
    #sg-panel .sg-media-action strong { display: block; font-size: 15px; font-weight: 650; }
    #sg-panel .sg-media-action small { display: block; font-size: 12px; padding-top: 2px; }
    #sg-panel .sg-media-action .sg-media-arrow { display: flex; }
    #sg-panel .sg-media-action:hover { box-shadow: inset 0 0 0 1px var(--olxs-on-accent); }
    #sg-panel .sg-tools { display: grid; gap: 8px; }
    #sg-panel .sg-actions .danger { color: var(--olxs-danger); }
    #sg-panel .sg-actions .danger:hover, #sg-panel .sg-actions .danger[aria-pressed="true"] { background: var(--olxs-danger-bg); }
    #sg-panel .sg-actions button:disabled { opacity: .6; cursor: default; }
    #sg-panel .sg-note, #sg-panel .sg-sync-status { font-size: 12px; color: var(--olxs-muted); }
    #sg-panel .sg-sync-status:empty { display: none; }
    #sg-panel .sg-private { display: grid; gap: 12px; background: var(--olxs-bg); padding: 14px; border-radius: var(--olxs-radius-group, 18px); }
    #sg-panel .sg-private h3 { font: 600 15px/1.3 var(--olxs-heading-font); margin: 0; }
    #sg-panel .sg-note-item { display: grid; gap: 6px; min-width: 0; }
    #sg-panel .sg-note-item + .sg-note-item { padding-top: 10px; border-top: 1px solid var(--olxs-line); }
    #sg-panel .sg-note-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    #sg-panel .sg-note-kind { font-size: 12px; font-weight: 600; }
    #sg-panel .sg-note-edit { padding: 6px 8px; min-height: 44px; font-size: 12px; }
    #sg-panel .sg-note-edit .olxs-icon, #sg-panel .sg-actions .olxs-icon { width: 15px; height: 15px; flex: 0 0 15px; }
    #sg-panel .sg-note-preview { font-size: 13px; color: var(--olxs-ink); overflow-wrap: anywhere; }
    #sg-panel .sg-note-preview:empty::before { content: 'Brak notatki'; color: var(--olxs-muted); font-size: 12px; }
    #sg-panel .sg-note-tags:empty { display: none; }
    #sg-panel .sg-note-tags { display: flex; flex-wrap: wrap; gap: 5px; }
    #sg-panel .sg-note-tags span { font-size: 11px; padding: 3px 8px; color: var(--olxs-accent); background: var(--olxs-accent-soft); border-radius: 999px; }
    #sg-panel .sg-preferences { border-top: 1px solid var(--olxs-line); }
    #sg-panel .sg-preferences summary { cursor: pointer; font-size: 12px; color: var(--olxs-muted); padding: 12px 0; min-height: 44px; }
    #sg-panel .sg-preferences-content { display: grid; gap: 12px; padding-top: 10px; }
    #sg-panel .sg-gallery-choice { display: flex; gap: 8px; align-items: start; font-size: 12px; }
    #sg-notebook {
      position: fixed; left: 16px; bottom: 64px; z-index: 1000;
      display: inline-flex; align-items: center; gap: 8px; min-height: 44px;
      border: 1px solid var(--olxs-panel-edge, var(--olxs-line)); border-radius: 999px; padding: 10px 14px;
      background: var(--olxs-panel-fill, var(--olxs-surface)); color: var(--olxs-accent); box-shadow: var(--olxs-shadow);
      font: 600 14px/1.3 var(--olxs-body-font); cursor: pointer;
    }
    #sg-notebook .olxs-icon { width: 20px; height: 20px; flex: 0 0 20px; }
    @media (max-width: 560px) {
      #sg-panel { width: 366px; right: 12px; bottom: 112px; max-height: calc(100dvh - 204px); }
      #sg-panel.collapsed { width: auto; max-width: calc(100vw - 24px); }
      #sg-panel .sg-head { padding: 16px; }
      #sg-panel .sg-body { padding: 0 16px 14px; gap: 16px; }
      #sg-panel.collapsed .sg-title { font-size: 15px; }
      #sg-panel.collapsed .sg-title small { display: none; }
      #sg-notebook { padding: 8px 11px; }
    }

    /* Galeria pozostaje świadomie ciemna: zdjęcie, nie motyw strony, jest jej treścią. */
    #sg-lb { --sg-photo-bg: #090909; --sg-photo-surface: #1b1b1b; --sg-photo-text: #f7f7f7; --sg-photo-muted: #a8a8a8; --sg-photo-accent: #75aaff; --sg-photo-error: #ffb4b4; position: fixed; inset: 0; z-index: 100000; background: var(--sg-photo-bg); color: var(--sg-photo-text); font: 13px/1.4 system-ui, sans-serif; display: none; }
    #sg-lb.open { display: flex; flex-direction: column; }
    #sg-lb [hidden] { display: none !important; }
    #sg-lb button { color: var(--sg-photo-text); background: var(--sg-photo-surface); border: 0; border-radius: 4px; min-height: 40px; padding: 8px 12px; font: inherit; cursor: pointer; }
    #sg-lb button:disabled { opacity: .55; cursor: wait; }
    #sg-lb :is(button, [role="button"]):focus-visible { outline: 3px solid var(--sg-photo-accent); outline-offset: -3px; }
    #sg-lb .sg-lb-stage { flex: 1; min-height: 0; position: relative; overflow: hidden; }
    #sg-lb .sg-lb-viewport { position: absolute; inset: 8px; overflow: hidden; }
    #sg-lb-img { position: absolute; top: 0; left: 0; max-width: none; max-height: none; cursor: zoom-in; user-select: none; touch-action: none; }
    #sg-lb-img.zoom { cursor: zoom-out; }
    #sg-lb-img.dragging { cursor: grabbing; }
    #sg-lb.loading #sg-lb-img, #sg-lb.err #sg-lb-img { visibility: hidden; }
    #sg-lb .sg-photo-message { position: absolute; inset: 0; display: flex; flex-direction: column; gap: 12px; align-items: center; justify-content: center; padding: 48px; text-align: center; }
    #sg-lb.err .sg-photo-message { color: var(--sg-photo-error); }
    #sg-lb-close { position: absolute; z-index: 3; top: 12px; right: 12px; width: 44px; height: 44px; font-size: 24px !important; }
    #sg-lb .sg-nav { position: absolute; z-index: 2; top: 50%; transform: translateY(-50%); width: 44px; height: 52px; padding: 0; font-size: 36px; user-select: none; opacity: .8; }
    #sg-lb .sg-nav:hover, #sg-lb .sg-nav:focus-visible { opacity: 1; }
    #sg-lb .sg-prev { left: 12px; } #sg-lb .sg-next { right: 12px; }
    #sg-lb .sg-lb-footer { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; padding: 4px 14px; }
    #sg-lb-counter { font-variant-numeric: tabular-nums; white-space: nowrap; }
    #sg-lb .sg-photo-info { display: flex; flex: 1; flex-wrap: wrap; gap: 2px 12px; color: var(--sg-photo-muted); font-size: 12px; }
    #sg-lb .sg-download-status { width: 100%; color: var(--sg-photo-text); overflow-wrap: anywhere; }
    #sg-lb .sg-download-status:empty { display: none; }
    #sg-lb .sg-lb-strip { display: flex; flex-shrink: 0; gap: 6px; overflow-x: auto; padding: 4px 14px 8px; }
    #sg-lb .sg-lb-strip button { display: block; flex: 0 0 auto; min-height: 0; padding: 2px; opacity: .55; border: 2px solid transparent; }
    #sg-lb .sg-lb-strip img { display: block; height: 40px; width: auto; max-width: 96px; object-fit: contain; }
    #sg-lb .sg-lb-strip button.active { opacity: 1; border-color: var(--sg-photo-accent); }
    #sg-lb .sg-lb-strip button:hover { opacity: 1; }
    @media (max-width: 560px) {
      #sg-lb .sg-lb-viewport { inset: 4px; }
      #sg-lb .sg-lb-footer { gap: 3px 10px; padding: 3px 8px; }
      #sg-lb .sg-photo-info { flex-basis: 100%; order: 1; }
      #sg-lb-dl { margin-left: auto; }
      #sg-lb .sg-lb-strip { padding: 3px 8px 6px; }
      #sg-lb .sg-lb-strip img { height: 32px; }
      #sg-lb .sg-prev { left: 6px; } #sg-lb .sg-next { right: 6px; }
    }

    @media (prefers-reduced-motion: reduce) {
      #sg-panel, #sg-panel *, #sg-lb, #sg-lb * { animation: none !important; transition: none !important; }
    }
  `);

  /* ID stopki jest kandydatem, nie dowodem tożsamości: React może pozostawić
     poprzednią stopkę po zmianie URL. Dopiero zgodny URL odpowiedzi API pozwala
     pokazać sprzedawcę. Nie zapisujemy starego ID pod nowym adresem. */
  function offerIdFromPage() {
    if (!document.body) return null;
    let id = null;
    const footer = document.querySelector('[data-cy="ad-footer-bar-section"]');
    const m = footer && /\bID:\s*(\d{5,})/.exec(footer.textContent || '');
    if (m) id = parseInt(m[1], 10);

    if (!id) {
      // fallback, gdyby OLX zmienił data-cy stopki: szukamy węzła z „ID:", ale
      // liczbę czytamy z textContent RODZICA (patrz uwaga wyżej)
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        if (n.parentElement?.closest(UI_SELECTOR + ', [data-cy="l-card"], script, style')) continue;
        if (!n.nodeValue || n.nodeValue.indexOf('ID:') === -1) continue;
        const mm = n.parentElement && /\bID:\s*(\d{5,})/.exec(n.parentElement.textContent || '');
        if (mm) { id = parseInt(mm[1], 10); break; }
      }
    }
    return id;
  }

  async function requestJSON(path, parentSignal) {
    const controller = new AbortController();
    const cancel = () => controller.abort();
    if (parentSignal?.aborted) cancel();
    parentSignal?.addEventListener('abort', cancel, { once: true });
    const timeout = setTimeout(cancel, REQUEST_TIMEOUT);
    try {
      const r = await fetch(path, { headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      if (controller.signal.aborted) throw new Error('Przekroczono czas pobierania');
      if (!j || typeof j !== 'object') throw new Error('Nieprawidłowa odpowiedź API');
      return j;
    } finally {
      clearTimeout(timeout);
      parentSignal?.removeEventListener('abort', cancel);
    }
  }
  function offerMatchesRoute(offer, path, id) {
    if (!offer || Number(offer.id) !== id || typeof offer.url !== 'string') return false;
    try {
      const url = new URL(offer.url, location.origin);
      if (url.origin !== location.origin) return false;
      const normalize = p => p.replace(/^\/d\/oferta\//, '/oferta/').replace(/\/$/, '');
      if (normalize(url.pathname) === normalize(path)) return true;
      const token = p => p.match(/-ID([a-zA-Z0-9]+)\.html$/)?.[1];
      return !!token(path) && token(path) === token(url.pathname);
    } catch { return false; }
  }
  function validTimestamp(value, now = Date.now()) {
    if (value == null || value === '') return null;
    const t = typeof value === 'number' ? value : Date.parse(value);
    return Number.isFinite(t) && t >= 0 && t <= now ? t : null;
  }
  const yearsSince = iso => { const t = validTimestamp(iso); return t == null ? null : (Date.now() - t) / (365.25 * 86400000); };
  const fmtDate = iso => validTimestamp(iso) == null ? '—' : new Date(iso).toLocaleDateString('pl-PL', { year: 'numeric', month: 'long' });
  const fmtPrice = (v) => v == null ? '—' : v.toLocaleString('pl-PL') + ' zł';

  function priceValue(value) {
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (typeof value === 'string' && !/^\d+(?:\.\d{1,2})?$/.test(value.trim())) return null;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }
  function normalizeHistory(raw, now = Date.now()) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const all = {};
    for (const [id, entry] of Object.entries(raw)) {
      if (!/^\d+$/.test(id)) continue;
      const points = Array.isArray(entry) ? entry : entry?.history;
      if (!Array.isArray(points)) continue;
      const history = points.filter(p => p && priceValue(p.v) != null && (validTimestamp(p.t, now) != null || (p.api === 1 && p.t == null)))
        .map(p => ({ t: p.api === 1 && p.t == null ? null : validTimestamp(p.t, now), v: priceValue(p.v), ...(p.api === 1 ? { api: 1 } : {}) })).slice(-20);
      if (!history.length) continue;
      const lastChanged = Math.max(0, ...history.map(p => p.t || 0));
      all[id] = { history, lastVisited: Math.max(lastChanged, validTimestamp(entry.lastVisited, now) || 0) };
    }
    return all;
  }
  // Historia ceny: własne wizyty + previous_value z API, jeśli OLX je poda.
  function recordPrice(offerId, value, previous) {
    value = priceValue(value);
    if (value == null) return null;
    const now = Date.now();
    const all = normalizeHistory(lsGet(LS_PRICE, {}), now);
    let hist = all[offerId]?.history || [];
    // previous > 0: OLX podaje previous_value = null dla ofert bez zmiany ceny,
    // a Number(null) to 0 — bez tego warunku panel pokazywał „0 zł → 999 zł"
    if (!hist.length && Number.isFinite(previous) && previous > 0 && previous !== value) {
      hist.push({ t: null, v: previous, api: 1 });     // punkt odniesienia prosto z API
    }
    const last = hist[hist.length - 1];
    if (!last || last.v !== value) hist.push({ t: now, v: value });
    all[offerId] = { history: hist.slice(-20), lastVisited: now };

    const keys = Object.keys(all).filter(k => k !== String(offerId)).sort((a, b) => all[a].lastVisited - all[b].lastVisited);
    keys.slice(0, Math.max(0, keys.length + 1 - PRICE_MAX_OFFERS)).forEach(k => delete all[k]);
    lsSet(LS_PRICE, all);
    return all[offerId].history;
  }

  /* ---- pełna rozdzielczość zdjęć ---- */
  function photoURL(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && /(^|\.)olxcdn\.com$/i.test(url.hostname)
        && !url.username && !url.password && !url.port ? url.href : null;
    } catch { return null; }
  }
  function photoSizeURL(link, width, height) {
    return photoURL(link.replaceAll('{width}', String(width)).replaceAll('{height}', String(height))
      .replace(/;s=\d+x\d+/g, `;s=${width}x${height}`));
  }
  function fullResPhotos() {
    if (!isOfferPage() || route !== location.pathname || currentOfferId !== offerIdFromPage()
      || !['ready', 'partial'].includes(loadState.status)) return [];
    const originals = (offerPhotos || []).filter(p => p && typeof p.link === 'string'
      && Number.isInteger(Number(p.width)) && Number(p.width) > 0
      && Number.isInteger(Number(p.height)) && Number(p.height) > 0).map(p => ({
      full: photoSizeURL(p.link, Number(p.width), Number(p.height)),
      thumb: photoSizeURL(p.link, Math.min(160, Number(p.width)), Math.max(1, Math.round(Math.min(160, Number(p.width)) * p.height / p.width))),
      w: Number(p.width), h: Number(p.height), filename: p.filename, verified: true,
    })).filter(p => p.full && p.thumb);
    if (originals.length) return originals;
    const seen = new Set(), out = [];
    document.querySelectorAll(GALLERY_IMAGES).forEach(img => {
      if (img.closest('[data-cy="l-card"]')) return;
      // Bez metadanych API bierzemy największy adres podany przez stronę,
      // nie wymyślamy rozdzielczości, której oryginał może nie mieć.
      const candidates = [{ url: img.currentSrc || img.src || '', width: img.naturalWidth || 0 }];
      String(img.srcset || '').split(',').forEach(entry => {
        const match = entry.trim().match(/^(\S+)\s+(\d+(?:\.\d+)?)(w|x)$/);
        if (match) candidates.push({ url: match[1], width: Number(match[2]) * (match[3] === 'x' ? (img.width || 1) : 1) });
      });
      const raw = photoURL(candidates.filter(p => photoURL(p.url)).sort((a, b) => b.width - a.width)[0]?.url);
      if (!raw) return;
      const key = raw.replace(/;s=\d+x\d+/g, '');
      if (!seen.has(key)) { seen.add(key); out.push({ full: raw, thumb: photoURL(img.currentSrc || img.src) || raw, w: 0, h: 0, filename: raw.match(/\/files\/([^/]+)/)?.[1] || key, verified: false }); }
    });
    return out;
  }

  /* ---- Lightbox ---- */
  let lb, lbImg, lbViewport, lbCounter, lbDl, lbClose, strip, photos = [], idx = 0, lastFocus = null;
  let downloadController = null, savedOverflow = null;
  let photoLoaded = false, photoZoomed = false, photoFrame = null, photoDrag = null, suppressPhotoClick = false, photoResize = null;
  function fitPhoto(width, height, viewportWidth, viewportHeight) {
    const scale = Math.min(1, viewportWidth / width, viewportHeight / height);
    return { scale, width: width * scale, height: height * scale,
      x: (viewportWidth - width * scale) / 2, y: (viewportHeight - height * scale) / 2 };
  }
  function panPhoto(frame, x, y, viewportWidth, viewportHeight) {
    return { ...frame,
      x: frame.width <= viewportWidth ? (viewportWidth - frame.width) / 2 : Math.max(viewportWidth - frame.width, Math.min(0, x)),
      y: frame.height <= viewportHeight ? (viewportHeight - frame.height) / 2 : Math.max(viewportHeight - frame.height, Math.min(0, y)) };
  }
  function zoomPhoto(frame, width, height, pointX, pointY, viewportWidth, viewportHeight) {
    return panPhoto({ scale: 1, width, height }, pointX - (pointX - frame.x) / frame.scale,
      pointY - (pointY - frame.y) / frame.scale, viewportWidth, viewportHeight);
  }
  function drawPhoto() {
    if (!photoFrame) return;
    lbImg.style.width = `${photoFrame.width}px`;
    lbImg.style.height = `${photoFrame.height}px`;
    lbImg.style.transform = `translate(${photoFrame.x}px, ${photoFrame.y}px)`;
    lbImg.classList.toggle('zoom', photoZoomed);
    lbImg.setAttribute('aria-pressed', String(photoZoomed));
    const canZoom = photoLoaded && fitPhoto(lbImg.naturalWidth, lbImg.naturalHeight, lbViewport.clientWidth, lbViewport.clientHeight).scale < 1;
    lbImg.style.cursor = photoZoomed ? 'zoom-out' : canZoom ? 'zoom-in' : 'default';
    lbImg.setAttribute('aria-label', photoZoomed ? 'Zdjęcie w rozmiarze 1:1. Kliknij, aby dopasować do ekranu.'
      : canZoom ? 'Kliknij zdjęcie, aby powiększyć do rozmiaru 1:1.' : 'Zdjęcie w rozmiarze 1:1.');
    lb.querySelector('#sg-lb-hint').textContent = photoZoomed ? '1:1 · Przeciągnij, aby przesunąć. Kliknij, aby dopasować.'
      : canZoom ? 'Kliknij zdjęcie, aby powiększyć.' : 'Zdjęcie wyświetlone 1:1.';
  }
  function layoutPhoto() {
    if (!photoLoaded || !lb.classList.contains('open')) return;
    const width = lbViewport.clientWidth, height = lbViewport.clientHeight;
    if (!width || !height) return;
    photoFrame = photoZoomed && photoFrame ? panPhoto(photoFrame, photoFrame.x, photoFrame.y, width, height)
      : fitPhoto(lbImg.naturalWidth, lbImg.naturalHeight, width, height);
    drawPhoto();
  }
  function togglePhotoZoom(clientX, clientY) {
    if (!photoLoaded || !photoFrame) return;
    if (photoZoomed) { photoZoomed = false; layoutPhoto(); return; }
    if (photoFrame.scale >= 1) return;
    const bounds = lbViewport.getBoundingClientRect();
    photoFrame = zoomPhoto(photoFrame, lbImg.naturalWidth, lbImg.naturalHeight,
      Number.isFinite(clientX) ? clientX - bounds.left : bounds.width / 2,
      Number.isFinite(clientY) ? clientY - bounds.top : bounds.height / 2, bounds.width, bounds.height);
    photoZoomed = true;
    drawPhoto();
  }
  function resetPhotoDrag() {
    if (photoDrag && lbImg.hasPointerCapture?.(photoDrag.id)) lbImg.releasePointerCapture(photoDrag.id);
    photoDrag = null;
    lbImg?.classList.remove('dragging');
    if (lbImg && photoZoomed) lbImg.style.cursor = 'zoom-out';
  }
  function updatePhotoDownloadLabel() {
    lbDl.textContent = downloadController ? 'Pobieranie…' : photos[idx]?.verified ? 'Pobierz oryginał' : 'Pobierz zdjęcie';
  }
  const IMAGE_EXTENSIONS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif', 'image/gif': 'gif', 'image/bmp': 'bmp' };
  async function fetchPhoto(url, signal) {
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const blob = await response.blob();
    if (signal.aborted) throw new Error('Pobieranie anulowane');
    const extension = IMAGE_EXTENSIONS[blob.type.toLowerCase().split(';')[0]];
    if (!extension || !blob.size) throw new Error('Serwer nie zwrócił obsługiwanego pliku zdjęcia');
    return { blob, extension };
  }
  function ensureLightbox() {
    if (lb) return;
    lb = document.createElement('div');
    lb.id = 'sg-lb';
    suite.decorate(lb);
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Zdjęcia ogłoszenia w pełnej rozdzielczości');
    lb.innerHTML = `
      <div class="sg-lb-stage">
        <div class="sg-lb-viewport">
          <img id="sg-lb-img" alt="" role="button" tabindex="0" aria-pressed="false" draggable="false">
          <div class="sg-photo-message" role="status" aria-live="polite">
            <span id="sg-lb-message"></span><button id="sg-lb-retry" type="button" hidden>Wczytaj ponownie</button>
          </div>
        </div>
        <button id="sg-lb-close" type="button" aria-label="Zamknij galerię">×</button>
        <button class="sg-nav sg-prev" type="button" aria-label="Poprzednie zdjęcie">‹</button>
        <button class="sg-nav sg-next" type="button" aria-label="Następne zdjęcie">›</button>
      </div>
      <div class="sg-lb-footer">
        <span id="sg-lb-counter"></span>
        <div class="sg-photo-info"><span id="sg-lb-size"></span><span id="sg-lb-hint"></span></div>
        <button id="sg-lb-dl" type="button">Pobierz oryginał</button>
        <div class="sg-download-status" role="status" aria-live="polite"></div>
      </div>
      <div class="sg-lb-strip" id="sg-lb-strip"></div>`;
    document.body.appendChild(lb);
    lbImg = lb.querySelector('#sg-lb-img');
    lbViewport = lb.querySelector('.sg-lb-viewport');
    lbCounter = lb.querySelector('#sg-lb-counter');
    lbDl = lb.querySelector('#sg-lb-dl');
    lbClose = lb.querySelector('#sg-lb-close');
    strip = lb.querySelector('#sg-lb-strip');

    lbClose.addEventListener('click', closeLightbox);
    lb.querySelector('.sg-prev').addEventListener('click', () => show(idx - 1));
    lb.querySelector('.sg-next').addEventListener('click', () => show(idx + 1));
    lb.querySelector('#sg-lb-retry').addEventListener('click', () => {
      // WebKit zachowuje błąd przy przypisaniu tego samego src.
      lbImg.removeAttribute('src');
      show(idx);
    });
    lbImg.addEventListener('click', e => {
      if (suppressPhotoClick) { suppressPhotoClick = false; return; }
      togglePhotoZoom(e.detail ? e.clientX : undefined, e.detail ? e.clientY : undefined);
    });
    lbImg.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePhotoZoom(); }
    });
    lbImg.addEventListener('pointerdown', e => {
      suppressPhotoClick = false;
      if (!photoZoomed || !photoFrame || !e.isPrimary || e.button !== 0) return;
      lbImg.focus({ preventScroll: true });
      photoDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, frame: photoFrame, moved: false };
      lbImg.setPointerCapture?.(e.pointerId);
      // Przewijanie blokuje touch-action:none; nie anulujemy domyślnego tapnięcia.
    });
    lbImg.addEventListener('pointermove', e => {
      if (!photoDrag || photoDrag.id !== e.pointerId) return;
      const dx = e.clientX - photoDrag.x, dy = e.clientY - photoDrag.y;
      if (!photoDrag.moved && Math.hypot(dx, dy) < 4) return;
      photoDrag.moved = true;
      photoFrame = panPhoto(photoDrag.frame, photoDrag.frame.x + dx, photoDrag.frame.y + dy, lbViewport.clientWidth, lbViewport.clientHeight);
      drawPhoto(); lbImg.classList.add('dragging'); lbImg.style.cursor = 'grabbing';
      e.preventDefault();
    });
    lbImg.addEventListener('pointerup', e => {
      if (!photoDrag || photoDrag.id !== e.pointerId) return;
      const touchTap = e.pointerType === 'touch' && !photoDrag.moved;
      suppressPhotoClick = photoDrag.moved || touchTap;
      resetPhotoDrag();
      // Po dotykowym przesuwaniu przeglądarka nie zawsze emituje click.
      // Obsłuż tap tutaj, a ewentualny późniejszy click pomiń jednokrotnie.
      if (touchTap) togglePhotoZoom(e.clientX, e.clientY);
    });
    lbImg.addEventListener('pointercancel', resetPhotoDrag);
    lbViewport.addEventListener('wheel', e => {
      if (!photoZoomed || !photoFrame) return;
      const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? lbViewport.clientHeight : 1;
      photoFrame = panPhoto(photoFrame, photoFrame.x - (e.shiftKey ? e.deltaY : e.deltaX) * factor,
        photoFrame.y - (e.shiftKey ? 0 : e.deltaY) * factor, lbViewport.clientWidth, lbViewport.clientHeight);
      drawPhoto(); e.preventDefault();
    }, { passive: false });
    lbImg.addEventListener('error', () => {
      photoLoaded = false; lb.classList.remove('loading'); lb.classList.add('err');
      lb.querySelector('.sg-photo-message').hidden = false;
      lb.querySelector('#sg-lb-message').textContent = 'Nie udało się wczytać zdjęcia. Sprawdź połączenie i spróbuj ponownie.';
      lb.querySelector('#sg-lb-retry').hidden = false;
      lb.querySelector('#sg-lb-hint').textContent = '';
    });
    lbImg.addEventListener('load', () => {
      if (!lb.classList.contains('open') || !photos[idx] || lbImg.currentSrc !== photos[idx].full || !lbImg.naturalWidth) return;
      photoLoaded = true; lb.classList.remove('loading', 'err');
      lb.querySelector('.sg-photo-message').hidden = true;
      const p = photos[idx], natural = `${lbImg.naturalWidth} × ${lbImg.naturalHeight} px`;
      lb.querySelector('#sg-lb-size').textContent = natural + (p.verified ? '' : ' · zdjęcie dostępne na stronie');
      lb.querySelector('#sg-lb-size').title = p.verified ? `OLX podaje ${p.w} × ${p.h} px; wczytany plik ma ${natural}.` : 'Brak wymiarów oryginału z API. Pokazujemy największy adres zdjęcia podany przez stronę.';
      layoutPhoto();
    });
    window.addEventListener('resize', layoutPhoto);

    // atrybut download jest ignorowany dla zasobów cross-origin (zdjęcia są na
    // olxcdn.com) — pobieramy przez blob, wtedy nazwa też jest nasza
    lbDl.addEventListener('click', async () => {
      const p = photos[idx];
      if (!p || downloadController) return;
      const offerId = currentOfferId, photoNumber = idx + 1, downloadGeneration = generation;
      const controller = new AbortController();
      downloadController = controller;
      const timeout = setTimeout(() => controller.abort(), 20000);
      const status = lb.querySelector('.sg-download-status');
      status.textContent = '';
      lbDl.disabled = true;
      updatePhotoDownloadLabel();
      try {
        const { blob, extension } = await fetchPhoto(p.full, controller.signal);
        if (generation !== downloadGeneration || route !== location.pathname || controller.signal.aborted) return;
        const u = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = u; a.download = `olx-${offerId || 'foto'}-${photoNumber}.${extension}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(u), 5000);
        status.textContent = 'Plik przekazany do pobrania.';
      } catch (e) {
        warn('pobranie zdjęcia nieudane:', e);
        if (generation === downloadGeneration) status.textContent = 'Nie udało się pobrać zdjęcia. Sprawdź połączenie i ponownie użyj przycisku pobierania.';
      } finally {
        clearTimeout(timeout);
        if (downloadController === controller) downloadController = null;
        lbDl.disabled = false;
        updatePhotoDownloadLabel();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); return; }
      if (e.key !== 'Tab') return;
      // pułapka fokusa — bez niej Tab wędruje po stronie pod spodem
      const f = [...lb.querySelectorAll('button, [tabindex="0"]')].filter(el => el.offsetParent !== null && !el.disabled && !el.closest('[hidden]') && getComputedStyle(el).visibility !== 'hidden');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (!f.includes(document.activeElement)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  function buildStrip() {
    strip.innerHTML = '';
    photos.forEach((p, i) => {
      const im = document.createElement('img');
      im.src = p.thumb; im.loading = 'lazy'; im.alt = `Miniatura ${i + 1}`;
      const button = document.createElement('button');
      button.type = 'button'; button.setAttribute('aria-label', `Pokaż zdjęcie ${i + 1}`);
      button.addEventListener('click', () => show(i));
      button.appendChild(im);
      strip.appendChild(button);
    });
  }
  function openLightbox(startIndex = 0) {
    photos = fullResPhotos();
    if (!photos.length) { alert('Nie znaleziono zdjęć tego ogłoszenia.'); return; }
    ensureLightbox();
    lastFocus = document.activeElement;
    if (savedOverflow == null) savedOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';     // blokada scrolla tła
    lb.classList.add('open');
    /* Lightbox przejmuje caly ekran, wiec wspolny pasek musi zniknac: ma wyzszy z-index
       i przechwytywal klikniecia w pasek miniatur na telefonie. Decyzje podejmuje arkusz
       paska po tym atrybucie, zeby zaden modul nie znal id drugiego. */
    lb.setAttribute('data-olxs-fullscreen', '');
    buildStrip();
    show(startIndex);
    if (typeof ResizeObserver === 'function') {
      photoResize ||= new ResizeObserver(layoutPhoto);
      photoResize.observe(lbViewport);
    }
    lbClose.focus();
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('open', 'err', 'loading');
    lb.removeAttribute('data-olxs-fullscreen');
    resetPhotoDrag();
    photoResize?.disconnect();
    photoLoaded = false; photoZoomed = false; photoFrame = null;
    lbImg && lbImg.classList.remove('zoom');
    if (savedOverflow != null) { document.body.style.overflow = savedOverflow; savedOverflow = null; }
    if (lastFocus?.isConnected && lastFocus.focus) lastFocus.focus();
    lastFocus = null;
  }
  function show(i) {
    if (!photos.length) return;
    idx = (i + photos.length) % photos.length;
    const p = photos[idx];
    resetPhotoDrag();
    photoLoaded = false; photoZoomed = false; photoFrame = null; suppressPhotoClick = false;
    lb.classList.remove('err');
    lb.classList.add('loading');
    lbImg.classList.remove('zoom');
    lbImg.setAttribute('aria-pressed', 'false');
    lbImg.setAttribute('aria-label', 'Zdjęcie jest wczytywane.');
    lb.querySelector('.sg-photo-message').hidden = false;
    lb.querySelector('#sg-lb-message').textContent = 'Wczytywanie zdjęcia…';
    lb.querySelector('#sg-lb-retry').hidden = true;
    lb.querySelector('#sg-lb-size').textContent = '';
    lb.querySelector('#sg-lb-hint').textContent = '';
    lbImg.src = p.full;
    lbImg.alt = `Zdjęcie ${idx + 1} z ${photos.length}`;
    lbCounter.textContent = `${idx + 1} / ${photos.length}`;
    updatePhotoDownloadLabel();
    lb.querySelector('.sg-prev').hidden = photos.length < 2;
    lb.querySelector('.sg-next').hidden = photos.length < 2;
    [...strip.children].forEach((c, ci) => { c.classList.toggle('active', ci === idx); c.setAttribute('aria-current', String(ci === idx)); });
    strip.children[idx] && strip.children[idx].scrollIntoView({ inline: 'center', block: 'nearest' });
    const nxt = photos[(idx + 1) % photos.length];   // preload następnego
    if (nxt && nxt !== p) { const im = new Image(); im.src = nxt.full; }
  }

  // klik w natywną galerię OLX → nasz lightbox (pełna rozdzielczość)
  document.addEventListener('click', (e) => {
    if (!cfg.clickGallery || !isOfferPage()) return;
    const img = e.target.closest(GALLERY_IMAGES);
    if (!img || img.closest('[data-cy="l-card"]')) return;
    const list = fullResPhotos();
    if (!list.length) return;
    e.preventDefault(); e.stopPropagation();
    const src = img.currentSrc || img.src || '';
    let start = list.findIndex(p => p.filename && src.includes(p.filename));
    if (start < 0) start = 0;
    openLightbox(start);
  }, true);

  // sprzątanie przy wyjściu z ogłoszenia — bez tego panel i zdjęcia poprzedniej
  // oferty zostawały na ekranie po nawigacji SPA
  function teardown() {
    generation++;
    clearTimeout(retryTimer);
    activeTask?.controller.abort();
    activeTask = null;
    downloadController?.abort();
    document.getElementById('sg-panel')?.remove();
    closeLightbox();
    currentOfferId = null; currentSnapshot = null; currentPanelTask = null;
    offerPhotos = []; photos = [];
    loadState = { id: null, status: 'idle', attempts: 0 };
  }

  function syncRoute() {
    if (route !== location.pathname) { teardown(); route = location.pathname; }
  }
  function taskIsCurrent(task) {
    return generation === task.generation && location.pathname === task.path && isOfferPage()
      && !task.controller.signal.aborted && offerIdFromPage() === task.id;
  }
  function scheduleRetry(task) {
    clearTimeout(retryTimer);
    if (loadState.attempts >= MAX_ATTEMPTS) return;
    retryTimer = setTimeout(() => { if (taskIsCurrent(task)) build(true); }, 2000 * loadState.attempts);
  }
  function manualRetry() {
    loadState.attempts = 0;
    clearTimeout(retryTimer);
    build(true);
  }
  function renderError() {
    document.getElementById('sg-panel')?.remove();
    const panel = document.createElement('div');
    panel.id = 'sg-panel';
    suite.decorate(panel);
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Sprzedawca pod lupą');
    panel.innerHTML = '<div class="sg-body sg-error-body"><div class="sg-section-head"><h3>Sprzedawca pod lupą</h3></div><div class="sg-status amber"><span>Brak danych<small>Nie udało się potwierdzić danych tego ogłoszenia. Spróbuj ponownie.</small></span></div><div class="sg-actions"><button id="sg-retry" type="button" class="full">Spróbuj ponownie</button></div></div>';
    panel.querySelector('#sg-retry').addEventListener('click', manualRetry);
    document.body.appendChild(panel);
  }

  /* ============================================================
   *  Budowa panelu
   * ============================================================ */
  async function build(retry = false) {
    syncRoute();
    syncDock();
    if (!isOfferPage()) { if (currentOfferId || activeTask || document.getElementById('sg-panel')) teardown(); return; }
    const offerId = offerIdFromPage();
    if (!offerId) { if (currentOfferId || activeTask) teardown(); return; }
    if (activeTask?.id === offerId) return;
    if (loadState.id !== offerId) {
      teardown();
      loadState.id = offerId;
    }
    if (!retry && loadState.status === 'ready' && document.getElementById('sg-panel')) return;
    if (!retry && (loadState.status === 'error' || loadState.status === 'partial')) return;
    const task = { id: offerId, path: route, generation, controller: new AbortController() };
    activeTask = task;
    loadState.status = 'loading';
    loadState.attempts++;
    try {
      const json = await requestJSON(suite.offerQueryPath(offerId), task.controller.signal);
      if (!taskIsCurrent(task)) return;
      /* Wyszukiwarka oddaje TABLICĘ; tożsamość potwierdza `pickOffer` po `id`, a zaraz niżej
         jeszcze `offerMatchesRoute` względem bieżącego adresu. */
      const offer = suite.pickOffer(json, offerId);
      if (!offer) throw new Error('OLX nie zwrócił tego ogłoszenia — mogło zostać zakończone lub usunięte');
      if (!offerMatchesRoute(offer, task.path, offerId)) throw new Error('Dane API nie odpowiadają bieżącemu adresowi');
      if (!offer.user || !Number.isSafeInteger(Number(offer.user.id)) || Number(offer.user.id) <= 0) throw new Error('API nie zwróciło sprzedawcy');
      let activeCount = null, countFailed = false;
      try {
        const counts = await requestJSON(`/api/v1/offers/?user_id=${Number(offer.user.id)}&limit=1`, task.controller.signal);
        if (!taskIsCurrent(task)) return;
        const count = counts.metadata?.total_elements;
        if (!Number.isSafeInteger(count) || count < 0) throw new Error('Nieprawidłowy licznik ofert');
        activeCount = count;
      } catch (e) {
        if (!taskIsCurrent(task)) return;
        warn('licznik ogłoszeń sprzedawcy nieosiągalny:', e);
        countFailed = true;
      }
      if (!taskIsCurrent(task)) return;
      currentOfferId = offerId;
      offerPhotos = Array.isArray(offer.photos) ? offer.photos : [];
      loadState.status = countFailed ? 'partial' : 'ready';
      const snapshotSaved = publishCurrentOffer(task, offer);
      currentPanelTask = task;
      renderPanel(offerId, offer, activeCount, task, countFailed);
      if (!snapshotSaved) {
        const status = document.querySelector('#sg-panel .sg-sync-status');
        if (status) status.textContent = 'Nie zapisano migawki oferty. Otwórz ogłoszenie ponownie i sprawdź dostępne miejsce na dane przeglądarki. Notatki nadal możesz otworzyć.';
      }
      if (countFailed) scheduleRetry(task);
    } catch (e) {
      if (!taskIsCurrent(task)) return;
      warn('API oferty nieosiągalne:', e);
      currentOfferId = null; currentSnapshot = null; currentPanelTask = null; offerPhotos = []; photos = [];
      closeLightbox();
      loadState.status = 'error';
      renderError();
      scheduleRetry(task);
    } finally {
      if (activeTask === task) {
        activeTask = null;
        if (!taskIsCurrent(task)) debBuild();
      }
    }
  }

  function publishCurrentOffer(task, offer) {
    if (!taskIsCurrent(task) || !offerMatchesRoute(offer, task.path, task.id)) return false;
    currentSnapshot = null;
    const snapshot = suite.normalizeOffer(offer);
    if (!snapshot || suite.id(snapshot.id) !== String(task.id)
      || suite.id(snapshot.sellerId) !== suite.id(offer.user?.id)) return false;
    currentSnapshot = snapshot;
    return suite.putOffer(snapshot);
  }

  function noteTarget(kind, panel = document.getElementById('sg-panel')) {
    if (!panel || !currentPanelTask || !taskIsCurrent(currentPanelTask)
      || String(currentOfferId) !== panel.dataset.offerId) return null;
    if (kind === 'offer') return { id: panel.dataset.offerId, label: panel.dataset.offerLabel };
    if (kind === 'seller') return { id: panel.dataset.sellerId, label: panel.dataset.sellerLabel };
    return null;
  }
  function editCurrentNote(kind) {
    const target = noteTarget(kind);
    if (target) suite.noteEditor(kind, target.id, target.label);
    else { syncRoute(); debBuild(); }
  }
  function notePreview(note) {
    const text = String(note?.text || '').trim().replace(/\s+/g, ' ');
    return { text: text.length > 120 ? text.slice(0, 117) + '…' : text,
      tags: (Array.isArray(note?.tags) ? note.tags : []).slice(0, 4).map(String) };
  }
  function syncNotePreviews(key) {
    const panel = document.getElementById('sg-panel');
    for (const kind of ['offer', 'seller']) {
      const target = noteTarget(kind, panel);
      if (!target || (key && key !== `olxpt:v2:note:${kind}:${target.id}`)) continue;
      const item = panel.querySelector(`[data-note-kind="${kind}"]`);
      if (!item) continue;
      const note = notePreview(suite.note(kind, target.id));
      const text = item.querySelector('.sg-note-preview');
      if (text.textContent !== note.text) text.textContent = note.text;
      const tags = item.querySelector('.sg-note-tags');
      const signature = JSON.stringify(note.tags);
      if (tags.dataset.signature !== signature) {
        tags.replaceChildren(...note.tags.map(tag => { const chip = document.createElement('span'); chip.textContent = tag; return chip; }));
        tags.dataset.signature = signature;
      }
    }
  }
  function ensureNotebook() {
    if (document.getElementById('sg-notebook')) return;
    const button = document.createElement('button');
    button.id = 'sg-notebook'; button.type = 'button'; button.textContent = 'Mój notes';
    /* Zakładka „Notes” wspólnego paska robi to samo, więc przy widocznym pasku ten pływający
       przycisk jest zbędny — i na telefonie nachodził na pasek. Decyzję o ukryciu podejmuje
       arkusz paska, dlatego atrybut zostaje tu na stałe. */
    button.setAttribute('data-olxs-dock-replaced', '');
    if (suite.icon) button.insertAdjacentHTML('afterbegin', suite.icon('note'));
    button.setAttribute('aria-label', 'Otwórz prywatne notatki i tagi ofert oraz sprzedawców');
    suite.decorate(button);
    button.addEventListener('click', () => suite.openNotebook());
    document.body.appendChild(button);
  }

  function renderPanel(offerId, offer, activeCount, task, countFailed) {
      const user = { ...offer.user, id: Number(offer.user.id) };
      const age = yearsSince(user.created);
      const type = user.seller_type || (offer.business ? 'business' : 'private');
      const map = Number.isFinite(offer.map?.lat) && Number.isFinite(offer.map?.lon) ? offer.map : null;
      const priceParam = (Array.isArray(offer.params) ? offer.params : []).find(p => p.key === 'price');
      const price = priceValue(priceParam?.value?.value);
      const prevPrice = priceValue(priceParam?.value?.previous_value);
      let profileBase = null;
      const profileHref = document.querySelector('[data-testid="user-profile-link"]')?.getAttribute('href');
      if (profileHref) {
        try {
          const url = new URL(profileHref, location.origin);
          if (url.origin === location.origin) profileBase = url.pathname;
        } catch (e) { warn('nieprawidłowy adres profilu:', e); }
      }
      const ratingsHref = profileBase ? profileBase + '?tab=ratings' : null;
      const hist = recordPrice(offerId, price, prevPrice);

      const st = trust({ age, activeCount, type, apiOk: !!offer });
      const rating = readRating();
      const lastSeen = user.last_seen ? shortDate(user.last_seen) : '—';
      const accCreated = user.created ? fmtDate(user.created) : '—';
      const ageChip = age != null ? `<span class="sg-chip ${ageCls(age)}">${ageLabel(age)}</span>` : '';
      const typeLabel = type === 'business' ? 'Firma' : 'Osoba prywatna';

      document.getElementById('sg-panel')?.remove();
      const panel = document.createElement('div');
      panel.id = 'sg-panel';
      suite.decorate(panel);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', 'Sprzedawca pod lupą');
      if (cfg.collapsed) panel.classList.add('collapsed');
      panel.innerHTML = `
        <button class="sg-head" type="button" aria-controls="sg-panel-body" aria-expanded="${cfg.collapsed ? 'false' : 'true'}">
          <span class="sg-app-icon" aria-hidden="true">${suite.icon?.('seller') || ''}</span>
          <span class="sg-title">Sprzedawca pod lupą<small>Informacje o sprzedawcy</small></span>
          <span class="sg-caret" aria-hidden="true">${suite.icon?.('arrow') || ''}</span>
        </button>
        <div class="sg-body" id="sg-panel-body">
          <div class="sg-status ${st.cls}"><span class="sg-dot"></span><span>${esc(st.label)}<small>${esc(subLine(st, rating))}</small></span></div>
          <section class="sg-overview" aria-label="Dane konta sprzedawcy">
            <div class="sg-section-head"><h3>Profil sprzedawcy</h3>${user.name ? `<small>${esc(user.name)}</small>` : ''}</div>
            <dl class="sg-facts">
              <div class="sg-fact"><dt class="k">Konto od</dt><dd class="v">${esc(accCreated)}${ageChip}</dd></div>
              <div class="sg-fact"><dt class="k">Typ konta</dt><dd class="v">${typeLabel}</dd></div>
              <div class="sg-fact"><dt class="k">Aktywne ogłoszenia</dt><dd class="v sg-total">${activeCount ?? '—'}</dd></div>
              <div class="sg-fact"><dt class="k">Ostatnio online</dt><dd class="v">${esc(lastSeen)}</dd></div>
            </dl>
            ${priceHistHtml(hist)}
          </section>
          <button id="sg-gallery" class="sg-media-action primary" type="button">${suite.icon?.('photo') || ''}<span class="sg-media-copy"><strong>Otwórz zdjęcia</strong><small>Powiększ i pobierz oryginał</small></span><span class="sg-media-arrow" aria-hidden="true">${suite.icon?.('arrow') || ''}</span></button>
          <section class="sg-private" aria-label="Twoje prywatne notatki">
            <div class="sg-section-head"><h3>Twoje notatki</h3><small>Prywatne</small></div>
            <div class="sg-note-item" data-note-kind="offer">
              <div class="sg-note-top"><span class="sg-note-kind">Oferta</span><button class="sg-note-edit" id="sg-note-offer" type="button">Notatka do oferty ${suite.icon?.('arrow') || ''}</button></div>
              <div class="sg-note-preview"></div><div class="sg-note-tags"></div>
            </div>
            <div class="sg-note-item" data-note-kind="seller">
              <div class="sg-note-top"><span class="sg-note-kind">Sprzedawca</span><button class="sg-note-edit" id="sg-note-seller" type="button">Notatka do sprzedawcy ${suite.icon?.('arrow') || ''}</button></div>
              <div class="sg-note-preview"></div><div class="sg-note-tags"></div>
            </div>
            <div class="sg-note">Notatka o sprzedawcy pojawia się też przy jego innych ofertach. Tylko w tej przeglądarce.</div>
          </section>
          <section class="sg-tools" aria-label="Narzędzia pomocnicze">
            <div class="sg-section-head"><h3>Sprawdź samodzielnie</h3></div>
            <div class="sg-actions">
              ${countFailed ? '<button id="sg-retry" class="full" type="button">Ponów pobieranie liczby ogłoszeń</button>' : ''}
              <button id="sg-lens" class="full" type="button">Szukaj zdjęcia w Google ${suite.icon?.('external') || ''}</button>
              <button id="sg-phone" type="button">Sprawdź telefon</button>
              ${map ? `<a href="https://www.google.com/maps?q=${encodeURIComponent(map.lat + ',' + map.lon)}" target="_blank" rel="noopener">Mapa GPS ${suite.icon?.('external') || ''}</a>` : '<button disabled type="button">Brak danych GPS</button>'}
              ${ratingsHref ? `<a href="${esc(ratingsHref)}" target="_blank" rel="noopener">Opinie OLX ${suite.icon?.('external') || ''}</a>` : ''}
              ${profileBase ? `<a href="${esc(profileBase)}" target="_blank" rel="noopener">Ogłoszenia (${activeCount ?? '?'}) ${suite.icon?.('external') || ''}</a>` : ''}
              ${user.id ? '<button id="sg-block" class="full danger" type="button">Zablokuj sprzedawcę</button>' : ''}
            </div>
          </section>
          <div class="sg-sync-status" role="status" aria-live="polite"></div>
          <details class="sg-preferences"><summary>Wygląd i zdjęcia</summary><div class="sg-preferences-content">
            <label class="sg-gallery-choice"><input type="checkbox" id="sg-gallery-choice" ${cfg.clickGallery ? 'checked' : ''}>Otwieraj pełne zdjęcia po kliknięciu galerii OLX</label>
            <div id="sg-theme"></div>
          </div></details>
        </div>
      `;
      document.body.appendChild(panel);
      panel.dataset.sellerId = String(user.id);
      panel.dataset.offerId = String(offerId);
      panel.dataset.offerLabel = currentSnapshot?.title || offer.title || `Oferta ${offerId}`;
      panel.dataset.sellerLabel = user.name ? String(user.name) : `Sprzedawca ${user.id}`;
      panel.querySelector('#sg-theme').appendChild(suite.themeControl());
      panel.querySelector('#sg-retry')?.addEventListener('click', manualRetry);
      panel.querySelector('#sg-note-offer').addEventListener('click', () => editCurrentNote('offer'));
      panel.querySelector('#sg-note-seller').addEventListener('click', () => editCurrentNote('seller'));
      panel.querySelector('#sg-gallery').addEventListener('click', () => { if (taskIsCurrent(task)) openLightbox(); });
      panel.querySelector('#sg-gallery-choice').addEventListener('change', e => {
        cfg.clickGallery = e.target.checked;
        if (!saveCfg()) panel.querySelector('.sg-sync-status').textContent = 'Nie zapisano ustawienia galerii. Sprawdź miejsce na dane przeglądarki.';
      });
      syncNotePreviews();

      const head = panel.querySelector('.sg-head');
      head.addEventListener('click', () => {
        const col = panel.classList.toggle('collapsed');
        head.setAttribute('aria-expanded', String(!col));
        cfg.collapsed = col; saveCfg();
      });
      panel.addEventListener('keydown', e => {
        if (e.key !== 'Escape' || panel.classList.contains('collapsed')) return;
        e.preventDefault(); panel.classList.add('collapsed'); head.setAttribute('aria-expanded', 'false');
        cfg.collapsed = true; saveCfg(); head.focus();
      });

      panel.querySelector('#sg-lens').addEventListener('click', () => {
        const list = fullResPhotos();
        if (list[0]) window.open('https://lens.google.com/uploadbyurl?url=' + encodeURIComponent(list[0].full), '_blank', 'noopener');
        else alert('Nie znaleziono zdjęcia do wyszukania.');
      });
      panel.querySelector('#sg-phone').addEventListener('click', async (e) => {
        if (!taskIsCurrent(task)) return;
        const b = e.currentTarget; b.textContent = 'Odczytuję telefon…';
        const phone = await revealPhone(task);
        if (!taskIsCurrent(task)) return;
        b.textContent = 'Telefon w Google';
        if (!phone) { alert('Nie udało się odczytać numeru (może wymagać zalogowania). Kliknij „Pokaż" przy telefonie i spróbuj ponownie.'); return; }
        window.open('https://www.google.com/search?q=' + encodeURIComponent('"' + phone.replace(/\s/g, '') + '" oszust OR scam OR opinie'), '_blank', 'noopener');
      });
      // blokada: czytaj-modyfikuj-zapisz i przełącznik zamiast disabled,
      // żeby dało się cofnąć pomyłkę bez czyszczenia całej listy
      const blockBtn = panel.querySelector('#sg-block');
      blockBtn?.addEventListener('click', () => {
        if (!taskIsCurrent(task)) { syncRoute(); debBuild(); return; }
        const set = blockedSellerIds();
        const on = !set.has(user.id);
        if (on) set.add(user.id); else set.delete(user.id);
        if (lsSet(LS_SELLERS, [...set])) {
          window.dispatchEvent(new CustomEvent('olxpt:storage', { detail: { key: LS_SELLERS } }));
          syncBlockedButton();
        } else blockBtn.textContent = 'Nie zapisano blokady — spróbuj ponownie';
      });
      syncBlockedButton();

      // Widget ocen OLX może doładować się później.
      [700, 1800, 3200].forEach(ms => setTimeout(() => {
        if (!taskIsCurrent(task) || !panel.isConnected) return;
        const r = readRating();
        const sub = panel.querySelector('.sg-status small');
        const text = r ? subLine(st, r) : null;
        if (text && sub && sub.textContent !== text) sub.textContent = text;
      }, ms));
  }

  function blockedSellerIds() {
    const saved = lsGet(LS_SELLERS, []);
    return new Set((Array.isArray(saved) ? saved : []).map(Number).filter(n => Number.isSafeInteger(n) && n > 0));
  }
  function syncBlockedButton() {
    const panel = document.getElementById('sg-panel');
    const button = panel?.querySelector('#sg-block');
    if (!button) return;
    const on = blockedSellerIds().has(Number(panel.dataset.sellerId));
    const label = on ? 'Odblokuj sprzedawcę' : 'Zablokuj sprzedawcę';
    if (button.textContent !== label) button.textContent = label;
    button.setAttribute('aria-pressed', String(on));
  }

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Progi wieku w jednym miejscu i zgodne z progami trust(): czerwony wyłącznie
     dla twardej flagi (konto < ~29 dni), bursztynowy do roku, zielony powyżej.
     Wcześniej chip i status używały różnych granic, więc konto 2-miesięczne
     dostawało bursztynowy status i czerwony chip obok siebie. */
  const AGE_TIERS = [{ min: 1, cls: 'green' }, { min: 0.08, cls: 'amber' }, { min: 0, cls: 'red' }];
  const validAge = a => Number.isFinite(a) && a >= 0;
  const ageCls = a => validAge(a) ? (AGE_TIERS.find(t => a >= t.min) || AGE_TIERS[2]).cls : 'amber';

  const MANY_OFFERS = 120;   // było 60 — trafiało w zwykłych handlarzy i kolekcjonerów

  /* Skrypt nie ma danych, by POŚWIADCZAĆ wiarygodność — najwyżej stwierdzić brak
     sygnałów ryzyka. Duży wolumen ogłoszeń to sygnał bursztynowy, nie czerwony. */
  function trust({ age, activeCount, type, apiOk }) {
    if (!apiOk) return { cls: 'amber', label: 'Brak danych', flags: ['API OLX nie odpowiedziało'] };
    const hard = [], soft = [];
    if (validAge(age) && ageCls(age) === 'red') hard.push('konto założone niedawno');
    if (activeCount != null && activeCount > MANY_OFFERS && type !== 'business') soft.push('duży wolumen ogłoszeń');
    if (validAge(age) && ageCls(age) === 'amber') soft.push('krótka historia konta');
    if (!validAge(age)) soft.push('nieznany wiek konta');
    if (activeCount == null) soft.push('nieznana liczba ogłoszeń');

    if (hard.length) return { cls: 'red', label: 'Zachowaj ostrożność', flags: hard.concat(soft) };
    if (soft.length) return { cls: 'amber', label: 'Sprawdź dokładniej', flags: soft };
    return { cls: 'green', label: 'Brak sygnałów ryzyka', flags: [`konto ${ageLabel(age)}`] };
  }
  // ocena NIE zastępuje powodu alertu — wcześniej nadpisywała go bezwarunkowo,
  // więc czerwony status pokazywał się bez żadnego uzasadnienia
  function subLine(st, rating) {
    const parts = [st.flags.join(' · ')];
    if (rating) parts.push(rating.has ? rating.text : 'brak ocen');
    return parts.filter(Boolean).join(' — ');
  }
  function ageLabel(age) {
    if (!validAge(age)) return 'wiek nieznany';
    if (age >= 1) return age.toFixed(1).replace('.', ',') + ' r.';
    return Math.max(1, Math.round(age * 12)) + ' mies.';
  }
  function shortDate(iso) {
    if (validTimestamp(iso) == null) return '—';
    const d = new Date(iso), days = Math.round((Date.now() - d.getTime()) / 86400000);
    if (days <= 0) return 'dzisiaj';
    if (days === 1) return 'wczoraj';
    return d.toLocaleDateString('pl-PL');
  }
  /* Odczyt oceny z natywnego DOM (OLX nie daje jej w API). Zakres OGRANICZONY do
     kontenerów sprzedawcy — fallback na document.body potrafił złapać ocenę z
     karuzeli „podobnych ogłoszeń" albo liczbę z opisu i przypisać ją tej ofercie.
     Brak danych ma dawać brak oceny, nie zmyśloną. */
  function readRating() {
    const scopes = [
      document.querySelector('[data-testid="seller_card"]'),
      document.querySelector('[data-testid="ad-contact-bar"]'),
      document.querySelector('[data-testid="user-profile-link"]')?.closest('[data-testid]'),
    ].filter(Boolean);
    for (const scope of scopes) {
      const txt = (scope.textContent || '').replace(/\s+/g, ' ');
      const val = txt.match(/(\d[.,]\d)\s*\/\s*5/);                          // „4,8 / 5"
      const cnt = txt.match(/(\d+)\s*(?:oceny|ocen|opinii|opinie|opinię)/i); // „232 oceny"
      if (val) return { has: true, text: '★ ' + val[1].replace('.', ',') + ' / 5' + (cnt ? ` (${cnt[1]})` : '') };
      if (/nie ma jeszcze ocen/i.test(txt)) return { has: false, text: 'brak ocen' };
      if (cnt) return { has: true, text: `${cnt[1]} ocen` };
    }
    return null;
  }
  function priceHistHtml(hist) {
    if (!hist || !hist.length) return '';
    if (hist.length < 2) {
      return `<div class="sg-hist"><span>Zapamiętano cenę <b>${fmtPrice(hist[0].v)}</b> — zmiany pokażą się przy kolejnej wizycie.</span></div>`;
    }
    const first = hist[0].v, last = hist[hist.length - 1].v, diff = last - first;
    if (diff === 0) return `<div class="sg-hist"><span>Cena bez zmian od <b>${fmtPrice(first)}</b>.</span></div>`;
    const cls = diff > 0 ? 'red' : 'green', arrow = diff > 0 ? '▲' : '▼';
    const src = hist[0].api ? ' (poprzednia cena z API OLX)' : '';
    return `<div class="sg-hist"><span class="sg-chip ${cls}">${arrow} ${Math.abs(diff).toLocaleString('pl-PL')} zł</span>
      <span>Śledzona cena: ${fmtPrice(first)} → <b>${fmtPrice(last)}</b>${src}</span></div>`;
  }

  async function revealPhone(task) {
    const ex = document.querySelector('[data-testid="ad-contact-phone"] a, [data-testid="phones-container"] a[href^="tel"]');
    if (ex) return ex.textContent.trim();
    // klika natywny przycisk OLX — jedyna droga, OLX nie wystawia numeru w API
    const btn = document.querySelector('[data-testid="show-phone"]');
    if (btn) {
      btn.click();
      await new Promise(r => setTimeout(r, 700));
      if (!taskIsCurrent(task)) return null;
      const p = document.querySelector('[data-testid="ad-contact-phone"], [data-testid="phones-container"]');
      if (p && !/pokaż|xxx/i.test(p.textContent)) return p.textContent.trim();
    }
    return null;
  }

  const debounce = (fn, ms) => { let t; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; };
  const debBuild = debounce(build, 500);
  function isOurUI(node) {
    const element = node?.nodeType === 1 ? node : node?.parentElement;
    return !!element?.closest(UI_SELECTOR);
  }
  function relevantMutation(record) {
    if (isOurUI(record.target)) return false;
    if (record.type === 'characterData') return true;
    return [...record.addedNodes, ...record.removedNodes].some(node => !isOurUI(node));
  }
  new MutationObserver(records => {
    if (!records.some(relevantMutation)) return;
    syncRoute();
    debBuild();
  }).observe(document.body || document.documentElement, { childList: true, characterData: true, subtree: true });
  window.addEventListener('storage', e => { if (e.key === LS_SELLERS || e.key == null) syncBlockedButton(); });
  window.addEventListener('olxpt:storage', e => { if (e.detail?.key === LS_SELLERS) syncBlockedButton(); });
  suite.listen(key => key == null || key.startsWith('olxpt:v2:note:'), syncNotePreviews);

  syncDock();

  (function hookHistory() {
    ['pushState', 'replaceState'].forEach(type => {
      const o = history[type];
      history[type] = function () { const r = o.apply(this, arguments); syncRoute(); debBuild(); return r; };
    });
    window.addEventListener('popstate', () => { syncRoute(); debBuild(); });
  })();

  // W izolacji rozszerzenia aplikacja może korzystać z innego obiektu history.
  // Sprawdzamy sam pathname, bez skanowania DOM i odpytywania API w bezczynności.
  setInterval(() => { if (route !== location.pathname) { syncRoute(); debBuild(); } }, 600);

  ensureNotebook();
  build();
})();
