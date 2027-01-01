// ==UserScript==
// @name         Kick Auto-Claim: Daily Rewards & Drops
// @name:pl      Kick: Automatyczny odbiór nagród dziennych i dropów
// @namespace    http://tampermonkey.net/
// @version      1.0.5
// @description  Auto-claims Kick.com daily reward, event challenges (e.g. reward cases) AND drop rewards via the private gamification/drops API (exact status + server reset time). Persistent state, multi-tab safe.
// @description:pl Automatycznie odbiera codzienną nagrodę, wyzwania wydarzeń (np. skrzynki) ORAZ nagrody z dropów na Kick.com przez prywatne API (dokładny status + czas resetu z serwera). Trwały stan, bezpieczny przy wielu kartach.
// @author       Premiumsmart
// @license      MIT
// @match        https://kick.com/*
// @icon         https://kick.com/favicon.ico
// @grant        none
// @noframes
// @run-at       document-end
// @downloadURL https://openuserjs.org/install/premiumsmart/Kick_Auto-Claim_Daily_Rewards_Drops.user.js
// @updateURL https://openuserjs.org/meta/premiumsmart/Kick_Auto-Claim_Daily_Rewards_Drops.meta.js
// ==/UserScript==

(function () {
    'use strict';

    // =================================================================
    // ENDPOINTY (wyciągnięte z bundli kick.com + zweryfikowane na żywo):
    //
    // DAILY REWARD (ruletka emote/badge):
    //   GET  https://web.kick.com/api/v1/gamification/challenges
    //        → { data:[ {recurrence:"daily", status, condition:{threshold,progress}, window:{ends_at}, ...} ], message }
    //        status: "in_progress" | "claimable" | "claimed"
    //        Od 12.11.2026 lista ma też wyzwania wydarzeń (featured:true + active_period),
    //        np. „Sunset Reward Case” — 3 h oglądania dziennie; ten sam claim po id.
    //   POST https://web.kick.com/api/v1/gamification/challenges/{id}/claim
    //
    // DROPS (nagrody z kampanii, np. wpisy loteryjne / przedmioty):
    //   GET  https://web.kick.com/api/v1/drops/progress
    //        → { data:[ {id, name, status, progress_units, rewards:[{id, name, claimed, required_units}]} ], message }
    //        status kampanii: "active"/"in_progress" ... | "expired"
    //        nagroda gotowa = claimed:false ORAZ campaign.progress_units >= reward.required_units
    //   POST https://web.kick.com/api/v1/drops/claim  body {reward_id, campaign_id}
    //
    // Auth (wspólny): cookie sesji (domain .kick.com, leci przy credentials:'include')
    //   + Authorization: Bearer {cookie session_token} (nie httpOnly) + x-app-platform: web
    // =================================================================
    const API = 'https://web.kick.com/api/v1';
    const EP_CHALLENGES  = API + '/gamification/challenges';
    const EP_CH_CLAIM    = (id) => `${API}/gamification/challenges/${encodeURIComponent(id)}/claim`;
    const EP_DROPS       = API + '/drops/progress';
    const EP_DROPS_CLAIM = API + '/drops/claim';

    const LOG = '[Kick Reward+]';
    const log = (...a) => console.log(LOG, ...a);
    const TAB_ID = Math.random().toString(36).slice(2);
    const REQUEST_TIMEOUT_MS = 20_000;
    let currentSessionToken = null;
    let currentSessionKey = null;

    // -----------------------------------------------------------------
    // WSPÓLNE: auth + fetch
    // -----------------------------------------------------------------
    function sessionToken() {
        const m = document.cookie.match(/(?:^|;\s*)session_token=([^;]+)/);
        try { return m ? decodeURIComponent(m[1]) : null; }
        catch (e) { return null; }
    }
    async function prepareSession() {
        const token = sessionToken();
        if (!token) { currentSessionToken = null; currentSessionKey = null; return null; }
        if (token !== currentSessionToken) {
            // Stan innej sesji nie może blokować odbioru. Token zostaje tylko w pamięci;
            // w localStorage trafia jednokierunkowy skrót, nigdy poświadczenie.
            const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
            if (sessionToken() !== token) return null;
            currentSessionKey = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
            currentSessionToken = token;
        }
        return token;
    }
    function apiHeaders(extra, tok) {
        const h = Object.assign({ 'Accept': 'application/json', 'x-app-platform': 'web' }, extra || {});
        if (tok) h['Authorization'] = 'Bearer ' + tok;
        return h;
    }
    async function apiRequest(url, method, body) {
        const token = sessionToken();
        if (!token) throw new Error('Brak sesji Kick');
        const controller = new AbortController();
        let timeout;
        try {
            return await Promise.race([
                (async () => {
                    const r = await fetch(url, {
                        method, credentials: 'include', signal: controller.signal,
                        headers: apiHeaders(method === 'POST' ? { 'Content-Type': 'application/json' } : {}, token),
                        ...(method === 'POST' ? { body: body ? JSON.stringify(body) : null } : {}),
                    });
                    let data = null;
                    try { data = await r.json(); }
                    catch (e) { if (r.ok && method === 'GET') throw new Error('Niepoprawna odpowiedź JSON'); }
                    if (sessionToken() !== token) throw new Error('Sesja Kick zmieniła się podczas żądania');
                    return { ok: r.ok, status: r.status, headers: r.headers, json: async () => data };
                })(),
                new Promise((_, reject) => {
                    timeout = setTimeout(() => {
                        controller.abort();
                        reject(new Error('API nie odpowiedziało w ciągu 20 s'));
                    }, REQUEST_TIMEOUT_MS);
                }),
            ]);
        } finally { clearTimeout(timeout); }
    }
    const apiGet = (url) => apiRequest(url, 'GET');
    const apiPost = (url, body) => apiRequest(url, 'POST', body);

    // -----------------------------------------------------------------
    // WSPÓLNE: stan trwały (localStorage) — kluczowany per-funkcja,
    // współdzielony między kartami. writeState = immutable (nowy obiekt).
    // -----------------------------------------------------------------
    const readState = (key) => {
        try {
            const s = JSON.parse(localStorage.getItem(key));
            return s && !Array.isArray(s) && currentSessionKey && sessionToken() === currentSessionToken && s.sessionKey === currentSessionKey ? s : {};
        }
        catch (e) { return {}; }
    };
    const writeState = (key, patch) => {
        const next = Object.assign({}, readState(key), patch, { sessionKey: currentSessionKey });
        try { localStorage.setItem(key, JSON.stringify(next)); }
        catch (e) { log('Nie można zapisać stanu w localStorage.'); }
        return next;
    };
    const inBackoff  = (key) => { const s = readState(key); return typeof s.backoffUntil === 'number' && Date.now() < s.backoffUntil; };
    const setBackoff = (key, ms) => writeState(key, { backoffUntil: Date.now() + ms });

    // -----------------------------------------------------------------
    // WSPÓLNE: blokada multi-tab (per-funkcja, z tokenem właściciela).
    // release/refresh tylko na WŁASNYM locku; po zapisie read-back.
    // -----------------------------------------------------------------
    const LOCK_TTL_MS = 60_000;
    const readLock = (key) => { try { return JSON.parse(localStorage.getItem(key)) || null; } catch (e) { return null; } };
    const ownsLock = (key) => { const l = readLock(key); return !!l && l.tab === TAB_ID && Date.now() - l.ts < LOCK_TTL_MS; };
    function acquireLock(key) {
        const now = Date.now();
        const held = readLock(key);
        if (held && held.tab !== TAB_ID && now - held.ts < LOCK_TTL_MS) return false;
        try { localStorage.setItem(key, JSON.stringify({ ts: now, tab: TAB_ID })); } catch (e) { return false; }
        return ownsLock(key);
    }
    const refreshLock = (key) => { if (ownsLock(key)) { try { localStorage.setItem(key, JSON.stringify({ ts: Date.now(), tab: TAB_ID })); } catch (e) {} } };
    const releaseLock = (key) => { const l = readLock(key); if (l && l.tab === TAB_ID) { try { localStorage.removeItem(key); } catch (e) {} } };

    async function withModuleLock(key, run, retry) {
        // Web Locks zapewnia atomowe wykluczanie. Stary lock pozostaje dla kart v1.0.3.
        try {
            if (navigator.locks && typeof navigator.locks.request === 'function') {
                return await navigator.locks.request(key, { ifAvailable: true }, lock => lock ? run() : retry());
            }
            return await run();
        } catch (e) { log('Błąd blokady modułu:', e.message); retry(); }
    }

    // Uniwersalny scheduler: jeden timer per-funkcja (klucz), clamp na sensowny zakres.
    const timers = {};
    const nextChecks = {};
    function scheduleNext(name, fn, ms, minMs, maxMs) {
        const delay = Math.max(minMs, Math.min(Number.isFinite(ms) ? ms : maxMs, maxMs));
        if (timers[name]) clearTimeout(timers[name]);
        nextChecks[name] = Date.now() + delay;
        timers[name] = setTimeout(() => { delete timers[name]; delete nextChecks[name]; void fn(); }, delay);
    }

    // -----------------------------------------------------------------
    // CICHE ODŚWIEŻENIE UI PO ODBIORZE (bez otwierania panelu).
    // Navbar Kicka czyta stan nagrody z cache React Query. Po naszym odbiorze
    // przez API ten cache jest nieświeży → ikona dalej miga. Robimy dokładnie
    // to, co Kick po ręcznym odbiorze: unieważniamy zapytanie o nagrody w jego
    // cache → navbar sam pobiera świeży stan i pokazuje „odebrane".
    // Klucz potwierdzony na żywo: ["Gamification","getChallenges", ...] (2 warianty).
    // @grant none → skrypt działa w kontekście strony, więc ma dostęp do fiberów React.
    // -----------------------------------------------------------------
    function findKickQueryClient() {
        try {
            const seen = new Set();
            for (const el of document.querySelectorAll('body *')) {
                const k = Object.keys(el).find((x) => x.startsWith('__reactFiber$') || x.startsWith('__reactInternalInstance$'));
                let f = k ? el[k] : null, d = 0;
                while (f && d < 80) {
                    if (seen.has(f)) break;
                    seen.add(f);
                    const mp = f.memoizedProps;
                    if (mp && mp.client && typeof mp.client.getQueryCache === 'function' && typeof mp.client.invalidateQueries === 'function') return mp.client;
                    f = f.return; d++;
                }
            }
        } catch (e) {}
        return null;
    }
    let uiRefreshTimer = null;
    async function refreshRewardUI(attempt = 0) {
        clearTimeout(uiRefreshTimer);
        let timeout;
        try {
            const qc = findKickQueryClient();
            if (qc) {
                // prefiks pasuje do obu wariantów zapytania (...,true,false) i (...,true,true)
                const key = ['Gamification', 'getChallenges'];
                await Promise.race([
                    qc.invalidateQueries({ queryKey: key }, { throwOnError: true }),
                    new Promise((_, reject) => { timeout = setTimeout(() => reject(new Error('Timeout odświeżenia wskaźnika')), REQUEST_TIMEOUT_MS); }),
                ]);
                return true;
            }
            log('[daily] Nie znaleziono cache Kicka; stan serwera pozostaje niezależny od wskaźnika.');
        } catch (e) { log('[daily] Nie udało się odświeżyć wskaźnika:', e.message); }
        finally { clearTimeout(timeout); }
        // Krótkie ponowienie tylko GET Kicka, nigdy ponowne odebranie nagrody.
        if (attempt < 2) uiRefreshTimer = setTimeout(() => { void refreshRewardUI(attempt + 1); }, 5000);
        return false;
    }

    // =================================================================
    // MODUŁ 1 — DAILY REWARD
    // =================================================================
    const D_STATE = 'psKickDailyReward';   // { claimedUntil, backoffUntil, lastReward, lastClaimAt }
    const D_LOCK  = 'psKickDailyRewardLock';
    const D_POLL_IDLE_MS   = 15 * 60_000;
    const D_POLL_NEAR_MS   = 30_000;
    const D_ERROR_BACKOFF_MS = 30 * 60_000;
    const D_FALLBACK_RESET = { h: 0, m: 2 }; // 00:02 UTC gdy API nie poda ends_at
    let dailyRunning = false;

    const dailyClaimedNow = () => { const s = readState(D_STATE); return typeof s.claimedUntil === 'number' && Date.now() < s.claimedUntil; };
    const dailySchedule = (ms) => scheduleNext('daily', dailyCycle, ms, 1000, 6 * 60 * 60_000);

    function fallbackResetMs(from = Date.now()) {
        const d = new Date(from);
        return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1, D_FALLBACK_RESET.h, D_FALLBACK_RESET.m, 0, 0);
    }
    function dailyResetMs(ch) {
        const ends = ch && ch.window && ch.window.ends_at;
        const t = ends ? Date.parse(ends) : NaN;
        return Number.isFinite(t) ? t + 60_000 : fallbackResetMs();
    }
    const dailyRewardName = (o) => {
        try {
            const w = o && (o.winner || o.reward || (o.data && (o.data.winner || o.data.reward)));
            if (!w) return null;
            const name = w.name || w.title || w.emote_name || w.label;
            if (typeof name === 'string' && name.trim()) return name.trim();
            const match = String(w.card_url || '').match(/\/cards\/([^/?#]+?)_[A-Za-z]+_card_/);
            return match ? decodeURIComponent(match[1]).replace(/_/g, ' ') : null;
        }
        catch (e) { return null; }
    };

    function recordDailyClaim(ch, claimedAt) {
        const reset = dailyResetMs(ch);
        const prior = readState(D_STATE);
        const sameChallenge = prior.challengeId === ch.id;
        const winner = ch.winner || (sameChallenge ? prior.lastWinner : null) || null;
        const next = writeState(D_STATE, {
            challengeId: ch.id, claimedUntil: reset, backoffUntil: 0,
            lastReward: dailyRewardName({ winner }), lastRewardRarity: winner && winner.rarity || null,
            lastWinner: winner,
            lastClaimAt: claimedAt || (sameChallenge ? prior.lastClaimAt : null) || null,
        });
        void refreshRewardUI();
        return next;
    }

    // Od 12.11.2026 obok nagrody dnia są wyzwania wydarzeń, też z recurrence "daily", ale
    // z featured:true i active_period. Nagroda dnia = dzienne wyzwanie bez tych cech
    // (dopiero gdy takiego nie ma — pierwsze dzienne); resztą zajmuje się moduł wydarzeń.
    const challengeList = (j) => {
        const list = Array.isArray(j) ? j : j && (j.data || j.challenges);
        return Array.isArray(list) ? list : null;
    };
    const isEventChallenge = (c) => !!(c && (c.featured || c.active_period));
    function pickDaily(list) {
        const daily = list.filter(c => c && c.recurrence === 'daily');
        return daily.find(c => !isEventChallenge(c)) || daily[0] || null;
    }
    const pickEvents = (list, main) => list.filter(c => c && c.id && !(main && c.id === main.id));

    async function getChallengeList() {
        const r = await apiGet(EP_CHALLENGES);
        if (!r.ok) throw new Error('challenges HTTP ' + r.status);
        const list = challengeList(await r.json());
        if (!list) throw new Error('Nieznany format listy daily');
        return list;
    }
    async function getDailyChallenge() {
        return pickDaily(await getChallengeList());
    }

    async function dailyCycle() {
        return withModuleLock(D_LOCK, runDailyCycle, () => dailySchedule(D_POLL_NEAR_MS));
    }
    async function runDailyCycle() {
        if (dailyRunning) return;
        dailyRunning = true;
        let token = sessionToken();
        try {
            token = await prepareSession();
            if (!token) return dailySchedule(D_POLL_IDLE_MS);
            watchRewardCache();
            if (dailyClaimedNow()) return dailySchedule(readState(D_STATE).claimedUntil - Date.now());
            if (inBackoff(D_STATE)) return dailySchedule(readState(D_STATE).backoffUntil - Date.now());
            if (!acquireLock(D_LOCK)) return dailySchedule(D_POLL_NEAR_MS);
            const ch = await getDailyChallenge();

            if (!ch) { log('[daily] Brak dziennej nagrody w API. Za 15 min.'); return dailySchedule(D_POLL_IDLE_MS); }
            const reset = dailyResetMs(ch);

            if (ch.status === 'claimed') {
                recordDailyClaim(ch);
                log('[daily] Dziś już odebrane. Reset:', new Date(reset).toLocaleString());
                return dailySchedule(reset - Date.now());
            }
            if (ch.status === 'claimable') {
                const expires = Date.parse(ch.window && ch.window.ends_at);
                if (!ch.id || !Number.isFinite(expires) || expires <= Date.now()) return dailySchedule(D_POLL_NEAR_MS);
                if (dailyClaimedNow()) return dailySchedule(readState(D_STATE).claimedUntil - Date.now());
                if (!ownsLock(D_LOCK)) return dailySchedule(D_POLL_NEAR_MS);
                if (sessionToken() !== token) return dailySchedule(3000);
                refreshLock(D_LOCK);
                log('[daily] Nagroda gotowa — odbieram.');
                try {
                    const cr = await apiPost(EP_CH_CLAIM(ch.id));
                    if (!cr.ok) {
                        // Inny odbiorca (np. VPS) mógł zdążyć między naszym GET a POST.
                        const latest = await getDailyChallenge();
                        if (sessionToken() !== token) return dailySchedule(3000);
                        if (latest && latest.id === ch.id && latest.status === 'claimed') {
                            recordDailyClaim(latest);
                            return dailySchedule(dailyResetMs(latest) - Date.now());
                        }
                        throw new Error('claim HTTP ' + cr.status);
                    }
                    const claimedAt = Date.now();
                    recordDailyClaim(ch, claimedAt);
                    // Co wypadło? Nazwa/rzadkość są w challenge.winner PO odebraniu (nie w odpowiedzi
                    // POST), więc dopytujemy jeszcze raz GET i czytamy winnera.
                    try {
                        const ch2 = await getDailyChallenge();
                        if (ch2 && ch2.id === ch.id && ch2.status === 'claimed' && sessionToken() === token) {
                            recordDailyClaim(ch2, claimedAt);
                        }
                    } catch (e) { log('[daily] Odbiór zapisany, ale nie udało się odczytać szczegółów nagrody.'); }
                    if (sessionToken() !== token) return dailySchedule(3000);
                    const s = readState(D_STATE);
                    log('[daily] Odebrano!', s.lastReward ? `Wypadło: ${s.lastReward}` : 'Nazwa nagrody niedostępna.', s.lastRewardRarity || '', '— reset:', new Date(reset).toLocaleString());
                    return dailySchedule(reset - Date.now());
                } catch (e) {
                    if (sessionToken() !== token) return dailySchedule(3000);
                    log('[daily] Claim nie przeszedł (', e.message, ') — za 30 min.');
                    setBackoff(D_STATE, D_ERROR_BACKOFF_MS);
                    return dailySchedule(D_ERROR_BACKOFF_MS);
                }
            }
            if (ch.status !== 'in_progress') throw new Error('Nieznany status daily');
            const cond = ch.condition || {};
            if (!Number.isFinite(cond.threshold) || !Number.isFinite(cond.progress)) throw new Error('Brak postępu daily');
            const remaining = Math.max(0, (cond.threshold || 0) - (cond.progress || 0));
            log(`[daily] Zablokowana — zostało ~${remaining} min oglądania.`);
            return dailySchedule(Math.min(D_POLL_IDLE_MS, Math.max(D_POLL_NEAR_MS, remaining * 60_000)));
        } catch (e) {
            if (sessionToken() !== token) return dailySchedule(3000);
            log('[daily] API niedostępne (', e.message, ') — za 30 min.');
            setBackoff(D_STATE, D_ERROR_BACKOFF_MS);
            return dailySchedule(D_ERROR_BACKOFF_MS);
        } finally {
            dailyRunning = false;
            releaseLock(D_LOCK);
        }
    }

    // =================================================================
    // MODUŁ 2 — DROPS
    // Poll listy ekwipunku; odbierz każdą nagrodę, która jest zdobyta,
    // ale jeszcze nieodebrana. Serwer i tak odrzuci przedwczesny claim,
    // ale my i tak pytamy tylko o realnie zdobyte (progress_units>=required).
    // =================================================================
    const DR_STATE = 'psKickDrops';        // { backoffUntil }
    const DR_LOCK  = 'psKickDropsLock';
    const DR_POLL_ACTIVE_MS = 8 * 60_000;   // jest aktywna kampania → sprawdzaj częściej
    const DR_POLL_IDLE_MS   = 60 * 60_000;  // brak aktywnych kampanii → rzadko
    const DR_ERROR_BACKOFF_MS = 30 * 60_000;
    let dropsRunning = false;

    const dropsSchedule = (ms) => scheduleNext('drops', dropsCycle, ms, 1000, 6 * 60 * 60_000);
    const isActiveCampaign = (c) => {
        if (!c || !c.id || typeof c.status !== 'string' || ['expired', 'ended'].includes(c.status)) return false;
        if (Date.parse(c.starts_at) > Date.now() || Date.parse(c.ends_at) <= Date.now()) return false;
        return !(c.connect_url && c.user_app_connected !== true);
    };
    const rewardEarned = (c, rw) => {
        if (!rw || !rw.id || rw.claimed !== false) return false;
        if (Number.isFinite(rw.required_units) && Number.isFinite(c.progress_units)) {
            return rw.required_units >= 0 && c.progress_units >= rw.required_units;
        }
        return typeof rw.progress === 'number' && rw.progress >= 1;
    };
    function retryAfterMs(response, fallback) {
        const value = response.headers && response.headers.get('Retry-After');
        if (!value) return fallback;
        const ms = /^\d+(\.\d+)?$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
        return Number.isFinite(ms) ? Math.max(1000, ms) : fallback;
    }

    async function dropsCycle() {
        return withModuleLock(DR_LOCK, runDropsCycle, () => dropsSchedule(D_POLL_NEAR_MS));
    }
    async function runDropsCycle() {
        if (dropsRunning) return;
        dropsRunning = true;
        let token = sessionToken();
        try {
            token = await prepareSession();
            if (!token) return dropsSchedule(DR_POLL_IDLE_MS);
            if (inBackoff(DR_STATE)) return dropsSchedule(readState(DR_STATE).backoffUntil - Date.now());
            if (!acquireLock(DR_LOCK)) return dropsSchedule(D_POLL_NEAR_MS);
            const r = await apiGet(EP_DROPS);
            if (!r.ok) throw new Error('drops HTTP ' + r.status);
            const j = await r.json();
            const campaigns = j && j.data;
            if (!Array.isArray(campaigns)) throw new Error('Nieznany format listy dropów');
            const active = campaigns.filter(isActiveCampaign);

            let anyClaimed = false;

            for (const c of active) {
                for (const rw of (Array.isArray(c.rewards) ? c.rewards : [])) {
                    if (!rewardEarned(c, rw) || !isActiveCampaign(c)) continue;
                    if (!ownsLock(DR_LOCK)) return dropsSchedule(D_POLL_NEAR_MS);
                    if (sessionToken() !== token) return dropsSchedule(3000);
                    refreshLock(DR_LOCK);
                    try {
                        const cr = await apiPost(EP_DROPS_CLAIM, { reward_id: rw.id, campaign_id: c.id });
                        if (cr.ok) { anyClaimed = true; log(`[drops] Odebrano: "${rw.name}" z kampanii "${c.name}".`); }
                        else {
                            log(`[drops] Claim odrzucony (${cr.status}) dla "${rw.name}" (${c.name}).`);
                            if ([401, 403, 429].includes(cr.status) || cr.status >= 500) {
                                const delay = retryAfterMs(cr, DR_ERROR_BACKOFF_MS);
                                setBackoff(DR_STATE, delay);
                                return dropsSchedule(delay);
                            }
                        }
                    } catch (e) {
                        log('[drops] Błąd claim (', e.message, ') dla', rw.name);
                        if (sessionToken() !== token) return dropsSchedule(3000);
                        setBackoff(DR_STATE, DR_ERROR_BACKOFF_MS);
                        return dropsSchedule(DR_ERROR_BACKOFF_MS);
                    }
                }
            }

            if (anyClaimed) writeState(DR_STATE, { backoffUntil: 0 });
            // Aktywna kampania z niedobitymi nagrodami → sprawdzaj co 8 min (odbierzemy zaraz po dobiciu).
            // Aktywna, wszystko dobite → też co 8 min (mogą dojść nowe progi). Brak aktywnych → co 60 min.
            return dropsSchedule(active.length ? DR_POLL_ACTIVE_MS : DR_POLL_IDLE_MS);
        } catch (e) {
            if (sessionToken() !== token) return dropsSchedule(3000);
            log('[drops] API niedostępne (', e.message, ') — za 30 min.');
            setBackoff(DR_STATE, DR_ERROR_BACKOFF_MS);
            return dropsSchedule(DR_ERROR_BACKOFF_MS);
        } finally {
            dropsRunning = false;
            releaseLock(DR_LOCK);
        }
    }

    // =================================================================
    // MODUŁ 3 — WYZWANIA WYDARZEŃ (od 1.0.5)
    // Ten sam endpoint i ten sam POST claim po id co nagroda dnia. Każde wyzwanie ma własne
    // okno (window.ends_at, doba UTC) i własną przerwę po błędzie, więc nieudany odbiór
    // skrzynki nie wstrzymuje nagrody dnia ani innych wydarzeń. Id wyzwania jest stałe
    // przez całe wydarzenie — „odebrane” liczy się w obrębie okna.
    // =================================================================
    const E_STATE = 'psKickEventRewards';   // { backoffUntil, failUntil:{[id]:ms}, claims:{[id]:{...}} }
    const E_LOCK  = 'psKickEventRewardsLock';
    const E_POLL_ACTIVE_MS = 15 * 60_000;   // wydarzenie trwa i nabija czas
    const E_POLL_QUIET_MS  = 60 * 60_000;   // brak wydarzeń albo wszystko odebrane
    const E_KEEP_MS = 7 * 24 * 60 * 60_000; // tyle trzymamy wpisy o odebranych wydarzeniach
    let eventsRunning = false;
    let lastEventCacheWake = 0;

    const eventsSchedule = (ms) => scheduleNext('events', eventsCycle, ms, 1000, 6 * 60 * 60_000);
    const eventLabel = (ch) => `„${ch.name || ch.id}”`;
    const eventClaims = () => readState(E_STATE).claims || {};
    function eventFailUntil(id) {
        const until = (readState(E_STATE).failUntil || {})[id];
        return typeof until === 'number' ? until : 0;
    }
    function setEventFail(id) {
        const now = Date.now();
        const failUntil = {};
        for (const [key, until] of Object.entries(readState(E_STATE).failUntil || {})) {
            if (typeof until === 'number' && until > now) failUntil[key] = until;
        }
        failUntil[id] = now + D_ERROR_BACKOFF_MS;
        writeState(E_STATE, { failUntil });
    }
    function recordEventClaim(ch, claimedAt) {
        const prior = eventClaims();
        const before = prior[ch.id];
        const sameWindow = !!before && before.claimedUntil === dailyResetMs(ch);
        const winner = ch.winner || (sameWindow ? before.winner : null) || null;
        const entry = {
            name: ch.name || null, claimedUntil: dailyResetMs(ch),
            reward: dailyRewardName({ winner }), rarity: winner && winner.rarity || null, winner,
            claimedAt: claimedAt || (sameWindow ? before.claimedAt : null) || null,
        };
        if (before && JSON.stringify(before) === JSON.stringify(entry)) return false;
        const claims = {};
        for (const [key, value] of Object.entries(prior)) {
            if (value && value.claimedUntil > Date.now() - E_KEEP_MS) claims[key] = value;
        }
        claims[ch.id] = entry;
        writeState(E_STATE, { claims });
        void refreshRewardUI();
        return true;
    }

    async function eventsCycle() {
        return withModuleLock(E_LOCK, runEventsCycle, () => eventsSchedule(D_POLL_NEAR_MS));
    }
    async function runEventsCycle() {
        if (eventsRunning) return;
        eventsRunning = true;
        let token = sessionToken();
        try {
            token = await prepareSession();
            if (!token) return eventsSchedule(E_POLL_QUIET_MS);
            if (inBackoff(E_STATE)) return eventsSchedule(readState(E_STATE).backoffUntil - Date.now());
            if (!acquireLock(E_LOCK)) return eventsSchedule(D_POLL_NEAR_MS);
            const list = await getChallengeList();
            if (sessionToken() !== token) return eventsSchedule(3000);
            let next = E_POLL_QUIET_MS;
            for (const ch of pickEvents(list, pickDaily(list))) {
                if (ch.status === 'claimed') { recordEventClaim(ch); continue; }
                if (ch.status === 'in_progress') {
                    const cond = ch.condition || {};
                    const known = Number.isFinite(cond.threshold) && Number.isFinite(cond.progress);
                    const remaining = known ? Math.max(0, cond.threshold - cond.progress) : null;
                    if (known) log(`[wydarzenie] ${eventLabel(ch)} — zostało ~${remaining} min oglądania.`);
                    next = Math.min(next, known ? Math.min(E_POLL_ACTIVE_MS, Math.max(D_POLL_NEAR_MS, remaining * 60_000)) : E_POLL_ACTIVE_MS);
                    continue;
                }
                if (ch.status !== 'claimable') continue;
                const expires = Date.parse(ch.window && ch.window.ends_at);
                if (!Number.isFinite(expires) || expires <= Date.now()) continue;
                const recorded = eventClaims()[ch.id];
                if (recorded && recorded.claimedUntil === dailyResetMs(ch)) continue; // inna karta już odebrała to okno
                const failUntil = eventFailUntil(ch.id);
                if (failUntil > Date.now()) { next = Math.min(next, failUntil - Date.now()); continue; }
                if (!ownsLock(E_LOCK)) return eventsSchedule(D_POLL_NEAR_MS);
                if (sessionToken() !== token) return eventsSchedule(3000);
                refreshLock(E_LOCK);
                log(`[wydarzenie] ${eventLabel(ch)} gotowe — odbieram.`);
                let claimed = false, failure = '';
                try {
                    const cr = await apiPost(EP_CH_CLAIM(ch.id));
                    claimed = cr.ok;
                    failure = 'HTTP ' + cr.status;
                } catch (e) { failure = e.message; }
                if (sessionToken() !== token) return eventsSchedule(3000);
                if (!claimed) {
                    // Demon na serwerze albo inna karta mogły odebrać między naszym GET a POST.
                    let latest = null;
                    try { latest = (await getChallengeList()).find(c => c && c.id === ch.id) || null; }
                    catch (e) { latest = null; }
                    if (sessionToken() !== token) return eventsSchedule(3000);
                    if (latest && latest.status === 'claimed') { recordEventClaim(latest); continue; }
                    log(`[wydarzenie] Claim ${eventLabel(ch)} nie przeszedł (${failure}) — za 30 min.`);
                    setEventFail(ch.id);
                    next = Math.min(next, D_ERROR_BACKOFF_MS);
                    continue;
                }
                const claimedAt = Date.now();
                recordEventClaim(ch, claimedAt);
                // Nagroda jest w winner dopiero PO odebraniu — dopytujemy GET.
                try {
                    const after = (await getChallengeList()).find(c => c && c.id === ch.id);
                    if (after && after.status === 'claimed' && sessionToken() === token) recordEventClaim(after, claimedAt);
                } catch (e) { log('[wydarzenie] Odbiór zapisany, ale nie udało się odczytać nagrody.'); }
                if (sessionToken() !== token) return eventsSchedule(3000);
                const entry = eventClaims()[ch.id] || {};
                log(`[wydarzenie] Odebrano ${eventLabel(ch)}!`, entry.reward ? `Wypadło: ${entry.reward}` : 'Nazwa nagrody niedostępna.', entry.rarity || '');
            }
            return eventsSchedule(next);
        } catch (e) {
            if (sessionToken() !== token) return eventsSchedule(3000);
            log('[wydarzenie] API niedostępne (', e.message, ') — za 30 min.');
            setBackoff(E_STATE, D_ERROR_BACKOFF_MS);
            return eventsSchedule(D_ERROR_BACKOFF_MS);
        } finally {
            eventsRunning = false;
            releaseLock(E_LOCK);
        }
    }

    // -----------------------------------------------------------------
    // Inna karta odebrała daily → uśpij nasz daily do jej resetu.
    // -----------------------------------------------------------------
    window.addEventListener('storage', (ev) => {
        if (ev.key === D_STATE && ev.newValue) {
            try {
                const s = readState(D_STATE);
                if (s.claimedUntil && Date.now() < s.claimedUntil) {
                    dailySchedule(s.claimedUntil - Date.now());
                    void refreshRewardUI();
                }
            }
            catch (e) {}
        }
    });

    // Dane Kicka mogą obudzić poller wcześniej. Nadal sprawdzamy API przed POST:
    // sam cache nie jest dowodem, że dana nagroda jest obecnie do odbioru.
    let watchedClient = null;
    let unsubscribeQueryCache = null;
    let lastCacheWake = 0;
    function watchRewardCache() {
        const client = findKickQueryClient();
        if (!client || client === watchedClient) return;
        try {
            const cache = client.getQueryCache();
            if (typeof cache.subscribe !== 'function') return;
            if (unsubscribeQueryCache) unsubscribeQueryCache();
            watchedClient = client;
            unsubscribeQueryCache = cache.subscribe(event => {
                const q = event && event.query;
                const key = q && q.queryKey;
                if (!Array.isArray(key) || key[0] !== 'Gamification' || key[1] !== 'getChallenges') return;
                if (event.type !== 'updated' || !event.action || event.action.type !== 'success') return;
                const list = challengeList(q.state && q.state.data);
                if (!list) return;
                const daily = pickDaily(list);
                if (pickEvents(list, daily).some(c => c.status === 'claimable') && !eventsRunning
                    && !inBackoff(E_STATE) && Date.now() - lastEventCacheWake >= D_POLL_NEAR_MS) {
                    lastEventCacheWake = Date.now();
                    eventsSchedule(1000);
                }
                if (!daily || !['claimable', 'claimed'].includes(daily.status)) return;
                if (dailyRunning || dailyClaimedNow() || inBackoff(D_STATE) || Date.now() - lastCacheWake < D_POLL_NEAR_MS) return;
                lastCacheWake = Date.now();
                dailySchedule(1000);
            });
        } catch (e) { log('[daily] Nie można obserwować cache Kicka:', e.message); }
    }

    // Odczyt diagnostyczny: bez requestów, tokenów ani ręcznego odbioru.
    window.psKickRewardStatus = () => {
        const sameSession = sessionToken() === currentSessionToken;
        const s = sameSession ? readState(D_STATE) : {};
        const ev = sameSession ? readState(E_STATE) : {};
        const date = value => Number.isFinite(value) ? new Date(value).toISOString() : null;
        return {
            version: '1.0.5', loggedIn: !!sessionToken(), dailyRunning, dropsRunning, eventsRunning,
            daily: { claimed: Date.now() < (s.claimedUntil || 0), nextCheck: date(nextChecks.daily),
                claimedUntil: date(s.claimedUntil), lastClaimAt: date(s.lastClaimAt),
                reward: s.lastReward || null, rarity: s.lastRewardRarity || null },
            events: { nextCheck: date(nextChecks.events),
                claims: Object.values(ev.claims || {}).map(c => ({
                    name: c.name || null, claimed: Date.now() < (c.claimedUntil || 0), claimedUntil: date(c.claimedUntil),
                    lastClaimAt: date(c.claimedAt), reward: c.reward || null, rarity: c.rarity || null,
                })) },
            drops: { nextCheck: date(nextChecks.drops) },
        };
    };

    function wakeAfterResume() {
        if (document.visibilityState === 'hidden') return;
        watchRewardCache();
        if (!dailyRunning) dailySchedule(1000);
        if (!dropsRunning) dropsSchedule(3000);
        if (!eventsRunning) eventsSchedule(5000);
    }
    document.addEventListener('visibilitychange', wakeAfterResume);
    window.addEventListener('online', wakeAfterResume);
    window.addEventListener('pageshow', wakeAfterResume);

    // -----------------------------------------------------------------
    // START — oba moduły niezależnie, z lekkim rozjazdem na starcie.
    // -----------------------------------------------------------------
    let started = false;
    async function start() {
        if (started) return;
        started = true;
        try { await prepareSession(); }
        catch (e) { log('Nie udało się odczytać sesji:', e.message); }
        watchRewardCache();
        const s = readState(D_STATE);
        if (s.claimedUntil && Date.now() < s.claimedUntil) {
            log(`Start. Daily odebrane${s.lastReward ? ' (' + s.lastReward + ')' : ''}, śpię do ${new Date(s.claimedUntil).toLocaleString()}.`);
            void refreshRewardUI();
            dailySchedule(s.claimedUntil - Date.now());
        } else {
            log('Start. Sprawdzam daily...');
            dailySchedule(3000 + Math.floor(Math.random() * 3000));
        }
        dropsSchedule(6000 + Math.floor(Math.random() * 4000)); // drops chwilę po daily
        eventsSchedule(9000 + Math.floor(Math.random() * 4000)); // wydarzenia po drops
        log('Podgląd statusu w konsoli: psKickRewardStatus()');
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else void start();
})();
