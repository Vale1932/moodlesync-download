# Datenschutzerklärung – Sync for Moodle (Moodle Sync)

Stand: 22. Dezember 2026

Diese Erklärung gilt für die App «Sync for Moodle» aus dem Microsoft Store und für «Moodle Sync»
(Installer für Windows und macOS). Kurz gesagt: **Deine Moodle-Dateien und deine Anmeldung bleiben
auf deinem Computer.** Die App enthält keine Werbung, keine Analyse- oder Tracking-Dienste und
verkauft keine Daten.

## Verantwortlich

Valentin, VLTN Apps, Zürich, Schweiz

Kontakt: tschegsch@gmail.com

## Welche Daten wohin gehen

### 1. Deine Moodle-Seite (z. B. Moodle der ETH Zürich)

- Du meldest dich im Browser direkt bei deiner Hochschule an. Dein Passwort sieht die App nie.
- Danach erhält die App einen Moodle-Zugangsschlüssel (Token). Er bleibt **auf deinem Computer**
  (Windows: verschlüsselt und an dein Benutzerkonto gebunden; macOS: in einer Datei, die nur dein
  Benutzerkonto lesen darf) und wird **nur an deine Moodle-Seite** geschickt.
- Die App lädt von dort deine Kurse, Kursdateien, Termine und Forumsbeiträge herunter, auf Wunsch
  auch die Anhänge der Forumsbeiträge. Zu den Forumsbeiträgen gehören die Namen der Verfasser und ihre
  Rolle im Kurs (Dozent, Assistent, Student). Die App sieht damit nur, was du in Moodle ohnehin sehen
  darfst.
- Für diese Daten ist deine Hochschule verantwortlich. Es gelten ihre Datenschutzbestimmungen.

### 2. Lizenz

**Store-Version:** Du kaufst die App im Microsoft Store. Den Kauf wickelt Microsoft ab, es gilt die
Datenschutzerklärung von Microsoft. Ich erhalte dabei keine Zahlungsdaten. Die Store-Version nutzt den
Lizenzdienst nicht.

**Installer-Version (Windows und macOS):** Sie braucht einen Lizenzschlüssel und nutzt dafür einen
eigenen Lizenzdienst (betrieben vom Verantwortlichen, gehostet bei Cloudflare):

- **Beim Aktivieren** schickt die App den Lizenzschlüssel und eine **Gerätekennung**. Die
  Gerätekennung ist ein nicht umkehrbarer Hashwert (SHA-256) der Windows- bzw. Mac-Gerätenummer, die
  Gerätenummer selbst wird nie übertragen. So funktioniert ein Schlüssel nur auf einem Gerät.
- **Etwa alle 14 Tage** fragt die App kurz nach, ob die Lizenz noch gültig ist. Dabei schickt sie
  die Lizenznummer (kurze Kennung) und die Gerätekennung.
- Gespeichert werden: ein Hashwert des Schlüssels (nicht der Schlüssel selbst), der Name, unter dem
  die Lizenz ausgestellt wurde, eine kurze Notiz (z. B. ob die Lizenz bezahlt oder gratis ist), die
  Gerätekennung sowie die Zeitpunkte von Ausstellung und Aktivierung.
- Zum Schutz vor Missbrauch wird die **IP-Adresse** zusammen mit der Zahl der Anfragen pro Stunde
  gespeichert. Einträge, die älter als etwa 2 Stunden sind, löscht der Dienst bei der nächsten Anfrage.
  Cloudflare verarbeitet als Hoster technisch
  ebenfalls die IP-Adresse (siehe Datenschutzerklärung von Cloudflare). Die Server können
  ausserhalb der Schweiz liegen.
- Die Lizenzdaten bleiben gespeichert, solange die Lizenz besteht. Auf Wunsch lösche ich sie.

### 3. Updates

- **Store-Version:** Updates kommen über den Microsoft Store. Es gilt die Datenschutzerklärung von
  Microsoft.
- **Installer-Version:** Höchstens einmal pro Tag lädt die App eine kleine Datei mit der neusten
  Versionsnummer von GitHub. Erst wenn du «Jetzt aktualisieren» klickst, lädt sie den neuen
  Installer herunter. Dabei sieht GitHub deine IP-Adresse (siehe Datenschutzerklärung von GitHub).

### 4. Bewertung im Microsoft Store (nur Store-Version)

Nach einigen erfolgreichen Synchronisationen fragt die App einmal, ob du sie im Microsoft Store bewerten
möchtest. Klickst du «Bewerten», öffnet sich der Microsoft Store. Dort gilt die Datenschutzerklärung von
Microsoft. Die App selbst schickt dafür nichts, sie zählt nur auf deinem Computer, wie oft der Sync
geklappt hat.

### 5. Download-Seite

Die Download-Seite (https://vale1932.github.io/moodlesync-download) liegt bei GitHub Pages. Beim Aufruf
sieht GitHub deine IP-Adresse (siehe Datenschutzerklärung von GitHub). Öffnest du die Mac-Anleitung, fragt die
Seite bei GitHub nach, welche Mac-Version die neuste ist. Sie setzt keine Cookies und enthält keine Werbung und
kein Tracking.

Die Links zum Microsoft Store enthalten eine Kennung, die sagt, dass du von dieser Seite kommst. Steht in der Adresse
ein Kürzel, zum Beispiel eines Fachvereins oder «flyer» beim QR-Code auf dem Flyer, gibt die Seite stattdessen dieses
weiter und schreibt es in den Betreff der Lizenz-Anfrage. So weiss ich, über welchen Weg wie viele Käufe kamen. Wer im
Store gekauft hat, sehe ich nicht.

### 6. E-Mails und Bezahlung

Schreibst du mir eine E-Mail, zum Beispiel über «Lizenz anfragen», verwende ich deine Angaben, um dir zu antworten,
die Lizenz auszustellen und die Bezahlung zuzuordnen. Einige Tage nach dem Versand einer Lizenz frage ich einmal
per E-Mail nach, ob alles klappt und dir die App gefällt.

Das Postfach liegt bei Gmail (Google). Beim Lesen, Beantworten und Ausstellen der Lizenz hilft mir ein
KI-Assistent (Claude von Anthropic), der die E-Mails dafür verarbeitet. Beide Anbieter können Daten ausserhalb
der Schweiz verarbeiten, insbesondere in den USA. Bezahlst du mit TWINT, sehe ich die Angaben, die TWINT mir zur
Zahlung anzeigt.

## Was auf deinem Computer bleibt

Einstellungen, Moodle-Token, Lizenz-Zertifikat, Protokolle, der Stand der Foren und der Zähler für die
Bitte um eine Bewertung liegen im Ordner `.moodle-sync` in deinem Benutzerordner. Die heruntergeladenen
Dateien liegen in dem Zielordner, den du gewählt hast. Mitteilungen nach dem täglichen Sync zeigt Windows
bzw. macOS lokal an. Über «Abmelden» in der App wird der Moodle-Token gelöscht. Wenn du die App
deinstallierst und den Ordner `.moodle-sync` löschst, ist alles entfernt.

**Übersicht für KI-Assistenten (auf Wunsch, standardmässig aus):** Die App legt dann im Zielordner Dateien
namens `AGENTS.md` und `CLAUDE.md` an, die beschreiben, wo welche Kursdateien liegen. Die App schickt dabei
nichts an KI-Dienste. Ob du einen KI-Assistenten auf deinen Ordner zugreifen lässt und welchen, entscheidest
du selbst – dann gelten dessen Datenschutzbestimmungen.

## Deine Rechte

Du kannst jederzeit Auskunft über die zu deiner Lizenz gespeicherten Daten verlangen. Du kannst sie
auch berichtigen oder löschen lassen. Melde dich dafür unter tschegsch@gmail.com. Für Daten in Moodle wende
dich an deine Hochschule.

## Änderungen

Ändert sich etwas an dieser Erklärung, steht die neue Fassung an dieser Stelle, mit neuem Datum.
