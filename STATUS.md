## 29.12.2026: Anmelden und Netzausfall ohne Datenverlust
- Erstes Anmelden mit Code fragt nach, wenn auf dem Gerät schon eigene Daten liegen; dann wird zusammengeführt. Warum: sie wurden still ersetzt.
- Bricht beim ersten Erstellen das Netz weg, bleiben die Daten als ungesendet gemerkt. Warum: Abmelden konnte sie löschen.
- Geprüft in headless Chrome mit nachgebauter Datenbank und erfundenen Daten. Nicht geprüft: iPhone.

## 29.12.2026: Design-Runde (bucketshot-v31)
- Stand „x von y im Kasten“ bleibt beim Scrollen oben, beim Abhaken fliegt ein Punkt dorthin, am Ende „Alles im Kasten“ mit Haken. Warum: beim Dreh sieht man sofort, was offen ist.
- Startseite mit einer Hauptaktion, Mint als einziger Akzent statt Verlauf. Warum: klare Hauptaufgabe, die Skizzen bleiben das Farbige.
- `feinschliff.js` und Link-Vorschau eingebaut.
- Geprüft am Mac (390 px, erfundene Daten, ohne Netz). Nicht geprüft: iPhone.

## 25.12.2026: Optik-Prüfrunde (bucketshot-v28)
- Hinter der Uhr liegt beim Scrollen ein ruhiger Verlauf in Hintergrundfarbe (nur als Home-Bildschirm-App sichtbar). Warum: Inhalt lief unter die Uhrzeit und war dort schwer lesbar.
- Offene Fenster liegen jetzt über den Knöpfen „Support“ und „Code/Account“. Warum: die Knöpfe lagen oben auf dem geöffneten Formular.
- Geprüft am Mac in Handybreite mit nachgebauter Statusleiste, ohne Netz. Nicht geprüft: iPhone, angemeldet mit echten Daten.

## 24.12.2026: Fehlerbehebung (bucketshot-v27)
- Zweimal gesprochener Shot wird nur einmal eingetragen. Warum: stand sonst doppelt in der Liste.
- Geprüft am Mac mit erfundenen Daten, nicht am iPhone.

## 22.12.2026 abends: Lebender Hintergrund
- Neu: `szene.js` (gemeinsamer Baustein aus `_gemeinsam`), Motiv: Polarlicht mit Sternschnuppe. Warum: Julius wollte alle Apps und Websites schöner, mit Animation im Hintergrund; jede soll ein eigenes, passendes Motiv haben.
- 30 Bilder pro Sekunde, Pause beim Scrollen und im Hintergrund, Standbild bei „Bewegung reduzieren“. Warum: Akku und Lesbarkeit.
- Titel am Tor mittig statt linksbündig.
- Geprüft am Mac (headless, hell und dunkel, erfundene Daten). Nicht geprüft: iPhone, Akkuverbrauch, angemeldete Ansicht mit echten Daten.

# Status Bucket Shot

## 18. Dezember 2026 (v12)
- Knopf „Was drehe ich jetzt?“. Warum: Entscheidung abnehmen beim Dreh.
- Offen: nicht auf dem echten iPhone getestet.
- 02.12.2026: Grobe Struktur v1 online (Projekte, Shots nach Kategorie, Abhaken, Filter, eigene B-Roll-Shots, Infos-Tab, JSON-Import/Export).
- Offen/Ideen: Spracheingabe (iPhone-Diktat im Textfeld geht schon), Shot-Reihenfolge, Drehtage, Foto-Verknüpfung, Export für den Schnitt.

## 17.12.2026: Optik-Runde 2 (v11)
- Startseite: Filmstreifen mit den nächsten offenen Motiven und Prozentzahl je Projekt. Warum: Die Karten sahen alle gleich aus, Shotlist-Apps arbeiten mit Bildern.
- Skizzen in kühlem Licht (Eisblau, Flieder) statt Gelb-Orange. Warum: passt zum Nachtblau, Julius mag kein Gelb-Orange.
- Eingabe in zwei klare Zeilen, Filter als ruhige Umschaltleiste, Strich-Symbole statt Emojis, Erledigtes ohne Durchstreichen. Warum: Platzhalter war abgeschnitten, Durchgestrichenes schlecht lesbar.
- Fenster einheitlich von unten (auch Neuigkeiten), „Speichern“ bleibt sichtbar. Warum: In langen Fenstern musste man bis ganz unten scrollen.
- Fehler behoben: „Shot-Ideen“ zeigte statt der Vorschläge „[object HTMLDivElement]“, weil Listen nur eine Ebene tief aufgelöst wurden.
- Symbol: Klappe neu und mittig gezeichnet, randlos für iOS.
- Offen: auf einem echten iPhone ansehen.

## 21.12.2026 Feinschliff-Durchgang
- Knöpfe reagieren beim Antippen, sauberere Überschriften, sichtbarer Tastaturfokus; wo vorhanden: Support/Account scrollen mit statt zu verdecken, Anmelde-Tor in App-Farbe mit Symbol. Warum: Julius wollte alle Apps schöner und feiner. Geprüft: Mac (headless, erfundene Daten), nicht am iPhone.

## 22.12.2026, tiefe Prüfung (v20)
- Behoben: Doppeltippen auf Speichern legte Projekte oder Ideen doppelt an; erneuter Import hängte die Infos immer wieder an; „Als Vorlage kopieren“ verlor die eigenen Fotos; ein kurz gewordener Zeitraum löschte beim Speichern den Drehtag; gleiche Shot-Titel ließen sich doppelt eintippen.
- Ergänzt: Drehtag von heute im laufenden Projekt, „Im Kasten“ direkt am gezogenen Shot, Startseite nach Datum sortiert. Warum: weniger Suchen beim Dreh.
- Aufgeräumt: Teilen und Vorlage aus der Filterleiste nach unten (Filter und Aktionen waren vermischt); langer Projektname lag unter dem Account-Knopf.
- Offen: nicht am iPhone getestet; Foto-Kopie nur ohne echtes Foto geprüft.
