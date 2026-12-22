// Startseite. Geräteerkennung, Einführungspreis und Kopieren stehen in basis.js.
(function () {
  "use strict";
  var PAGE = "https://vale1932.github.io/moodlesync-download/";
  var STORE_ID = "9NMH6G8F5XXF";
  var RELEASES = "https://github.com/Vale1932/moodlesync-download/releases/";
  var os = MoodleSync.os, copyText = MoodleSync.copyText;
  var $ = function (id) { return document.getElementById(id); };
  var each = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };

  // ------------------------------------------------------------- Links anpassen

  var mail = $("mail-lizenz");
  if (MoodleSync.promo) mail.href = mail.href.replace("(CHF%205)", "(Einf%C3%BChrungspreis%20CHF%202.50)");

  // Unter Windows öffnen die Store-Knöpfe direkt die App «Microsoft Store» statt der Store-Website.
  // Ohne Skript oder auf anderen Geräten bleibt der Link auf apps.microsoft.com.
  if (os === "win") {
    each('a[href*="' + STORE_ID + '"]', function (a) {
      if (!a.closest(".store-web")) a.href = "ms-windows-store://pdp/?ProductId=" + STORE_ID;
    });
  }

  // Über einen Fachverein gekommen (?fv=amiv): Store-Links mit Kampagnen-Kennung, damit das Partner Center
  // Aufrufe und Käufe pro Fachverein zählt; im Mac-Mail steht der Fachverein im Betreff.
  var fv = (new URLSearchParams(location.search).get("fv") || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20);
  if (fv) {
    each('a[href*="' + STORE_ID + '"]', function (a) {
      a.href += (a.href.indexOf("?") < 0 ? "?" : "&") + "cid=fv-" + fv;
    });
    mail.href = mail.href.replace("Sync%20(Mac)", "Sync%20(Mac)%20%E2%80%93%20" + fv.toUpperCase());
  }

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
        if (version) $("dmg-label").textContent = "Moodle Sync " + version + " für Mac herunterladen";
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
    location.href = "mailto:?subject=" + encodeURIComponent("Moodle Sync – für den Laptop") +
      "&body=" + encodeURIComponent("Moodle Sync auf dem Laptop installieren: " + PAGE);
  }
  each(".js-share", function (b) {
    b.addEventListener("click", function () {
      if (!navigator.share) { mailToMe(); return; }
      navigator.share({ title: "Moodle Sync", text: "Moodle Sync auf dem Laptop installieren:", url: PAGE })
        .catch(function (e) { if (e && e.name !== "AbortError") mailToMe(); });
    });
  });

  each(".js-copy", function (b) {
    b.addEventListener("click", function () {
      var out = document.querySelector(".copied");
      copyText(PAGE, function () { out.textContent = "Link kopiert ✓ – füg ihn z. B. in einen Chat mit dir selbst ein."; },
               function () { out.textContent = PAGE; });
    });
  });

  each(".js-copy-mail", function (b) {
    b.addEventListener("click", function () {
      var out = b.parentNode.querySelector(".mail-ok");
      copyText("tschegsch@gmail.com", function () { out.textContent = "Kopiert ✓"; },
               function () { out.textContent = "Bitte die Adresse markieren und kopieren."; });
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
