# Bucket Shot (Shotlist-App)

Nur für Julius, Daten lokal (localStorage), kein Login. Reines HTML/CSS/JS, PWA, GitHub Pages: https://wildner-visuals.github.io/bucket-shot/

## Befüllen über Claude
Julius sagt im Chat, wohin es geht (Ort, Zeitraum, mit wem). Claude recherchiert (Orte, Instagram-Hotspots, Aktivitäten) und liefert JSON, das Julius in der App über „Import / Export“ einfügt (Claude kopiert es mit pbcopy in die Zwischenablage). Gleicher Projektname = ergänzen, Shots mit gleichem Titel werden nicht doppelt angelegt.

Format:
{"projekte":[{"name":"…","ort":"…","von":"2027-02-01","bis":"2027-02-05","mit":"…","infos":"Recherche-Text","shots":[{"titel":"…","kat":"Ankunft","ort":"","notiz":"Winkel, Licht"}]}]}

Kategorien: Ankunft, Unterkunft, Essen & Trinken, Aktivität, Landschaft, Menschen, Instagram-Spot, Drohne, B-Roll, Intro / Outro, Sonstiges.

## Standard-Shots
Die 15 Grundshots stehen in `app.js` (Konstante `STANDARD_SHOTS`). Jedes neue Projekt und jeder Import eines neuen Projekts bekommt sie automatisch. Claude liefert im JSON also nur die projektspezifischen Shots, die Standard-Shots nicht nochmal aufführen.

## Shot-Ideen (Katalog)
Rund 100 Vorschläge stehen in `app.js` (Konstante `IDEEN_ROH`, Typ-Buchstaben: a alle, u Urlaub, e Event/Markt, s Stadt, n Natur, dazu Mindest-Tage und Hinweis). Im Projekt zeigt „Shot-Ideen“ nur passende Vorschläge nach Art und Dauer (Von/Bis), Julius kreuzt an. Das Feld `art` im Projekt steuert die Auswahl (Werte: urlaub, event, stadt, natur, leer = alle).
Im JSON kann Claude `"art"` setzen. Drohnen-Shots immer mit Hinweis: Erlaubnis und Flugverbote vorher prüfen, über Menschenmengen meist nicht erlaubt. Keine Rechtsauskunft geben.
Gilt für jedes Video-Projekt, nicht nur Urlaub (z. B. Event- oder Image-Video vom Weihnachtsmarkt): Claude legt die Standard-Shots an und ergänzt darüber die Shots passend zum Anlass. Liste ändern: nur in `STANDARD_SHOTS` in `app.js`, und NEWS_ID in `news.js` plus VERSION in `sw.js` erhöhen.

## Regeln
- Bausteine eingebaut: push.js (data-app „Bucket Shot“, Whitelist in Edge Function push-abo eingetragen), hilfe.js, news.js, Service Worker (VERSION in sw.js erhöhen), Zoomsperre.
- Änderungen sofort live pushen (siehe Claude-Ordner-Regeln). Commit-Kennung laut Memory commit-autor.
- Keine echten Reisedaten ins öffentliche Repo, Projekte nur per Import in der App.
