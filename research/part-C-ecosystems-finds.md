# RAHEEM AI COMMAND CENTER — Research Part C: Ecosystems + Coding Agents + Finds

**Date:** 2026-12-23 (official pages opened/crawled ~01:46–01:48 UTC)
**Owner constraints:** Muhammad Raheem Chandio, mobile-only, no payment card, free-first, honest labelling.
**Method:** Official docs/pricing/repos only, via browser.search + browser.open. No signup, no login.
**Rule applied:** Exact limits/prices are stated only where an opened official page stated them. Everything else is marked **unverified / not stated**. Third-party snippets were not used as facts.
**Access failures (not retried):** `https://ai.meta.com/meta-ai/` and `https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing` returned HTTP 403 on direct fetch, so consumer Meta AI limits and WhatsApp agent pricing remain partly unverified below.

> **Core honest warning for the whole file:** "Free software" ≠ free model inference. Most coding agents below are free open-source *clients* that still need a model: BYOK API key, a subscription, provider credits, or local hardware. Do not label any of them "free AI" in the Command Center without naming which model route pays for inference.

## Summary table

| # | Platform | What it is | Free (exact, official) | Paid entry (official) | Signup / card | API / key | Mobile browser | Licence | Integration class |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hermes Agent (Nous Research) | Self-improving autonomous agent: memory, skills, cron, subagents, MCP, messaging gateway | Software free/open-source; model/hosting separate; free-model limits unverified/not stated | Nous Portal per-token model prices shown (e.g. Muse Spark 1.3 $1.25/$4.25 per 1M); subscription tiers unverified | Install locally/VPS; `hermes setup --portal` OAuth; card unverified | Consumes provider APIs / Portal OAuth; own gateway | Via messaging apps + Android/Termux route; mobile-browser not stated | MIT | **(b) Self-host open-source** |
| 2 | Meta AI (+ Meta Model API) | Meta consumer assistant (meta.ai/app/WhatsApp/IG/Messenger/Facebook) + separate developer Model API | Consumer: free for everyday use, usage-limit testing on compute-heavy features; exact limits not stated. API: no free tier stated | Consumer subscription price unverified. API paid per 1M tokens: Muse Spark 1.1–1.3 $1.25 in / $0.15 cached / $4.25 out; Ember 1.1 $0.07/$0.002/$0.35; Wonder 1.0 $4/$0.20/$20 | Consumer signup/card unverified from opened page; API one-click key, billing/card not stated | Yes — Meta Model API, key required, OpenAI-SDK compatible | Yes (web/app, per official search snippet) | Proprietary | **(a) Direct API adapter possible** — via paid Model API only; free consumer app is external |
| 3 | WhatsApp Meta Business Agent | Meta AI agent that replies to customers inside WhatsApp Business | Free allowance not stated on opened FAQ | Price not stated on opened FAQ (official pricing page 403) | In WhatsApp Business app: Tools → AI agent; eligibility-limited; card unverified | No owner-controlled agent API verified from opened pages | WhatsApp Business mobile app; mobile-browser not stated | Proprietary | **(c) External Access only** |
| 4 | Cline | Open-source coding agent: VS Code, JetBrains, CLI, desktop | Software free; BYOK / OpenRouter free models / local models; exact free-model limits not stated | No new hosted paid entry: new sign-ups closed, credits/ClinePass winding down to 15 Jan 2027 | No new Cline account; provider key or local model; card not required for local route | Consumes provider APIs; no new Cline-hosted API verified | Not stated (desktop IDE/CLI) | Apache 2.0 | **(b) Self-host open-source** |
| 5 | Aider | Terminal AI pair-programming, git-aware, auto-commits | Software free; model cost = provider or local | No paid plan stated | No Aider account/card stated; provider key may be needed | Consumes LLM APIs; no Aider-hosted API verified | Not stated (terminal) | Apache 2.0 | **(b) Self-host open-source** |
| 6 | OpenCode | Open-source coding agent + optional OpenCode Go model service | Software free; some free models mentioned, exact limits not verified | Go $10/mo; Go Plus $40/mo; Go Teams $20/member/mo | Console account for Go; agent installable without Go; payment methods unverified from opened pages | Go models via API `https://opencode.ai/inference/go`, key required | Unverified from opened pages | MIT | **(b) Self-host open-source** |
| 7 | Continue | Open-source coding agent: CLI, VS Code, JetBrains — **frozen** | Software free; model cost separate | No current paid plan verified | Final 2.0.0 removed authentication; no account verified | BYOK/local details unverified from opened repo | Not stated | Apache 2.0 | **(b) Self-host open-source** (read-only warning) |
| 8 | Roo Code → Roomote | Roomote: cloud/self-host coding agent by Roo Code creators; PRs, sandboxes, BYOK | Self-host positioning verified; free user cap unverified | Price unverified from opened homepage | Unverified from opened homepage | Unverified from opened homepage | Mobile-friendly via messaging + mobile web UI claimed on homepage | Not verified from opened homepage ("source available" and "open source" both appear) | **(b) Self-host open-source** — tentative, licence/pricing unverified |
| 9 | v0 (Vercel) | Hosted AI app/UI builder with credits | Free $0: 7 messages/day; new users one-time $5 credit (no renew); existing Free $5/mo | Plus $30/user/mo; Business $100/user/mo; Premium $20/mo sunset, closed to new users; Enterprise custom | Vercel-linked account (per official snippets); card for Free unverified | Yes, v0 API + keys at v0.app/settings/keys; org flow private beta/Enterprise-gated; Free-API use unverified | Web product; explicit mobile-browser support not stated on opened pages | Proprietary | **(a) Direct API adapter possible** (credit/plan restricted) |
| 10 | Gemini CLI *(find)* | Google open-source terminal coding agent | **No current free individual tier per current README** ("No free tier or Google AI plans"); old quota page conflicts — see notes | Paid entry not stated on opened pages | Google sign-in / Gemini API key / Vertex AI; card unverified | Consumes Gemini/Vertex APIs | Not stated (terminal) | Apache 2.0 | **(b) Self-host open-source** (enterprise/paid credentials) |
| 11 | Qwen Code *(find)* | Alibaba/Qwen open-source coding agent: terminal, IDE, desktop, web, chat | Software free; **Qwen OAuth free tier discontinued 15 Apr 2026** (official commit) | Qwen Plus/Pro or Coding Plan price unverified from opened pages | Subscription account or provider API key, or local model; card unverified | Multi-protocol BYOK; SDKs + daemon HTTP/SSE API | Web Shell + phone/tablet Wi-Fi pairing mentioned | Apache 2.0 | **(b) Self-host open-source** |
| 12 | Kilo Code *(find)* | Open-source coding agent (VS Code/JetBrains/CLI) + Gateway/cloud | Individual platform $0; free models/local/BYOK, no subscription needed to start; exact free limits not stated | Teams $15/user/mo; cloud compute $0.33–$1.20/hr; Kilo Pass tiers unverified | No subscription for free/local/BYOK; account/card for Gateway/cloud unverified | Kilo Gateway inference route; exact key procedure unverified | Unverified from opened pricing page (cloud web exists per repo) | MIT | **(b) Self-host open-source** |

---

## Per-platform notes

### 1. Hermes Agent — identity verified
- **Which Hermes is real/relevant:** **Nous Research's Hermes Agent** — `hermesagent.com` docs + `github.com/NousResearch/hermes-agent`. This is distinct from (i) Nous's Hermes *model family* and (ii) unrelated lookalike/copy sites seen in search results. Only Nous/hermesagent.com/GitHub-NousResearch sources were used.
- **What it is:** Self-improving autonomous agent with persistent memory, skills created from experience, scheduled automations/cron, subagent delegation, MCP support, 60+ tools (docs claim). Runs via CLI, desktop app, and messaging gateway (Telegram, Discord, Slack, WhatsApp, Signal, email, Teams, others).
- **Free:** Software is MIT open-source. Model inference, hosting, and Tool Gateway costs are separate. Exact free-model limits via Nous Portal: **unverified/not stated** in opened pages. Third-party claims of Portal tiers (Free/$20/$100/$200) were **not** verified on an opened official pricing page and are excluded.
- **Paid:** Opened Nous Portal page lists per-token model prices (pay-as-you-go style), e.g. Muse Spark 1.3 $1.25 in / $4.25 out per 1M. Subscription entry price: **unverified/not stated** on opened pages.
- **Signup/card:** Install on Linux/macOS/WSL2/Windows/Nix/Android-Termux (aarch64); backends include laptop, VPS, Docker, SSH, Daytona, Modal, Vercel Sandbox. `hermes setup --portal` uses OAuth, bundling a model + Tool Gateway (web search, image gen, TTS, browser). Alternatively BYOK (OpenRouter, OpenAI, compatible endpoints). Card requirement: **unverified**.
- **API/key:** Consumes provider APIs or Portal OAuth. No Hermes-hosted public API verified.
- **Mobile:** Messaging-app access + Android/Termux route verified; mobile-browser support **not explicitly stated**.
- **Commercial use:** MIT permits it, subject to licence terms. **Deployment restriction:** forks must use their own Google Cloud OAuth client, must not reuse Nous Research's client ID, and a fork's client gets no Connect-with-Gemini access unless Google approves it.
- **Class: (b) Self-host open-source** — MIT agent runs on owner-controlled infra; still needs a model provider/key or Portal OAuth.
- **Sources:** https://hermesagent.com/docs · https://github.com/NousResearch/hermes-agent · https://portal.nousresearch.com

### 2. Meta AI (+ Meta Model API)
- **What it is:** Two different things must not be merged in labelling: (i) consumer **Meta AI** assistant at meta.ai / Meta AI app / WhatsApp, Instagram, Messenger, Facebook; (ii) developer **Meta Model API** at dev.meta.ai.
- **Free:** Official search-indexed ai.meta.com text says free for everyday use, with usage-limit testing on some compute-intensive features and a possible subscription offer when daily/monthly limits are hit. Exact limits: **not stated**. Direct open of https://ai.meta.com/meta-ai/ returned 403, so this rests on the official-domain search snippet, not a fully opened page — label accordingly. Meta Model API page states **no free tier/credits**.
- **Paid:** Consumer subscription entry price: **unverified** (third-party $7.99/$19.99 claims excluded). Model API per 1M tokens: Muse Spark 1.3/1.2/1.1 $1.25 in / $0.15 cached / $4.25 out, 1M context; Muse Ember 1.1 $0.07/$0.002/$0.35; Muse Wonder 1.0 $4.00/$0.20/$20.00; image $0.01/image; video $0.08/sec in and out as shown; voice prices also listed.
- **Signup/card:** Consumer signup/card: **unverified** from opened pages. API: one-click API key, existing OpenAI SDK code can be pointed at it; billing/card requirement **not stated** on opened page.
- **API/key:** Yes, key required. **Mobile:** web/app/desktop/glasses per official snippet. **Commercial/deployment:** not stated on opened API page — **unverified**.
- **Class: (a) Direct API adapter possible** — only via the paid Model API; the free consumer assistant itself is external-access only and must not be sold as integrable.
- **Sources:** https://dev.meta.ai/products/meta-model-api · https://ai.meta.com/meta-ai/ (403 on fetch; official search snippet only)

### 3. WhatsApp AI Agents — Meta Business Agent
- **What it is:** **Meta Business Agent**, Meta's AI that responds to a business's customers on WhatsApp. Distinct from the Meta AI *business assistant* (helps the owner, does not reply to customers).
- **Free/paid:** Free allowance, paid entry, card requirement, API/token pricing: **not stated** on the opened official FAQ. The official WhatsApp Business Platform pricing page returned 403 and was not retried. Third-party figures (free allowance then Meta One from $14.99; Platform agent ~$2/1M tokens; 1,000 free service messages) are **unverified** and excluded as facts.
- **Signup:** Inside WhatsApp Business app: Tools → AI agent → Continue → Accept (possible biometric + Confirm). Learns from past 6 months of chats if selected, catalog, uploaded docs/photos, website. Reply controls: all new 1–1, 1–1 except contacts, ad chats, or paused-but-learning.
- **Availability restrictions:** Only limited countries and select businesses; if the AI agent option is absent from Tools, it is not available to that business. Not all languages supported (set by business phone number). Waitlist may exist, no guarantee/date. **Pakistan availability: unverified** — no country list in opened FAQ.
- **API/key:** No owner-controlled direct adapter for the agent itself verified from opened official pages. (WhatsApp Business Platform exists as a broader messaging route; its current agent pricing/eligibility unverified here.)
- **Mobile:** WhatsApp Business mobile app is the verified route; mobile-browser **not stated**. **Commercial:** explicitly a business customer-conversation product, eligibility-gated.
- **Class: (c) External Access only** — Meta controls eligibility and the agent inside WhatsApp.
- **Sources:** https://faq.whatsapp.com/1153795669452207/?cms_platform=android · https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing (403 on fetch)

### 4. Cline
- **What it is:** Open-source coding agent (VS Code extension, JetBrains plugin, CLI, desktop app), Apache 2.0. Official guide: Cline is joining Replit.
- **Free:** Software free. Model routes: OpenRouter (incl. free models; guide suggests `openrouter/free`, warns daily free-request limits apply — exact limit not stated), Vercel AI Gateway, local models (free, no account; smallest recommended ~10 GB memory, best all-round ~23 GB), or BYOK Anthropic/OpenAI/Gemini/etc.
- **Paid:** **No new hosted paid entry.** New Cline account sign-ups are closed; Cline credits/ClinePass wind down, existing balances work until **15 January 2027**; no new credit purchases, ClinePass starts, or org creation. Former ClinePass price seen only third-party — excluded.
- **Signup/card:** No new Cline account; welcome screen may still show account options — official guide says skip them, choose BYOK/local. Card not required for local route; provider card rules unverified.
- **API/key:** Consumes provider APIs; no new Cline-hosted API verified. **Mobile browser:** not stated. **Commercial:** Apache 2.0.
- **Class: (b) Self-host open-source** — run the client with BYOK/local; hosted account route is closing, do not build on it.
- **Source:** https://github.com/cline/cline/blob/main/docs/joining-replit.mdx

### 5. Aider
- **What it is:** Terminal AI pair-programming; codebase map, file edits, automatic git commits. Works with almost any LLM incl. local models. Install: `python -m pip install aider-install` then `aider-install`.
- **Free/paid:** Open-source (Apache 2.0, Aider AI LLC). No paid plan/hosted account/pricing stated on opened official pages. Model cost = provider or local.
- **Signup/card:** No Aider account/card stated; provider API keys needed for hosted models (examples: DeepSeek, Anthropic, OpenAI).
- **API/key:** Consumes LLM APIs; no Aider-hosted API verified. **Mobile browser:** not stated. **Commercial:** Apache 2.0. **Deployment:** one git repo at a time (FAQ).
- **Class: (b) Self-host open-source.**
- **Sources:** https://aider.chat · https://aider.chat/docs/faq.html

### 6. OpenCode
- **What it is:** Open-source (MIT) coding agent; built-in `build` (full-access), `plan` (read-only), `general` subagent; desktop app beta (macOS/Windows/Linux); install via script, npm `@opencode/cli`, Homebrew, pacman, mise, Nix.
- **Free:** Software free, Go not required. Docs mention free models / falling back to a free model at Go limit; exact general free-model limits **not verified** from opened pages.
- **Paid (OpenCode Go):** Go $10/mo, Go Plus $40/mo, Go Teams $20/member/mo; longer terms up to 10% cheaper/mo. Allowance structure: 5-hour limit = 20% of monthly allowance; weekly = 50%, resets Monday 00:00 UTC; monthly resets per billing cycle; exact per-model allowance varies.
- **Signup/card:** Console account required for Go; agent installable without Go. Payment methods seen only in search snippets — **unverified** from opened pages.
- **API/key:** Go models accessible via API at https://opencode.ai/inference/go with API key. Go traffic monitored for abuse; clients should send typical coding-agent traffic, identify themselves, stable session IDs.
- **Mobile browser:** unverified from opened pages. **Commercial:** MIT for the agent; Go terms beyond abuse monitoring only partly reviewed.
- **Class: (b) Self-host open-source** — MIT agent under owner control (BYOK/local/free/paid providers); Go is an optional paid model service.
- **Sources:** https://github.com/anomalyco/opencode · https://opencode.ai/docs/console/go

### 7. Continue
- **What it is:** Open-source (Apache 2.0) coding agent: CLI, VS Code extension, JetBrains plugin.
- **Status warning:** Official repo states it is **no longer actively maintained and read-only for all users**; final **2.0.0** release; final release removed anonymous telemetry and pulled out authentication; JetBrains plugin not recommended, CLI recommended instead.
- **Free/paid:** Software free, model cost separate. No current paid plan/hosted Hub pricing verified from opened repo. Acquisition/former pricing claims seen only third-party — excluded.
- **Signup/card:** No Continue account verified for final version (auth removed). BYOK/local-model configuration details **unverified** from opened repo (docs snippets only).
- **API/key:** Provider-key details unverified here. **Mobile browser:** not stated. **Commercial:** Apache 2.0, but frozen maintenance is a major deployment risk.
- **Class: (b) Self-host open-source** — with explicit frozen/read-only warning; do not present as an actively supported route.
- **Source:** https://github.com/continuedev/continue

### 8. Roo Code → Roomote
- **What it is:** **Roomote**, by the creators of Roo Code: cloud coding agent that runs a dev environment, verifies work, reviews with a different model, returns PRs with live previews. Model-agnostic, BYOK, self-hostable, isolated single-tenant sandboxes. Works with GitHub/GitLab/Azure DevOps/Gitea/Bitbucket and Slack/Teams/Discord/Telegram.
- **Free/paid:** **Unverified.** Opened homepage extracted no pricing figures (FAQ answers collapsed/not in fetched text). Third-party claims conflict (extension shutdown 15 May 2026; self-host free to 10 users; cloud from $49; later "free Apache-2.0"; Fair Core License) — none stated as fact here.
- **Licence:** Homepage says both "source available" and "open source"; exact licence **not verified** from opened text.
- **Signup/card/API/commercial/deployment caps:** unverified from opened homepage.
- **Mobile:** Homepage claims mobile-friendly use via messaging apps + mobile web UI.
- **Class: (b) Self-host open-source — tentative.** Self-hostable/BYOK positioning is verified on the official homepage; licence and pricing must be verified on official repo/docs/pricing before any Command Center listing promises free self-hosting.
- **Source:** https://roomote.dev

### 9. v0 (Vercel)
- **What it is:** Hosted AI app/UI builder, credit-based. Pricing page last updated 2026-12-22.
- **Free (exact):** $0/mo, **7 messages/day**; new users under the one-time Free credit offer get **$5 once** per user in each personal/team account (does not renew); existing Free users keep **$5/mo** allowance; no team features/shared projects/shared credit pool; no daily login credits. Free users cannot buy extra credits (additional credits are for Premium/Plus/Business; Enterprise via account executive).
- **Paid:** Plus **$30/user/mo** ($30/user/mo included credits, $2 daily login credits, team features); Business **$100/user/mo** ($30/user/mo credits, $2 daily login credits, data opt-out); Premium $20/mo is being sunsetted, **closed to new users**; Enterprise custom (SAML SSO, RBAC, priority, data opt-out). Credits are prepaid; generation pauses at zero; paid monthly credits roll over, expire after 65 days; purchased credits expire after 1 year and need an active paid plan; daily login credits expire 00:00 UTC, no accumulation.
- **Signup/card:** Vercel-linked account per official snippets; card requirement for Free **unverified**.
- **API/key:** v0 API exists; keys at v0.app/settings/keys. Organization/customer-team API flow is private beta with hard prerequisites (parent team on Enterprise Flex Commit, v0 Builder role, allowlisting, Vercel API token + parent v0 key). General individual API access, Free-credit API use, and rate limits: **unverified**.
- **Mobile browser:** web product; explicit mobile-browser support not stated on opened pages. **Commercial/deployment:** unverified from opened pages (third-party Vercel Hobby commercial-use claims excluded pending official terms).
- **Class: (a) Direct API adapter possible** — official API/key exists, but credit- and possibly plan/allowlist-restricted; never promise free API integration.
- **Sources:** https://v0.app/docs/pricing · https://v0.app/docs/api/v2/guides/organizations

### 10. Gemini CLI *(additional find — status conflict)*
- **What it is:** Google's open-source (Apache 2.0) terminal coding agent; install via `npx @google/gemini-cli`, npm, Homebrew, MacPorts, Anaconda; auth via Google sign-in, Gemini API key, or Vertex AI.
- **⚠️ Conflict, resolved in favour of current README:** The quota/pricing docs page still lists 1,000 requests/day + 60/min (Code Assist for individuals), 250/day + 10/min Flash-only (unpaid Gemini API key), Vertex Express 90 days. But the current official GitHub README states Gemini CLI is for **Gemini Code Assist Standard/Enterprise** and Code Assist for GitHub, **"No free tier or Google AI plans"**, free individual + Google AI Pro/Ultra moved to Antigravity CLI on **18 June 2026**, remaining routes are enterprise Code Assist or legacy paid API/Vertex keys, not optimised for Gemini 4+.
- **Therefore:** Do **not** list 1,000/day free individual access as current. Whether an unpaid API key still practically works at 250/day is **unverified/conflicting**.
- **Paid entry:** not stated on opened pages. **Signup/card:** route-dependent, card unverified. **Mobile browser:** not stated. **Commercial:** Apache 2.0 code; Google service terms govern model access.
- **Class: (b) Self-host open-source** — but enterprise/paid credentials may be required; not a free-first route for the owner as documented now.
- **Sources:** https://github.com/google-gemini/gemini-cli · https://google-gemini.github.io/gemini-cli/docs/quota-and-pricing.html (stale/conflicting)

### 11. Qwen Code *(additional find)*
- **What it is:** Open-source (Apache 2.0) coding agent for terminal, IDE (VS Code/Zed/JetBrains), desktop, browser Web UI (`qwen serve --open`), chat, headless, SDKs (TypeScript/Python/Java), daemon HTTP+SSE. Multi-protocol: OpenAI/Anthropic/Gemini/Qwen APIs, third-party providers, local Ollama/vLLM. Install via script, npm `@qwen-code/qwen-code` (Node 22+), Homebrew.
- **Free:** Software free. **Qwen OAuth free tier was discontinued 15 April 2026** (official repo commit, after quota cuts). Current README Quick Start: `/auth` → Qwen Account with **Plus/Pro subscription**, or provider API key. Local-model route needs no key/account.
- **Paid:** Plus/Pro or Alibaba Coding Plan entry price **unverified** from opened pages (third-party $50 claim excluded).
- **Signup/card:** Subscription account or provider key, or local; card unverified.
- **Mobile:** Web Shell + phone/tablet Wi-Fi pairing + add-to-home-screen mentioned. **Commercial:** Apache 2.0 code; provider terms govern models. **Deployment security:** daemon defaults to loopback without bearer auth; shared/untrusted hosts must set token + require auth.
- **Class: (b) Self-host open-source** — subscription/API key/local model required; no free hosted Qwen quota to promise.
- **Sources:** https://github.com/QwenLM/qwen-code · https://github.com/qwenlm/qwen-code/commit/89167618d8d4b42d9f88f7c134ad1e86a1d19530

### 12. Kilo Code *(additional find)*
- **What it is:** Open-source coding agent for VS Code, JetBrains, CLI (CLI is an OpenCode fork per repo FAQ), plus Kilo Gateway inference and cloud agents/reviews. 500+ models, mid-task switching, provider rates passed through with zero markup (pricing FAQ).
- **Free:** Individual platform **$0**; VS Code/JetBrains/CLI open source and free to use; **no subscription needed to start** with free models, local models (Ollama/LM Studio), or BYOK. Exact free-model limits/rate limits: **not stated** on opened pricing page. Repo README: "No API keys required to start"; account creation gives 500+ model access at provider pricing.
- **Paid:** Teams **$15/user/mo**; Enterprise custom (unpriced in extracted text). Kilo Gateway pay-as-you-go credits; Kilo Pass converts 1:1 to credits + bonus up to 50% (tier prices **unverified** — third-party $19/$49/$199 excluded). Paid credits expire 1 calendar year after purchase. Cloud compute: Code Review $0.33/hr, Cloud Agent Docker $0.60/hr, Small $0.60/hr, Standard $1.20/hr, billed per second, no minimum; ≥$5 credit balance required to start a container (not a launch fee).
- **Signup/card:** No subscription for free/local/BYOK route; account/card requirements for Gateway credits, Pass, Teams, cloud: **not fully verified**.
- **API/key:** Gateway is the inference route; exact public API/key procedure unverified from opened pricing page. **Mobile browser:** unverified from opened pricing page (cloud agent web UI exists per repo). **Commercial:** MIT — repo README states free to use/modify/distribute including commercially with attribution/notices; hosted Gateway/cloud terms separate.
- **Class: (b) Self-host open-source** for the client, optional paid Gateway/cloud on top.
- **Sources:** https://kilo.ai/pricing · https://github.com/kilo-org/kilocode

---

## Command Center labelling recommendations (free-first, no card, mobile-only)

1. **Genuinely usable free-first today (officially documented):** v0 Free (7 messages/day + one-time $5) as external/API-restricted; Kilo Code and OpenCode/Cline/Aider/Qwen/Hermes as free *clients* only when paired with a named free/local/BYOK model route — label the model route, never just "free".
2. **Do not promise:** Gemini CLI free individual quota (moved to Antigravity CLI, README says no free tier); Qwen OAuth free tier (discontinued 15 Apr 2026); Cline hosted credits/ClinePass for new users (sign-ups closed, ends 15 Jan 2027); Continue as maintained (read-only/frozen); WhatsApp Business Agent in Pakistan (availability unverified, eligibility-gated); Meta AI free API (Model API is paid, no free tier stated); Roomote free self-host terms (licence/pricing unverified).
3. **Paid-only adapters:** Meta Model API (per-token, cheapest verified entry Ember 1.1 $0.07/$0.35 per 1M), v0 API (credits), OpenCode Go ($10/mo), Kilo Gateway/cloud (credits, $5 balance to start containers).
4. **Unverified gaps to close before listing:** Nous Portal subscription/card/free limits; Meta AI consumer limits/subscription price + Model API billing/commercial terms; WhatsApp agent pricing/Pakistan eligibility; OpenCode payment methods/free-model limits/mobile; Roomote licence/pricing/user caps; v0 Free signup card + Free-API access + commercial terms; Qwen subscription price; Kilo Pass tiers/free limits/Gateway key procedure.
