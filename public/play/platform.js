// Website stand-in for the Claude artifact features the game uses:
// the licence check, and saving -> this browser (backups download directly).
(() => {
  const CFG = window.WW_CONFIG || {};
  const KEY = "ptk_licence";
  let lic = null;
  try { lic = JSON.parse(localStorage.getItem(KEY) || "null"); } catch {}
  const store = () => { try { lic ? localStorage.setItem(KEY, JSON.stringify(lic)) : localStorage.removeItem(KEY); } catch {} };

  async function post(url, body) {
    const r = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    let j = {};
    try { j = await r.json(); } catch {}
    return { status: r.status, j };
  }

  async function activate(key) {
    const { j } = await post("/api/license", { key });
    if (!j.ok) return { ok: false, msg: j.msg };
    lic = { key, instance: j.instance, checked: Date.now() };
    store();
    return { ok: true };
  }

  // Once a week the key is checked again, so a refunded key stops working.
  async function recheck() {
    try {
      const { j } = await post("/api/license", { key: lic.key, instance: lic.instance });
      if (j.ok) { lic.checked = Date.now(); store(); }
      else if (j.revoked) { lic = null; store(); }
    } catch {}
  }
  if (lic && !(Date.now() - lic.checked < 7 * 864e5)) recheck();

  window.WW_PAY = {
    free: Math.max(1, Math.min(10, +CFG.free || 2)),
    price: CFG.price || "$10",
    checkout: CFG.checkout || "#",
    ok: () => !!lic,
    activate,
  };

  window.claude = {
    use: async (name) => {
      return null; // no cloud saves or download helper: the game saves in this browser and downloads backups directly
    },
  };
})();
