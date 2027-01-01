// ==UserScript==
// @name         OLX Asystent
// @name:pl      OLX Asystent
// @name:en      OLX Assistant
// @homepageURL  https://greasyfork.org/pl/scripts/585173
// @namespace    https://www.olx.pl/
// @version      1.3.4
// @description  Zapisane wyszukiwania, nowe od wizyty, możliwe ponowne wystawienia i filtry wyników. Wspólny notes, polski interfejs oraz opcjonalny tryb ciemny całego OLX.
// @description:pl Zapisane wyszukiwania, nowe od wizyty, możliwe ponowne wystawienia i filtry wyników. Wspólny notes, polski interfejs oraz opcjonalny tryb ciemny całego OLX.
// @description:en Saved searches, new listings since your last visit, possible relistings, filters and listing age on OLX.pl. Shared private notes and optional dark mode. Polish interface.
// @author       Oskar
// @license      MIT
// @match        https://www.olx.pl/*
// @icon         data:image/x-icon;base64,AAABAAEAQEAAAAEAIAB5BwAAFgAAAIlQTkcNChoKAAAADUlIRFIAAABAAAAAQAgGAAAAqmlx3gAAB0BJREFUeJztW2lwFEUU3mySTUIuyEEgXJudWYLyg0ihEAQUgRiCHCGgBUShQKQwHClAuYpI+UMMN0KEKtASSrBQ7lPAIIUGKbkiBAjZ2eXc2VLxAC2tEqF9PbMbJjs7PTObycygdtX3Z3f6+L5+/d7rnh6L5f/S9CXb57bSLENRXlceYAJgDmARYDlgJWAxYAGgBFBIs64cJ8vEGT3usAv9gycCSGQBmYmArYCfAUgl7gG+AswF5Dp9jM1oXrIFZjnZP8N7AT+GQVoKfwBOARbSXibbaJ6iAsQTYHAzAbWABxoSD4XbgA+xhRnN20J7XTa/mTM6EA/GHcD7IH5LQ8hTLOOEARwB3NeZeDC8FOsaCk7TqgtxJ+uxQqfj/TNgJHEh8CRsAv+Q3KTkKZ87HjoqN8GsSwGiBtOpScg7WXcUdLDDBCTlcA18U2dNycN6bwENHzIBOaXwwZh7akPe546l+GTGaFJqcQNEaNxyoFl3JDS0wQRkwsVVECEj/NlnXeMo/eO71tgFIqhPo6HS41D5NxMQ0AKl6sh7GbzuD5tg4FoBNmNMjgoBXJMo88b6cHGY9rkjZclDbt2cwh7U+AFrDby9Hqxk9mfrPbjMz/eg1rs/E6FdVaXWfX0DExwrTZ5l0uGhOl0FuFmHop8vQJYu3URInDVT6/7+AhSRZv9VSu+wp68AGNtJAqjy/PaaUyh19UqUUFKCYopGouiCwcg2ZBiKGzsOJS+YjzIP7DKjAPh4TpwhgvlnUwrP7uyXz6GkuXNQRLceIQcuhK2wCGXu32kmATDEeQHFn8jKVm69dzuy5vaWJS4i88Ys5Lh22SwCVIUSQHarm/HJJhTRtbtq8gE0Gz8BRLhkBgEeQDRIrSdP+zzRlEza26byAJh8btjkhaQc1y+rFiBj80eo+dsL65G6ahnKYi40GGP6hnUNnklZWt6wr4bIE85+R/KaP4tiho9oNHkMbEEZWz9WLUDCtGkN/895EiWUlqIs13nu/9QVS0XWGdm3P8pyX5DiNV0owECSAOnr12pCPoDY0cXI4a5pnAB+EeJfL0EpS95Flq5Pif6XEWCNUIDXpMg7rl5EsWOKZUlZe/ZB0YOGoKh+ecjyhHgwwQOvjwyNEUDQXqjfZQSoFAowT0qAdiePkcMdNsUpU1CH898i6lYdJ1jGlo0osndfogh4jaoRIGn2m6otLbrgBW48EtxcQgHKpQRotW0LsROc9Dg8NSEjBqlezMiXVAlgv3AKxRW/rJh81ICBqO2xQ6RIcFcowArJ9Q+eldRRWsWq0B3cvIKsTz9DGGA+eOhaVWHQfvE0+I8x8uTzBqI2R/bLhcJ7ygSQcYBYIKm6kX0HSA+yfz6fGKnJA2CJJc2fJysAdrJZtdWqBJBcAnKmnFA6nZvt4HptKg8S69mGFnKEFAsAfTRfWCbp8EItTXvtOZIAdxQ5QbyOiJ1C7E1bV8GT8ddpf6aKI0gaYD05hQK0KH9HMfl6EV4Zyy+z0NwYoQATpQTAiYZt2HDZzvAuMHHGDC7dtXbvJft8q083axcGJSATBr8QClBAWi8tyhep7pyE6PxBXHaphQDY28eOCu0YZQSoEArgJAnQ4dwJFPWctENTi7S1qwVrO3wBbEMKUfvTX3P5fvykSWoFmPZwM8S68WboV5IIeDMim+EpXJdZV6pVC5CybDFXN4D4yZNRuxNHHy5V5jz3vPAZfFBDSIT6B2+HdxHDBji55LIFjSIfBUQ7VJ9s2K7iKFDHRxshQoxR9hke92E7nB4swGSiAADHjdqQuy4lwJlf+7MnxO0acx5w3BJc4MfHAL8oaaD1nm0oprBIUVjC2WDyW2WQLkuYojECzBAJkP29OwL+OKi0Eex48Nk9dk74MDSy17PI2qMXsub24Rxm7KjRKGX5EmSvOU1uS38BfqK9rtBX7Sh+W6z6lRg+5sLeuO3xI+CYvkT2S2eV19dfgJ0hyfMCMKnwgKeJzM4MAvwNeFFSAL8VzNJVAPDcLTd+ALnBGhEy9+3Qur8q2sfEEAWA8JBI/TtfjuLZzyeSF1gBfkfwqN8MCcZRmFz51+OcFXi5zPBRuhUmhzu02vuDFOvqTIV3zd1swJY81ellIlQJ4F8KeJv8qN8U2UeR7gSQCpgNvh1aYQIS4eIKIPxrcpwI/LcA20xARi1wJOvSKPKB4r8qu9sEpJTiFviw7pqQDxSwhCRoeDtl/vCIP97opin5hyJ4YqDx90xAUgrVsNFxNgl5YYGOigF3TUBYiPVgpc2anHygQGcO6PSkCZbEbdjEjdCNuLB09DFWcDajKWP2Dn8CluOLnYaQFxba546j+Jcrbh2I45ssGyEy0UbzFhWnj/usBlsE/nDydw1J42z0DKAMZjzNaJ6yBfbceDOFr91N5GbL6/qO4m9pKiWM/cp1wB6K/3S2J826Eo3mFXaBweMcAr98CXw8PVUC+GR6GCAHwlnLTj6PPt8C/pfLP0jaXmwtxpgUAAAAAElFTkSuQmCC
// @run-at       document-start
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @noframes
// @downloadURL https://openuserjs.org/install/premiumsmart/OLX_Asystent.user.js
// @updateURL https://openuserjs.org/meta/premiumsmart/OLX_Asystent.meta.js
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

  const suite = createOlxSuite({ id: 'assistant', name: 'OLX Asystent' });

  /* Oznaczenia kart robimy przez KLASY + data-* na węźle karty + CSS (przeżywają
     re-render React). Interakcje przez delegację zdarzeń. Pływające UI dopięte do body. */

  const DEFAULTS = {
    removeAds: true,
    promotedMode: 'dim',      // 'off' | 'dim' | 'hide'
    refreshedMode: 'flag',    // 'off' | 'flag' | 'dim' | 'hide'  — ogłoszenia „Odświeżono" (bumpowane)
    keywordBlock: false,
    sellerBlock: true,
    markSeen: true,
    showAge: true,
    apiAge: true,             // pobierz prawdziwą datę utworzenia z API — data odświeżenia jej nie zastępuje
    newTab: false,
  };

  const LS = {
    keywords: 'olxpt:keywords',
    sellers: 'olxpt:blockedSellers',
    seen: 'olxpt:seen',
    info: 'olxpt:offerInfo',   // {offerId: {s: sellerId, c: createdISO}}
  };

  const savedCfg = GM_getValue('config', {});
  const cfg = { ...DEFAULTS };
  if (savedCfg && typeof savedCfg === 'object' && !Array.isArray(savedCfg)) {
    for (const [key, value] of Object.entries(DEFAULTS)) {
      if (typeof value === 'boolean' && typeof savedCfg[key] === 'boolean') cfg[key] = savedCfg[key];
    }
    if (['off', 'dim', 'hide'].includes(savedCfg.promotedMode)) cfg.promotedMode = savedCfg.promotedMode;
    if (['off', 'flag', 'dim', 'hide'].includes(savedCfg.refreshedMode)) cfg.refreshedMode = savedCfg.refreshedMode;
  }
  let globalConfig = { ...cfg };
  let effectiveProfile = null;
  /* Zwraca `{ ok }` albo `{ ok:false, powod }`. ⛔ Nie samo true/false: wołający nie ma
     wtedy skąd wziąć przyczyny i musi ją zgadywać, a zgaduje źle — porażka `GM_setValue`
     nie jest ani brakiem miejsca w localStorage, ani zmianą profilu w innej karcie. */
  function saveCfg() {
    if (effectiveProfile) {
      const next = { ...effectiveProfile, config: { ...cfg }, updatedAt: Date.now() };
      if (!persistProfile(next, effectiveProfile)) return { ok: false, powod: suite.storageAdvice() ? 'miejsce' : 'konflikt' };
      effectiveProfile = normalizeProfile(next);
      return { ok: true };
    }
    try { GM_setValue('config', cfg); globalConfig = { ...cfg }; return { ok: true }; }
    catch (error) { warn('Nie zapisano ustawień:', error); return { ok: false, powod: 'zapis' }; }
  }

  const TAG = '[OLX Asystent]';
  const warn = (...a) => console.warn(TAG, ...a);

  const lsGet = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; } catch (e) { warn('odczyt localStorage nieudany:', k, e); return fb; } };
  const lsSet = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      queueMicrotask(() => window.dispatchEvent(new CustomEvent('olxpt:storage', { detail: { key: k } })));
      return true;
    }
    catch (e) {
      warn('zapis localStorage nieudany (limit?):', k, e);
      if (k !== LS.info) {
        try {
          localStorage.removeItem(LS.info); infoCache = {};
          localStorage.setItem(k, JSON.stringify(v));
          queueMicrotask(() => window.dispatchEvent(new CustomEvent('olxpt:storage', { detail: { key: k } })));
          warn('zwolniono cache ofert, zapis powtórzony'); return true;
        } catch (retryError) { warn('ponowny zapis localStorage nieudany:', k, retryError); }
      }
      return false;
    }
  };

  const DEFAULT_KEYWORDS = ['na części', 'uszkodzony', 'niesprawny', 'zamienię'];
  function numericId(value) {
    if (!['number', 'string'].includes(typeof value) || !/^\d+$/.test(String(value).trim())) return null;
    const id = Number(value);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
  }
  function normalizeIds(value) {
    return Array.isArray(value) ? [...new Set(value.map(numericId).filter(id => id !== null))] : [];
  }
  function normalizeKeywords(value) {
    return Array.isArray(value) ? [...new Set(value.filter(v => typeof v === 'string').map(v => v.trim()).filter(Boolean))] : [];
  }
  function normalizeInfo(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    const info = {};
    const seller = numericId(value.s);
    if (seller !== null) info.s = seller;
    if (typeof value.c === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value.c) && Number.isFinite(Date.parse(value.c))) info.c = value.c;
    return info.s || info.c ? info : null;
  }
  function normalizeCache(value) {
    const cache = {};
    if (!value || typeof value !== 'object' || Array.isArray(value)) return cache;
    for (const [key, entry] of Object.entries(value)) {
      const id = numericId(key), info = normalizeInfo(entry);
      if (id !== null && info) cache[id] = info;
    }
    return Object.fromEntries(Object.entries(cache).slice(-5000));
  }
  // Migracja dotyczy też pustych {} zapisanych przez starsze wersje.
  function readNormalized(key, fallback, normalize) {
    const raw = lsGet(key, fallback), value = normalize(raw);
    if (JSON.stringify(raw) !== JSON.stringify(value)) lsSet(key, value);
    return value;
  }
  let infoCache = normalizeCache(lsGet(LS.info, {}));
  let keywords = readNormalized(LS.keywords, DEFAULT_KEYWORDS, normalizeKeywords);
  let blockedSellers = new Set(readNormalized(LS.sellers, [], normalizeIds));
  let seen = new Set(readNormalized(LS.seen, [], value => normalizeIds(value).slice(-4000)));
  if (JSON.stringify(lsGet(LS.info, {})) !== JSON.stringify(infoCache)) lsSet(LS.info, infoCache);
  const fieldBaselines = new WeakMap();

  // Nakładamy wyłącznie edycję użytkownika na świeży stan. Zmiany innej karty
  // (także usunięcia) pozostają zachowane, jeśli użytkownik ich nie edytował.
  function mergeEditedList(current, baseline, edited) {
    const before = new Set(baseline), after = new Set(edited);
    const merged = new Set(current.filter(value => !before.has(value) || after.has(value)));
    for (const value of after) if (!before.has(value)) merged.add(value);
    return [...merged];
  }

  // przeładowanie stanu współdzielonego z Seller Guardem (ten sam prefiks olxpt:).
  // OLX to SPA — bez tego instancja żyje ze zbiorem wczytanym raz, przy starcie.
  function reloadSharedState() {
    const before = JSON.stringify([[...blockedSellers], keywords, [...seen], cfg]);
    blockedSellers = new Set(normalizeIds(lsGet(LS.sellers, [])));
    if (effectiveProfile) {
      const fresh = normalizeProfile(suite.read(PROFILE_PREFIX + effectiveProfile.id, null));
      if (fresh) applyProfileSettings(fresh); else clearProfileSettings();
    } else keywords = normalizeKeywords(lsGet(LS.keywords, DEFAULT_KEYWORDS));
    seen = new Set(normalizeIds(lsGet(LS.seen, [])).slice(-4000));
    syncPanelFields();
    return before !== JSON.stringify([[...blockedSellers], keywords, [...seen], cfg]);
  }

  GM_addStyle(`
    [data-cy="l-card"] { position: relative !important; }
    [data-cy="l-card"].olxpt-hide { display: none !important; }
    /* ⚠️ Przygaszenie dotyczy CAŁEJ karty, więc razem z tłem gaśnie tekst. Przy .4 tytuł
       i cena spadały poniżej progu kontrastu — stan był widoczny kosztem czytelności.
       Teraz stan niosą dodatkowo obwódka i pasek, a samo przygaszenie jest łagodne. */
    [data-cy="l-card"].olxpt-dim { opacity: .74; filter: grayscale(.35); outline: 1px dashed #8a8f90; outline-offset: -3px; }
    [data-cy="l-card"].olxpt-dim:hover { opacity: 1; filter: none; }
    [data-cy="l-card"].olxpt-seen { opacity: .88; box-shadow: inset 0 3px 0 #60767b; }
    @media (prefers-contrast: more) {
      [data-cy="l-card"].olxpt-dim { opacity: 1; filter: none; }
      [data-cy="l-card"].olxpt-seen { opacity: 1; }
    }
    [data-cy="l-card"][data-olxpt-new] { outline: 2px solid #176a73; outline-offset: -2px; }
    [data-cy="l-card"][data-olxpt-repost] { border-bottom: 3px dashed #976322; }
    [data-cy="l-card"].olxpt-promoted::before {
      content: "PROMO"; position: absolute; top: 6px; left: 6px; z-index: 4;
      background: #fde68a; color: #704006; font: 800 10px/16px system-ui, sans-serif;
      padding: 1px 6px; border-radius: 4px; pointer-events: none;
    }
    [data-cy="l-card"][data-olxpt-age]::after {
      content: attr(data-olxpt-age); position: absolute; bottom: 8px; left: 8px; z-index: 4;
      font: 700 10px/16px system-ui, sans-serif; padding: 1px 6px; border-radius: 4px;
      pointer-events: none; box-shadow: 0 1px 3px rgba(0,0,0,.2);
    }
    [data-cy="l-card"][data-olxpt-agecls="new"]::after { background: #dcfce7; color: #166534; }
    [data-cy="l-card"][data-olxpt-agecls="mid"]::after { background: #fef9c3; color: #854d0e; }
    [data-cy="l-card"][data-olxpt-agecls="old"]::after { background: #fee2e2; color: #991b1b; }
    [data-cy="l-card"][data-olxpt-agecls="ref"]::after { background: #e0e7ff; color: #3730a3; }

    #olxpt-fab {
      position: fixed; right: 16px; bottom: 16px; z-index: 99999;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      min-height: 44px; padding: 10px 18px; border-radius: var(--olxs-radius-pill, 999px);
      border: 1px solid var(--olxs-panel-edge); cursor: pointer;
      background: var(--olxs-accent); color: var(--olxs-on-accent);
      font: 600 14px var(--olxs-body-font); box-shadow: var(--olxs-shadow);
    }
    #olxpt-fab svg { width: 20px; height: 20px; flex: 0 0 auto; }
    #olxpt-panel {
      position: fixed; right: 16px; bottom: 70px; z-index: 99999;
      width: min(420px, calc(100vw - 32px)); max-height: calc(100dvh - 92px);
      box-sizing: border-box; overflow: hidden; background: var(--olxs-panel-fill); color: var(--olxs-ink);
      border: 1px solid var(--olxs-panel-edge); border-radius: var(--olxs-radius-panel); box-shadow: var(--olxs-shadow);
      font: 14px/1.5 var(--olxs-body-font); display: none;
    }
    #olxpt-panel.open { display: flex; flex-direction: column; }
    #olxpt-panel .p-head {
      display: flex; flex: 0 0 auto; align-items: center; gap: 12px; padding: 18px 20px;
      background: var(--olxs-panel-fill); border-bottom: 1px solid var(--olxs-panel-edge);
      color: var(--olxs-ink);
    }
    #olxpt-panel .p-title { display: grid; gap: 2px; }
    #olxpt-panel .p-head b { font: 600 22px/1.2 var(--olxs-heading-font); text-wrap: balance; }
    #olxpt-panel .p-head small { font-size: 12px; color: var(--olxs-muted); }
    #olxpt-panel .p-x { margin-left: auto; flex-shrink: 0; background: var(--olxs-surface); border: 1px solid var(--olxs-panel-edge); color: var(--olxs-muted); width: 44px; height: 44px; border-radius: var(--olxs-radius-pill, 999px); cursor: pointer; font-size: 18px; }
    #olxpt-panel .p-body { display: flex; flex-direction: column; gap: 16px; padding: 16px; min-height: 0; overflow: auto; overscroll-behavior: contain; }
    #olxpt-panel .p-overview { display: grid; gap: 12px; min-width: 0; }
    #olxpt-panel .p-group { display: grid; gap: 0; min-width: 0; padding: 8px 14px; margin: 0; background: var(--olxs-surface); color: var(--olxs-ink); border: 1px solid var(--olxs-panel-edge); border-radius: var(--olxs-radius-group); }
    #olxpt-panel .p-sec { margin: 0; padding-block: 8px; font: 600 12px/1.4 var(--olxs-body-font); letter-spacing: .03em; color: var(--olxs-muted); }
    #olxpt-panel #olxpt-search-open { min-height: 44px; font-size: 14px; border-radius: var(--olxs-radius-control); }
    #olxpt-panel .tgl { display: flex; align-items: center; gap: 12px; min-height: 44px; cursor: pointer; font-size: 14px; position: relative; }
    #olxpt-panel .p-group > .tgl + .tgl { border-top: 1px solid var(--olxs-line); }
    #olxpt-panel .p-group > .hint { padding-block: 8px; }
    #olxpt-panel .tgl span.t { flex: 1; min-width: 0; }
    #olxpt-panel .tgl input { position: absolute; right: 0; top: 50%; transform: translateY(-50%); margin: 0; opacity: 0; width: 46px; height: 44px; z-index: 1; cursor: pointer; }
    #olxpt-panel .tgl .sw { position: relative; width: 46px; height: 28px; border-radius: var(--olxs-radius-pill, 999px); background: var(--olxs-muted); flex: 0 0 auto; pointer-events: none; }
    #olxpt-panel .tgl .sw::after { content: ""; position: absolute; top: 2px; left: 2px; width: 24px; height: 24px; border-radius: 50%; background: var(--olxs-bg); }
    #olxpt-panel .tgl input:checked + .sw { background: var(--olxs-accent); }
    #olxpt-panel .tgl input:checked + .sw::after { transform: translateX(18px); background: var(--olxs-on-accent); }
    #olxpt-panel .fld { display: grid; gap: 6px; }
    #olxpt-panel .fld .k { font-size: 12px; font-weight: 600; color: var(--olxs-muted); }
    #olxpt-panel select, #olxpt-panel textarea {
      width: 100%; min-height: 44px; box-sizing: border-box; padding: 10px 12px; border: 1px solid var(--olxs-line); border-radius: var(--olxs-radius-control);
      font: 14px/1.4 var(--olxs-body-font); color: var(--olxs-ink); background: var(--olxs-bg);
    }
    #olxpt-panel textarea { min-height: 86px; resize: vertical; }
    #olxpt-panel .p-modes { display: grid; gap: 12px; padding-block: 12px; border-top: 1px solid var(--olxs-line); }
    #olxpt-panel .hint, #olxpt-panel .hotkeys { font-size: 12px; color: var(--olxs-muted); line-height: 1.5; }
    #olxpt-panel .p-fold { border-top: 1px solid var(--olxs-line); }
    #olxpt-panel .p-body > .p-fold { padding-inline: 14px; background: var(--olxs-surface); border: 1px solid var(--olxs-panel-edge); border-radius: var(--olxs-radius-group); }
    #olxpt-panel .p-fold summary { min-height: 44px; box-sizing: border-box; padding-block: 12px; font-size: 14px; font-weight: 600; cursor: pointer; color: var(--olxs-ink); }
    #olxpt-panel .p-fold summary::marker { color: var(--olxs-muted); }
    #olxpt-panel .p-fold-body { display: grid; gap: 14px; padding-bottom: 4px; }
    #olxpt-panel .p-fold-body .hotkeys { display: grid; gap: 8px; }
    #olxpt-panel .p-acts { display: flex; flex-wrap: wrap; gap: 8px; }
    #olxpt-panel button.act { flex: 1; min-height: 44px; padding: 10px 12px; border: 1px solid var(--olxs-line); background: var(--olxs-bg); color: var(--olxs-ink); border-radius: var(--olxs-radius-control); cursor: pointer; font: 600 12px/1.4 var(--olxs-body-font); }
    #olxpt-panel button.act:hover { background: var(--olxs-accent-soft); }
    #olxpt-panel .p-stats { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 8px; padding: 14px; background: var(--olxs-surface); border: 1px solid var(--olxs-panel-edge); border-radius: var(--olxs-radius-group); }
    #olxpt-panel .p-stats .chip { display: grid; align-content: start; gap: 3px; font-size: 12px; color: var(--olxs-muted); overflow-wrap: anywhere; }
    #olxpt-panel .p-stats .chip b { font: 600 18px/1.2 var(--olxs-heading-font); color: var(--olxs-ink); font-variant-numeric: tabular-nums; }
    #olxpt-panel .p-footer { display: grid; gap: 8px; flex: 0 0 auto; padding: 12px 20px; border-top: 1px solid var(--olxs-panel-edge); background: var(--olxs-panel-fill); }
    #olxpt-panel #olxpt-theme-control .olxs-theme { display: flex; align-items: center; gap: 12px; margin: 0; font-size: 12px; }
    #olxpt-panel #olxpt-theme-control select { margin-left: auto; width: auto; min-height: 44px; padding-block: 8px; font-size: 12px; }
    #olxpt-panel #olxpt-api-status:empty { display: none; }
    #olxpt-panel .p-acts:has(> [hidden]:only-child) { display: none; }
    #olxpt-panel kbd { background: var(--olxs-surface); border: 1px solid var(--olxs-line); border-radius: 3px; padding: 1px 4px; color: var(--olxs-ink); }
    #olxpt-panel :is(button, select, textarea, summary):focus-visible, #olxpt-fab:focus-visible,
    #olxpt-panel .tgl input:focus-visible + .sw { outline: 3px solid var(--olxs-accent); outline-offset: 3px; }
    #olxpt-panel [hidden] { display: none; }
    #olxpt-search .olxpt-profile-select { flex: 1 1 220px; }
    #olxpt-search .olxpt-result { display: grid; gap: 8px; padding: 14px 0; background: var(--olxs-surface); color: var(--olxs-ink); border-top: 1px solid var(--olxs-line); }
    #olxpt-search .olxpt-result-title { font: 600 16px/1.4 var(--olxs-heading-font); color: var(--olxs-accent); overflow-wrap: anywhere; }
    #olxpt-search .olxpt-repost { padding: 10px; border: 1px dashed var(--olxs-warning); background: var(--olxs-warning-bg); color: var(--olxs-ink); }
    #olxpt-search .olxpt-repost p { max-width: 65ch; }
    #olxpt-search details summary { cursor: pointer; }
    @media (prefers-reduced-motion: reduce) { #olxpt-panel, #olxpt-fab { animation: none; transition: none; } }
  `);

  // Reguła wstrzyknięta raz, przełączana klasą na <html> — bez przeładowania strony.
  GM_addStyle(`
    html.olxpt-noads [data-cy^="baxter-slot"],
    html.olxpt-noads [data-testid="qa-advert-slot"] { display: none !important; }
  `);
  const applyAdsPref = () => document.documentElement.classList.toggle('olxpt-noads', !!cfg.removeAds);
  applyAdsPref();

  /* ---- parsowanie dat ---- */
  const PL_MONTHS = { 'stycznia': 0, 'lutego': 1, 'marca': 2, 'kwietnia': 3, 'maja': 4, 'czerwca': 5, 'lipca': 6, 'sierpnia': 7, 'września': 8, 'października': 9, 'listopada': 10, 'grudnia': 11 };
  const calendarDay = date => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  function parseAgeDays(text) {
    if (!text) return null;
    const t = text.toLowerCase();
    if (t.includes('dzisiaj')) return 0;
    if (t.includes('wczoraj')) return 1;
    const m = t.match(/(\d{1,2})\s+([a-ząćęłńóśźż]+)\s+(\d{4})/);
    if (!m) return null;
    const mon = PL_MONTHS[m[2]];
    if (mon === undefined) return null;
    const date = new Date(Number(m[3]), mon, Number(m[1]));
    if (date.getMonth() !== mon || date.getDate() !== Number(m[1])) return null;
    const days = calendarDay(new Date()) - calendarDay(date);
    return days >= 0 ? days : null;
  }
  // Daty API oznaczają moment utworzenia: liczymy pełne doby, bez zaokrąglania.
  const ageDaysFromIso = (iso) => Number.isFinite(Date.parse(iso)) ? Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 86400000)) : null;

  const cardOfferId = (card) => numericId(card.id);
  // Wyłącznie stabilne atrybuty — klasy css-* są hashowane i zmienne przy każdym
  // deployu OLX (AGENTS.md). Sprawdzamy WSZYSTKIE linki karty: promowane z listy
  // mają ?search_reason=promoted, ze strony głównej ?reason=promoted.
  /* ⚠️ Oznaczenie promowania siedzi w PARAMETRACH adresu (lista: search_reason,
     strona glowna: reason), nie w jego sciezce. Dopasowanie do calego href uznawalo
     za promowana kazda oferte, ktorej slug zawiera slowo promoted — a w trybie
     ukrywania taka oferta znikala uzytkownikowi z oczu bez sladu.
     Czytamy wartosci wszystkich parametrow, zeby przetrwac zmiane nazwy klucza. */
  function isPromoted(card) {
    for (const a of card.querySelectorAll('a[href]')) {
      let params;
      try { params = new URL(a.getAttribute('href') || '', location.href).searchParams; } catch { continue; }
      for (const [, value] of params) if (/promoted/i.test(value)) return true;
    }
    return [...card.querySelectorAll('[data-nx-name="Tag"]')].some(t => /wyróżnione/i.test(t.textContent));
  }
  function cardTitle(card) {
    const h4 = card.querySelector('[data-testid="ad-card-title"] h4');
    if (h4) return h4.textContent.trim();
    const el = card.querySelector('[data-testid="ad-card-title"]');
    return el ? el.textContent.trim() : '';
  }

  /* ---- lazy pobieranie {sellerId, created} przez API ---- */
  const queue = []; let running = 0; const CONC = 3;
  const inflight = new Map();
  const controllers = new Set();
  const requestMarkers = new Map(), sharedWaiters = new Set();
  const MAX_ATTEMPTS = 3, REQUEST_TIMEOUT = 12000;
  const SHARED_OFFER_TTL = 15 * 60 * 1000, SHARED_WAIT_TIMEOUT = 45000;
  const CACHE_MAX = 5000;
  let backoffUntil = 0, wakeTimer = null, requestGeneration = 0;

  // Zapis cache jest zbiorczy i opóźniony — wcześniej każda pojedyncza odpowiedź
  // serializowała CAŁY obiekt, co dawało koszt kwadratowy przy 40+ kartach na stronę.
  let flushTimer = null;
  function scheduleFlush() {
    if (flushTimer) return;
    flushTimer = setTimeout(() => {
      flushTimer = null;
      const keys = Object.keys(infoCache);
      if (keys.length > CACHE_MAX) keys.slice(0, keys.length - CACHE_MAX).forEach(k => delete infoCache[k]);
      // Inna karta mogła uzupełnić cache w czasie oczekiwania na flush.
      infoCache = normalizeCache({ ...normalizeCache(lsGet(LS.info, {})), ...infoCache });
      /* Wynik świadomie bez sprawdzenia: to cache danych z API, odtwarzalny przy następnym
       wejściu. `lsSet` i tak zgłasza porażkę w konsoli. ⛔ Nie kopiować tego do zapisów,
       które trzymają dane użytkownika. */
    lsSet(LS.info, infoCache);
    }, 1500);
  }

  function sharedOfferInfo(offerId, needs) {
    const snapshot = suite.getOffer(String(offerId));
    const age = snapshot ? Date.now() - snapshot.updatedAt : Infinity;
    if (!snapshot || snapshot.id !== String(offerId) || age < 0 || age > SHARED_OFFER_TTL) return null;
    const info = normalizeInfo({ s: snapshot.sellerId, c: snapshot.createdAt });
    return info && (!needs.seller || info.s) && (!needs.created || info.c) ? info : null;
  }

  function notifyOfferRequest(offerId, state) {
    document.dispatchEvent(new CustomEvent('olxpt:offer-request', { detail: { id: String(offerId), state } }));
  }

  function finishRequestMarker(offerId, state) {
    const marker = requestMarkers.get(offerId);
    if (!marker) return;
    marker.remove(); requestMarkers.delete(offerId);
    notifyOfferRequest(offerId, state);
  }

  function waitForSharedOffer(offerId, needs) {
    return new Promise(resolve => {
      const generation = requestGeneration;
      let timer;
      const finish = info => {
        clearTimeout(timer); document.removeEventListener('olxpt:offer-request', onState);
        sharedWaiters.delete(cancel); resolve(generation === requestGeneration ? info : null);
      };
      const cancel = () => finish(null);
      const onState = event => {
        if (event.detail?.id !== String(offerId) || event.detail.state === 'pending') return;
        finish(event.detail.state === 'done' ? sharedOfferInfo(offerId, needs) : null);
      };
      sharedWaiters.add(cancel); document.addEventListener('olxpt:offer-request', onState);
      timer = setTimeout(cancel, SHARED_WAIT_TIMEOUT);
    });
  }

  function resolveOffer(offerId, needs = { seller: true, created: false }) {
    offerId = numericId(offerId);
    if (offerId === null) return Promise.resolve(null);
    const cached = normalizeInfo(infoCache[offerId]);
    if (cached && (!needs.seller || cached.s) && (!needs.created || cached.c)) return Promise.resolve(cached);
    const pending = inflight.get(offerId);
    if (pending) return pending;
    const shared = sharedOfferInfo(offerId, needs);
    if (shared) {
      infoCache[offerId] = { ...cached, ...shared }; scheduleFlush();
      return Promise.resolve(infoCache[offerId]);
    }
    const foreignRequest = document.querySelector(`meta[name="olxpt-offer-request"][content="${offerId}"]:not([data-owner="assistant"])`);
    const task = foreignRequest ? waitForSharedOffer(offerId, needs)
      : new Promise(resolve => { queue.push({ offerId, resolve, generation: requestGeneration, attempts: 0, readyAt: 0 }); });
    const p = task.then(info => {
      if (inflight.get(offerId) === p) {
        inflight.delete(offerId);
        if (foreignRequest && info) { infoCache[offerId] = { ...normalizeInfo(infoCache[offerId]), ...info }; scheduleFlush(); }
        finishRequestMarker(offerId, info ? 'done' : 'error');
      }
      return info;
    });
    inflight.set(offerId, p);
    if (!foreignRequest) {
      const marker = document.createElement('meta');
      marker.name = 'olxpt-offer-request'; marker.content = String(offerId); marker.dataset.owner = 'assistant';
      document.head.appendChild(marker); requestMarkers.set(offerId, marker);
      notifyOfferRequest(offerId, 'pending');
    }
    pump();
    return p;
  }

  function retryDelay(response, attempts) {
    const header = response?.headers?.get('Retry-After');
    if (header) {
      const seconds = /^\d+(?:\.\d+)?$/.test(header.trim()) ? Number(header) : null;
      const delay = seconds === null ? Date.parse(header) - Date.now() : seconds * 1000;
      if (Number.isFinite(delay)) return Math.max(0, Math.min(delay, 2147480000));
    }
    return response?.status === 429 ? 30000 : 1000 * (2 ** (attempts - 1));
  }

  function cancelOfferRequests() {
    requestGeneration++;
    clearTimeout(wakeTimer); wakeTimer = null; backoffUntil = 0;
    for (const cancel of [...sharedWaiters]) cancel();
    for (const offerId of [...requestMarkers.keys()]) finishRequestMarker(offerId, 'error');
    for (const job of queue.splice(0)) job.resolve(null);
    for (const controller of controllers) controller.abort();
    inflight.clear();
  }

  async function runJob(job) {
    const controller = new AbortController(); controllers.add(controller);
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
    let retry = false, delay = 0;
    job.attempts++;
    try {
      const response = await fetch(suite.offerQueryPath(job.offerId), { headers: { Accept: 'application/json' }, signal: controller.signal });
      if (job.generation !== requestGeneration) { job.resolve(null); return; }
      if (!response.ok) {
        retry = response.status === 429 || response.status >= 500;
        if (retry) {
          delay = retryDelay(response, job.attempts);
          backoffUntil = Math.max(backoffUntil, Date.now() + delay);
        }
        warn(`API ${response.status} dla oferty ${job.offerId}, próba ${job.attempts}/${MAX_ATTEMPTS}`);
      } else {
        const json = await response.json();
        if (job.generation !== requestGeneration) { job.resolve(null); return; }
        /* Wyszukiwarka oddaje TABLICĘ, więc wpis wybiera `pickOffer` po `id`. Brak wpisu to
           oferta zakończona albo usunięta, nie błąd sieci — nie ma czego ponawiać. */
        const data = suite.pickOffer(json, job.offerId);
        if (!data) { warn('OLX nie zwrócił danych tej oferty:', job.offerId); job.resolve(null); return; }
        const info = normalizeInfo({ s: data?.user?.id, c: data?.created_time });
        if (info) {
          infoCache[job.offerId] = { ...normalizeInfo(infoCache[job.offerId]), ...info };
          // Pełne dane tej samej odpowiedzi obsługują też Porównywarkę i reposty.
          // Dawny cache {s,c} nie udaje kompletnej migawki API.
          if (numericId(data?.id) === job.offerId) {
            const snapshot = suite.normalizeOffer(data);
            if (snapshot?.id === String(job.offerId)) suite.putOffer(snapshot);
          }
          scheduleFlush(); job.resolve(infoCache[job.offerId]); return;
        }
        warn('API nie zwróciło danych oferty:', job.offerId);
      }
    } catch (error) {
      if (job.generation !== requestGeneration) { job.resolve(null); return; }
      warn('zapytanie o ofertę nieudane:', job.offerId, error);
      retry = true; delay = retryDelay(null, job.attempts);
    } finally {
      clearTimeout(timeout); controllers.delete(controller); running--;
    }
    if (retry && job.attempts < MAX_ATTEMPTS && job.generation === requestGeneration) {
      job.readyAt = Date.now() + delay; queue.push(job);
    } else job.resolve(null);
  }

  function pump() {
    clearTimeout(wakeTimer); wakeTimer = null;
    if (!queue.length) return;
    if (Date.now() < backoffUntil) { wakeTimer = setTimeout(pump, backoffUntil - Date.now()); return; }
    while (running < CONC && queue.length) {
      const index = queue.findIndex(job => job.readyAt <= Date.now());
      if (index < 0) {
        wakeTimer = setTimeout(pump, Math.max(1, Math.min(...queue.map(job => job.readyAt)) - Date.now()));
        return;
      }
      const [job] = queue.splice(index, 1);
      if (job.generation !== requestGeneration) { job.resolve(null); continue; }
      running++;
      runJob(job).finally(pump);
    }
  }

  /* ---- przetwarzanie karty ---- */
  let stats = { promoted: 0, refreshed: 0, hiddenKeyword: 0, hiddenSeller: 0, apiError: 0, apiPending: 0 };
  const cardStates = new WeakMap();
  let processingGeneration = 0;
  let currentRoute = location.pathname + location.search;
  const SCRIPT_UI = '[data-olxpt-ui], [id^="olxpt-"], #olx-radar, [id^="sg-"]';
  const CARDS = '[data-cy="l-card"]';
  const GRID = '[data-testid="listing-grid"]';
  /* Tyle samo przyjmuje normalizeProfile przy zapisie profilu — jedna liczba w dwóch
     miejscach rozjechałaby się na pierwszej zmianie. */
  const MAX_KEYWORDS = 100;
  const CARD_CONTROLS = 'button,input,textarea,select,[role="button"],[role="checkbox"],[contenteditable="true"]';
  const isOfferPage = () => /^\/(?:d\/)?oferta\//.test(location.pathname);
  /* ⚠️ Tylko karty z siatki wyników. `l-card` buduje też karuzele „podobnych ogłoszeń”
     i polecanych na stronie głównej oraz na stronie oferty. Przetwarzanie ich oznaczało
     kilkadziesiąt zapytań do API (wiek oferty, sprzedawca do blokad) na stronie, która
     wcale nie jest listą wyników — a żadne oznaczenie i tak nie ma tam sensu.
     ⛔ Sprzątanie (`clearCard`) celowo zostaje szersze: karta mogła zostać oznaczona,
     zanim React przeniósł ją poza siatkę. */
  const getCards = () => isOfferPage() ? [] : [...document.querySelectorAll(`${GRID} ${CARDS}`)];

  /* Pseudoelement `::after` z wiekiem oferty jest niewidoczny dla czytnika ekranu, a karty
     nie wolno rozbudowywać o własne dzieci (React je kasuje). Opis idzie więc w atrybuty,
     z zachowaniem wartości natywnych — ten sam wzorzec, co przy sumie kosztów najmu. */
  const cardDescriptions = new WeakMap();
  function describeCard(card, parts) {
    const text = parts.filter(Boolean).join(' · ');
    const stan = cardDescriptions.get(card) || {};
    for (const [attribute, key] of [['title', 'title'], ['aria-description', 'description']]) {
      const written = stan[`written_${key}`];
      const current = card.getAttribute(attribute);
      if (written != null && current !== written) stan[key] = current;     // strona zmieniła swoje
      const native = stan[key] ?? (written == null ? current : stan[key]);
      const next = [native, text].filter(Boolean).join(' · ');
      stan[key] = native;
      stan[`written_${key}`] = next || null;
      if (next) { if (current !== next) card.setAttribute(attribute, next); }
      else if (current != null && written != null) card.removeAttribute(attribute);
    }
    cardDescriptions.set(card, stan);
  }
  function clearCardDescription(card) {
    const stan = cardDescriptions.get(card);
    if (!stan) return;
    for (const [attribute, key] of [['title', 'title'], ['aria-description', 'description']]) {
      if (stan[`written_${key}`] == null) continue;
      if (card.getAttribute(attribute) !== stan[`written_${key}`]) continue;
      if (stan[key]) card.setAttribute(attribute, stan[key]); else card.removeAttribute(attribute);
    }
    cardDescriptions.delete(card);
  }
  function clearCard(card) {
    clearCardDescription(card);
    card.classList.remove('olxpt-hide', 'olxpt-dim', 'olxpt-seen', 'olxpt-promoted');
    for (const key of ['olxpt', 'olxptAge', 'olxptAgecls', 'olxptRefreshed', 'olxptApiState', 'olxptNew', 'olxptRepost']) delete card.dataset[key];
  }

  function cardSignature(card) {
    return JSON.stringify([cardOfferId(card), cardTitle(card), card.querySelector('[data-testid="location-date"]')?.textContent || '', isPromoted(card), calendarDay(new Date())]);
  }

  function isCurrentCard(card, state) {
    return card.isConnected && cardStates.get(card) === state && state.generation === processingGeneration &&
      state.route === location.pathname + location.search && state.signature === cardSignature(card);
  }

  /* Jeden opis stanu karty dla czytnika ekranu, skladany z tego, co widac na niej wizualnie. */
  function opiszStanKarty(card) {
    describeCard(card, [
      card.classList.contains('olxpt-promoted') ? 'Ogloszenie promowane' : '',
      card.dataset.olxptAge ? 'Wiek: ' + card.dataset.olxptAge.replace(/♻/g, 'odswiezone') : '',
      card.dataset.olxptNew ? 'Nowe od ostatniej wizyty' : '',
      card.dataset.olxptRepost ? 'Mozliwe ponowne wystawienie' : '',
      card.classList.contains('olxpt-seen') ? 'Ogladane wczesniej' : '',
    ]);
  }
  function setAge(card, days, refreshed) {
    card.dataset.olxptAge = (refreshed ? '♻ ' : '') + (days === 0 ? 'dziś' : days === 1 ? 'wczoraj' : days + ' dni');
    card.dataset.olxptAgecls = refreshed ? 'ref' : days <= 3 ? 'new' : days <= 30 ? 'mid' : 'old';
  }

  function processCard(card) {
    const offerId = cardOfferId(card);
    const titleLc = cardTitle(card).toLowerCase();
    const signature = cardSignature(card);
    const previous = cardStates.get(card);
    if (previous?.signature === signature && previous.generation === processingGeneration) return;
    clearCard(card);
    cardStates.delete(card);
    // Szkielet Reacta nie jest gotową ofertą: następna zmiana DOM ponowi ocenę.
    if (!offerId || !titleLc) return;
    card.dataset.olxpt = '1';
    const ld = card.querySelector('[data-testid="location-date"]');
    const ldText = ld ? ld.textContent : '';
    const refreshed = /odświeżono/i.test(ldText);
    const flagRef = refreshed && cfg.refreshedMode !== 'off';
    const promoted = isPromoted(card);
    const hiddenKeyword = cfg.keywordBlock && keywords.some(word => titleLc.includes(word.toLowerCase()));
    const state = { signature, generation: processingGeneration, route: currentRoute, promoted, refreshed, hiddenKeyword, hiddenSeller: false, apiPending: false, apiError: false };
    cardStates.set(card, state);
    if (flagRef) card.dataset.olxptRefreshed = '1';
    card.classList.toggle('olxpt-promoted', promoted && cfg.promotedMode !== 'off');
    card.classList.toggle('olxpt-dim', (promoted && cfg.promotedMode === 'dim') || (refreshed && cfg.refreshedMode === 'dim'));
    if (hiddenKeyword || (promoted && cfg.promotedMode === 'hide') || (refreshed && cfg.refreshedMode === 'hide')) {
      card.classList.add('olxpt-hide'); return;
    }

    if (cfg.markSeen && offerId && seen.has(offerId)) card.classList.add('olxpt-seen');

    if (cfg.showAge) {
      const days = parseAgeDays(ldText);
      if (days !== null) setAge(card, days, flagRef);
      else if (flagRef) { card.dataset.olxptAge = '♻'; card.dataset.olxptAgecls = 'ref'; }
    } else if (flagRef) {
      // tryb „Oznacz ♻" ma działać także bez „Pokaż wiek ogłoszenia"
      card.dataset.olxptAge = '♻'; card.dataset.olxptAgecls = 'ref';
    }

    opiszStanKarty(card);

    // jedno zapytanie API obsługuje i blokadę sprzedawcy, i prawdziwy wiek.
    // apiAge wymaga showAge — bez niego wynik i tak nie ma gdzie się pokazać,
    // a zapytanie poleciałoby dla każdej karty na stronie.
    if (offerId && ((cfg.sellerBlock && blockedSellers.size) || (cfg.apiAge && cfg.showAge))) {
      const needs = { seller: !!(cfg.sellerBlock && blockedSellers.size), created: !!(cfg.apiAge && cfg.showAge) };
      state.apiPending = true; card.dataset.olxptApiState = 'pending';
      resolveOffer(offerId, needs).then(info => {
        if (!isCurrentCard(card, state)) return;
        state.apiPending = false;
        state.apiError = !info || (needs.seller && !info.s) || (needs.created && !info.c);
        card.dataset.olxptApiState = state.apiError ? 'error' : 'ready';
        if (info && cfg.sellerBlock && info.s && blockedSellers.has(info.s)) {
          state.hiddenSeller = true; card.classList.add('olxpt-hide'); updatePanelStats(); return;
        }
        if (cfg.apiAge && info?.c && cfg.showAge) {
          const cdays = ageDaysFromIso(info.c);
          card.dataset.olxptAge = (flagRef ? '♻ ' : '') + 'utw. ' + (cdays === 0 ? 'dziś' : cdays + ' dni');
          card.dataset.olxptAgecls = flagRef ? 'ref' : cdays <= 3 ? 'new' : cdays <= 30 ? 'mid' : 'old';
        }
        opiszStanKarty(card);
        updatePanelStats();
      });
    }
  }

  /* ---- akcje przez skróty (delegacja) ---- */
  document.addEventListener('click', async (e) => {
    const target = e.target?.nodeType === 3 ? e.target.parentElement : e.target;
    if (target?.closest?.(CARD_CONTROLS)) return;
    const card = target?.closest?.(CARDS);
    if (!card || e.button !== 0) return;
    if (e.altKey && e.ctrlKey) {
      e.preventDefault(); e.stopPropagation();
      const word = prompt(cfg.keywordBlock ? 'Ukrywaj ogłoszenia zawierające w tytule:' : 'Dodaj wykluczenie tytułu (filtr jest teraz wyłączony):', firstWords(cardTitle(card)));
      if (word && word.trim()) { addKeyword(word.trim()); reprocessAll(); }
    } else if (e.altKey) {
      e.preventDefault(); e.stopPropagation();
      const offerId = cardOfferId(card);
      if (!offerId) return;
      const route = location.pathname + location.search, generation = requestGeneration;
      const info = await resolveOffer(offerId);
      if (!card.isConnected || cardOfferId(card) !== offerId || route !== location.pathname + location.search || generation !== requestGeneration) return;
      if (info && info.s) {
        blockSeller(info.s);
        // reprocessAll, a nie tylko dopasowanie po cache: przy pierwszej blokadzie
        // w sesji infoCache jest pusty, więc pozostałe oferty tego sprzedawcy
        // nie zostałyby ukryte aż do przeładowania strony.
        reprocessAll();
      } else {
        warn('nie udało się ustalić sprzedawcy dla oferty', offerId);
        alert('Nie udało się ustalić sprzedawcy tej oferty (API OLX nie odpowiedziało). Spróbuj ponownie za chwilę.');
      }
    }
  }, true);

  // „Otwieraj w nowej karcie" przez delegację — ustawianie a.target na natywnych
  // anchorach Reacta nie przeżywa rekoncyliacji, a bramka dataset.olxpt sprawiała,
  // że atrybut nigdy nie wracał.
  function onNewTabActivation(e) {
    if (!cfg.newTab || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    const a = activatedOfferLink(e);
    const card = a?.closest(CARDS);
    if (!card) return;
    if (cfg.markSeen) markSeen(cardOfferId(card), card);
    e.preventDefault();
    // Window capture wyprzedza delegację Reacta w document/root. Samo
    // preventDefault nie powstrzymuje routera używającego history.pushState.
    e.stopImmediatePropagation();
    window.open(a.href, '_blank', 'noopener');
  }
  window.addEventListener('click', onNewTabActivation, true);

  function activatedOfferLink(event) {
    if (event.defaultPrevented || event.altKey || (event.type === 'click' ? event.button !== 0 : event.button !== 1)) return null;
    const target = event.target?.nodeType === 3 ? event.target.parentElement : event.target;
    // OLX potrafi umieścić przycisk obserwowania wewnątrz obszaru linku.
    if (target?.closest?.(CARD_CONTROLS)) return null;
    const anchor = target?.closest?.('a[href]');
    if (!anchor || anchor.hasAttribute?.('download')) return null;
    try {
      const url = new URL(anchor.href, location.href);
      return url.origin === location.origin && /^\/(?:d\/)?oferta\//.test(url.pathname) ? anchor : null;
    } catch { return null; }
  }
  const onOfferActivation = event => {
    if (!cfg.markSeen) return;
    const anchor = activatedOfferLink(event), card = anchor?.closest(CARDS);
    if (card) markSeen(cardOfferId(card), card);
  };
  document.addEventListener('click', onOfferActivation, true);
  document.addEventListener('auxclick', onOfferActivation, true);

  const firstWords = (t) => (t || '').split(/\s+/).slice(0, 2).join(' ');
  function markSeen(offerId, card) {
    if (card) card.classList.add('olxpt-seen');   // pomaluj od razu, nie przy kolejnym skanie
    if (!offerId) return;
    const fresh = new Set(normalizeIds(lsGet(LS.seen, [])));
    if (fresh.has(offerId)) { seen = fresh; return; }
    fresh.add(offerId); const arr = [...fresh].slice(-4000);
    if (lsSet(LS.seen, arr)) seen = new Set(arr);
  }
  function addKeyword(word) {
    const fresh = currentKeywords();
    const next = normalizeKeywords([...fresh, word]);
    if (next.length === fresh.length) { syncPanelFields(); return; }   // już było na liście
    const wynik = saveKeywords(next);
    if (wynik.ok) { syncPanelFields(); return; }
    /* ⚠️ Bez tego 101. wykluczenie znikało bez słowa: normalizeProfile ucinał listę,
       a panel odświeżał się tak, jakby zapis przeszedł. */
    alert(powodZapisu(wynik.powod));
  }
  // czytaj-modyfikuj-zapisz: klucz jest współdzielony z Seller Guardem, a zapis
  // całości ze starej kopii w pamięci kasował blokady dodane w tej samej sesji.
  function blockSeller(uid) {
    const cur = new Set(normalizeIds(lsGet(LS.sellers, [])));
    const id = numericId(uid); if (id === null) return false;
    cur.add(id);
    if (!lsSet(LS.sellers, [...cur])) { alert('Nie udało się zapisać blokady. Sprawdź miejsce w pamięci przeglądarki.'); return false; }
    blockedSellers = cur;
    syncPanelFields();
    return true;
  }

  function reprocessAll() {
    processingGeneration++;
    scan();
  }

  function scan() {
    checkRoute();
    getCards().forEach(processCard);
    scanSearch();
    if (cfg.markSeen && isOfferPage()) {
      const canonical = document.querySelector('link[rel="canonical"]');
      const footer = document.querySelector('[data-cy="ad-footer-bar-section"]');
      // Na wejściu bezpośrednim oznaczamy odwiedzoną ofertę dopiero po zgodności
      // natywnego canonical z trasą; stara stopka w przejściu SPA nie wystarcza.
      if (canonical && footer && new URL(canonical.href, location.href).pathname === location.pathname) {
        const match = footer.textContent.match(/\bID:\s*(\d+)/i);
        if (match) markSeen(numericId(match[1]));
      }
    }
    updatePanelStats();
  }
  const debounce = (fn, ms) => { let t; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; };
  const debScan = debounce(scan, 150);
  const debBuildPanel = debounce(buildPanel, 500);

  function affectsCards(mutation) {
    const target = mutation.target.nodeType === 1 ? mutation.target : mutation.target.parentElement;
    if (!target || target.closest(SCRIPT_UI)) return false;
    if (target.closest(CARDS)) return true;
    if (mutation.type === 'attributes') return mutation.attributeName === 'data-cy' && mutation.oldValue === 'l-card';
    return [...(mutation.addedNodes || []), ...(mutation.removedNodes || [])].some(node =>
      node.nodeType === 1 && !node.matches(SCRIPT_UI) && (node.matches(CARDS) || node.querySelector(CARDS)));
  }
  new MutationObserver(mutations => {
    checkRoute();
    if (mutations.some(affectsCards) || (isOfferPage() && mutations.some(m => {
      const target = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      return target && !target.closest(SCRIPT_UI) && (target.closest('[data-cy="ad-footer-bar-section"]') ||
        [...(m.addedNodes || [])].some(node => node.nodeType === 1 && (node.matches('[data-cy="ad-footer-bar-section"]') || node.querySelector('[data-cy="ad-footer-bar-section"]'))));
    }))) debScan();
    if (!document.getElementById('olxpt-fab') || !document.getElementById('olxpt-panel')) debBuildPanel();
  }).observe(document.body || document.documentElement, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeOldValue: true, attributeFilter: ['id', 'href', 'data-cy', 'data-testid', 'data-nx-name'],
  });

  function checkRoute() {
    const route = location.pathname + location.search;
    if (route === currentRoute) return;
    currentRoute = route; processingGeneration++;
    cancelOfferRequests(); reloadSharedState();
    document.querySelectorAll(CARDS).forEach(clearCard);
    syncSearchRoute();
    debScan();
  }
  function sharedStateChanged(event) {
    if (event.type === 'storage' && event.storageArea && event.storageArea !== localStorage) return;
    const key = event.type === 'storage' ? event.key : event.detail?.key;
    if (key !== null && ![LS.sellers, LS.keywords, LS.seen].includes(key)) return;
    if (reloadSharedState()) reprocessAll();
  }
  window.addEventListener('storage', sharedStateChanged);
  window.addEventListener('olxpt:storage', sharedStateChanged);

  (function hookHistory() {
    const wrap = (type) => { const o = history[type]; return function () { const r = o.apply(this, arguments); window.dispatchEvent(new Event('olxpt:url')); return r; }; };
    history.pushState = wrap('pushState'); history.replaceState = wrap('replaceState');
    window.addEventListener('popstate', () => window.dispatchEvent(new Event('olxpt:url')));
    window.addEventListener('olxpt:url', checkRoute);
  })();
  // Fallback dla izolacji menedżera userscriptów, w której patch history nie
  // przechwytuje wywołań strony. Bez skanowania DOM podczas bezczynności.
  setInterval(checkRoute, 500);
  let lastDay = calendarDay(new Date());
  setInterval(() => {
    const day = calendarDay(new Date());
    if (day !== lastDay) { lastDay = day; reprocessAll(); }
  }, 60000);
  /* ---- zapisane wyszukiwania i granica wizyty ---- */
  const SEARCH_INDEX = 'olxpt:v2:profileIndex';
  const PROFILE_PREFIX = 'olxpt:v2:profile:';
  const VISIT_TIMEOUT = 30 * 60 * 1000;
  const SEARCH_LIMIT = 3000;
  let activeSearchId = sessionRead('olxpt:v2:activeProfile', null);
  let searchContext = null, searchWindow = null, searchOnlyNew = false;
  let reviewUndo = null, profileUndo = null, lastSearchMarkup = '';
  let waitingList = null;
  const historyWrites = new Map();

  function sessionRead(key, fallback) {
    try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function sessionWrite(key, value) {
    try { sessionStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }
  function sessionRemove(key) {
    try { sessionStorage.removeItem(key); return true; } catch { return false; }
  }
  function profileId(value) { return typeof value === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(value) ? value : null; }
  function searchUrl(value, identity = false) {
    const safe = suite.url(value); if (!safe) return null;
    const url = new URL(safe);
    if (/^\/(?:d\/)?oferta\//.test(url.pathname)) return null;
    url.hash = ''; url.searchParams.delete('page');
    if (identity) url.searchParams.delete('search[order]');
    url.searchParams.sort();
    return url.href;
  }
  function profileConfig(value) {
    const result = { ...DEFAULTS };
    if (!value || typeof value !== 'object') return result;
    for (const [key, fallback] of Object.entries(DEFAULTS)) if (typeof fallback === 'boolean' && typeof value[key] === 'boolean') result[key] = value[key];
    if (['off', 'dim', 'hide'].includes(value.promotedMode)) result.promotedMode = value.promotedMode;
    if (['off', 'flag', 'dim', 'hide'].includes(value.refreshedMode)) result.refreshedMode = value.refreshedMode;
    return result;
  }
  function normalizeProfile(raw) {
    if (!raw || typeof raw !== 'object' || !profileId(raw.id) || typeof raw.name !== 'string' || !raw.name.trim()) return null;
    const url = searchUrl(raw.url); if (!url) return null;
    return { id: raw.id, name: raw.name.trim().slice(0, 80), url, keywords: normalizeKeywords(raw.keywords).slice(0, 100), config: profileConfig(raw.config), updatedAt: Number(raw.updatedAt) || 0 };
  }
  function savedProfiles() {
    const ids = suite.read(SEARCH_INDEX, []);
    return (Array.isArray(ids) ? [...new Set(ids.filter(profileId))].slice(0, 50) : [])
      .map(id => normalizeProfile(suite.read(PROFILE_PREFIX + id, null))).filter(Boolean);
  }
  function normalizeSearchHistory(raw) {
    const entries = {};
    for (const [id, entry] of Object.entries(raw?.entries && typeof raw.entries === 'object' ? raw.entries : {})) {
      const normalized = suite.id(id), url = suite.url(entry?.url);
      if (!normalized || !url || !/^\/(?:d\/)?oferta\//.test(new URL(url).pathname) || typeof entry?.title !== 'string') continue;
      entries[normalized] = { id: normalized, url, title: entry.title.slice(0, 240), price: String(entry.price || '').slice(0, 60), location: String(entry.location || '').slice(0, 180), firstAt: Number(entry.firstAt) || 0, lastAt: Number(entry.lastAt) || 0 };
    }
    return { startedAt: Number(raw?.startedAt) || 0, entries: Object.fromEntries(Object.entries(entries).sort((a, b) => b[1].lastAt - a[1].lastAt).slice(0, SEARCH_LIMIT)) };
  }
  function beginSearchVisit(raw, profile, historyState, now, profileUrl = null) {
    const searchKey = profileUrl ? searchUrl(profileUrl, true) : null;
    const historyStartedAt = historyState.startedAt || 0;
    const sameSearch = !searchKey || raw?.searchKey === searchKey;
    const sameHistory = raw?.historyStartedAt == null ? !searchKey : raw.historyStartedAt === historyStartedAt;
    // ID profilu pozostaje takie samo po edycji URL. Sesja innej karty musi
    // rozpoznać nowy zakres nawet wtedy, gdy pierwsza już odbudowała historię.
    if (sameSearch && sameHistory && raw?.profileId === profile && Number.isFinite(raw.lastActivityAt) && now >= raw.lastActivityAt && now - raw.lastActivityAt < VISIT_TIMEOUT && Array.isArray(raw.baseline)) {
      return { profileId: profile, searchKey, historyStartedAt, startedAt: Number(raw.startedAt) || now, lastActivityAt: now, initial: !!raw.initial, baseline: [...new Set(raw.baseline.map(value => suite.id(value)).filter(Boolean))].slice(-SEARCH_LIMIT), revision: Number(raw.revision) || 0 };
    }
    return { profileId: profile, searchKey, historyStartedAt, startedAt: now, lastActivityAt: now, initial: !historyState.startedAt, baseline: Object.keys(historyState.entries), revision: 0 };
  }
  function observeSearch(historyState, visit, offers, now) {
    const entries = { ...historyState.entries }, baseline = new Set(visit.baseline);
    for (const offer of offers) {
      const id = suite.id(offer.id); if (!id) continue;
      entries[id] = { ...offer, id, firstAt: entries[id]?.firstAt || now, lastAt: now };
      if (visit.initial) baseline.add(id);
    }
    const nextHistory = normalizeSearchHistory({ startedAt: historyState.startedAt || now, entries });
    const nextVisit = { ...visit, historyStartedAt: nextHistory.startedAt, lastActivityAt: now, baseline: [...baseline].slice(-SEARCH_LIMIT) };
    return { history: nextHistory, visit: nextVisit, newIds: Object.keys(nextHistory.entries).filter(id => !baseline.has(id)) };
  }
  function markSearchReviewed(visit, ids) {
    return { ...visit, initial: false, baseline: [...new Set([...visit.baseline, ...ids])].slice(-SEARCH_LIMIT), revision: visit.revision + 1 };
  }
  function undoSearchReviewed(current, undo) {
    if (!undo || current.profileId !== undo.after.profileId || current.searchKey !== undo.after.searchKey || current.historyStartedAt !== undo.after.historyStartedAt || current.revision !== undo.after.revision) return null;
    return { ...current, baseline: [...undo.before.baseline], initial: undo.before.initial, revision: current.revision + 1 };
  }
  const normalizedParameter = value => String(value || '').normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
  function possibleReposts(current, snapshots) {
    if (!suite.id(current?.sellerId) || !suite.id(current?.id)) return [];
    const currentPhotos = new Set((current.photos || []).map(photo => photo.id).filter(Boolean));
    const currentParams = new Map((current.params || []).filter(param => /model|brand|marka|memory|capacity|pojemn|rok|year|mileage|przebieg|vin|imei|wersj|variant|silnik|engine/i.test(param.key + ' ' + param.label)).map(param => [param.key, normalizedParameter(param.value)]));
    return snapshots.filter(old => old.id !== current.id && old.sellerId === current.sellerId && old.categoryId === current.categoryId &&
      Number.isFinite(Date.parse(old.createdAt)) && Number.isFinite(Date.parse(current.createdAt)) && Date.parse(old.createdAt) < Date.parse(current.createdAt))
      .map(old => {
        const sharedPhoto = (old.photos || []).some(photo => photo.id && currentPhotos.has(photo.id));
        const matching = (old.params || []).filter(param => currentParams.has(param.key) && currentParams.get(param.key) && currentParams.get(param.key) === normalizedParameter(param.value));
        const matches = [...new Set(matching.map(param => param.key))];
        const sameTitle = normalizedParameter(current.title) === normalizedParameter(old.title);
        if (!sharedPhoto && !(matches.length >= 3 && sameTitle)) return null;
        return { id: old.id, url: suite.url(old.url), title: old.title, reason: sharedPhoto ? 'Ten sam sprzedawca i identyczne zdjęcie; poprzednia oferta ma wcześniejszą datę utworzenia.' : `Ten sam sprzedawca, tytuł oraz zgodne parametry: ${matching.map(param => param.label || param.key).join(', ')}. Poprzednia oferta jest starsza.` };
      }).filter(result => result?.url).slice(0, 3);
  }
  function cardsFingerprint() { return getCards().map(cardOfferId).join(','); }
  function listState() { return { fingerprint: cardsFingerprint(), grid: document.querySelector('[data-testid="listing-grid"]'), first: getCards()[0] || null }; }
  function listNavigationReady(previous, current, now) {
    return !previous || current.fingerprint !== previous.fingerprint || current.grid !== previous.grid || current.first !== previous.first || now - previous.startedAt >= 1500;
  }
  function syncSearchRoute() {
    // Paginacja i porządek tej samej listy zachowują granicę oraz filtr nowych.
    // Przy zmianie wyszukiwania czekamy na karty nowego wyniku, bo React przez
    // chwilę utrzymuje stare węzły już pod nowym URL-em.
    if (searchContext && searchUrl(searchContext.profile.url, true) === searchUrl(location.href, true)) {
      waitingList = null;
      return;
    }
    waitingList = { ...listState(), startedAt: Date.now() };
    // Nowy filtr może zwrócić dokładnie te same ID i zachować węzły. Krótkie
    // oczekiwanie chroni przed starymi kartami SPA, ale nigdy nie blokuje profilu.
    setTimeout(debScan, 1500);
    searchContext = null; searchOnlyNew = false; reviewUndo = null;
    renderSearchSummary();
  }
  function readSearchContext() {
    const currentUrl = searchUrl(location.href, true);
    if (!currentUrl || isOfferPage()) { clearProfileSettings(); return null; }
    const profiles = savedProfiles();
    const profile = profiles.find(item => item.id === activeSearchId && searchUrl(item.url, true) === currentUrl) || profiles.find(item => searchUrl(item.url, true) === currentUrl);
    if (!profile) { clearProfileSettings(); return null; }
    applyProfileSettings(profile);
    activeSearchId = profile.id; sessionWrite('olxpt:v2:activeProfile', profile.id);
    const historyKey = 'olxpt:v2:searchHistory:' + profile.id;
    const visitKey = 'olxpt:v2:searchVisit:' + profile.id;
    const historyState = normalizeSearchHistory(suite.read(historyKey, {}));
    const visit = beginSearchVisit(sessionRead(visitKey, null), profile.id, historyState, Date.now(), profile.url);
    return { profile, historyKey, visitKey, history: historyState, visit, newIds: Object.keys(historyState.entries).filter(id => !visit.baseline.includes(id)) };
  }
  function applyProfileSettings(profile) {
    const changed = JSON.stringify([cfg, keywords]) !== JSON.stringify([profile.config, profile.keywords]);
    effectiveProfile = normalizeProfile(profile);
    keywords = [...profile.keywords];
    Object.assign(cfg, profile.config);
    if (changed) { applyAdsPref(); syncPanelFields(); processingGeneration++; }
    return true;
  }
  function clearProfileSettings() {
    if (!effectiveProfile) return;
    effectiveProfile = null;
    Object.assign(cfg, globalConfig);
    keywords = normalizeKeywords(lsGet(LS.keywords, DEFAULT_KEYWORDS));
    applyAdsPref(); syncPanelFields(); processingGeneration++;
  }
  function currentKeywords() {
    const profile = effectiveProfile && normalizeProfile(suite.read(PROFILE_PREFIX + effectiveProfile.id, null));
    return profile ? profile.keywords : normalizeKeywords(lsGet(LS.keywords, DEFAULT_KEYWORDS));
  }
  /* Zwraca `{ ok: true }` albo `{ ok: false, powod }`. ⛔ Nie `true/false`: wołający musi
     umieć powiedzieć, CO się stało, bo trzy przyczyny wymagają trzech różnych reakcji. */
  function saveKeywords(values) {
    const next = normalizeKeywords(values);
    /* ⚠️ Limit blokuje wyłącznie ROŚNIĘCIE listy ponad próg. Lista globalna nigdy nie miała
       tego ograniczenia, więc twarde odcięcie zablokowałoby edycję komuś, kto ma już więcej
       wpisów — nie mógłby nawet niczego usunąć. Skracanie jest zawsze dozwolone. */
    if (next.length > MAX_KEYWORDS && next.length > currentKeywords().length) return { ok: false, powod: 'limit' };
    if (effectiveProfile) {
      const current = normalizeProfile(suite.read(PROFILE_PREFIX + effectiveProfile.id, null));
      if (!current) return { ok: false, powod: 'konflikt' };
      const profile = { ...current, keywords: next, updatedAt: Date.now() };
      if (!persistProfile(profile, current)) return { ok: false, powod: suite.storageAdvice() ? 'miejsce' : 'konflikt' };
      applyProfileSettings(profile);
    } else {
      if (!lsSet(LS.keywords, next)) return { ok: false, powod: 'miejsce' };
      keywords = next;
    }
    return { ok: true };
  }
  /* Komunikat mówi prawdziwą przyczynę. ⚠️ Dawniej każda porażka brzmiała „sprawdź miejsce
     w pamięci”, także przy limicie listy i przy zmianie profilu w innej karcie. */
  function powodZapisu(powod) {
    if (powod === 'limit') return `Lista wykluczeń mieści najwyżej ${MAX_KEYWORDS} pozycji. Usuń część wpisów, zanim dodasz nowe — nic nie zostało zapisane.`;
    if (powod === 'konflikt') return 'Ustawienia zmieniły się w innej karcie. Otwórz panel ponownie, żeby nie nadpisać tamtych zmian — nic nie zostało zapisane.';
    if (powod === 'zapis') return 'Menedżer userscriptów odmówił zapisu ustawienia. Zmiana została cofnięta; sprawdź uprawnienia skryptu i spróbuj ponownie.';
    return suite.storageAdvice()?.opis || 'Nie udało się zapisać zmian. Sprawdź miejsce w pamięci przeglądarki i spróbuj ponownie.';
  }
  function shouldPersistHistory(lastWrite, route, visitStartedAt, now, changed) {
    return changed || !lastWrite || lastWrite.route !== route || lastWrite.visitStartedAt !== visitStartedAt || now - lastWrite.at >= 60000;
  }
  function scanSearch() {
    if (!listNavigationReady(waitingList, listState(), Date.now())) return;
    waitingList = null;
    searchContext = readSearchContext();
    if (!searchContext) { getCards().forEach(processCard); renderSearchSummary(); refreshSearchResults(); return; }
    getCards().forEach(processCard); // profil mógł zmienić ustawienia i generację
    const cards = getCards();
    const offers = cards.map(card => ({ id: suite.id(cardOfferId(card)), title: cardTitle(card), url: suite.url(card.querySelector('a[href*="/oferta/"]')?.href), price: card.querySelector('[data-testid="ad-price"]')?.textContent.trim() || '', location: card.querySelector('[data-testid="location-date"]')?.textContent.trim() || '' })).filter(offer => offer.id && offer.url && offer.title);
    if (!offers.length) { renderSearchSummary(); return; }
    // Recency utrwalamy na wejściu na stronę/wizytę oraz najwyżej raz na minutę
    // kolejnych skanów; stały wpis lastAt musi przeżyć powrót do starej oferty.
    const inputChanged = offers.some(offer => {
      const known = searchContext.history.entries[offer.id];
      return !known || known.title !== offer.title || known.price !== offer.price || known.url !== offer.url;
    });
    const now = Date.now(), next = observeSearch(searchContext.history, searchContext.visit, offers, now);
    const persist = shouldPersistHistory(historyWrites.get(searchContext.profile.id), currentRoute, next.visit.startedAt, now, inputChanged);
    if (persist && !suite.write(searchContext.historyKey, next.history)) {
      searchWindow?.setStatus('Nie zapisano historii wyszukiwania. Zwolnij miejsce w pamięci przeglądarki i spróbuj ponownie.', true);
      return;
    }
    if (persist) historyWrites.set(searchContext.profile.id, { route: currentRoute, visitStartedAt: next.visit.startedAt, at: now });
    Object.assign(searchContext, next);
    if (!sessionWrite(searchContext.visitKey, next.visit)) searchWindow?.setStatus('Pamięć sesji jest niedostępna. Granica wizyty nie przetrwa przeładowania strony.', true);
    const newIds = new Set(next.newIds);
    const snapshots = suite.knownOffers();
    for (const card of cards) {
      const id = suite.id(cardOfferId(card));
      if (newIds.has(id)) card.dataset.olxptNew = '1'; else delete card.dataset.olxptNew;
      const snapshot = snapshots.find(offer => offer.id === id);
      if (snapshot && possibleReposts(snapshot, snapshots).length) card.dataset.olxptRepost = '1'; else delete card.dataset.olxptRepost;
      if (searchOnlyNew && !newIds.has(id)) card.classList.add('olxpt-hide');
    }
    renderSearchSummary(); refreshSearchResults();
  }
  function renderSearchSummary() {
    const button = document.getElementById('olxpt-search-open');
    if (!button) return;
    const text = searchContext ? `Wyszukiwania · ${searchContext.newIds.length} nowych` : 'Wyszukiwania i nowe oferty';
    if (button.textContent !== text) button.textContent = text;
  }
  function persistProfile(profile, baseline = null) {
    const value = normalizeProfile(profile); if (!value) return false;
    const current = normalizeProfile(suite.read(PROFILE_PREFIX + value.id, null));
    if (baseline && JSON.stringify(current) !== JSON.stringify(baseline)) return false;
    const ids = savedProfiles().map(item => item.id);
    if (!ids.includes(value.id) && ids.length >= 50) return false;
    if (!suite.write(PROFILE_PREFIX + value.id, value)) return false;
    if (!ids.includes(value.id) && !suite.write(SEARCH_INDEX, [...ids, value.id])) {
      if (current) suite.write(PROFILE_PREFIX + value.id, current); else suite.remove(PROFILE_PREFIX + value.id);
      return false;
    }
    return true;
  }
  function selectProfile(profile) {
    if (!applyProfileSettings(profile)) return;
    activeSearchId = profile.id; sessionWrite('olxpt:v2:activeProfile', profile.id);
    searchOnlyNew = false; searchContext = null; reviewUndo = null;
    if (searchUrl(location.href) !== profile.url) location.assign(profile.url);
    else { waitingList = null; reprocessAll(); openSearchWindow(); }
  }
  function editSearchProfile(existing = null) {
    if (!existing && !searchUrl(location.href)) { searchWindow?.setStatus('Przejdź na listę wyników OLX, a następnie zapisz wyszukiwanie.', true); return; }
    const editor = suite.open({ id: 'olxpt-profile-editor', title: existing ? 'Edytuj wyszukiwanie' : 'Zapisz wyszukiwanie', subtitle: 'Adres zachowuje kategorię, lokalizację, zakres ceny i pozostałe filtry OLX.', content: `<form class="olxs-stack" id="olxpt-profile-form"><label class="olxs-field">Nazwa<input name="name" maxlength="80" required value="${suite.esc(existing?.name || '')}" placeholder="Np. iPhone 13 do 1500 zł"></label><label class="olxs-field">Adres wyników<input name="url" type="url" required value="${suite.esc(existing?.url || searchUrl(location.href))}"></label><label class="olxs-field">Wykluczone słowa — po jednej frazie w linii<textarea name="keywords" rows="4">${suite.esc((existing?.keywords || keywords).join('\n'))}</textarea></label><label class="olxs-row"><input name="settings" type="checkbox" ${existing ? '' : 'checked'}>Zapisz bieżące ustawienia Asystenta w tym profilu</label><p class="olxs-help">Blokady sprzedawców i notatki pozostają wspólne. Zmiana adresu profilu tworzy od nowa granicę jego wizyty.</p><div class="olxs-row"><button class="olxs-btn olxs-btn-primary" type="submit">Zapisz wyszukiwanie</button></div></form>` });
    editor.body.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      const id = existing?.id || ('p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
      const profile = normalizeProfile({ id, name: form.elements.name.value, url: form.elements.url.value, keywords: form.elements.keywords.value.split('\n'), config: form.elements.settings.checked ? cfg : existing?.config || cfg, updatedAt: Date.now() });
      if (!profile) { editor.setStatus('Podaj nazwę i poprawny adres listy wyników w www.olx.pl.', true); return; }
      if (!persistProfile(profile, existing)) { editor.setStatus('Nie zapisano profilu: mógł zmienić się w innej karcie, limit to 50 profili lub zabrakło miejsca. Otwórz edycję ponownie.', true); return; }
      if (existing && searchUrl(existing.url, true) !== searchUrl(profile.url, true)) {
        suite.remove('olxpt:v2:searchHistory:' + id); sessionWrite('olxpt:v2:searchVisit:' + id, null);
      }
      editor.close(); selectProfile(profile);
    });
  }
  function deleteSearchProfile(profile) {
    const result = removeProfileData(profile);
    if (result.undo) profileUndo = result.undo;
    if (!result.ok) { searchWindow?.setStatus(result.message, true); return; }
    if (activeSearchId === profile.id) { activeSearchId = null; sessionWrite('olxpt:v2:activeProfile', null); searchContext = null; searchOnlyNew = false; }
    reprocessAll(); openSearchWindow('Usunięto profil i jego historię. Cofnięcie ostatniego usunięcia jest dostępne do przeładowania karty.');
  }
  function removeProfileData(profile) {
    const current = normalizeProfile(suite.read(PROFILE_PREFIX + profile.id, null));
    if (JSON.stringify(profile) !== JSON.stringify(current)) return { ok: false, message: 'Profil zmienił się w innej karcie. Otwórz listę ponownie.' };
    const historyKey = 'olxpt:v2:searchHistory:' + profile.id, visitKey = 'olxpt:v2:searchVisit:' + profile.id;
    const undo = { profile: current, history: normalizeSearchHistory(suite.read(historyKey, {})), visit: sessionRead(visitKey, null) };
    const ids = savedProfiles().map(item => item.id);
    if (!suite.write(SEARCH_INDEX, ids.filter(id => id !== profile.id))) return { ok: false, message: 'Nie udało się zapisać usunięcia profilu.' };
    const profileRemoved = suite.remove(PROFILE_PREFIX + profile.id), historyRemoved = suite.remove(historyKey);
    if (!profileRemoved || !historyRemoved) {
      const restored = suite.write(PROFILE_PREFIX + profile.id, current) && suite.write(historyKey, undo.history) && suite.write(SEARCH_INDEX, ids);
      return { ok: false, undo, message: restored ? 'Nie udało się usunąć danych. Przywrócono profil.' : 'Nie usunięto wszystkich danych. Kopia do cofnięcia pozostaje w tej karcie; nie przeładowuj jej przed przywróceniem.' };
    }
    sessionRemove(visitKey); historyWrites.delete(profile.id);
    return { ok: true, undo };
  }
  function restoreProfileData(undo) {
    if (!undo?.profile) return false;
    const current = normalizeProfile(suite.read(PROFILE_PREFIX + undo.profile.id, null));
    if (current && JSON.stringify(current) !== JSON.stringify(undo.profile)) return false;
    const ids = savedProfiles().map(item => item.id);
    if (!ids.includes(undo.profile.id) && ids.length >= 50) return false;
    const historyKey = 'olxpt:v2:searchHistory:' + undo.profile.id;
    const rawHistory = suite.read(historyKey, null), freshHistory = normalizeSearchHistory(rawHistory);
    const history = normalizeSearchHistory({ startedAt: undo.history.startedAt, entries: { ...undo.history.entries, ...freshHistory.entries } });
    if (!suite.write(historyKey, history)) return false;
    if (!persistProfile(undo.profile, current)) {
      if (rawHistory) suite.write(historyKey, rawHistory); else suite.remove(historyKey);
      return false;
    }
    if (undo.visit) sessionWrite('olxpt:v2:searchVisit:' + undo.profile.id, undo.visit);
    return true;
  }
  function currentSearchRows() {
    if (searchContext) return Object.values(searchContext.history.entries).filter(entry => !searchOnlyNew || searchContext.newIds.includes(entry.id)).sort((a, b) => b.firstAt - a.firstAt).slice(0, 100);
    return getCards().map(card => ({ id: suite.id(cardOfferId(card)), title: cardTitle(card), url: suite.url(card.querySelector('a[href*="/oferta/"]')?.href), price: card.querySelector('[data-testid="ad-price"]')?.textContent.trim() || '', location: '' })).filter(offer => offer.id && offer.url).slice(0, 100);
  }
  function refreshSearchResults() {
    if (!searchWindow?.el.isConnected) return;
    const container = searchWindow.body.querySelector('#olxpt-search-results'); if (!container) return;
    const snapshots = suite.knownOffers();
    const rows = currentSearchRows();
    const markup = rows.length ? rows.map(offer => {
      const snapshot = snapshots.find(item => item.id === offer.id);
      const reposts = snapshot ? possibleReposts(snapshot, snapshots) : [];
      const note = suite.note('offer', offer.id);
      return `<article class="olxpt-result"><div class="olxs-row"><a class="olxpt-result-title" href="${suite.esc(offer.url)}" target="_blank" rel="noopener">${suite.esc(offer.title)}</a>${searchContext?.newIds.includes(offer.id) ? '<span class="olxs-chip">Nowa w tym wyszukiwaniu</span>' : ''}</div><div class="olxs-help">${suite.esc([offer.price, offer.location].filter(Boolean).join(' · '))}</div>${note.tags.length ? `<div class="olxs-row">${note.tags.map(tag => `<span class="olxs-chip">${suite.esc(tag)}</span>`).join('')}</div>` : ''}${reposts.map(old => `<details class="olxpt-repost"><summary>Możliwe ponowne wystawienie</summary><p>${suite.esc(old.reason)} To może też być kolejny egzemplarz. <a href="${suite.esc(old.url)}" target="_blank" rel="noopener">Poprzednia oferta</a></p></details>`).join('')}<div class="olxs-row"><button class="olxs-btn" data-search-note="${offer.id}">Notatka i tagi</button><button class="olxs-btn" data-search-block="${offer.id}">Zablokuj sprzedawcę</button></div></article>`;
    }).join('') : '<p class="olxs-empty">Brak ofert w tym widoku. Dane zbieramy tylko z otwartych stron wyników.</p>';
    if (markup !== lastSearchMarkup) { container.innerHTML = markup; lastSearchMarkup = markup; }
    const summary = searchWindow.body.querySelector('#olxpt-search-summary');
    const summaryText = searchContext ? `${searchContext.profile.name}: ${searchContext.newIds.length} nowych · ${Object.keys(searchContext.history.entries).length} zapamiętanych. ${searchContext.visit.initial ? 'Pierwsza wizyta tworzy punkt odniesienia.' : 'Nowe względem początku tej wizyty.'}` : 'Zapisz wyszukiwanie, aby rozpoznawać nowe oferty osobno dla jego filtrów.';
    if (summary && summary.textContent !== summaryText) summary.textContent = summaryText;
  }
  function openSearchWindow(message = '') {
    if (searchContext && Date.now() - searchContext.visit.lastActivityAt >= VISIT_TIMEOUT) reprocessAll();
    searchWindow?.close(); lastSearchMarkup = '';
    const profiles = savedProfiles();
    searchWindow = suite.open({ id: 'olxpt-search', title: 'Wyszukiwania', subtitle: 'Własne filtry, nowe oferty i ślady ponownych wystawień.', content: `<div class="olxs-stack"><div class="olxs-row"><label class="olxs-field olxpt-profile-select">Zapisany profil<select id="olxpt-profile-select"><option value="">Wybierz wyszukiwanie</option>${profiles.map(profile => `<option value="${profile.id}" ${profile.id === searchContext?.profile.id ? 'selected' : ''}>${suite.esc(profile.name)}</option>`).join('')}</select></label><button class="olxs-btn olxs-btn-primary" id="olxpt-profile-save">Zapisz bieżące</button><button class="olxs-btn" id="olxpt-profile-edit" ${searchContext ? '' : 'disabled'}>Edytuj</button><button class="olxs-btn olxs-btn-danger" id="olxpt-profile-delete" ${searchContext ? '' : 'disabled'}>Usuń profil</button>${profileUndo ? '<button class="olxs-btn" id="olxpt-profile-undo">Cofnij usunięcie</button>' : ''}</div><p id="olxpt-search-summary" class="olxs-help"></p><div class="olxs-row"><label class="olxs-row"><input id="olxpt-only-new" type="checkbox" ${searchOnlyNew ? 'checked' : ''} ${searchContext ? '' : 'disabled'}>Tylko nowe (także na stronie OLX)</label><button class="olxs-btn" id="olxpt-mark-reviewed" ${searchContext ? '' : 'disabled'}>Oznacz zapamiętane jako przejrzane</button><button class="olxs-btn" id="olxpt-review-undo" ${reviewUndo ? '' : 'disabled'}>Cofnij oznaczenie</button><button class="olxs-btn" id="olxpt-new-visit" ${searchContext ? '' : 'disabled'}>Zacznij nową wizytę</button></div><details><summary>Jak rozumiemy „nowe” i „ponownie wystawione”</summary><p class="olxs-help">Pamiętamy do 3000 ofert na profil, tylko z odwiedzonych stron. „Nowa” nie oznacza świeżo opublikowanej: to ID niewidziane przed tą wizytą. Wizyta trwa do zamknięcia karty lub 30 minut bezczynności; paginacja i powrót z oferty zachowują granicę. Ponowne wystawienie wymaga starszej oferty tego samego sprzedawcy i zgodnych zdjęć lub mocnych parametrów. Weryfikujemy wyłącznie migawki zapisane po otwarciu oferty lub dodaniu do Porównywarki.</p></details><div id="olxpt-search-results" class="olxs-stack"></div></div>`, onClose: () => { searchWindow = null; } });
    const body = searchWindow.body;
    body.querySelector('#olxpt-profile-select').addEventListener('change', event => { const profile = profiles.find(item => item.id === event.target.value); if (profile) selectProfile(profile); });
    body.querySelector('#olxpt-profile-save').addEventListener('click', () => editSearchProfile());
    body.querySelector('#olxpt-profile-edit').addEventListener('click', () => { if (searchContext) editSearchProfile(searchContext.profile); });
    body.querySelector('#olxpt-profile-delete').addEventListener('click', () => { if (searchContext) deleteSearchProfile(searchContext.profile); });
    body.querySelector('#olxpt-profile-undo')?.addEventListener('click', () => {
      if (restoreProfileData(profileUndo)) { profileUndo = null; waitingList = null; reprocessAll(); openSearchWindow('Przywrócono profil i jego historię.'); }
      else searchWindow.setStatus('Nie udało się przywrócić profilu.', true);
    });
    body.querySelector('#olxpt-only-new').addEventListener('change', event => { searchOnlyNew = event.target.checked; reprocessAll(); });
    body.querySelector('#olxpt-mark-reviewed').addEventListener('click', () => {
      if (!searchContext) return;
      const before = searchContext.visit, after = markSearchReviewed(before, Object.keys(searchContext.history.entries));
      if (!sessionWrite(searchContext.visitKey, after)) { searchWindow.setStatus('Nie udało się zapisać granicy wizyty.', true); return; }
      reviewUndo = { before, after }; reprocessAll(); openSearchWindow('Oznaczono zapamiętane oferty jako przejrzane. Możesz cofnąć.');
    });
    body.querySelector('#olxpt-review-undo').addEventListener('click', () => {
      if (!searchContext) return;
      const visit = undoSearchReviewed(searchContext.visit, reviewUndo);
      if (!visit || !sessionWrite(searchContext.visitKey, visit)) { searchWindow.setStatus('Nie można cofnąć: granica wizyty zmieniła się albo zapis jest niedostępny.', true); return; }
      reviewUndo = null; reprocessAll(); openSearchWindow('Cofnięto oznaczenie.');
    });
    body.querySelector('#olxpt-new-visit').addEventListener('click', () => {
      if (!searchContext) return;
      const visit = beginSearchVisit(null, searchContext.profile.id, searchContext.history, Date.now(), searchContext.profile.url);
      if (!sessionWrite(searchContext.visitKey, visit)) { searchWindow.setStatus('Nie udało się rozpocząć wizyty.', true); return; }
      reviewUndo = null; reprocessAll(); openSearchWindow('Rozpoczęto nową wizytę. Zapamiętane oferty są jej punktem odniesienia.');
    });
    body.addEventListener('click', async event => {
      const noteButton = event.target.closest('[data-search-note]');
      if (noteButton) { const offer = currentSearchRows().find(item => item.id === noteButton.dataset.searchNote); if (offer) suite.noteEditor('offer', offer.id, offer.title); return; }
      const blockButton = event.target.closest('[data-search-block]'); if (!blockButton) return;
      const id = suite.id(blockButton.dataset.searchBlock); if (!id) return;
      const panel = searchWindow; blockButton.disabled = true; panel.setStatus('Pobieranie sprzedawcy wybranej oferty…');
      const info = await resolveOffer(id);
      if (!panel.el.isConnected) return;
      blockButton.disabled = false;
      if (!info?.s) { panel.setStatus('Nie udało się ustalić sprzedawcy. Spróbuj ponownie.', true); return; }
      if (!blockSeller(info.s)) { panel.setStatus('Nie zapisano blokady. Sprawdź miejsce w pamięci przeglądarki.', true); return; }
      reprocessAll(); panel.setStatus('Dodano blokadę sprzedawcy.');
    });
    refreshSearchResults(); if (message) searchWindow.setStatus(message);
  }
  suite.listen(key => key === SEARCH_INDEX || key?.startsWith(PROFILE_PREFIX) || key?.startsWith('olxpt:v2:offer:') || key?.startsWith('olxpt:v2:note:'), () => {
    if (searchContext && !savedProfiles().some(profile => profile.id === searchContext.profile.id)) { searchContext = null; searchOnlyNew = false; }
    debScan();
  });
  function refreshVisitActivity() {
    if (!searchContext) return;
    const now = Date.now();
    if (now - searchContext.visit.lastActivityAt >= VISIT_TIMEOUT) { reprocessAll(); return; }
    if (now - searchContext.visit.lastActivityAt < 30000) return;
    searchContext.visit = { ...searchContext.visit, lastActivityAt: now };
    sessionWrite(searchContext.visitKey, searchContext.visit);
  }
  document.addEventListener('pointerdown', refreshVisitActivity, true);
  document.addEventListener('keydown', refreshVisitActivity, true);
  scan();

  /* ---- panel ---- */
  function buildPanel() {
    if (!document.body) return;
    const existingFab = document.getElementById('olxpt-fab'), existingPanel = document.getElementById('olxpt-panel');
    if (existingFab && existingPanel) return;
    existingFab?.remove(); existingPanel?.remove();
    const fab = document.createElement('button');
    fab.id = 'olxpt-fab'; fab.innerHTML = suite.icon('assistant') + '<span>Asystent</span>'; fab.title = 'OLX Asystent — filtry i wyszukiwania';
    fab.type = 'button'; fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-controls', 'olxpt-panel');
    suite.decorate(fab);
    document.body.appendChild(fab);
    /* Wspólny pasek zestawu przejmuje rolę przycisku. Stary launcher zostaje w DOM jako
       cel kliknięcia — dzięki temu cała logika otwierania panelu, aria-expanded i fokusu
       pozostaje bez zmian — ale nie zajmuje już rogu ekranu. */
    if (typeof installOlxDock === 'function') installOlxDock({
      moduleId: 'assistant',
      launcher: fab,
      read: suite.read,
      listen: suite.listen,
      onActivate: () => fab.click(),
      onNotes: () => suite.openNotebook(),
    });

    const panel = document.createElement('div');
    panel.id = 'olxpt-panel';
    suite.decorate(panel);
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'OLX Asystent — ustawienia');
    panel.innerHTML = `
      <div class="p-head">
        <span class="p-title"><b>OLX Asystent</b><small>Wyszukiwania, filtry i wygodne przeglądanie</small></span>
        <button class="p-x" title="Zamknij" aria-label="Zamknij ustawienia">✕</button>
      </div>
      <div class="p-body">
        <div class="p-overview">
          <button class="olxs-btn olxs-btn-primary" id="olxpt-search-open">Wyszukiwania i nowe oferty</button>
          <div class="p-stats" role="status" aria-live="polite" aria-label="Ogłoszenia na bieżącej liście">
            <span class="chip"><b id="olxpt-s-promo">0</b><span>Promowane</span></span>
            <span class="chip"><b id="olxpt-s-ref">0</b><span>Odświeżane</span></span>
            <span class="chip"><b id="olxpt-s-kw">0</b><span>Ukryte frazą</span></span>
            <span class="chip"><b id="olxpt-s-sel">0</b><span>Przez blokady</span></span>
          </div>
        </div>
        <section class="p-group" aria-labelledby="olxpt-reading-heading">
          <h3 class="p-sec" id="olxpt-reading-heading">Przeglądanie ofert</h3>
          <label class="tgl"><span class="t">Otwieraj w nowej karcie</span><input type="checkbox" data-k="newTab"><span class="sw"></span></label>
          <label class="tgl"><span class="t">Oznaczaj już oglądane</span><input type="checkbox" data-k="markSeen"><span class="sw"></span></label>
          <label class="tgl"><span class="t">Pokaż wiek ogłoszenia</span><input type="checkbox" data-k="showAge"><span class="sw"></span></label>
          <label class="tgl"><span class="t">Prawdziwy wiek z API</span><input type="checkbox" data-k="apiAge" aria-describedby="olxpt-age-hint"><span class="sw"></span></label>
          <div class="hint" id="olxpt-age-hint">Wiek od pierwszego wystawienia, także po odświeżeniu. Wymaga włączonego pokazywania wieku i pobrania danych OLX.</div>
        </section>
        <section class="p-group" aria-labelledby="olxpt-filters-heading">
          <h3 class="p-sec" id="olxpt-filters-heading">Filtrowanie listy</h3>
          <label class="tgl"><span class="t">Blokuj słowa w tytule</span><input type="checkbox" data-k="keywordBlock"><span class="sw"></span></label>
          <label class="tgl"><span class="t">Ukrywaj zablokowanych sprzedawców</span><input type="checkbox" data-k="sellerBlock"><span class="sw"></span></label>
          <details class="p-fold" id="olxpt-exclusions">
            <summary>Edytuj słowa i sprzedawców</summary>
            <div class="p-fold-body">
              <div class="fld"><label class="k" for="olxpt-keywords">Wykluczone słowa i frazy</label><textarea id="olxpt-keywords" data-k="keywords" aria-label="Wykluczone słowa i frazy" placeholder="Jedno słowo lub fraza na linię"></textarea></div>
              <div class="fld"><label class="k" for="olxpt-sellers">ID zablokowanych sprzedawców</label><textarea id="olxpt-sellers" data-k="sellers" aria-label="ID zablokowanych sprzedawców" placeholder="Jedno ID na linię. Usuń je, aby odblokować sprzedawcę."></textarea></div>
              <div class="hint">Wykluczenia działają, gdy odpowiedni przełącznik jest włączony.</div>
            </div>
          </details>
          <div class="p-modes">
            <div class="fld">
              <label class="k" for="olxpt-promoted-mode">Promowane („Wyróżnione”)</label>
              <select data-k="promotedMode" id="olxpt-promoted-mode">
                <option value="off">Nie ruszaj</option>
                <option value="dim">Wygaś + etykieta PROMO</option>
                <option value="hide">Ukryj całkowicie</option>
              </select>
            </div>
            <div class="fld">
              <label class="k" for="olxpt-refreshed-mode">Odświeżane („Odświeżono”)</label>
              <select data-k="refreshedMode" id="olxpt-refreshed-mode">
                <option value="off">Nie ruszaj</option>
                <option value="flag">Oznacz ♻ na karcie</option>
                <option value="dim">Wygaś</option>
                <option value="hide">Ukryj całkowicie</option>
              </select>
            </div>
          </div>
        </section>
        <details class="p-fold" id="olxpt-more-settings">
          <summary>Więcej ustawień i skróty</summary>
          <div class="p-fold-body">
            <label class="tgl"><span class="t">Usuwaj reklamy (sloty/bannery)</span><input type="checkbox" data-k="removeAds"><span class="sw"></span></label>
            <div class="hotkeys"><span><kbd>Alt</kbd> + klik — zablokuj sprzedawcę</span><span><kbd>Ctrl</kbd> + <kbd>Alt</kbd> + klik — dodaj wykluczenie tytułu</span></div>
            <div class="p-acts">
              <button class="act" data-act="clearSeen">Wyczyść „oglądane”</button>
              <button class="act" data-act="clearSellers">Odblokuj sprzedawców</button>
            </div>
          </div>
        </details>
        <div class="hint" id="olxpt-api-status" role="status"></div>
        <div class="p-acts"><button class="act" data-act="retryApi" hidden>Ponów pobieranie danych</button></div>
      </div>
      <div class="p-footer"><div id="olxpt-theme-control"></div><span class="hint">Ustawienia zapisują się po zmianie.</span></div>
    `;
    document.body.appendChild(panel);
    panel.querySelector('#olxpt-theme-control').appendChild(suite.themeControl());
    /* Zamknięcie panelu oddaje fokus zakładce paska; ukryty launcher fokusu nie przyjmie. */
    const closeSettings = () => { panel.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); (typeof olxDockEntry === 'function' ? olxDockEntry('assistant', fab) : fab)?.focus(); };
    fab.addEventListener('click', () => { const open = panel.classList.toggle('open'); fab.setAttribute('aria-expanded', String(open)); if (open) panel.querySelector('#olxpt-search-open').focus(); });
    panel.querySelector('.p-x').addEventListener('click', closeSettings);
    panel.addEventListener('keydown', event => { if (event.key === 'Escape') { event.stopPropagation(); closeSettings(); } });
    panel.querySelector('#olxpt-search-open').addEventListener('click', () => { panel.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); openSearchWindow(); });

    panel.querySelectorAll('[data-k]').forEach(el => {
      const k = el.dataset.k;
      if (k === 'keywords') el.value = keywords.join('\n');
      else if (k === 'sellers') el.value = [...blockedSellers].join('\n');
      else if (el.type === 'checkbox') el.checked = !!cfg[k];
      else el.value = cfg[k];
      if (k === 'keywords' || k === 'sellers') {
        fieldBaselines.set(el, { text: el.value, values: k === 'keywords' ? [...keywords] : [...blockedSellers] });
        el.addEventListener('input', () => el.setCustomValidity(''));
      }
      el.addEventListener('change', () => {
        if (k === 'keywords' || k === 'sellers') {
          const lines = el.value.split('\n').map(s => s.trim()).filter(Boolean);
          if (k === 'sellers' && lines.some(line => numericId(line) === null)) {
            el.setCustomValidity('Wpisz dodatnie liczbowe ID sprzedawcy, po jednym w każdej linii.'); el.reportValidity(); return;
          }
          const key = k === 'sellers' ? LS.sellers : LS.keywords;
          const normalize = k === 'sellers' ? normalizeIds : normalizeKeywords;
          const fresh = k === 'keywords' ? currentKeywords() : normalize(lsGet(key, []));
          const merged = mergeEditedList(fresh, fieldBaselines.get(el)?.values || [], normalize(lines));
          const zapis = k === 'keywords' ? saveKeywords(merged) : { ok: lsSet(key, merged), powod: 'miejsce' };
          if (!zapis.ok) {
            el.setCustomValidity(powodZapisu(zapis.powod)); el.reportValidity(); return;
          }
          el.setCustomValidity(''); el.value = merged.join('\n');
          fieldBaselines.set(el, { text: el.value, values: merged });
          reloadSharedState();
        }
        else {
          const previous = cfg[k]; cfg[k] = el.type === 'checkbox' ? el.checked : el.value;
          const zapisCfg = saveCfg();
          if (!zapisCfg.ok) { cfg[k] = previous; syncPanelFields(); alert(powodZapisu(zapisCfg.powod)); return; }
        }
        if (k === 'removeAds') applyAdsPref();   // klasa na <html>, bez przeładowania strony
        reprocessAll();
      });
    });
    panel.querySelector('[data-act="clearSeen"]').addEventListener('click', () => {
      if (lsSet(LS.seen, [])) { seen = new Set(); reprocessAll(); }
    });
    panel.querySelector('[data-act="clearSellers"]').addEventListener('click', () => {
      reloadSharedState();
      if (blockedSellers.size && !confirm(`Usunąć wszystkie blokady (${blockedSellers.size})? Pojedynczego sprzedawcę odblokujesz kasując jego ID z pola wyżej.`)) return;
      if (lsSet(LS.sellers, [])) { blockedSellers = new Set(); syncPanelFields(); reprocessAll(); }
    });
    panel.querySelector('[data-act="retryApi"]').addEventListener('click', () => {
      for (const card of getCards()) if (cardStates.get(card)?.apiError) cardStates.delete(card);
      scan();
    });
    updatePanelStats();   // panel powstaje po pierwszym skanie — pokaż aktualne liczby od razu
    renderSearchSummary();
  }
  // odświeża WSZYSTKIE pola panelu ze stanu — używane po zmianach spoza panelu
  // (Alt+klik, komenda z menu Tampermonkey, nawigacja SPA)
  function syncPanelFields() {
    const panel = document.getElementById('olxpt-panel');
    if (!panel) return;
    panel.querySelectorAll('[data-k]').forEach(el => {
      const k = el.dataset.k;
      if (k === 'keywords' || k === 'sellers') {
        const baseline = fieldBaselines.get(el);
        // Zewnętrzna zmiana nie kasuje tekstu, który użytkownik właśnie edytuje.
        if (baseline && el.value !== baseline.text) return;
        const values = k === 'keywords' ? [...keywords] : [...blockedSellers];
        el.value = values.join('\n'); fieldBaselines.set(el, { text: el.value, values });
      }
      else if (el.type === 'checkbox') el.checked = !!cfg[k];
      else el.value = cfg[k];
    });
  }
  function updatePanelStats() {
    stats = { promoted: 0, refreshed: 0, hiddenKeyword: 0, hiddenSeller: 0, apiError: 0, apiPending: 0 };
    for (const card of getCards()) {
      const state = cardStates.get(card);
      if (!state || !isCurrentCard(card, state)) continue;
      for (const key of Object.keys(stats)) if (state[key]) stats[key]++;
    }
    const p = document.getElementById('olxpt-s-promo'); if (!p) return;
    const text = (id, value) => { const el = document.getElementById(id); if (el && el.textContent !== String(value)) el.textContent = String(value); };
    text('olxpt-s-promo', stats.promoted); text('olxpt-s-ref', stats.refreshed);
    text('olxpt-s-kw', stats.hiddenKeyword); text('olxpt-s-sel', stats.hiddenSeller);
    const messages = [];
    if (stats.apiPending) messages.push(`Pobieranie danych: ${stats.apiPending} ofert.`);
    if (stats.apiError) messages.push(`Brak części danych API: ${stats.apiError} ofert. Blokada sprzedawcy lub wiek mogą być niepełne.`);
    text('olxpt-api-status', messages.join(' '));
    const retry = document.querySelector('[data-act="retryApi"]');
    if (retry) retry.hidden = !stats.apiError;
  }

  buildPanel();

  GM_registerMenuCommand('Ustawienia OLX Asystenta', () => { buildPanel(); document.getElementById('olxpt-panel')?.classList.add('open'); document.getElementById('olxpt-fab')?.setAttribute('aria-expanded', 'true'); });
  GM_registerMenuCommand('Zapisane wyszukiwania i nowe oferty', openSearchWindow);
  /* ⚠️ Ten sam rygor co w panelu: nieudany zapis cofa zmianę i mówi dlaczego. Wcześniej
     ustawienie zmieniało się tylko w pamięci i wracało po odświeżeniu strony. */
  GM_registerMenuCommand('Przełącz ukrywanie promowanych', () => {
    const previous = cfg.promotedMode;
    cfg.promotedMode = previous === 'hide' ? 'dim' : 'hide';
    const zapis = saveCfg();
    if (!zapis.ok) { cfg.promotedMode = previous; alert(powodZapisu(zapis.powod)); return; }
    syncPanelFields();
    reprocessAll();
  });
})();
