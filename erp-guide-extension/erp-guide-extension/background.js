// Only the typed question (or feedback) is sent to your API. Page content never leaves the browser.
const ALLOWED = ["/chat", "/feedback"];
chrome.runtime.onMessage.addListener((msg, _sender, send) => {
  (async () => {
    if (msg.type === "options") { chrome.runtime.openOptionsPage(); return send({ ok: true }); }
    const { api = "" } = await chrome.storage.sync.get("api");
    if (!api) return send({ ok: false, error: "Set the API address in the extension options first." });
    if (!ALLOWED.includes(msg.path)) return send({ ok: false, error: "Not allowed." });
    try {
      const r = await fetch(api.replace(/\/$/, "") + msg.path, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(msg.body) });
      if (!r.ok) throw new Error(r.status);
      send({ ok: true, data: await r.json() });
    } catch (e) { send({ ok: false, error: "Could not reach the assistant. Is the API running?" }); }
  })();
  return true;
});
