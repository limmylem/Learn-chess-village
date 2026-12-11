// Local test server: serves public/ and runs the real /api functions,
// with Lemon Squeezy and the Claude API replaced by fakes.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as license from "../functions/api/license.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
export const log = { lemon: [] };
const env = { LS_STORE_ID: "111", LS_PRODUCT_ID: "222" };

const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  url = String(url instanceof Request ? url.url : url);
  if (url.startsWith("https://api.lemonsqueezy.com/")) {
    const f = Object.fromEntries(new URLSearchParams(String(init.body)));
    log.lemon.push({ url, f });
    const good = f.license_key === "GOOD-KEY-1234";
    const other = f.license_key === "OTHER-PRODUCT-KEY";
    const limit = f.license_key === "FULL-KEY-1234";
    const body = {
      activated: url.endsWith("activate") ? good || other : undefined,
      valid: url.endsWith("validate") ? good : undefined,
      error: limit ? "This license key has reached the activation limit." : good || other ? null : "license_key not found.",
      license_key: { id: 9, status: good ? "active" : "disabled", key: f.license_key, activation_limit: 3, activation_usage: 1, test_mode: false },
      instance: url.endsWith("activate") && (good || other) ? { id: "inst-abc", name: f.instance_name } : null,
      meta: { store_id: 111, product_id: other ? 999 : 222 },
    };
    return new Response(JSON.stringify(body), { status: good || other ? 200 : limit ? 400 : 404, headers: { "content-type": "application/json" } });
  }
  return realFetch(url, init);
};

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".css": "text/css", ".woff2": "font/woff2" };
export function start(port = 8788) {
  const srv = http.createServer(async (req, res) => {
    const u = new URL(req.url, "http://x");
    const mod = { "/api/license": license }[u.pathname];
    if (mod) {
      let body = "";
      for await (const c of req) body += c;
      const request = new Request("http://x" + req.url, { method: req.method, headers: req.headers, body: req.method === "POST" ? body : undefined });
      const r = await (req.method === "POST" ? mod.onRequestPost : mod.onRequest)({ request, env });
      res.writeHead(r.status, Object.fromEntries(r.headers));
      return res.end(await r.text());
    }
    let p = path.join(root, decodeURIComponent(u.pathname));
    if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
    if (!fs.existsSync(p)) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
    fs.createReadStream(p).pipe(res);
  });
  return new Promise((r) => srv.listen(port, () => r(srv)));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) start().then(() => console.log("http://localhost:8788"));
