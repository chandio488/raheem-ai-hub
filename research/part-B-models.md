# RAHEEM AI COMMAND CENTER — Research Part B: Model Platforms

Date checked: 2026-12-23 (Asia/Karachi). Owner context: Muhammad Raheem Chandio, mobile-only, no payment card, free-first, honest labelling.

Method: official docs/pricing pages only, opened via browser.search + browser.open. No signup, no login, no API keys printed. Where an official page opened did not state a figure, it is marked **unverified / not stated** — no limit is invented. Third-party search snippets were not used as evidence.

Integration classes (exactly one per platform):
(a) Direct API adapter possible · (b) Self-host open-source · (c) External Access only · (d) Not Directly Integratable

## Summary table

| Platform | What it is | Free plan (official) | Paid entry (separate) | API / key / OpenAI-compatible base URL | Free models via API (official) | Class |
|---|---|---|---|---|---|---|
| Google AI Studio | Google's web console/playground for Gemini models + API-key creation | AI Studio usage free of charge in available regions; numeric UI limits **not stated** on pages opened | Paid Gemini API via linked billing (see Gemini row); AI Studio itself free | No standalone AI Studio API stated; it provisions the Gemini API key. OpenAI-compat is via Gemini API (below) | Via Gemini API free tier (below) | **(c) External Access only** — browser console/key issuer; programmatic access is the Gemini API, not AI Studio itself |
| Gemini (Gemini API) | Google's developer API for Gemini models | Free tier: limited models, free input/output tokens, AI Studio access; content used to improve products. Standard text-model RPM/RPD **not published** in docs opened — per-project limits shown in AI Studio, not guaranteed. Published subset e.g. Gemini Transcribe 1 free: 30 RPM / 100,000 TPM / 300 RPD | Tier 1: set up billing + minimum Prepay purchase (usually $5), or link active billing (postpay); per-token e.g. gemini-helium / gemini-4-hydrogen $1.50 in / $7.50 out per 1M; gemini-4-carbon $4.00/$20.00, paid-only | Yes / Yes / Yes — `https://generativelanguage.googleapis.com/v1beta/openai/` | Verified free-of-charge examples: `gemini-helium`, `gemini-4-hydrogen`. Full free list **unverified** (pricing page is per-model; not exhaustively extracted). Carbon/Neon explicitly not on free tier | **(a) Direct API adapter possible** — official OpenAI-compatible endpoint + API key |
| OpenRouter | Aggregator: hundreds of models, one API/key, provider routing/fallbacks | Free plan: 25+ free models, chat+API, 50 requests/day; free variants (`:free`) 20 RPM + 50 RPD, rising to 1,000 RPD after buying $10 credits (higher cap starts at $9 per free-models page); failed attempts count | Standard pay-as-you-go: buy credits, provider list price, 5.5% card fee ($0.80 min), 5% crypto; $5 credit example ($5.80 by card); no minimum spend/lock-in stated on pricing page | Yes / Yes / Yes — `https://openrouter.ai/api/v1` | `:free` variants + `openrouter/free` router; top free named on official page: Nemotron 3.5 Super VL (free), Nemotron 3 Ultra (free), Decider V1.3 (free). Exact current ID list changes — **unverified** beyond that | **(a) Direct API adapter possible** — OpenAI-compatible, one key for free+paid |
| Groq (GroqCloud) | Fast inference cloud for open-weight models (GPT-OSS, Qwen, Whisper, etc.) | Free tier per-model limits (org-level): main text models 10 RPM / 100 RPD / 8K TPM / 200K TPD (see notes for full table) | Developer tier pay-as-you-go, no immediate charge; payment method required to upgrade; e.g. openai/gpt-oss-20b $0.17 in / $0.36 out per 1M, gpt-oss-120b $0.33/$0.71 | Yes / Yes / Yes — models endpoint shown as `https://api.groq.com/openai/v1/models`, i.e. base `https://api.groq.com/openai/v1` | Free-tier table models: openai/gpt-oss-120b, openai/gpt-oss-20b, qwen/qwen3.8-27b, openai/gpt-oss-safeguard-20b, meta-llama/llama-prompt-guard-2-22m/86m, whisper-large-v3/-turbo, canopylabs/orpheus-* | **(a) Direct API adapter possible** — OpenAI-compatible endpoint + key, real free tier |
| Ollama | Run open models locally (desktop/CLI/local server) + optional Ollama cloud | Local: run models on own hardware, pricing page: "always unlimited" on own hardware, $0 pay-as-you-go plan, 3 concurrent requests (cloud). Free cloud token allowance **not stated**; cloud models need usage credits or paid plan per download page | Cloud pay-per-token (per-model table); Pro $16.67/month billed $200 annually incl. $60/mo credits; Max $100/month incl. $300/mo credits; Team from $500/month | Yes. Local: no key, `http://localhost:11434/v1` (OpenAI-compat), `http://localhost:11434/api` native. Cloud direct: key required, `https://ollama.com/v1`, `https://ollama.com/api` | Local library models (names/sizes per library — **unverified** list here); no free cloud model stated | **(b) Self-host open-source** — primary free route is local self-hosting; needs a computer/GPU, not mobile-only friendly. (Cloud API exists but is paid/credit-based, so class is (b) for the free-first purpose) |
| Z.AI (Zhipu GLM API) | Zhipu's international GLM model API platform | Three models priced Free in every column: GLM-4.7-Flash, GLM-4.5-Flash, GLM-4.6V-Flash (vision). Rate limits for free models **unverified / not stated** on pages opened (official rate-limit page could not be extracted — see gap note) | Pay-as-you-go per 1M tokens: cheapest paid text GLM-4-32B-0414-128K $0.10/$0.10, GLM-4.7-FlashX $0.07/$0.40, GLM-5.3-Flash $0.15/$0.50, GLM-5.4 $1.40/$4.40. GLM Coding Plan from $18/month is a separate subscription | Yes / Yes / Yes — general API `https://api.z.ai/api/paas/v4/` (OpenAI SDK). Coding Plan uses a different dedicated endpoint — do not mix | GLM-4.7-Flash, GLM-4.5-Flash, GLM-4.6V-Flash (model IDs in code are lowercase-style e.g. `glm-5.4` in examples; exact free-model ID casing **unverified**) | **(a) Direct API adapter possible** — OpenAI-compatible general endpoint + Standard API key, $0 models listed |

## Per-platform notes

### 1. Google AI Studio
- **What:** Web console to try Gemini models and create/manage Gemini API keys/projects; pricing page links "Get started for Free" to AI Studio and "Upgrade to Paid" to its API-keys page.
- **Free:** "Google AI Studio usage is free of charge in all available regions." Numeric playground limits: **unverified / not stated** on pages opened.
- **Paid (separate):** Paid features are billed through the Gemini API paid tier (below), not an AI Studio subscription stated on pages opened.
- **Signup procedure:** 1) Google account sign-in to AI Studio. 2) Accept Gemini API Additional Terms (18+). 3) Create API key in AI Studio. Card for free use: **not stated** on pages opened; free-tier qualification is an active project, billing is only for paid tiers.
- **API/key/OpenAI-compat:** No separate AI Studio API stated; key it issues is for Gemini API (OpenAI-compat base URL in Gemini row).
- **Mobile browser:** **unverified / not stated** on pages opened (web console exists; mobile support not claimed here).
- **Commercial/deployment:** Terms: for developers building for professional/business purposes, not consumer use; 18+; available regions only; API clients for users in EEA/Switzerland/UK may use only Paid Services; no developing competing models; unpaid-service content is used to improve Google products and human reviewers may read it — do not submit sensitive/confidential/personal info to unpaid services.
- **Class:** (c) External Access only — use it in browser to get key/test; integration target is Gemini API.
- Sources: https://ai.google.dev/gemini-api/docs/pricing · https://ai.google.dev/gemini-api/terms · https://aistudio.google.com/docs/openai.md

### 2. Gemini (Gemini API)
- **What:** Developer API (native + OpenAI-compatibility layer) for Gemini text/multimodal/live/transcribe models.
- **Free:** Free tier = limited access to certain models, free input & output tokens, AI Studio access, content used to improve products. Rate limits measured RPM/TPM/RPD, applied **per project, not per API key**, RPD resets midnight Pacific; "specified rate limits are not guaranteed and actual capacity may vary"; active limits viewed in AI Studio. Standard text-model free RPM/RPD numbers: **not published** on the rate-limits page opened — do not quote a number. Published free subset example: Gemini Transcribe 1 — 30 RPM / 100,000 TPM / 300 RPD. Grounding with Google Search default 1,500 RPD/project (paid-tier tool pricing: 5,000 free search requests/month shared across Gemini 3+ models, then $14/1,000 — that is paid tier, keep separate).
- **Paid (separate):** Tier 1 = set up billing + minimum Prepay purchase (usually $5) or link active billing account; Tier 2 = $100 total prepay (or paid $100 + 3 days postpay); Tier 3 = $1,000. Spend caps/rate limits rise by tier. Per-token examples above; Carbon/Neon not available on free tier.
- **Signup procedure:** 1) Google account. 2) AI Studio → accept terms → create API key/project. 3) Free tier needs active project (some projects need verification). Card: required only via billing setup for paid tier; free-tier card requirement **not stated** on pages opened.
- **API/key/OpenAI-compat:** Yes/Yes/Yes. Base URL `https://generativelanguage.googleapis.com/v1beta/openai/`, Bearer Gemini API key, model e.g. `gemini-helium` (official example).
- **Free models:** Verified `gemini-helium`, `gemini-4-hydrogen` free of charge (Standard). Complete free-model list **unverified** in this pass.
- **Mobile browser:** API is server-side HTTP; mobile-browser console support **unverified / not stated**. Key must not be exposed in client/mobile app code (general key-safety practice; specific wording **not verified** on pages opened).
- **Commercial/deployment:** Same terms as AI Studio row (professional/business, 18+, regions, EEA/UK/CH paid-only for API clients, unpaid data used for improvement, paid data not used to improve products).
- **Class:** (a) Direct API adapter possible — official OpenAI-compatible endpoint.
- Sources: https://ai.google.dev/gemini-api/docs/pricing · https://ai.google.dev/gemini-api/docs/rate-limits · https://aistudio.google.com/docs/openai.md · https://ai.google.dev/gemini-api/terms

### 3. OpenRouter
- **What:** Unified API aggregator/routing layer over many providers/models; fallbacks, one key/balance.
- **Free:** Free plan: 25+ free models, 4 free providers, chat+API access, 5 workspaces, 50 requests/day on pricing table. Free variants (`:free`): 20 RPM, 50 RPD; 1,000 RPD once account has bought $10 credits (free-models page: higher cap starts at $9 to absorb top-up fees); failed attempts count; negative balance blocks free models. Other $0 models may require funded account and skip those caps but can hit per-model limits. No auto-routing/budgets/caching/management key on Free.
- **Paid (separate):** Standard pay-as-you-go: provider list price, no inference markup, 5.5% fee on card credit purchases ($0.80 min), 5% crypto; $5 credits = $5.80 by card example; crypto minimum purchase $5; pricing page says no minimum spend/lock-in on Standard. Business 8% fee. BYOK: $25,000/month list-price inference with no fee, then 5%.
- **Signup procedure:** 1) Create OpenRouter account (account type/login method **not stated** on pages opened). 2) Create API key on API-keys page. 3) Free variants do not require credit purchase; payment options on Free plan: none. Card for free: not required per "do not require a credit purchase" + Free payment options "No".
- **API/key/OpenAI-compat:** Yes/Yes/Yes. Base URL `https://openrouter.ai/api/v1`; implements OpenAI spec for /chat/completions, /completions, /responses; one key works free+paid.
- **Free models:** `openrouter/free` router + `:free` variants; official top-free names listed in table. Full current ID list **unverified** (changes; check models page/API at build time).
- **Mobile browser:** Chat/API access stated; mobile-browser support **unverified / not stated**.
- **Commercial/deployment:** Commercial use terms **unverified** on pages opened (DPA via Terms of Service on Free/Standard). Free models described for prototype/learn/side projects on free-models page; production suitability **not stated** there. Provider data policies vary; ZDR routing available per pricing FAQ.
- **Class:** (a) Direct API adapter possible — OpenAI-compatible, free route needs no card.
- Sources: https://openrouter.ai/pricing · https://openrouter.ai/docs/quickstart.md · https://openrouter.ai/docs/faq.md · https://openrouter.ai/collections/free-models?ref=skerritt.blog

### 4. Groq (GroqCloud)
- **What:** Inference cloud (Groq hardware) serving open-weight models via API; not a model lab for these models.
- **Free:** Free-tier rate-limit table (org-level, high-level summary, exact limits in console; may be exceptions):
  - openai/gpt-oss-120b, openai/gpt-oss-20b, qwen/qwen3.8-27b: 10 RPM / 100 RPD / 8K TPM / 200K TPD each
  - openai/gpt-oss-safeguard-20b: 3 RPM / 100 RPD / 2K TPM / 200K TPD
  - meta-llama/llama-prompt-guard-2-22m and -86m: 10 RPM / 100 RPD / 15K TPM / 500K TPD
  - whisper-large-v3, whisper-large-v3-turbo: 10 RPM / 100 RPD / 1.8K audio-sec/hour / 7.2K audio-sec/day
  - canopylabs/orpheus-arabic-saudi, canopylabs/orpheus-v1-english: 10 RPM / 100 RPD / 1.2K TPM / 3.6K TPD
  - Note: rate-limits page text also describes Developer-plan base limits; table values above are as displayed on the page opened and match the free-tier figures — re-verify in console before promising capacity, as Groq says exact org limits are in account settings.
- **Paid (separate):** Developer tier pay-as-you-go, higher limits, Batch/Flex/spend limits; upgrade needs valid payment method (credit card, US bank, or SEPA debit), no immediate charge, billed month-end or at $1/$10/$100/$500/$1,000 progressive thresholds; only billed at ≥$0.50. Model prices e.g. gpt-oss-20b $0.17/$0.36, gpt-oss-120b $0.33/$0.71, qwen/qwen3.8-27b $0.80/$4.00 per 1M; Llama 3.1 8B / 3.3 70B listed Enterprise "Contact Sales" on models page (not free-tier table).
- **Signup procedure:** 1) Create GroqCloud account/organization (login method **not stated** on pages opened). 2) Create API key, use as `GROQ_API_KEY`. 3) Payment method only when upgrading Free→Developer per billing FAQ. Card for free signup: **not explicitly stated**; billing FAQ implies payment is for upgrade.
- **API/key/OpenAI-compat:** Yes/Yes/Yes. Base `https://api.groq.com/openai/v1` (models endpoint `https://api.groq.com/openai/v1/models` shown officially).
- **Free models:** Table above.
- **Mobile browser:** Console/API stated; mobile-browser support **unverified / not stated**.
- **Commercial/deployment:** Production models intended for production; Preview models evaluation only, should not be used in production, may be discontinued at short notice. Other commercial terms **unverified** on pages opened.
- **Class:** (a) Direct API adapter possible — OpenAI-compatible + documented free tier, but 100 RPD/model is small; plan fallback/queue.
- Sources: https://console.groq.com/docs/rate-limits · https://console.groq.com/docs/models · https://console.groq.com/docs/billing-faqs · https://console.groq.com/docs/quickstart

### 5. Ollama
- **What:** Tool to run open models locally (macOS/Windows/Linux download, CLI, local server) plus optional Ollama cloud inference.
- **Free:** Local running on own hardware: pricing FAQ "Running models on your own hardware is always unlimited." Pay-as-you-go plan $0, no subscription, 3 concurrent requests, no service fees — but cloud models are pay-per-token and download page says cloud models need usage credits or a paid plan. Free cloud allowance: **not stated**. So honest label: free = local self-host (needs computer), not free cloud API.
- **Paid (separate):** Cloud per-token table (e.g. gemma4 $0.14/$0.40, gpt-oss:20b $0.07/$0.30 per 1M); Pro $16.67/month billed $200 annually incl. $60/mo credits; Max $100/month incl. $300/mo credits, 10 concurrent; Team from $500/month incl. $1,000/mo credits.
- **Signup procedure:** Local: 1) Download/install for macOS/Windows/Linux. 2) Run/pull a local model. No account/key for local inference. Cloud: 1) Sign in/create Ollama account. 2) Create API key for direct cloud calls, or sign in via app/CLI for `:cloud` models through local server. Card requirement for cloud pay-as-you-go: **unverified / not stated** on pages opened.
- **API/key/OpenAI-compat:** Yes. Local native `http://localhost:11434/api`, OpenAI-compat `http://localhost:11434/v1`, no key/omit auth locally. Cloud native `https://ollama.com/api`, OpenAI-compat `https://ollama.com/v1`, Bearer API key required. OpenAI/Anthropic compat each cover a subset.
- **Free models:** Local library models — specific list/sizes **unverified** in this pass; cloud example model `gemma4:31b` / `gemma4:cloud` is not stated free.
- **Mobile browser:** Desktop OSes stated (macOS/Windows/Linux); mobile/Android support **not stated** on pages opened — treat as not mobile-only suitable.
- **Commercial/deployment:** Per-model licence governs local models — **unverified** per model here; check each model licence before commercial use. Cloud privacy per pricing page: prompt/response never logged or trained on (Ollama claim).
- **Class:** (b) Self-host open-source — free route requires own computer/GPU; cloud adapter possible but paid/credit-based, so not the free-first class.
- Sources: https://ollama.com/pricing · https://docs.ollama.com/api/introduction · https://docs.ollama.com/quickstart · https://ollama.com/download

### 6. Z.AI (Zhipu GLM API)
- **What:** Zhipu AI's international GLM API platform (general Model API + separate GLM Coding Plan subscription).
- **Free:** GLM-4.7-Flash, GLM-4.5-Flash, GLM-4.6V-Flash priced "Free" for input/cached/output on official pricing page. Free-model rate limits (RPM/RPD/concurrency): **unverified / not stated** on pages opened. Gap: official rate-limit page fetch returned no extractable text and was not retried; verify limits inside account/docs before promising volume.
- **Paid (separate):** Pay-as-you-go USD per 1M tokens: GLM-5.4/5.3 $1.40/$4.40, GLM-5.3-Flash $0.15/$0.50, GLM-4.7-FlashX $0.07/$0.40, GLM-4-32B-0414-128K $0.10/$0.10; Web Search tool $0.01/use. GLM Coding Plan from $18/month — separate subscription for supported coding tools, dedicated endpoint; do not present it as general API credit.
- **Signup procedure:** 1) Register/login at Z.AI Open Platform. 2) Top up on Billing page "if needed". 3) Create Standard API Key in API Keys management. Card required for free models: **unverified / not stated** on pages opened.
- **API/key/OpenAI-compat:** Yes/Yes/Yes. General API OpenAI-SDK base URL `https://api.z.ai/api/paas/v4/`; docs warn some interface differences vs OpenAI. Coding Plan endpoint is different (`https://api.z.ai/api/coding/paas/v4` per search-indexed official docs — **not opened in this pass**, treat as unverified here and keep separate).
- **Free models:** GLM-4.7-Flash, GLM-4.5-Flash, GLM-4.6V-Flash. Exact API model-ID casing for free models **unverified** (examples use lowercase `glm-5.4`).
- **Mobile browser:** **unverified / not stated** on pages opened.
- **Commercial/deployment:** **unverified** on pages opened; Coding Plan is restricted to officially supported tools per its docs (search-indexed, not opened — verify before use).
- **Class:** (a) Direct API adapter possible — OpenAI-compatible general endpoint with $0-listed models; rate-limit unknown is the risk to verify first.
- Sources: https://docs.z.ai/guides/overview/pricing · https://docs.z.ai/guides/overview/quick-start · https://docs.z.ai/guides/develop/openai/python.md

## Free-first ranking for this owner (no card, mobile-only)
1. **Gemini API** — real free tier + OpenAI-compat; risk: unpublished standard-model limits, unpaid data used for improvement.
2. **OpenRouter `:free` / `openrouter/free`** — no credit purchase, clear 20 RPM / 50 RPD; small daily cap.
3. **Groq Free** — clear per-model limits, fast; only 100 RPD on main text models.
4. **Z.AI free GLM Flash models** — $0 listed; rate limits + card requirement unverified — verify before relying.
5. **Google AI Studio** — browser testing/key creation only, not an integration surface.
6. **Ollama local** — unlimited on own hardware but needs a computer; not a mobile-only free cloud route. Ollama cloud is paid/credit-based.

## Gaps / unverified (do not promise)
- Gemini standard text-model free RPM/RPD/TPM numbers; full free-model list.
- Z.AI free-model rate limits, card requirement, exact free model IDs, commercial terms.
- Mobile-browser support for every console (none stated on pages opened).
- Commercial terms for OpenRouter/Groq/Z.AI/Ollama per-model licences beyond notes above.
- OpenRouter/Groq/Z.AI signup login methods (email/social) — not stated on pages opened.
