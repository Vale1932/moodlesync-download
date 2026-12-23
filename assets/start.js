// Startseite, deutsch (index.html) und englisch (en/index.html – Texte unten in T).
// Geräteerkennung, Einführungspreis und Kopieren stehen in basis.js.
(function () {
  "use strict";
  var EN = document.documentElement.lang === "en";
  var PAGE = "https://vale1932.github.io/moodlesync-download/" + (EN ? "en/" : "");
  var STORE_ID = "9NMH6G8F5XXF";
  var RELEASES = "https://github.com/Vale1932/moodlesync-download/releases/";
  var os = MoodleSync.os, copyText = MoodleSync.copyText;
  var $ = function (id) { return document.getElementById(id); };
  var each = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };

  var T = EN ? {
    promo: "(introductory%20price%20CHF%202.50)",
    dmg: function (v) { return "Download Moodle Sync " + v + " for Mac"; },
    subject: "Moodle Sync – for my laptop",
    text: "Install Moodle Sync on your laptop:",
    copied: "Link copied ✓ – paste it into a chat with yourself, for example.",
    mail: "Copied ✓",
    mailFail: "Please select the address and copy it.",
    tip: "Have a look at Moodle Sync: it downloads all slides and exercises from Moodle to your laptop, automatically every day. ",
    tipOk: "Copied ✓ – now paste it into your chat."
  } : {
    promo: "(Einf%C3%BChrungspreis%20CHF%202.50)",
    dmg: function (v) { return "Moodle Sync " + v + " für Mac herunterladen"; },
    subject: "Moodle Sync – für den Laptop",
    text: "Moodle Sync auf dem Laptop installieren:",
    copied: "Link kopiert ✓ – füg ihn z. B. in einen Chat mit dir selbst ein.",
    mail: "Kopiert ✓",
    mailFail: "Bitte die Adresse markieren und kopieren.",
    tip: "Schau dir mal Moodle Sync an: Es lädt alle Folien und Übungen aus Moodle auf den Laptop, jeden Tag automatisch. ",
    tipOk: "Kopiert ✓ – jetzt in euren Chat einfügen."
  };

  // ------------------------------------------------------------- Links anpassen

  var mail = $("mail-lizenz");
  if (MoodleSync.promo) mail.href = mail.href.replace("(CHF%205)", T.promo);

  // Unter Windows öffnen die Store-Knöpfe direkt die App «Microsoft Store» statt der Store-Website.
  // Ohne Skript oder auf anderen Geräten bleibt der Link auf apps.microsoft.com.
  if (os === "win") {
    each('a[href*="' + STORE_ID + '"]', function (a) {
      if (!a.closest(".store-web")) a.href = "ms-windows-store://pdp/?ProductId=" + STORE_ID;
    });
  }

  // Woher jemand kommt: ?fv=amiv (Fachverein) oder ?von=flyer (Flyer, Poster, Chat …). Die Store-Links bekommen daraus
  // eine Kampagnen-Kennung, damit das Partner Center Aufrufe und Käufe pro Weg zählt – ohne Angabe «website».
  // Im Mac-Mail steht die Herkunft sichtbar im Betreff.
  var query = new URLSearchParams(location.search);
  function origin(name) { return (query.get(name) || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20); }
  var fv = origin("fv"), von = fv ? "" : origin("von");
  each('a[href*="' + STORE_ID + '"]', function (a) {
    a.href += (a.href.indexOf("?") < 0 ? "?" : "&") + "cid=" + (fv ? "fv-" + fv : von ? "von-" + von : "website");
  });
  if (fv || von) {
    var label = fv ? fv.toUpperCase() : von.charAt(0).toUpperCase() + von.slice(1);
    mail.href = mail.href.replace("Sync%20(Mac)", "Sync%20(Mac)%20%E2%80%93%20" + label);
  }

  // Die Herkunft bleibt erhalten, wenn jemand am Handy scannt und sich den Link an den Laptop schickt oder die Sprache
  // wechselt.
  var suffix = fv ? "?fv=" + fv : von ? "?von=" + von : "";
  var LINK = PAGE + suffix;
  each(".js-lang", function (a) { a.href += suffix; });
  if (!EN && !/^de/i.test(navigator.language || "de")) each(".lang-bar", function (b) { b.hidden = false; });

  // ------------------------------------------------------------- Mac-Anleitung

  // Direkter Link auf die neuste .dmg (der Dateiname enthält die Version). Erst fragen, wenn jemand die Anleitung
  // sieht. Klappt es nicht, bleibt der Link auf die Download-Seite bei GitHub – dort liegt die Datei auch.
  var asked = false;
  function findDmg() {
    if (asked) return;
    asked = true;
    fetch("https://api.github.com/repos/Vale1932/moodlesync-download/releases/latest")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rel) {
        var dmg = rel && rel.assets && rel.assets.find(function (a) { return /\.dmg$/i.test(a.name); });
        // Nur Dateien aus dem eigenen Download-Repository verlinken
        if (!dmg || String(dmg.browser_download_url).indexOf(RELEASES + "download/") !== 0) return;
        $("dmg").href = dmg.browser_download_url;
        var version = String(rel.tag_name || "").replace(/^v/, "");
        if (version) $("dmg-label").textContent = T.dmg(version);
      })
      .catch(function () {});
  }

  var guide = $("mac-anleitung");
  function openGuide() { guide.open = true; }
  function openFromHash() { if (location.hash === "#mac" || location.hash === "#mac-anleitung") openGuide(); }
  guide.addEventListener("toggle", function () { if (guide.open) findDmg(); });
  if (os === "mac") openGuide();
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
  each('a[href="#mac"]', function (a) { a.addEventListener("click", openGuide); });

  // ------------------------------------------------------------- Teilen und kopieren

  // Link teilen (Handy): Teilen-Menü, sonst E-Mail an sich selbst.
  function mailToMe() {
    location.href = "mailto:?subject=" + encodeURIComponent(T.subject) +
      "&body=" + encodeURIComponent(T.text + " " + LINK);
  }
  each(".js-share", function (b) {
    b.addEventListener("click", function () {
      if (!navigator.share) { mailToMe(); return; }
      navigator.share({ title: "Moodle Sync", text: T.text, url: LINK })
        .catch(function (e) { if (e && e.name !== "AbortError") mailToMe(); });
    });
  });

  each(".js-copy", function (b) {
    b.addEventListener("click", function () {
      var out = document.querySelector(".copied");
      copyText(LINK, function () { out.textContent = T.copied; }, function () { out.textContent = LINK; });
    });
  });

  each(".js-copy-mail", function (b) {
    b.addEventListener("click", function () {
      var out = b.parentNode.querySelector(".mail-ok");
      copyText("tschegsch@gmail.com", function () { out.textContent = T.mail; },
               function () { out.textContent = T.mailFail; });
    });
  });

  // Weitersagen: fertige Nachricht für den Kurs-Chat. Am Handy das Teilen-Menü, sonst Zwischenablage.
  each(".js-tip", function (b) {
    b.addEventListener("click", function () {
      var out = document.querySelector(".tip-ok"), url = PAGE + "?von=tipp";
      function copy() {
        copyText(T.tip + url, function () { out.textContent = T.tipOk; }, function () { out.textContent = T.tip + url; });
      }
      if (os !== "mobile" || !navigator.share) { copy(); return; }
      navigator.share({ title: "Moodle Sync", text: T.tip, url: url })
        .catch(function (e) { if (e && e.name !== "AbortError") copy(); });
    });
  });

  // ------------------------------------------------------------- Leiste unten am Handy

  // Erst zeigen, wenn die Knöpfe oben aus dem Bild sind.
  var bar = document.querySelector(".sticky");
  if (os === "mobile" && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var e = entries[entries.length - 1];
      bar.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0);
    }).observe(document.querySelector(".phone-box"));
  }
})();
