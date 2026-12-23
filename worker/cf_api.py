#!/usr/bin/env python3
"""Cloudflare API helper for RAHEEM AI COMMAND CENTER deploy.
Uses the registered custom.cloudflare connection surrogate; real token never in file/log.
Commands: recon | create-d1 | deploy-worker <d1_id> | create-pages <name> | worker-subdomain
"""
import json, os, secrets, sys, urllib.error, urllib.request, uuid
sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response

API = "https://api.cloudflare.com/client/v4"
ACCOUNT = "3953eb0ddd52afcee0382c7cb01789f7"
CONNECTION = "custom.cloudflare"

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("redirect refused")

def req(method, path, body=None, content_type=None):
    data = None; headers = {}
    if body is not None:
        data = json.dumps(body).encode() if isinstance(body, (dict, list)) else body
        headers["Content-Type"] = content_type or "application/json"
    r = urllib.request.Request(API + path, data=data, method=method, headers=headers)
    add_surrogate_to_request(r, CONNECTION, allowed_hosts=["api.cloudflare.com"])
    try:
        with urllib.request.build_opener(NoRedirect()).open(r, timeout=120) as resp:
            return resp.status, read_json_response(resp)
    except urllib.error.HTTPError as e:
        raw = e.read()
        try: return e.code, json.loads(raw.decode("utf-8", "replace"))
        except Exception: return e.code, {"success": False, "raw": raw[:500].decode("utf-8", "replace")}

def show(label, status, payload, pick=None):
    print(label, "HTTP", status, "success=", payload.get("success"))
    if not payload.get("success"):
        print(" errors:", json.dumps(payload.get("errors"))[:600])
    elif pick:
        print(" ", pick(payload.get("result")))
    return payload

def recon():
    s, p = req("GET", f"/accounts/{ACCOUNT}/pages/projects?per_page=100")
    show("pages", s, p, lambda r: [x["name"] for x in r])
    s, p = req("GET", f"/accounts/{ACCOUNT}/d1/database?per_page=100")
    show("d1", s, p, lambda r: [(x["name"], x["uuid"]) for x in r])
    s, p = req("GET", f"/accounts/{ACCOUNT}/workers/scripts")
    show("workers", s, p, lambda r: [x["id"] for x in r])
    s, p = req("GET", f"/accounts/{ACCOUNT}/workers/subdomain")
    show("subdomain", s, p, lambda r: r)

def create_d1():
    # KV namespace (token has no D1 scope — verified HTTP 401; KV verified)
    s, p = req("GET", f"/accounts/{ACCOUNT}/storage/kv/namespaces")
    for ns in p.get("result") or []:
        if ns["title"] == "raheem-command-center":
            print("KV exists", ns["id"]); return ns["id"]
    s, p = req("POST", f"/accounts/{ACCOUNT}/storage/kv/namespaces", {"title": "raheem-command-center"})
    show("create-kv", s, p, lambda r: (r["title"], r["id"]))
    return (p.get("result") or {}).get("id")

def deploy_worker(d1_id):
    here = os.path.dirname(os.path.abspath(__file__))
    code = open(os.path.join(here, "worker.js"), "rb").read()
    # Reuse existing encryption secret if a local state file has one; else mint and store locally (gitignored).
    state_path = os.path.join(here, ".deploy-state.json")
    state = json.load(open(state_path)) if os.path.exists(state_path) else {}
    if "key_secret" not in state:
        state["key_secret"] = secrets.token_hex(32)
        json.dump(state, open(state_path, "w")); os.chmod(state_path, 0o600)
    metadata = {
        "main_module": "worker.js",
        "compatibility_date": "2025-01-01",
        "bindings": [
            {"type": "ai", "name": "AI"},
            {"type": "service", "name": "AUTH_SVC", "service": "raheem488-api"},
            {"type": "kv_namespace", "name": "DB", "namespace_id": d1_id},
            {"type": "secret_text", "name": "KEY_ENCRYPTION_SECRET", "text": state["key_secret"]},
        ],
    }
    boundary = "----raheem" + uuid.uuid4().hex
    parts = []
    def part(name, filename, ctype, data):
        head = f"--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\""
        if filename: head += f"; filename=\"{filename}\""
        head += f"\r\nContent-Type: {ctype}\r\n\r\n"
        return head.encode() + data + b"\r\n"
    body = part("metadata", None, "application/json", json.dumps(metadata).encode())
    body += part("worker.js", "worker.js", "application/javascript+module", code)
    body += f"--{boundary}--\r\n".encode()
    s, p = req("PUT", f"/accounts/{ACCOUNT}/workers/scripts/raheem-command-center-api",
               body, f"multipart/form-data; boundary={boundary}")
    show("deploy-worker", s, p, lambda r: r.get("id"))
    s, p = req("POST", f"/accounts/{ACCOUNT}/workers/scripts/raheem-command-center-api/subdomain",
               {"enabled": True, "previews_enabled": False})
    show("worker-subdomain-enable", s, p, lambda r: r)

def create_pages(name):
    s, p = req("GET", f"/accounts/{ACCOUNT}/pages/projects/{name}")
    if p.get("success"):
        print("pages exists", name, p["result"].get("subdomain")); return
    s, p = req("POST", f"/accounts/{ACCOUNT}/pages/projects",
               {"name": name, "production_branch": "main"})
    show("create-pages", s, p, lambda r: (r.get("name"), r.get("subdomain")))

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "recon"
    if cmd == "recon": recon()
    elif cmd == "create-d1": print(create_d1())
    elif cmd == "deploy-worker": deploy_worker(sys.argv[2])
    elif cmd == "create-pages": create_pages(sys.argv[2])
    else: print("unknown", cmd)
