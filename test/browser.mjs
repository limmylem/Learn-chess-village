// Website test in a real browser: trial limits, paywall, licence keys, phone layout.
// Run: node test/browser.mjs   (needs Playwright with Chromium)
import { start, log } from "./server.mjs";
import { createRequire } from "node:module";
const { chromium, devices } = createRequire(import.meta.url)("playwright");
const srv = await start(8788);
const b = await chromium.launch();
const out = [];
const ok = (c, m) => { out.push((c ? "PASS " : "FAIL ") + m); };
const where = (pg) => pg.textContent("#where").then((t) => t.trim());
try {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const pg = await ctx.newPage();
  const errs = [], ext = [];
  pg.on("pageerror", (e) => errs.push(e.message));
  pg.on("console", (m) => { if (m.type() === "error" && !/status of 403/.test(m.text())) errs.push(m.text()); });
  pg.on("request", (r) => { if (!r.url().startsWith("http://localhost")) ext.push(r.url()); });
  // a player who finished village 2 and somehow stands in village 3
  await pg.goto("http://localhost:8788/play/");
  await pg.evaluate(() => { localStorage.setItem("ptk.v1", JSON.stringify({ v: 1, cur: 2, open: 2, welcome: 1 })); });
  await pg.reload(); await pg.waitForTimeout(1500);
  ok(/Knightsford/.test(await where(pg)), "unlicensed player is put back in village 2: " + await where(pg));
  ok(await pg.evaluate(() => !!window.WW_PAY && !window.WW_PAY.ok() && window.WW_PAY.free === 2), "trial mode, 2 free villages");
  ok(await pg.evaluate(() => typeof window.claude.use === "function"), "platform shim loaded");
  ok(await pg.evaluate(async () => { const r = await window.PTK.ENG.call("think", "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 2 3", { time: 300 }); return r && r.move === "h5f7" && window.PTK.ENG.ok; }), "engine worker finds Qxf7#");
  await pg.click("#bMap"); await pg.waitForTimeout(300);
  await pg.click('[data-a="go"][data-v="2"]'); await pg.waitForTimeout(400);
  const t = await pg.textContent("#sheet");
  ok(/On to Bishop's Hollow/.test(t) && /\$10/.test(t) && /Licence key|licence key/.test(t), "map travel shows paywall");
  await pg.screenshot({ path: "test/paywall.png" });
  await pg.fill("#lki", "NOPE-KEY-1234"); await pg.click("#lkf button"); await pg.waitForTimeout(500);
  ok(/doesn't work/.test(await pg.textContent("#lkm")), "wrong key message: " + await pg.textContent("#lkm"));
  await pg.fill("#lki", "GOOD-KEY-1234"); await pg.click("#lkf button"); await pg.waitForTimeout(2500);
  ok(await pg.evaluate(() => window.WW_PAY.ok()), "good key unlocks");
  ok(/Bishop's Hollow/.test(await where(pg)), "travelled on after unlocking: " + await where(pg));
  await pg.reload(); await pg.waitForTimeout(1500);
  ok(await pg.evaluate(() => window.WW_PAY.ok()) && /Bishop's Hollow/.test(await where(pg)), "licence and village kept after reload");
  await pg.click("#bPass"); await pg.waitForTimeout(300);
  ok(/Full version\. Thank you/.test(await pg.textContent("#sheet")), "passport shows full version");
  // old licence check -> weekly re-check; a refunded key is removed
  await pg.evaluate(() => localStorage.setItem("ptk_licence", JSON.stringify({ key: "NOPE-KEY-1234", instance: "inst-abc", checked: 0 })));
  await pg.reload(); await pg.waitForTimeout(1500);
  ok(await pg.evaluate(() => !localStorage.getItem("ptk_licence")), "refunded key is removed on weekly re-check");
  ok(log.lemon.some((l) => l.url.endsWith("validate")), "re-check called validate");
  ok(errs.length === 0, "no page errors " + errs.join(" | "));
  ok(ext.length === 0, "no requests to other sites " + ext.join(" "));
  // fresh visitor on a phone: welcome shows, first lesson opens
  const ph = await b.newContext({ ...devices["iPhone 13"] });
  const pp = await ph.newPage(); const perr = [];
  pp.on("pageerror", (e) => perr.push(e.message));
  await pp.goto("http://localhost:8788/play/"); await pp.waitForTimeout(2000);
  ok(/Welcome, traveller/.test(await pp.textContent("#sheet")), "phone: welcome shows");
  await pp.click('[data-a="new"]'); await pp.waitForTimeout(800);
  ok(await pp.evaluate(() => document.querySelector("#play").classList.contains("on")), "phone: first lesson opens");
  ok(perr.length === 0, "phone: no errors " + perr.join(" | "));
} finally { console.log(out.join("\n")); await b.close(); srv.close(); }
