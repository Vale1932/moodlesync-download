// Läuft im <head>, bevor der Browser etwas zeichnet – so springt nichts um.
// Setzt am <html>:  data-os = "win" | "mac" | "mobile" | "other"
//                   data-promo = "an", solange der Einführungspreis gilt (ohne Skript zeigt die Seite den normalen Preis)
(function () {
  "use strict";
  var PROMO_END = Date.parse("2027-01-01T00:00:00+01:00");

  // iPads melden sich als «Macintosh», haben aber einen Touchscreen.
  var ua = navigator.userAgent;
  var touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  var os = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || touchMac ? "mobile"
         : /Macintosh|Mac OS X/.test(ua) ? "mac"
         : /Windows/.test(ua) ? "win" : "other";
  var promo = Date.now() < PROMO_END;

  document.documentElement.setAttribute("data-os", os);
  if (promo) document.documentElement.setAttribute("data-promo", "an");

  // Text in die Zwischenablage; ältere Browser oder keine Erlaubnis: über ein unsichtbares Textfeld.
  function copyText(text, ok, fail) {
    function old() {
      var t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      var done = false;
      try { done = document.execCommand("copy"); } catch (e) { /* dann eben von Hand */ }
      document.body.removeChild(t);
      if (done) ok(); else fail();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, old);
    else old();
  }

  window.MoodleSync = { os: os, promo: promo, copyText: copyText };
})();
