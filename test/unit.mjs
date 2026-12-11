// Unit tests for the licence check (Lemon Squeezy is faked in server.mjs).
import assert from "node:assert/strict";
import { log } from "./server.mjs";
import * as license from "../functions/api/license.js";

const env = { LS_STORE_ID: "111", LS_PRODUCT_ID: "222" };
const call = async (body, { e = env, method = "POST" } = {}) => {
  const request = new Request("http://x/api/license", { method, headers: { "content-type": "application/json" }, body: method === "POST" ? JSON.stringify(body) : undefined });
  const r = await (method === "POST" ? license.onRequestPost : license.onRequest)({ request, env: e });
  return { status: r.status, j: await r.json() };
};
let n = 0;
const t = async (name, f) => { await f(); n++; console.log("ok  " + name); };

await t("activate a good key", async () => {
  const r = await call({ key: "GOOD-KEY-1234" });
  assert.equal(r.status, 200); assert.deepEqual(r.j, { ok: true, instance: "inst-abc" });
  const l = log.lemon.at(-1); assert.ok(l.url.endsWith("/v1/licenses/activate")); assert.match(l.f.instance_name, /^web-/);
});
await t("malformed key is refused without asking the shop", async () => {
  const before = log.lemon.length;
  assert.equal((await call({ key: "<script>" })).status, 400);
  assert.equal((await call({ key: "GOOD-KEY-1234", instance: "a b" })).status, 400);
  assert.equal((await call("nonsense")).status, 400);
  assert.equal(log.lemon.length, before);
});
await t("unknown key", async () => { const r = await call({ key: "NOPE-KEY-1234" }); assert.equal(r.status, 403); assert.ok(!r.j.revoked); });
await t("key for another product", async () => { assert.equal((await call({ key: "OTHER-PRODUCT-KEY" })).status, 403); });
await t("store id not set means nothing unlocks", async () => { assert.equal((await call({ key: "GOOD-KEY-1234" }, { e: {} })).status, 403); });
await t("activation limit reached", async () => { const r = await call({ key: "FULL-KEY-1234" }); assert.equal(r.status, 409); assert.match(r.j.msg, /devices/); });
await t("weekly re-check of an activated key", async () => {
  const r = await call({ key: "GOOD-KEY-1234", instance: "inst-abc" });
  assert.equal(r.j.ok, true); assert.ok(log.lemon.at(-1).url.endsWith("/validate")); assert.equal(log.lemon.at(-1).f.instance_id, "inst-abc");
});
await t("refunded key is revoked on re-check", async () => { assert.equal((await call({ key: "NOPE-KEY-1234", instance: "inst-abc" })).j.revoked, true); });
await t("GET is refused", async () => { assert.equal((await call(null, { method: "GET" })).status, 405); });
console.log(`\n${n} tests passed`);
