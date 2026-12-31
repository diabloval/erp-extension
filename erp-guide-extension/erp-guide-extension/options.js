const $ = id => document.getElementById(id);
chrome.storage.sync.get("api").then(({ api }) => { $("api").value = api || ""; });
$("s").onclick = async () => {
  const api = $("api").value.trim().replace(/\/$/, "");
  await chrome.storage.sync.set({ api });
  try { const r = await fetch(api + "/health"); $("m").textContent = r.ok ? "Saved. Connected." : "Saved, but the API answered with an error."; }
  catch { $("m").textContent = "Saved, but the API is not reachable."; }
};
