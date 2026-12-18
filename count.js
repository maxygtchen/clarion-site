// Counts for the studio's Accounts page: a visit to this page and a click on the 15-minute call link.
// One random id per tab session, no cookies, nothing else sent; the studio keeps only these two counts from here.
(function () {
  // "This browser is mine": ?mine=1 leaves this browser out of the counts for good, ?mine=0 counts it again.
  // Kept in this browser only; it changes nothing for anyone else.
  function mineMark() {
    var q = new URLSearchParams(location.search), set = q.get("mine");
    try {
      if (set === "1") { localStorage.setItem("clarion-mine", "1"); fetch("https://studio.clarionstudio.net/api/site-count", { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ e: "mine" }) }).catch(function () {}); }
      if (set === "0") localStorage.removeItem("clarion-mine");
    } catch (e) { return false; }
    if (set === "1" || set === "0") {
      q.delete("mine");
      history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
      var note = document.createElement("p");
      note.setAttribute("role", "status");
      note.textContent = set === "1" ? "This browser is left out of Clarion's counts." : "This browser counts again.";
      note.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99;margin:0;padding:10px 18px;"
        + "border-radius:999px;background:#1c1916;color:#f7f4ee;font:14px ui-sans-serif,system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.18)";
      var show = function () { document.body.appendChild(note); setTimeout(function () { note.remove(); }, 4000); };
      if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
    }
    try { return localStorage.getItem("clarion-mine") === "1"; } catch (e) { return false; }
  }
  if (mineMark()) return;
  var s;
  try {
    s = sessionStorage.getItem("cv");
    if (!s) { s = Math.random().toString(36).slice(2, 14); sessionStorage.setItem("cv", s); }
  } catch (e) { s = ""; }
  function count(e) {
    fetch("https://studio.clarionstudio.net/api/site-count", { method: "POST", mode: "no-cors", keepalive: true,
      headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ e: e, s: s, p: location.pathname }) }).catch(function () {});
  }
  count("view");
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest('a[href^="https://cal.com/"]')) count("call_open");
  }, true);
})();
