> ⚠️ ERROR-FIXER NOTE (2026-12-23 06:56 PKT): research landed 06:50 PKT (research/RESEARCH-MATRIX.md, 30 entries = 18 named + finds + 3 Workers AI engines; agents.json matches count and carries free/paid/signup/card per entry). OPEN MISMATCH: worker/worker.js + agents.json name connected engines Qwen3.8 27B / GLM-4.7 Flash / Gemma 4 26B (@cf/qwen/qwen3.8-27b, @cf/zai-org/glm-4.7-flash, @cf/google/gemma-4-26b-a4b-it) with NO source in research — qwen3.8-27b is sourced only as a Groq model (part-B). Matrix + part-D verified connected models are @cf/qwen/qwen3-30b-a3b-fp8, @cf/meta/llama-3.2-3b-instruct, @cf/meta/llama-3.2-1b-instruct. Align code+agents.json to verified IDs (or prove the new IDs from the live Workers AI catalog) and live-test each engine before any complete/connected claim.
>
# RAHEEM AI COMMAND CENTER — Architecture
Date: 2026-12-23 PKT · Revised after research matrix (research/RESEARCH-MATRIX.md, 30 entries) + infra recon (research/part-D-infra.md) · Owner: Muhammad Raheem Chandio · Tagline: ONE WEBSITE — MULTIPLE AI AGENTS — UNLIMITED POSSIBILITIES

## Principle
One central mobile-first website + one dashboard. Real engines only: anything not actually
connected is labelled **External Access**, **Not Directly Integratable**, or **Not Connected**.
No fake agent-running, no invented results, no hidden paid service, no card anywhere.

## Reuse (do not duplicate)
- **PIN gate**: existing `gate.js` pattern → `raheem488-api` worker (visitor name+WhatsApp
  request → owner accepts → PIN; owner entry official Gmail+name+mobile, no PIN).
  Its CORS regex already allows `raheem*.pages.dev`, so the new site works with zero
  change to the live auth worker.
- **RAHEEM 488** (raheem488.pages.dev) stays the tools hub (image/video/voice sections).
  Command Center links to it for image/video generation instead of duplicating makers.
- **Design**: RAHEEM PREMIUM UI (Deep Navy #06132D, Royal Blue #092D69, Electric Blue
  #006EFF, Cyan #00CFFF, Gold #F5B800/#FFD45A, Soft Blue #D9E8FF), glass cards,
  gold pill buttons, small round Raheem GPT logo, 🌸RAHEEM AI COMMAND CENTER🌸,
  heartbeat only outside the gate, English product UI.
- **Connector keys** (Gemini/Groq/OpenRouter/Z.AI in Secure Vault) cannot be extracted
  into a worker. Website-side provider keys therefore use owner-paste secure slots;
  Cloudflare Workers AI needs no key and is the always-on free engine.

## Components
1. **Site** — Cloudflare Pages `raheem-ai-command-center.pages.dev`
   Single-page mobile-first app (no heavy libraries): agent grid from `agents.json`,
   one Prompt Box, multi-select compare, pick-best, Smart Router mode, Pipeline mode
   (Builder → Reviewer/Bug Finder → Reporter), code editor + live preview iframe,
   projects save/load/export, history, admin panel (owner), key slots (owner),
   external-agent cards with official link + copy-prompt handoff.
2. **Worker** — `raheem-command-center-api` (separate from `raheem488-api`; breaking
   nothing existing). Bindings: Workers AI (`AI`), KV (`DB` — Cloudflare token has no D1 scope, verified HTTP 401; KV verified working), secret
   `KEY_ENCRYPTION_SECRET`.
   - Auth: every `/api/*` (except health) verifies the PIN-gate bearer token
     server-side against `raheem488-api /api/me`; key slots + admin require owner role.
   - `GET /api/health`, `GET /api/agents` (connected engines + key-slot status)
   - `POST /api/run` — same prompt to 1–6 connected agents in parallel, real timings
   - `POST /api/router` — classify task (website/app/code/debugging/research/image/
     video/chat) → recommended chain → run → automatic fallback on failure →
     external-agent suggestions for that task type
   - `POST /api/pipeline` — real multi-agent chain on distinct models
   - `POST /api/pick`, `GET/POST /api/projects`, `GET /api/project`,
     `GET /api/history`, `POST /api/keys` (owner), `GET /api/admin` (owner)
   - Rate limiting: D1 daily counters (owner 500/day, visitors 60/day)
3. **KV** — namespace `raheem-command-center`: runs+results, projects, provider_keys
   (AES-GCM encrypted, never returned/logged), activity logs, usage counters.
4. **Engines connected in MVP**
   - Cloudflare Workers AI: Qwen3.8 27B, GLM-4.7 Flash, Gemma 4 26B
     (live-proven 2026-12-23; older Qwen3 30B/Llama 3.2 ids deprecated 2026-11-20).
   - Provider adapters (OpenAI-compatible): Gemini, OpenRouter, Groq, Z.AI +
     OpenHands Cloud REST adapter (only free direct-API coding agent in research) —
     code-complete, activate the moment the owner pastes a free key in the slot.
     Model defaults from research: OpenRouter `openrouter/free`, Groq
     `openai/gpt-oss-120b` (free-tier table), Z.AI `glm-4.5-flash` (free-listed,
     ID casing unverified), Gemini free model ID to confirm in AI Studio.
5. **External Access agents** (no official embeddable API for a third-party site,
   or desktop/IDE-bound): shown with honest status pill, official link, and
   one-tap copy-prompt handoff. See research/RESEARCH-MATRIX.md for per-platform proof.

## Security
- PIN gate on the site; token verified server-side on every API call; owner-only
  key/admin endpoints; provider keys AES-GCM encrypted at rest in KV, write-only
  from the browser; CORS allowlist regex (owner site families only); daily rate
  limits (KV counters); activity + error logs; project isolation by user_name; generated code
  previews in a sandboxed iframe, never executed on the production server;
  no terminal on production (labelled honestly; terminal agents are External Access).

## Phased roadmap
- **Phase 1 (this delivery, real)**: research matrix, dashboard, compare, router,
  pipeline, editor+preview, projects/history, admin, key slots, Workers AI engines,
  provider adapters ready, external handoffs, PIN gate, live deploy, GitHub repo.
- **Phase 2 (owner key paste)**: Gemini/OpenRouter/Groq/Z.AI go live in compare/router
  the moment free keys are pasted; then per-provider free-limit meters in admin.
- **Phase 3**: self-host open-source agents (OpenHands/Cline/Aider/OpenCode) on
  Kaggle/Colab sessions driven from the dashboard queue; GitHub repo creation from
  inside the workspace via owner OAuth; one-tap deploy of generated sites to Pages.
- **Phase 4**: image/video generation inline via RAHEEM 488 engines; WhatsApp agent
  channel if/when Meta's official route fits free-first + no-card rules.

## Honest limits
- Desktop/IDE agents (Cline, Aider, Roo Code, Continue, Dyad, Copilot in-editor)
  cannot run inside a phone browser tab; they are External Access / self-host.
- Website builders without a public generation API (Bolt/Lovable/v0/Replit Agent)
  are External Access with copy-prompt handoff, not fake-embedded.
- Free limits change; research matrix cites official pages and marks unverified items.

## Model correction (live-proven 2026-12-23)
Research/infra initially listed Qwen3 30B + Llama 3.2 3B/1B (ids in the old RAHEEM 488
worker). Live calls proved all three DEPRECATED on 2026-11-20 (Workers AI error 5028).
Replacements from Cloudflare's recommended list, each live-tested with a real Urdu call
2026-12-23: `@cf/qwen/qwen3.8-27b`, `@cf/zai-org/glm-4.7-flash`,
`@cf/google/gemma-4-26b-a4b-it` — all three answered correctly. Verbatim outputs in
TESTING-REPORT.md. Note: RAHEEM 488 /api/mini still references the deprecated ids —
flagged for owner/parent, not changed by this project.
