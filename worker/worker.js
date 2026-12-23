/* RAHEEM AI HUB — API worker (separate from raheem488-api; never breaks it)
   Auth: reuses RAHEEM 488 PIN-gate token, verified server-side via raheem488-api /api/me.
   Engines: Cloudflare Workers AI (no key) + provider adapters (Gemini/OpenRouter/Groq/Z.AI)
   active only when owner pastes a key into secure slots. Keys stored AES-GCM encrypted in KV
   (secret KEY_ENCRYPTION_SECRET), never returned to browser, never logged. */
const AUTH_API = "https://raheem488-api.chandiohamza73.workers.dev";
const ORIGIN_RE = /^https:\/\/(raheem|chandio|sada|world-news)[a-z0-9-]*\.pages\.dev$/;
const WORKERS_MODELS = [
  { id: "wai-qwen3-30b", name: "Qwen3.8 27B (Workers AI)", model: "@cf/qwen/qwen3.8-27b", kind: "workers-ai", strengths: ["urdu", "chat", "code", "research"] },
  { id: "wai-llama-3b", name: "GLM-4.7 Flash (Workers AI)", model: "@cf/zai-org/glm-4.7-flash", kind: "workers-ai", strengths: ["chat", "fast"] },
  { id: "wai-llama-1b", name: "Gemma 4 26B (Workers AI)", model: "@cf/google/gemma-4-26b-a4b-it", kind: "workers-ai", strengths: ["fast", "classify"] },
];
const PROVIDERS = {
  gemini:    { name: "Gemini (Google AI Studio key)", base: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", model: "gemini-helium" },
  openrouter:{ name: "OpenRouter", base: "https://openrouter.ai/api/v1/chat/completions", model: "openrouter/free" },
  groq:      { name: "Groq", base: "https://api.groq.com/openai/v1/chat/completions", model: "openai/gpt-oss-120b" },
  zai:       { name: "Z.AI (GLM)", base: "https://api.z.ai/api/paas/v4/chat/completions", model: "glm-4.5-flash" },
  openhands: { name: "OpenHands Cloud", base: "https://app.all-hands.dev/api/v1/app-conversations", model: "openhands/deepseek-v4-flash" },
};
function cors(req) {
  const o = req.headers.get("Origin") || "";
  const allow = ORIGIN_RE.test(o) ? o : "https://raheem-ai-command-center.pages.dev";
  return { "Access-Control-Allow-Origin": allow, "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS", "Vary": "Origin" };
}
function json(req, data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", ...cors(req) } });
}
async function authUser(req, env) {
  const t = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!t) return null;
  try {
    const init = { headers: { Authorization: "Bearer " + t, "User-Agent": "Mozilla/5.0 RaheemAIHub" } };
    const r = env && env.AUTH_SVC ? await env.AUTH_SVC.fetch(AUTH_API + "/api/me", init) : await fetch(AUTH_API + "/api/me", init);
    const d = await r.json().catch(() => ({}));
    return r.ok && d.ok ? d.user : null;
  } catch { return null; }
}
/* KV storage (token has no D1 scope — verified). Keys: run:<id>, proj:<user>:<id>, pkey:<provider>, usage:<day>:<user>, activity (capped list) */
async function ensureSchema(env) { /* KV needs no schema */ }
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
async function log(env, user, action, detail) {
  try {
    const list = JSON.parse((await env.DB.get("activity")) || "[]");
    list.unshift({ ts: Date.now(), user_name: user?.name || "?", action, detail: String(detail || "").slice(0, 300) });
    await env.DB.put("activity", JSON.stringify(list.slice(0, 200)));
  } catch {}
}
async function rateLimit(env, user) {
  const day = new Date().toISOString().slice(0, 10);
  const k = `usage:${day}:${user.name}`;
  const count = parseInt((await env.DB.get(k)) || "0", 10);
  const limit = user.role === "owner" ? 500 : 60;
  if (count >= limit) return false;
  await env.DB.put(k, String(count + 1), { expirationTtl: 172800 });
  return true;
}
async function aesKey(env) {
  const raw = new TextEncoder().encode(env.KEY_ENCRYPTION_SECRET || "");
  const hash = await crypto.subtle.digest("SHA-256", raw);
  return crypto.subtle.importKey("raw", hash, "AES-GCM", false, ["encrypt", "decrypt"]);
}
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function storeKey(env, provider, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const enc = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(env), new TextEncoder().encode(key));
  await env.DB.put("pkey:" + provider, JSON.stringify({ enc: b64(enc), iv: b64(iv), updated: Date.now() }));
}
async function loadKey(env, provider) {
  const raw = await env.DB.get("pkey:" + provider);
  if (!raw) return null;
  try {
    const row = JSON.parse(raw);
    const dec = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(row.iv) }, await aesKey(env), unb64(row.enc));
    return new TextDecoder().decode(dec);
  } catch { return null; }
}
async function keyStatus(env) {
  const out = {};
  for (const p of Object.keys(PROVIDERS)) {
    const raw = await env.DB.get("pkey:" + p);
    out[p] = raw ? { connected: true, updated: JSON.parse(raw).updated } : { connected: false, updated: null };
  }
  return out;
}
const SYS = "You are an AI agent inside RAHEEM AI HUB. Answer helpfully and honestly. If asked for code or a website, return complete working code. Reply in the user's language (Urdu script if the user writes Urdu).";
async function runWorkersAI(env, agent, prompt) {
  const t0 = Date.now();
  const r = await env.AI.run(agent.model, { messages: [{ role: "system", content: SYS }, { role: "user", content: prompt }], max_tokens: 8000, temperature: 0.6 });
  const rawText = (r && (r.response || r.result?.response || r.choices?.[0]?.message?.content || r.result?.choices?.[0]?.message?.content)) || "";
  const text = String(rawText||"").replace(/<think>[\s\S]*?<\/think>/g,"").trim();
  if (!text) throw new Error("empty response from model");
  return { agent_id: agent.id, agent_name: agent.name, ok: true, ms: Date.now() - t0, output: text };
}
async function runProvider(env, providerId, prompt) {
  const p = PROVIDERS[providerId];
  const key = await loadKey(env, providerId);
  if (!key) return { agent_id: "prov-" + providerId, agent_name: p.name, ok: false, ms: 0, error: "Not Connected — owner key slot is empty" };
  const t0 = Date.now();
  if (providerId === "openhands") {
    const r = await fetch(p.base, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({ initial_message: { role: "user", content: [{ type: "text", text: prompt }] } }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return { agent_id: "prov-openhands", agent_name: p.name, ok: false, ms: Date.now() - t0, error: "OpenHands HTTP " + r.status + ": " + String(d?.detail || d?.error || "").slice(0, 200) };
    return { agent_id: "prov-openhands", agent_name: p.name, ok: true, ms: Date.now() - t0,
      output: "OpenHands Cloud conversation started. Conversation ID: " + (d.id || d.conversation_id || JSON.stringify(d).slice(0, 200)) + "\nOpen https://app.all-hands.dev to watch the agent work. (Async agent — result completes in OpenHands, not faked here.)" };
  }
  const r = await fetch(p.base, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
    body: JSON.stringify({ model: p.model, messages: [{ role: "system", content: SYS }, { role: "user", content: prompt }], max_tokens: 8000 }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) return { agent_id: "prov-" + providerId, agent_name: p.name, ok: false, ms: Date.now() - t0, error: "Provider HTTP " + r.status + ": " + String(d?.error?.message || "").slice(0, 200) };
  const text = d?.choices?.[0]?.message?.content || "";
  if (!text) return { agent_id: "prov-" + providerId, agent_name: p.name, ok: false, ms: Date.now() - t0, error: "empty response from provider" };
  return { agent_id: "prov-" + providerId, agent_name: p.name + " · " + p.model, ok: true, ms: Date.now() - t0, output: text };
}
async function runAgent(env, agentId, prompt) {
  const w = WORKERS_MODELS.find((m) => m.id === agentId);
  try {
    if (w) return await runWorkersAI(env, w, prompt);
    if (agentId.startsWith("prov-")) return await runProvider(env, agentId.slice(5), prompt);
    return { agent_id: agentId, agent_name: agentId, ok: false, ms: 0, error: "External Access only — not directly connected; use copy-prompt handoff" };
  } catch (e) {
    return { agent_id: agentId, agent_name: w ? w.name : agentId, ok: false, ms: 0, error: String(e.message || e).slice(0, 300) };
  }
}
function classify(prompt) {
  const p = prompt.toLowerCase();
  if (/(website|web ?site|landing page|html|ویب ?سائٹ)/.test(p)) return { type: "website", chain: ["wai-qwen3-30b", "prov-gemini", "wai-llama-3b"], external: ["bolt", "lovable", "v0", "dyad"] };
  if (/(app|android|apk|ایپ)/.test(p)) return { type: "app", chain: ["wai-qwen3-30b", "prov-openrouter", "wai-llama-3b"], external: ["replit", "bolt", "lovable"] };
  if (/(bug|debug|error|fix|بگ|خرابی)/.test(p)) return { type: "debugging", chain: ["wai-qwen3-30b", "prov-groq", "wai-llama-3b"], external: ["openhands", "cline", "aider"] };
  if (/(code|function|script|program|کوڈ)/.test(p)) return { type: "code", chain: ["wai-qwen3-30b", "prov-openrouter", "wai-llama-3b"], external: ["openhands", "cline", "opencode", "copilot"] };
  if (/(research|search|find|تحقیق|معلومات)/.test(p)) return { type: "research", chain: ["wai-qwen3-30b", "prov-gemini", "wai-llama-3b"], external: ["meta-ai"] };
  if (/(image|picture|photo|تصویر)/.test(p)) return { type: "image", chain: ["wai-qwen3-30b"], external: [], note: "Image generation runs in RAHEEM 488 sections; this router returns a ready image prompt." };
  if (/(video|ویڈیو)/.test(p)) return { type: "video", chain: ["wai-qwen3-30b"], external: [], note: "Video generation runs in RAHEEM 488 / Agnes; this router returns a ready video prompt + script." };
  return { type: "chat", chain: ["wai-qwen3-30b", "wai-llama-3b", "wai-llama-1b"], external: ["meta-ai"] };
}
async function saveRun(env, user, prompt, taskType, via, results) {
  const id = newId();
  await env.DB.put("run:" + id, JSON.stringify({ id, ts: Date.now(), user_name: user.name, prompt: prompt.slice(0, 4000), task_type: taskType, via,
    results: results.map(r => ({ agent_id: r.agent_id, agent_name: r.agent_name, ok: !!r.ok, ms: r.ms || 0, output: (r.output || "").slice(0, 20000), error: r.error || null, picked: false })) }));
  const idx = JSON.parse((await env.DB.get("runs-index:" + user.name)) || "[]");
  idx.unshift(id);
  await env.DB.put("runs-index:" + user.name, JSON.stringify(idx.slice(0, 200)));
  const all = JSON.parse((await env.DB.get("runs-index:__all")) || "[]");
  all.unshift(id);
  await env.DB.put("runs-index:__all", JSON.stringify(all.slice(0, 500)));
  return id;
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
    if (url.pathname === "/api/health") return json(req, { ok: true, service: "raheem-command-center-api", workers_ai_models: WORKERS_MODELS.map((m) => m.model), time: new Date().toISOString() });
    const user = await authUser(req, env);
    if (!user) return json(req, { ok: false, error: "login required (PIN gate)" }, 401);
    await ensureSchema(env);
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    try {
      if (url.pathname === "/api/agents" && req.method === "GET") {
        const ks = await keyStatus(env);
        return json(req, { ok: true, user: { name: user.name, role: user.role }, connected: [
          ...WORKERS_MODELS.map((m) => ({ id: m.id, name: m.name, status: "connected", engine: "Cloudflare Workers AI" })),
          ...Object.entries(PROVIDERS).map(([id, p]) => ({ id: "prov-" + id, name: p.name, status: ks[id].connected ? "connected" : "not-connected", engine: "Provider API (owner key slot)" })),
        ], key_slots: ks });
      }
      if (url.pathname === "/api/run" && req.method === "POST") {
        const prompt = String(body.prompt || "").trim();
        const agents = Array.isArray(body.agents) && body.agents.length ? body.agents.slice(0, 6) : ["wai-qwen3-30b"];
        if (!prompt) return json(req, { ok: false, error: "prompt required" }, 400);
        if (!(await rateLimit(env, user))) return json(req, { ok: false, error: "daily limit reached" }, 429);
        const results = await Promise.all(agents.map((a) => runAgent(env, String(a), prompt)));
        const runId = await saveRun(env, user, prompt, classify(prompt).type, "compare", results);
        await log(env, user, "run", agents.join(","));
        return json(req, { ok: true, run_id: runId, results });
      }
      if (url.pathname === "/api/router" && req.method === "POST") {
        const prompt = String(body.prompt || "").trim();
        if (!prompt) return json(req, { ok: false, error: "prompt required" }, 400);
        if (!(await rateLimit(env, user))) return json(req, { ok: false, error: "daily limit reached" }, 429);
        const c = classify(prompt);
        const attempts = [];
        let final = null;
        for (const agentId of c.chain) {
          const r = await runAgent(env, agentId, prompt);
          attempts.push({ agent_id: r.agent_id, agent_name: r.agent_name, ok: r.ok, ms: r.ms, error: r.error || null });
          if (r.ok) { final = r; break; }
        }
        const runId = await saveRun(env, user, prompt, c.type, "router", final ? [final] : attempts.map((a) => ({ ...a, output: "" })));
        await log(env, user, "router", c.type);
        return json(req, { ok: !!final, run_id: runId, task_type: c.type, recommended_chain: c.chain, external_suggestions: c.external, note: c.note || null, attempts, result: final });
      }
      if (url.pathname === "/api/pipeline" && req.method === "POST") {
        const prompt = String(body.prompt || "").trim();
        if (!prompt) return json(req, { ok: false, error: "prompt required" }, 400);
        if (!(await rateLimit(env, user))) return json(req, { ok: false, error: "daily limit reached" }, 429);
        const steps = [];
        const build = await runAgent(env, "wai-qwen3-30b", prompt);
        steps.push({ role: "Builder", ...build });
        if (build.ok) {
          const review = await runAgent(env, "wai-llama-3b", "Review this result for bugs, missing parts and improvements. Be specific and brief.\n\nTASK: " + prompt + "\n\nRESULT:\n" + build.output.slice(0, 6000));
          steps.push({ role: "Reviewer + Bug Finder", ...review });
          if (review.ok) {
            const report = await runAgent(env, "wai-llama-1b", "Write a short final report: what was built, main issues found, next step.\n\nBUILD (start): " + build.output.slice(0, 2000) + "\n\nREVIEW: " + review.output.slice(0, 2000));
            steps.push({ role: "Reporter", ...report });
          }
        }
        const runId = await saveRun(env, user, prompt, classify(prompt).type, "pipeline", steps);
        await log(env, user, "pipeline", steps.map((s) => s.role).join(">"));
        return json(req, { ok: steps.some((s) => s.ok), run_id: runId, steps });
      }
      if (url.pathname === "/api/pick" && req.method === "POST") {
        const raw = await env.DB.get("run:" + body.run_id);
        if (raw) { const run = JSON.parse(raw);
          run.results.forEach(r => { if (r.agent_id === String(body.agent_id)) r.picked = true; });
          await env.DB.put("run:" + body.run_id, JSON.stringify(run)); }
        return json(req, { ok: true });
      }
      if (url.pathname === "/api/projects" && req.method === "GET") {
        const idx = JSON.parse((await env.DB.get("proj-index:" + user.name)) || "[]");
        const projects = [];
        for (const id of idx.slice(0, 100)) { const raw = await env.DB.get(`proj:${user.name}:${id}`);
          if (raw) { const pr = JSON.parse(raw); projects.push({ id: pr.id, ts: pr.ts, updated: pr.updated, name: pr.name, kind: pr.kind, size: pr.content.length }); } }
        return json(req, { ok: true, projects });
      }
      if (url.pathname === "/api/projects" && req.method === "POST") {
        const name = String(body.name || "Untitled").slice(0, 120), kind = String(body.kind || "html").slice(0, 30), content = String(body.content || "").slice(0, 500000);
        const id = body.id ? String(body.id) : newId();
        const existing = body.id ? await env.DB.get(`proj:${user.name}:${id}`) : null;
        const ts = existing ? JSON.parse(existing).ts : Date.now();
        await env.DB.put(`proj:${user.name}:${id}`, JSON.stringify({ id, ts, updated: Date.now(), user_name: user.name, name, kind, content }));
        if (!existing) { const idx = JSON.parse((await env.DB.get("proj-index:" + user.name)) || "[]");
          idx.unshift(id); await env.DB.put("proj-index:" + user.name, JSON.stringify(idx.slice(0, 200))); }
        await log(env, user, "project-save", name);
        return json(req, { ok: true, id });
      }
      if (url.pathname === "/api/project" && req.method === "GET") {
        const raw = await env.DB.get(`proj:${user.name}:${url.searchParams.get("id")}`);
        return raw ? json(req, { ok: true, project: JSON.parse(raw) }) : json(req, { ok: false, error: "not found" }, 404);
      }
      if (url.pathname === "/api/history" && req.method === "GET") {
        const idx = JSON.parse((await env.DB.get("runs-index:" + user.name)) || "[]");
        const runs = [];
        for (const id of idx.slice(0, 50)) { const raw = await env.DB.get("run:" + id);
          if (raw) { const r = JSON.parse(raw); runs.push({ id: r.id, ts: r.ts, prompt: r.prompt, task_type: r.task_type, via: r.via,
            agents: r.results.map(x => ({ agent_name: x.agent_name, ok: x.ok, picked: x.picked })) }); } }
        return json(req, { ok: true, runs });
      }
      if (url.pathname === "/api/keys" && req.method === "POST") {
        if (user.role !== "owner") return json(req, { ok: false, error: "owner only" }, 403);
        const provider = String(body.provider || "");
        if (!PROVIDERS[provider]) return json(req, { ok: false, error: "unknown provider" }, 400);
        if (body.key) { await storeKey(env, provider, String(body.key).trim()); await log(env, user, "key-set", provider); }
        else { await env.DB.delete("pkey:" + provider); await log(env, user, "key-remove", provider); }
        return json(req, { ok: true, key_slots: await keyStatus(env) });
      }
      if (url.pathname === "/api/admin" && req.method === "GET") {
        if (user.role !== "owner") return json(req, { ok: false, error: "owner only" }, 403);
        const idx = JSON.parse((await env.DB.get("runs-index:__all")) || "[]");
        const stats = {}, errors = [];
        for (const id of idx.slice(0, 200)) { const raw = await env.DB.get("run:" + id); if (!raw) continue;
          const r = JSON.parse(raw);
          for (const x of r.results) { const s = stats[x.agent_id] || (stats[x.agent_id] = { agent_id: x.agent_id, agent_name: x.agent_name, total: 0, ok_count: 0, ms_sum: 0 });
            s.total++; if (x.ok) s.ok_count++; s.ms_sum += x.ms || 0;
            if (!x.ok && errors.length < 20) errors.push({ run_id: id, agent_name: x.agent_name, error: x.error }); } }
        const activity = JSON.parse((await env.DB.get("activity")) || "[]").slice(0, 50);
        const day = new Date().toISOString().slice(0, 10);
        const usageToday = parseInt((await env.DB.get(`usage:${day}:${user.name}`)) || "0", 10);
        return json(req, { ok: true, total_runs: idx.length,
          agent_stats: Object.values(stats).map(s => ({ ...s, avg_ms: s.total ? Math.round(s.ms_sum / s.total) : 0 })),
          recent_errors: errors, activity, usage_today_owner: usageToday, key_slots: await keyStatus(env) });
      }
      return json(req, { ok: false, error: "not found" }, 404);
    } catch (e) {
      await log(env, user, "error", e.message);
      return json(req, { ok: false, error: String(e.message || e).slice(0, 300) }, 500);
    }
  },
};
