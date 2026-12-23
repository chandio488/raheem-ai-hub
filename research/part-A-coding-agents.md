# Part A — Coding Agents / App Builders (official sources only)

Owner context: Muhammad Raheem Chandio, mobile-only, no payment card, free-first, honest labelling.
Researched 2026-12-23 PKT via browser.search + browser.open of official docs/pricing pages only. No signup, no login.
Rule: a limit/price is stated only if the opened official page stated it; otherwise **unverified/not stated**. Third-party search snippets were not used as evidence.
Integration classes: (a) Direct API adapter possible · (b) Self-host open-source · (c) External Access only · (d) Not Directly Integratable.

## Summary table

| Platform | What it is | Free plan (official, exact) | Paid entry (separate) | Signup / card | API? Key? | Mobile browser | Commercial use | Deployment restrictions | Class |
|---|---|---|---|---|---|---|---|---|---|
| Freebuff | Ad-funded AI coding agent: Desktop, CLI, browser workspace, website/app builder, iOS/Android | $0, no card; plans page: 30 hours refilled daily (full-access display), unlimited messages/session; blog says "unlimited, no monthly cap" + limited mode in lower-ad regions/VPN — Pakistan exact hours unverified/not stated | Starter $8/mo ($75/yr); Plus $25; Pro $60 | Account/sign-in; no card, no API key for free (official) | No public hosted-inference API stated on opened pages; open SDK/framework in repo (Apache-2.0) | Yes — browser workspace + iOS/Android apps stated | Unverified/not stated on opened pages; ads use messages/usage (privacy note) — do not use for private/client code without terms check | Fair-use; allowances may change in beta; limited mode by region/VPN | **(b) Self-host open-source** — CLI/agents/SDK Apache-2.0 to run locally; hosted ad-funded inference itself is external-only |
| OpenHands (self-host) | Open platform for AI coding agents; Agent Canvas workspace on own machine/server | Open Source Free, MIT, single user/shared identity, bring your own LLM key; no conversation limit stated | Teams $500/mo (10 users, +$50/seat, self-hosted, 5,000 sessions/mo cap); Enterprise custom | No account for local install stated; LLM key from provider needed unless local/free model route | Yes — Agent Server REST/WebSocket APIs + Software Agent SDK (Python); LLM API key required for hosted models | Unverified/not stated (desktop/laptop/VM/Docker stated) | MIT licence (pricing page) — commercial use under MIT terms | Self-host: your laptop/VM; model cost separate | **(b) Self-host open-source** — MIT, runs on own machine/server |
| OpenHands Cloud | Free hosted OpenHands, single user, hosted sandboxes at app.all-hands.dev | Free hosted; limits how many conversations you can run — exact number unverified/not stated; free models openhands/deepseek-v4-flash + v4.1-flash only via Cloud | No Cloud paid price on pricing page (unverified/not stated); OpenHands LLM key needs ≥$10 credits (docs search result, not opened — treat unverified); model tokens at provider rates, no markup | Sign in to Cloud account (Git/GitLab/Bitbucket routes unverified/not stated on opened pages); card requirement unverified/not stated | Yes — REST Cloud API V1 `/api/v1/app-conversations`; API key created in Settings > API Keys, required | Web app; mobile-browser support unverified/not stated | Unverified/not stated on opened pages | Hosted sandboxes; concurrent conversations paused at rate limit; free models only on app.all-hands.dev | **(a) Direct API adapter possible** — documented REST API + API key to start/poll conversations |
| GitHub Copilot | AI coding agent in IDEs, CLI, github.com, mobile, Slack/Teams | Copilot Free $0, no credit card: 2,000 completions/month, limited chat/agent usage (AI-credit allowance amount not published), entry-level models, auto model selection only; individual developers only (not via org/enterprise) | Pro $10/user/mo (1,500 AI credits); Pro+ $39 (7,000); Max $100 (20,000); Business $19/seat; Enterprise $39/seat; 1 credit = $0.01 | GitHub personal account; Free no card (official plans page) | Copilot SDK (`@github/copilot-sdk` etc.) programmatic sessions via Copilot CLI; auth = GitHub sign-in/OAuth/token (subscription required) or BYOK provider key (no Copilot subscription) | Yes — GitHub Mobile / mobile stated; full IDE agent needs editor/CLI | Unverified/not stated on opened pages (IP indemnity listed in comparison, details not opened) | Not on GitHub Enterprise Server; Free cannot buy extra credits (unverified on opened page — not stated there) | **(a) Direct API adapter possible** — official Copilot SDK, but needs authenticated Copilot subscription or BYOK key, not a free standalone API key |
| Replit Agent | AI builder inside Replit cloud workspace: prompt → app, hosting/database/publishing | **No free plan for new builders**: Starter closed Nov 2026; eligible new builders get 3-day free trial of Core after signup; existing Starter keeps limited Free Mode (exact allowance unverified/not stated) | Core/Pro prices unverified/not stated on opened official pages (pricing page text extraction showed no prices; billing docs name Core/Pro/Enterprise only) — do not quote a price from third parties | Replit account signup; trial card requirement unverified/not stated | No public Agent API found on opened official pages — unverified/not stated (Enterprise Admin API appeared only in docs index search snippet, not opened) | Browser workspace; mobile-browser quality unverified/not stated | Unverified/not stated on opened pages | Full build, connectors, AI Integrations, badge removal require Core; Starter limited | **(c) External Access only** — use in Replit's own workspace; no documented public Agent API on opened pages, and no free tier for new users |
| Bolt.new (Bolt) | StackBlitz browser AI builder for websites/web/mobile apps, Bolt Cloud hosting/database | Free $0: 1M tokens/month, 300K daily limit (~3 prompts), up to 3 collaborators, unlimited databases, website hosting, 10MB uploads, 333K web requests/mo; FAQ: free bolt.host up to 10GB bandwidth + 333,333 requests/mo, site goes offline over limit, Made in Bolt badge, no custom domain on Free (pricing-page table extraction conflicted — FAQ is explicit) | Pro $25/mo (10M tokens, rollover, no daily limit); Teams $30/paid seat/mo; Enterprise custom | Sign up at bolt.new; free forever, no card required (pricing search snippet + FAQ signup; card line unverified on opened pricing text — pricing page opened did not show that line) | **No** — official FAQ: no public API, CLI, or SDK | Browser-based, no install; mobile-browser support unverified/not stated | Yes — code you create is yours for any legal incl. commercial purpose (official support, search-result text; page not opened — verify before client use) | Free hosting caps above; badge on Free; Supabase requires Pro/Teams | **(c) External Access only** — official FAQ says no public API/CLI/SDK |
| Lovable | Browser AI app builder, workspace-based, Git sync, publishing, Lovable Cloud backend | Free: 5 daily build credits capped 30/calendar month, daily chat allowance (amount unverified/not stated), monthly grants 20 Cloud + 4 AI + 1 connector, 10 weekly simulator credits; no code edit/download, no custom domain, badge stays, publish to invited ≤10/project | Pro from $25/mo (100 credits; $250/yr); Business from $50/mo (100 credits); Enterprise volume/custom | Lovable account/workspace; card for Free unverified/not stated on opened docs | Yes REST API, but creating API keys requires Business/Enterprise + owner/admin; API manages/deploys existing projects, does **not** consume build credits and AI creation/editing is via MCP server, not the API | Browser workspace; mobile-browser support unverified/not stated | Unverified/not stated on opened pages | Free restrictions above; API gated to Business+ | **(c) External Access only** — building happens in Lovable UI/MCP; paid API only manages/deploys existing projects, so no free direct build adapter |
| Dyad | Local, open-source desktop AI app builder (macOS/Windows; Linux unverified on opened plans page) | Dyad Free: free forever, no sign-up, bring your own API key (or ChatGPT subscription/local model per Pro page table), Basic Agent 20 messages/day | Pro $20/mo (200 AI credits/mo); Max $79/mo (900 credits/mo); 1.5 credits/1M tokens orchestration fee on custom models | No sign-up for Free; Pro subscription signup/card unverified/not stated | No Dyad API stated; it *consumes* your provider API key / local models | **No** — desktop download only on opened pages; not mobile-browser | Core Apache-2.0; `src/pro` Functional Source License 1.1 (fair-source) — commercial use of core under Apache-2.0, Pro code restricted | Local projects; deploy yourself (hosting/DB are your accounts — details unverified on opened pages) | **(b) Self-host open-source** — local desktop app, Apache-2.0 core; **not usable mobile-only** without a computer/server |
| Laurel | **Not a coding agent**: AI timekeeping / work-intelligence for law, accounting, consulting firms | No free plan stated; no public pricing on opened official page | Unverified/not stated — demo/sales route only on opened page | Book-a-demo form; enterprise onboarding 8–12 weeks, cloud-hosted, white-glove setup | Direct API mentioned for billing integrations (legal page search snippet, not opened) — unverified for our use | Unverified/not stated; desktop/background capture model | Enterprise contract only (unverified terms) | Firm-wide deployment, SSO/SCIM, own AI models, no public LLMs | **(d) Not Directly Integratable** — wrong category (timekeeping, not coding) + enterprise demo-only, no free/self-serve route |

## Per-platform notes + sources opened

### 1. Freebuff
- What: ad-funded coding agent across Desktop (macOS/Windows/Linux), browser workspace, CLI (`npm install -g freebuff` per repo search result), website/app builder, Chat, iOS/Android. Ads labelled "Sponsored"; some sponsored agent suggestions; ads chosen partly from recent messages.
- Free vs paid kept separate: Free $0/no card with daily-hours pool on plans page vs "unlimited/no monthly cap" marketing on blog — both official, in tension. Plans page is the operative limit page: 30h refilled daily, unlimited messages per 1-hour session, model multipliers, reset local midnight, no rollover, "Displayed allowances are for full access. Sign in to confirm your account's allowance", fair-use pauses possible, beta changes possible. Exact Pakistan/limited-mode hours: **unverified/not stated** on opened pages.
- Paid: Starter $8/mo or $75/yr (50h daily + 30h monthly bonus), Plus $25/$235 (80h + 50h), Pro $60/$560 (130h + 100h); unlocks GPT-6 Luna, Muse Spark 1.3, Claude Haiku 5.5, Muse Ember, GPT-6.1 Terra.
- Licence: Apache-2.0 (CLI/agents/SDK, github.com/CodebuffAI/freebuff — search result, repo page not opened; Freebuff blog states Apache-2.0).
- Sources opened:
  - https://freebuff.com/blog/how-is-freebuff-free
  - https://freebuff.com/plans

### 2. OpenHands (self-host / Agent Canvas)
- What: open platform for running AI coding agents; Agent Canvas = free open-source workspace on own machine/server (npm/npx/Docker/desktop preview), any LLM or connected Claude Code/Codex.
- Free: Open Source Free, MIT, single user/shared identity, bring your own LLM key, automations. Model cost is separate and unavoidable unless a free/local model is used (free-model route is Cloud-only, see below).
- Paid (self-hosted teams): Teams $500/mo, 10 users included, +$50/seat, 30-day trial, 5,000 sessions/mo cap; Enterprise custom, uncapped.
- API: Agent Server REST + WebSocket APIs; Software Agent SDK (Python). Each repo has its own licence — check the repo used.
- Sources opened:
  - https://www.openhands.dev/pricing
  - https://docs.openhands.dev/overview/introduction

### 3. OpenHands Cloud
- What: free hosted version, single user, hosted sandboxes, Git + Slack integrations, public webhook URLs for automations.
- Free limits: "limits how many conversations you can run" — number **unverified/not stated**. Free models `openhands/deepseek-v4-flash` and `openhands/deepseek-v4.1-flash` at no cost only via app.all-hands.dev. Other models at provider rates, no markup (table on LLM page).
- API: REST Cloud API; create key in Settings > API Keys (shown once); V1 `POST /api/v1/app-conversations`, poll start task then execution status; concurrent-conversation rate limits pause older conversations. LLM key ≠ Cloud API key.
- Signup/card: sign-in required; exact identity providers and card requirement **unverified/not stated** on opened pages.
- Sources opened:
  - https://docs.openhands.dev/overview/introduction
  - https://docs.openhands.dev/openhands/usage/cloud/cloud-api
  - https://docs.openhands.dev/openhands/usage/llms/openhands-llms

### 4. GitHub Copilot
- What: AI coding agent in VS Code/Visual Studio/JetBrains/Xcode/Eclipse/Vim/Neovim/Zed, CLI, desktop app, web, mobile, Slack, Teams.
- Free: $0, no credit card, 2,000 completions/month, limited chat/agent usage, entry-level models, auto model selection only, individual developers only. AI-credit allowance amount for Free: **not published** on opened pages. Student plan free for verified students; teachers/OSS maintainers may get Pro free.
- Paid: Pro $10 (1,500 credits/mo), Pro+ $39 (7,000), Max $100 (20,000), Business $19/seat (1,900 pooled), Enterprise $39/seat (3,900 pooled); 1 credit = $0.01; completions unlimited on paid.
- API/SDK: Copilot SDK builds custom apps/sessions via Copilot CLI (JSON-RPC); auth via GitHub sign-in/OAuth/env token with Copilot subscription, or BYOK provider keys without Copilot subscription. SDK pages were search results, not opened — details beyond this are **unverified**.
- Sources opened:
  - https://github.com/features/copilot/plans?cft=copilot_lo.features_copilot
  - https://docs.github.com/en/copilot/get-started/plans

### 5. Replit Agent
- What: Agent inside Replit cloud workspace builds/publishes apps from plain language; credits cover Agent, publishing, databases.
- Free: Starter **closed to new builders as of November 2026**; eligible new builders: 3-day free trial of Core after signup. Existing Starter: limited Free Mode + monthly cloud credits (amounts **unverified/not stated**); Full build/connectors/AI Integrations/badge removal need Core.
- Paid prices: **unverified/not stated** on opened official pages (pricing page extracted without prices). Do not label any Replit price until the live pricing page is read in a real browser.
- API: no public Agent API on opened pages — **unverified/not stated**.
- Sources opened:
  - https://replit.com/pricing
  - https://docs.replit.com/category/billing
  - https://docs.replit.com/billing/plans/starter-plan

### 6. Bolt.new (Bolt)
- What: StackBlitz browser builder (WebContainers), websites/web/mobile (Expo) apps, Bolt Cloud database/hosting/domains.
- Free: 1M tokens/mo, 300K/day (~3 prompts), 3 collaborators, unlimited databases, 10MB uploads, 333K web requests/mo; FAQ adds 10GB bandwidth + 333,333 requests/mo hard hosting cap (site offline over), Made in Bolt badge, no custom domains on Free, Supabase needs Pro/Teams, unused tokens don't roll over, monthly reset on 1st.
- Paid: Pro $25/mo (10M tokens rollover, no daily limit, 100MB uploads, 1M requests), Teams $30/paid seat/mo, Enterprise custom.
- API: official FAQ — no public API, CLI, or SDK.
- Sources opened:
  - https://bolt.new/pricing
  - https://support.bolt.new/reference/faq

### 7. Lovable
- What: workspace AI app builder; Git sync (GitHub/GitLab/Bitbucket/Azure DevOps) on all plans incl. Free; unlimited workspace members.
- Free: 5 build credits/day, cap 30/calendar month (6 full days), daily chat allowance (size **unverified/not stated**), 20 Cloud + 4 AI + 1 connector monthly grants, 10 weekly simulator credits; no edit/download code, no custom domain, badge stays, invited-only publishing ≤10/project, ≤3 automations/person.
- Paid: Pro 100 credits $25/mo ($250/yr), tiers to 10,000; Business 100 credits $50/mo ($500/yr); Enterprise volume. Student/teacher 50% off Pro 100-credit monthly up to 12 months with academic email.
- API: REST API for projects/deployments/embed/analytics/security/credits; keys require Business/Enterprise + owner/admin; no separate API pricing; API endpoints don't consume build credits; AI creation/editing via MCP server. Build-with-URL link needs no API key (prefilled prompt, human clicks send).
- Sources opened:
  - https://docs.lovable.dev/introduction/subscription-plans#student-and-teacher-discount
  - https://docs.lovable.dev/integrations/lovable-api

### 8. Dyad
- What: local open-source desktop AI app builder, projects on your computer; bring own API key / ChatGPT subscription / local models.
- Free: free forever, no sign-up, Basic Agent 20 messages/day (build-error checks, auto tests, log debugging). Build-mode message limit with own key: **unverified/not stated** on opened pages.
- Paid: Pro $20/mo (200 AI credits/mo, Pro Agent, web search/cloning/image generation, Academy), Max $79/mo (900 credits); orchestration fee 1.5 credits/1M tokens for custom models.
- Licence: outside `src/pro` Apache-2.0; inside `src/pro` Functional Source License 1.1 Apache-2.0 (fair-source) — GitHub repo search result, repo page not opened.
- Mobile: desktop macOS/Windows download; **not mobile-only usable**.
- Sources opened:
  - https://www.dyad.sh/plans
  - https://www.dyad.sh/pro

### 9. Laurel
- What: AI timekeeping/work-intelligence for legal/accounting/consulting firms — captures work activity, drafts compliant time entries, profitability/AI-ROI reporting. **Not a coding platform.**
- Free/paid: no free plan and no price stated on opened official page; book-a-demo route, firms go live in 8–12 weeks, cloud-hosted, white-glove setup, SOC 2 Type II / ISO 42001, SSO/SCIM, BYOK encryption, per-firm AI models, no public LLMs.
- Verdict for Command Center: exclude from coding agents; only relevant if a future timekeeping/billing module is ever wanted, and then only via enterprise sales.
- Sources opened:
  - https://www.laurel.ai/book-a-demo

## Owner-fit ranking (mobile-only, no card, free-first)
1. **OpenHands Cloud** — only true free direct-API coding agent found; verify conversation limit + signup identity live before promising capacity.
2. **Freebuff** — generous free external/browser+mobile access, no card/key; label honestly: ad-funded, region limited-mode, exact Pakistan hours unverified, privacy/ads trade-off.
3. **Bolt.new / Lovable** — free external browser builders with hard caps (Bolt 300K tokens/day; Lovable 5 credits/day, 30/mo); no free build API.
4. **GitHub Copilot Free** — real free tier, mobile/GitHub surfaces; SDK adapter possible but subscription/token-gated, Free credit amount unpublished.
5. **OpenHands self-host / Dyad** — open-source but need a computer/server + own LLM key; not mobile-only.
6. **Replit** — no free plan for new builders; price unverified from opened pages.
7. **Laurel** — wrong category, enterprise demo-only.
