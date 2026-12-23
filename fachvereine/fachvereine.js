// Medienpaket für Fachvereine: Angaben aus der Adresse einsetzen, Reiter, Kopieren (copyText: ../assets/basis.js).
(function () {
  "use strict";
  var SITE = "vale1932.github.io/moodlesync-download";
  var q = new URLSearchParams(location.search);
  function clean(v, max) { return (v || "").replace(/[^0-9A-Za-zÄÖÜäöüéèàç .&-]/g, "").trim().slice(0, max); }
  var fv = clean(q.get("fv"), 30), kw = clean(q.get("s"), 24).replace(/\s+/g, ""), w = q.get("w") || "";
  try {                                 // nur echte Microsoft-Links übernehmen
    var u = new URL(w);
    if (u.protocol !== "https:" || !/(^|\.)microsoft\.com$/.test(u.hostname)) w = "";
  } catch (e) { w = ""; }

  function fill(sel, text, link) {
    document.querySelectorAll(sel).forEach(function (el) {
      el.textContent = "";
      if (link) { var a = document.createElement("a"); a.href = link; a.textContent = text; el.appendChild(a); }
      else el.textContent = text;
    });
  }
  if (fv) {
    fill("[data-fv]", fv);
    fill("[data-fv-m]", fv + "-Mitglieder");
    var x = document.querySelector("[data-fv-x]"); x.textContent = " × " + fv; x.hidden = false;
    document.title = "Moodle Sync × " + fv + " – Medienpaket";
  }
  if (kw) fill("[data-s]", kw);
  if (w) {
    fill("[data-w]", w, w);
    fill("[data-w-box]", w, w);
  }
  // Link zur Download-Seite mit Kennung, damit Käufe über diesen Fachverein im Partner Center zählen
  var slug = (fv || kw).toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20);
  if (slug) {
    fill("[data-site]", SITE + "/?fv=" + slug);
    fill('[data-site="en"]', SITE + "/en/?fv=" + slug);
  }

  // Reiter: Klick oder Pfeiltasten
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t); });
    t.addEventListener("keydown", function (e) {
      var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      var next = tabs[(to + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });

  // Kopieren (als reiner Text)
  document.querySelectorAll(".js-copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var card = b.closest(".text-card"), out = card.querySelector(".ok"), en = card.lang === "en";
      MoodleSync.copyText(card.querySelector(".text-body").innerText.trim(),
        function () { out.textContent = en ? "Copied ✓" : "Kopiert ✓"; },
        function () { out.textContent = en ? "Please select the text and copy it." : "Bitte den Text markieren und kopieren."; });
    });
  });
})();
