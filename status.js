// Is the studio awake? The studio runs on one machine that rests sometimes. When it's resting, say so quietly
// and point the studio's buttons at email instead of an error page. Asks only /api/health; keeps nothing.
(function () {
  var STUDIO = "https://studio.clarionstudio.net";
  var MAIL = "mailto:clarionstudioai@gmail.com?subject=" + encodeURIComponent("Clarion: I'd like to try it");
  function done(awake) {
    document.documentElement.setAttribute("data-studio", awake ? "awake" : "resting");
    var line = document.getElementById("studio-status");
    if (line) {
      line.hidden = awake && !line.hasAttribute("data-always");
      line.textContent = awake
        ? "The studio is awake. Videos, pricing and sign-in are open."
        : "The studio is resting right now, so videos and sign-in are closed for a while. Email us and we'll write back.";
    }
    if (awake) return;
    var links = document.querySelectorAll('a[href^="' + STUDIO + '"]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute("href", MAIL);
      if (links[i].classList.contains("ghost")) links[i].hidden = true;          // one way in while it rests: email
      else if (links[i].classList.contains("button")) links[i].textContent = "Email us";
    }
  }
  var timer = setTimeout(function () { done(false); }, 7000);
  fetch(STUDIO + "/api/health", { cache: "no-store", mode: "cors" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { clearTimeout(timer); done(!!(d && d.ok)); })
    .catch(function () { clearTimeout(timer); done(false); });
})();
