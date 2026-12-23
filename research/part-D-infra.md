# Part D — Infrastructure Recon (read-only, 2026-12-23 ~06:47 PKT)
No deploys/changes made. No secrets printed.

## 1) PIN gate — ~/workspace/pin-gate/gate.js (9,204 bytes, 21 Dec 2026)
- Self-contained IIFE, no config vars. Injects its own CSS + full-screen overlay `#pinGate`
  (RAHEEM PREMIUM navy/gold, RTL Urdu), two tabs: کسٹمر داخلہ / مالک داخلہ.
- API base (hardcoded line 8): `https://raheem488-api.chandiohamza73.workers.dev`
- Endpoints it calls:
  - `GET /api/me` (Bearer token) on load — auto-open if session valid
  - `POST /api/login` {name, whatsapp, pin} — customer PIN login
  - `POST /api/access/request` {name, whatsapp, site: location.hostname}
  - `POST /api/owner/login` {email, name, whatsapp} — owner entry, NO PIN
- Owner-entry flow: official Gmail + name + mobile → worker checks against owner
  constants + name contains raheem+chandio (or رحیم+چانڈیو) → owner session.
  Owner session shows 👑 مالک پینل link to https://raheem488.pages.dev in the pin bar.
- Customer flow: name+WhatsApp request → owner accepts in RAHEEM 488 panel and tells
  the master PIN himself → customer enters PIN. PIN value/method never shown on screen.
- localStorage: single key `r488token` (Bearer session token; shared across all gated
  sites on their own origins — per-origin, so login is per site). Logout button in
  `#pinBar` (fixed bottom-left pill: name · expiry/lifetime · باہر). Auto re-lock timer
  at session expiry.
- Logo/heartbeat: `<img class="ph" src="raheem-logo.png?v=3">` — RELATIVE path, so each
  site root must contain `raheem-logo.png`. 76px round, gold ring, heartbeat pulse
  animation `raheemHeartbeat` 1.15s + name `raheemLyric` glow (disabled under
  prefers-reduced-motion). Heartbeat is ONLY on the gate overlay (removed on open).
- Site name: NOT a config var — rollout bakes it in. `rollout_all.py:gate_variant(name)`
  string-replaces `<h2>✦ محمد رحیم چانڈیو ✦</h2>` → `<h2>🌸{name}🌸</h2>` and the img alt,
  and `make_logo(name,...)` renders a per-site raheem-logo.png (photo + navy band +
  🌸name🌸 text + gold rings).
- Exact include snippet for a new site (from rollout_all.py inject(), v=5 current):
  1. Put variant `gate.js` + `raheem-logo.png` in the site root.
  2. Before `</body>` in index.html:
     ```html
     <script src="gate.js?v=5"></script>
     ```
  (No body-visibility pre-hide is injected by rollout; gate overlay covers screen,
  closeGate() sets body visibility visible + scroll reset + resize event.)
- Note: RAHEEM 488 itself (raheem-video-tools-hub/site/index.html) uses its own inline
  gate (#gate), not gate.js. gate.js is the fleet version for other sites.

## 2) Existing worker raheem488-api
- Source: ~/workspace/raheem-video-tools-hub/worker/worker.js (48,219 bytes, updated
  22 Dec 19:07 PKT; two .bak cors copies beside it). NO wrangler.toml anywhere in
  raheem-video-tools-hub / pin-gate / raheem-ai-agent-os — bindings are dashboard/API-set.
- Live bindings (Cloudflare API GET workers/scripts/raheem488-api/settings, 200):
  - `ai` binding named `AI` (Workers AI)
  - `kv_namespace` binding named `DB` → namespace id 7513a6c60e694e34939f1428c6ce7c0b
    (= KV namespace `raheem488-users`). NOTE: env.DB is KV (get/put/delete +
    expirationTtl, 66 uses), NOT D1 — zero env.DB.prepare/batch in code.
  - No other bindings (no D1, no R2, no vars listed).
- CORS (worker.js lines 4-6): explicit ORIGINS allowlist of 24 origins (all owner
  pages.dev sites + chandio488.github.io) PLUS recurrence-guard regex:
  `const ORIGIN_RE=/^https:\/\/(raheem|chandio|sada|world-news)[a-z0-9-]*\.pages\.dev$/;`
  → `raheem-ai-command-center.pages.dev` and `raheem-command-center-488.pages.dev`
  BOTH already match; no worker change needed for gate calls from either name.
  Non-matching origin falls back to raheem488.pages.dev. Methods GET,POST,OPTIONS;
  headers Content-Type,Authorization.
- Routes (all in one fetch handler): POST /api/presence, /api/owner/setup,
  /api/access/request, /api/owner/login, /api/login, /api/tts, /api/qr, /api/errlog,
  /api/search, /api/mini, /api/ask, /api/quran, /api/hadith, /api/weather, /api/logout,
  /api/jobs (+GET, GET /api/jobs/*), /api/kaggle/update, /api/owner/keys (GET/POST),
  /api/owner/voicerequests (GET), /api/owner/voicerequests/decide, /api/users/voice,
  /api/users/perms, /api/owner/requests (GET), /api/owner/requests/decide,
  /api/users (GET/POST), /api/users/extend, /api/users/delete,
  /api/owner/masterpin (GET/POST), /api/owner/pin, /api/voices/request;
  GET /api/version, /api/voices, /api/me, /api/kaggle/status, /api/kaggle/queue,
  /api/room. Auth: Bearer session token in KV `sess:*`; perms [vo,doc,kaggle,ask,room].

## 3) Cloudflare tooling + account (read-only)
- Wrangler binary: NOT currently cached — `~/.npm/_npx/*/node_modules/.bin/wrangler`
  does not exist (6 npx cache dirs present: sculta, freebuff, browsers, …; no wrangler).
  Not on PATH, not global. (AGENTS.md records v4.164.0 cached+whoami OK on 2026-11-19;
  cache has since rotated away. `npx wrangler` would re-download and stalls on this
  egress — not attempted in read-only recon.) Wrangler config dirs still exist:
  ~/.config/.wrangler and ~/.wrangler (config/logs/metrics.json).
  → `wrangler whoami` NOT run (no binary). Account verified instead via the registered
  Cloudflare connector helper (cf.py verify: HTTP 200, token_status active).
- Account: `Chandiohamza73@gmail.com's Account` (id 3953eb0ddd52afcee0382c7cb01789f7).
- Pages projects: 54 total (API pages 1-6): world-news-desk-live, chandiotv, raheem-gpt,
  raheem-magic-image-bridge, raheemtv4u, raheem-fast-browser, raheem-media-488,
  raheem-live-tv, raheem-music-demand, sadaportalhd, raheem-live-radio,
  raheem-live-tv-ultra, raheem-trick, raheem-islamic, raheem-sindhi-sound, chandio488-hub,
  raheem-media-discovery, chandio4u, raheemhub, raheemtv4u-test,
  raheem-ultra-discovery-test, raheem488, raheem-video-tools-test, raheemhub-test,
  raheem-naya-tv-test, raheem-live-tv-section-test, ai-seekho, ai-seekho-dev,
  raheem-live-radio-section-test, ai-seekho-future-badlo, ai-seekho-future-badlo-test,
  raheem-offline-world-test, raheem-fast-browser-test, raheem-media-discovery-test,
  raheem-alternative-test, raheem-kaggle-test, raheem-magic-rich-ui-test,
  world-news-desk-rich-ui-test, sada-portal-rich-ui-test,
  raheem-live-tv-ultra-rich-ui-test, raheem-islamic-test, raheem-live-tv-rich-ui-test,
  chandio488-hub-test, raheem-music-demand-section-test, section-test,
  rahim-live-tv-data, sada-portal-test, raheem-tv-demo, raheem-keyboard-488,
  world-news-desk-live-test, sada-portal-preview, chandio488, roziroti-test,
  raheem-voice-typing.
  → `raheem-ai-command-center` and `raheem-command-center-488`: NEITHER EXISTS. Name free.
- Workers scripts (7): ai-seekho, raheem-image-bridge-api, raheem-sindhi-asr,
  raheem-workbench-relay, raheem488-api, sadaportalaryurdurssrelayworkerpurposefetchon,
  spring-vsadaportalaryurdurssrelayworkeroice-c388.
- KV namespaces (4): ai-seekho-joins (49428a1fe93749df83d3b5de9de6d725),
  raheem488-users (7513a6c60e694e34939f1428c6ce7c0b), WB_RELAY
  (8c6937604d6b45918f7cfc1ee9b709b5), raheem-images (992c6205a03642008bf5789cc14a272e).
- D1 databases: could NOT list — GET /accounts/{id}/d1/database returned HTTP 401
  [10000] Authentication error: the registered token has no D1 scope. Unknown whether
  any D1 exists; nothing in local code uses D1 (env.DB is KV). A new worker needing D1
  would need wrangler (re-download) or a token with D1 permissions — owner decision.
- Deploy route that works today without wrangler: cf.py deploy (Pages Direct Upload API)
  for static sites; worker changes have historically gone via API/dashboard (no toml).

## 4) GitHub
- `gh auth status`: logged in to github.com as `chandio488` (active, https protocol,
  scopes gist/read:org/repo). gh 2.102.0 at /usr/bin/gh. Token not printed.

## 5) Workers AI models already used locally
Only in raheem488-api /api/mini (grep @cf/ across raheem-video-tools-hub,
raheem-ai-agent-os, ai-agent-collection — 3 hits each = worker.js + 2 .bak):
```js
const models=["@cf/qwen/qwen3-30b-a3b-fp8","@cf/meta/llama-3.2-3b-instruct","@cf/meta/llama-3.2-1b-instruct"];
env.AI.run(model,{messages:[system,user],max_tokens:500,temperature:0.6})
```
Fallback chain in that order; login required; 30 req/hour/user rate limit in KV.
No other @cf/ model ids anywhere in those trees. (Gemini TTS model
gemini-2.5-flash-preview-tts also called from worker via owner keys in KV.)

## 6) Logo file
- ~/workspace/raheem-video-bot/raheem-gpt-logo.png EXISTS: 271,139 bytes,
  PNG 512x512 8-bit RGB, md5 a4c39de3b8c4d03da8f25eef4a13d2c7.
- Fleet gate logo source: ~/workspace/pin-gate/raheem-logo.png, 301,881 bytes,
  md5 755507951f2a55f428c74bbc31ae27ad (per-site variants rendered by rollout make_logo).
