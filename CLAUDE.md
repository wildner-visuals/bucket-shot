# Bucket Shot (Shotlist-App)

Nur für Julius, Daten lokal (localStorage), kein Login. Reines HTML/CSS/JS, PWA, GitHub Pages: https://wildner-visuals.github.io/bucket-shot/

## Befüllen über Claude
Julius sagt im Chat, wohin es geht (Ort, Zeitraum, mit wem). Claude recherchiert (Orte, Instagram-Hotspots, Aktivitäten) und liefert JSON, das Julius in der App über „Import / Export“ einfügt (Claude kopiert es mit pbcopy in die Zwischenablage). Gleicher Projektname = ergänzen, Shots mit gleichem Titel werden nicht doppelt angelegt.

Format:
{"projekte":[{"name":"…","ort":"…","von":"2027-02-01","bis":"2027-02-05","mit":"…","infos":"Recherche-Text","shots":[{"titel":"…","kat":"Ankunft","ort":"","notiz":"Winkel, Licht"}]}]}

Kategorien: Ankunft, Unterkunft, Essen & Trinken, Aktivität, Landschaft, Menschen, Instagram-Spot, Drohne, B-Roll, Intro / Outro, Sonstiges.

## Regeln
- Bausteine eingebaut: push.js (data-app „Bucket Shot“, Whitelist in Edge Function push-abo eingetragen), hilfe.js, news.js, Service Worker (VERSION in sw.js erhöhen), Zoomsperre.
- Änderungen sofort live pushen (siehe Claude-Ordner-Regeln). Commit-Kennung laut Memory commit-autor.
- Keine echten Reisedaten ins öffentliche Repo, Projekte nur per Import in der App.
