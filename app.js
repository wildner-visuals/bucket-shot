/* Bucket Shot: Shotlist-App. Daten nur lokal (localStorage), Austausch per JSON. */
(() => {
  'use strict';
  const KEY = 'bucketshot.v1';
  const KATS = ['Ankunft', 'Unterkunft', 'Essen & Trinken', 'Aktivität', 'Landschaft', 'Menschen', 'Instagram-Spot', 'Drohne', 'B-Roll', 'Intro / Outro', 'Sonstiges'];
  // Standard-Shots: bekommt jedes neue Projekt automatisch (Import und „Neues Projekt“).
  const STANDARD_SHOTS = [
    { titel: 'Totale: Ort im Überblick', kat: 'Landschaft', notiz: 'Weitwinkel, zum Einstieg' },
    { titel: 'Schwenk über den Ort, langsam', kat: 'Landschaft', notiz: 'Stativ oder Gimbal' },
    { titel: 'Eingang / Ankunft', kat: 'Ankunft', notiz: 'Weg hin, Tür, erster Blick' },
    { titel: 'Details: Schilder, Dekor, Beschriftung', kat: 'B-Roll', notiz: '' },
    { titel: 'Detail: Lichter, Bokeh, Stimmung', kat: 'B-Roll', notiz: 'Abends besonders' },
    { titel: 'Hände mit Essen oder Trinken, Nahaufnahme', kat: 'Essen & Trinken', notiz: '' },
    { titel: 'Menschen von hinten, unerkannt', kat: 'Menschen', notiz: 'Schultern, Gehen' },
    { titel: 'Menschen im Moment: Lachen, Reaktion', kat: 'Menschen', notiz: '' },
    { titel: 'Füße und Schritte in Bewegung', kat: 'Aktivität', notiz: '' },
    { titel: 'Gegenlicht-Szene', kat: 'Landschaft', notiz: '' },
    { titel: 'Zeitraffer vom Platz oder Treiben', kat: 'B-Roll', notiz: 'Stativ' },
    { titel: 'Drohne: Überflug von oben', kat: 'Drohne', notiz: 'Nur wenn erlaubt und sicher' },
    { titel: 'Erhöhter Blick, z. B. Balkon oder Aussicht', kat: 'Landschaft', notiz: '' },
    { titel: 'Intro: ruhiges Bild, Platz für Titel', kat: 'Intro / Outro', notiz: '' },
    { titel: 'Outro: letztes Bild, Blick weg', kat: 'Intro / Outro', notiz: '' },
  ];
  // Ideen-Katalog: Auswahl im Projekt. Typ-Buchstaben: a = alle, u = Urlaub, e = Event/Markt, s = Stadt, n = Natur.
  // ab = ab so vielen Tagen sinnvoll. Der Hinweis landet als Notiz am Shot.
  const DROHNE = 'Vorher prüfen: Erlaubnis, Flugverbote, Abstand zu Menschen. Über Menschenmengen meist nicht erlaubt.';
  const IDEEN_ROH = [
    ['Anreise: Koffer, Tickets, Vorfreude', 'Ankunft', 'a'],
    ['Erster Blick aus Zug oder Auto aufs Ziel', 'Ankunft', 'usn'],
    ['Schlüsselübergabe oder Check-in', 'Ankunft', 'u'],
    ['Ankunft am Veranstaltungsort, Eingang', 'Ankunft', 'e'],
    ['Ortsschild oder Eingangstor', 'Ankunft', 'usn'],
    ['Bahnhof, Taxi, Flughafen: Bewegung und Trubel', 'Ankunft', 'us'],
    ['Erster Spaziergang: Gassen, Blick nach vorne', 'Ankunft', 'us'],
    ['Zimmer: Totale und Details (Bett, Fenster, Licht)', 'Unterkunft', 'u'],
    ['Frühstücksraum oder Küche im Morgenlicht', 'Unterkunft', 'u', 2],
    ['Balkon oder Terrasse: Ausblick', 'Unterkunft', 'un'],
    ['Bad-Details: Handtücher, Ablage, Duft', 'Unterkunft', 'u'],
    ['Kerze, Decke, Lampe: Gemütlichkeit', 'Unterkunft', 'u'],
    ['Morgens aufwachen: Vorhang auf, Licht', 'Unterkunft', 'u', 2],
    ['Koffer packen (Timelapse)', 'Unterkunft', 'u', 2],
    ['Abends: Zimmer im warmen Licht', 'Unterkunft', 'u', 2],
    ['Frühstück: Nahaufnahmen, Dampf, Hände', 'Essen & Trinken', 'us'],
    ['Kaffee oder Tee einschenken, Dampf', 'Essen & Trinken', 'a'],
    ['Glühwein-Becher, Dampf, Hände am Becher', 'Essen & Trinken', 'e'],
    ['Lokal von innen: Teller, Kerze, Atmosphäre', 'Essen & Trinken', 'us'],
    ['Kochen oder Zubereitung in Nahaufnahme', 'Essen & Trinken', 'us'],
    ['Marktstand mit Lebensmitteln, Auslage', 'Essen & Trinken', 'es'],
    ['Snack zum Mitnehmen, Zugriff', 'Essen & Trinken', 'e'],
    ['Süßes oder Dessert: Zuckerstaub, Zeitlupe', 'Essen & Trinken', 'a'],
    ['Anstoßen, Gläser, Gelächter', 'Essen & Trinken', 'a'],
    ['Weinprobe oder Bierprobe: Glas gegen Licht', 'Essen & Trinken', 'us'],
    ['Wanderung: Füße, Stock, Pfad', 'Aktivität', 'n'],
    ['Fahrrad fahren: Landschaft im Vorbeifahren', 'Aktivität', 'un'],
    ['Schwimmen oder Baden: Wasser, Spritzer', 'Aktivität', 'un'],
    ['Schlittschuhlaufen', 'Aktivität', 'e'],
    ['Museum oder Ausstellung: Details, Schilder', 'Aktivität', 'us'],
    ['Bootsfahrt: Wellen, Blick zurück', 'Aktivität', 'un'],
    ['Ski oder Schlitten fahren', 'Aktivität', 'n'],
    ['Stadtführung: Erzählen, Gruppe', 'Aktivität', 'us'],
    ['Tagesausflug mit Zug oder Bus', 'Aktivität', 'u', 2],
    ['Klettern, Kajak oder andere Aktion', 'Aktivität', 'un'],
    ['Karussell oder Riesenrad', 'Aktivität', 'e'],
    ['Sonnenaufgang als Zeitraffer', 'Landschaft', 'un', 2],
    ['Sonnenuntergang als Zeitraffer', 'Landschaft', 'a'],
    ['Weite: Totale mit Horizont', 'Landschaft', 'n'],
    ['Wolken im Zeitraffer', 'Landschaft', 'un'],
    ['Wasser: Wellen, Spiegelung', 'Landschaft', 'un'],
    ['Wald: Licht durch Äste', 'Landschaft', 'n'],
    ['Silhouette am Horizont', 'Landschaft', 'a'],
    ['Schneeflocken im Gegenlicht', 'Landschaft', 'n'],
    ['Stadtpanorama bei Nacht', 'Landschaft', 'us'],
    ['Berggipfel oder Aussichtspunkt', 'Landschaft', 'n', 2],
    ['Wiese, Gras im Wind, Nahaufnahme', 'Landschaft', 'n'],
    ['Blumen oder Pflanzen: Makro', 'Landschaft', 'n'],
    ['Menschen am Tisch: Gespräch, Hände und Gläser', 'Menschen', 'a'],
    ['Gruppe läuft gemeinsam, von vorne', 'Menschen', 'a'],
    ['Kinder staunen, Blick in die Ferne', 'Menschen', 'eu'],
    ['Porträt: Person im Gegenlicht', 'Menschen', 'a'],
    ['Hände beim Greifen, Halten, Basteln', 'Menschen', 'a'],
    ['Verkäufer bei der Arbeit, Hände', 'Menschen', 'es'],
    ['Begrüßung am Eingang, Lachen', 'Menschen', 'eu'],
    ['Abschied von Familie oder Freunden', 'Menschen', 'u', 3],
    ['Spiegelung in Fenster oder Pfütze', 'Instagram-Spot', 'as'],
    ['Bunte Tür oder Fassade, symmetrisch', 'Instagram-Spot', 'us'],
    ['Ikonischer Blick vom Aussichtspunkt', 'Instagram-Spot', 'un'],
    ['Lichterkette, Nahaufnahme', 'Instagram-Spot', 'e'],
    ['Treppe oder Gang mit Leitlinien', 'Instagram-Spot', 'us'],
    ['Pool oder Wasser, Blick von oben', 'Instagram-Spot', 'u'],
    ['Kaffee auf dem Tisch, von oben', 'Instagram-Spot', 'a'],
    ['Drohne: Küstenlinie, Felder oder Fluss', 'Drohne', 'un', 1, DROHNE],
    ['Drohne: Hotel oder Gebäude von oben', 'Drohne', 'u', 1, DROHNE],
    ['Drohne: Dorf oder Stadtteil von oben', 'Drohne', 'us', 1, DROHNE],
    ['Drohne: Gassen des Weihnachtsmarkts von oben', 'Drohne', 'e', 1, 'Über Menschenmengen meist verboten. Alternative: erhöhter Standpunkt (Balkon, Treppe).'],
    ['Drohne: Kreisen um Turm oder Hafen', 'Drohne', 'us', 1, DROHNE],
    ['Drohne: Waldlichtung von oben', 'Drohne', 'n', 1, DROHNE],
    ['Details: Ticket, Karte, Armband', 'B-Roll', 'a'],
    ['Wegweiser oder Straßenschild', 'B-Roll', 'us'],
    ['Regen, Tropfen am Fenster', 'B-Roll', 'a'],
    ['Karte, Reiseführer, Kompass', 'B-Roll', 'u'],
    ['Schuhe auf dem Weg: Sand, Schnee, Pflaster', 'B-Roll', 'a'],
    ['Teller, Gläser, Dekor-Nahaufnahme', 'B-Roll', 'a'],
    ['Lichtspiel durch Vorhang, Schatten', 'B-Roll', 'ua'],
    ['Intro: Zimmer oder Platz mit Ruhe', 'Intro / Outro', 'a'],
    ['Outro: Abschied, Tür zu', 'Intro / Outro', 'u'],
    ['Koffer oder Rucksack schließen', 'Intro / Outro', 'u', 2],
    ['Zug oder Auto fährt los, Blick zurück', 'Intro / Outro', 'a'],
    ['Abschied vom Markt: Lichter aus', 'Intro / Outro', 'e'],
    ['Tageszeiten-Montage: Morgen bis Nacht', 'Intro / Outro', 'a', 2],
    ['Rückblick: Foto am Anfang und am Ende', 'Intro / Outro', 'a', 3],
    ['Tagesablauf-Montage: Frühstück, Weg, Abend', 'Sonstiges', 'u', 3],
    ['Morgen-Ritual: Wecker, Kaffee, Schuhe', 'Sonstiges', 'u', 2],
    ['Postkarten, Souvenirs, Mitbringsel', 'Sonstiges', 'ue'],
    ['Straßenmusiker oder Band', 'Sonstiges', 'es'],
    ['Feuerwerk oder Lichtshow: Stativ, Wartezeit', 'Sonstiges', 'es'],
    ['Schnee-Spuren oder Fußabdrücke', 'Sonstiges', 'n'],
    ['Kinder oder Tiere am Weg', 'Sonstiges', 'a'],
    ['Wetterwechsel: Sonne, Wolke, Sonne', 'Sonstiges', 'un', 2],
    ['Bar oder Gaststube, Musik von innen', 'Sonstiges', 'es'],
    ['Souvenirstand: Auswahl, Hände', 'Sonstiges', 'eu'],
    ['Frühstücksei oder Brot im Morgenlicht', 'Essen & Trinken', 'u'],
    ['Lichterkette oder Kerzen am Abend', 'B-Roll', 'ae'],
    ['Pause auf der Bank, Blick in die Ferne', 'Landschaft', 'a'],
    ['Hafen oder Strand: Boote, Möwen', 'Landschaft', 'un'],
    ['Stadtbummel: Schaufenster und Spiegelungen', 'Instagram-Spot', 'us'],
    ['Marktgasse: Menschen laufen durch das Bild', 'Menschen', 'es'],
    ['See oder Eisfläche im Winter', 'Landschaft', 'n'],
  ];
  const IDEEN = IDEEN_ROH.map(([titel, kat, typ, ab, hinweis]) => ({ titel, kat, typ, ab: ab || 1, hinweis: hinweis || '' }));
  const ART = { urlaub: 'Urlaub', event: 'Event / Markt', stadt: 'Stadt', natur: 'Natur' };
  const ART_BUCHSTABE = { urlaub: 'u', event: 'e', stadt: 's', natur: 'n' };

  const $app = document.getElementById('app');
  let db = lade();
  let ansicht = { projekt: null, tab: 'shots', filter: 'alle' };

  function lade() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.projekte)) return d; } catch (e) {}
    return { projekte: [] };
  }
  const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('Speichern nicht möglich'); } };
  const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const projekt = () => db.projekte.find((p) => p.id === ansicht.projekt);
  const fehltStandard = (p) => STANDARD_SHOTS.filter((s) => !p.shots.some((e) => e.titel.toLowerCase() === s.titel.toLowerCase()));
  // Ergänzt fehlende Standard-Shots, gibt die Anzahl zurück. Doppelte Titel werden nie angelegt.
  function ergaenzeStandard(p) {
    const fehlt = fehltStandard(p);
    fehlt.forEach((s) => p.shots.push({ id: id(), titel: s.titel, kat: s.kat, ort: '', notiz: s.notiz, fertig: false, eigen: false }));
    return fehlt.length;
  }
  // Dauer in Tagen aus Von/Bis. Ohne Datum gilt alles als möglich (99).
  function dauerTage(p) {
    if (!p.von) return 99;
    const bis = p.bis || p.von;
    return Math.max(1, Math.round((new Date(bis + 'T00:00') - new Date(p.von + 'T00:00')) / 864e5) + 1);
  }
  const vorhanden = (p, titel) => p.shots.some((e) => e.titel.toLowerCase() === titel.toLowerCase());
  function ideenFuer(p) {
    const tage = dauerTage(p);
    return IDEEN.filter((i) => (!p.art || i.typ.includes('a') || i.typ.includes(ART_BUCHSTABE[p.art])) && i.ab <= tage && !vorhanden(p, i.titel));
  }

  function h(tag, attrs, ...kinder) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, '');
      else if (v !== false && v != null) n.setAttribute(k, v);
    }
    kinder.flat().forEach((c) => { if (c != null && c !== false) n.append(c.nodeType ? c : document.createTextNode(c)); });
    return n;
  }
  function toast(t) {
    const el = document.getElementById('toast'); el.textContent = t; el.hidden = false;
    clearTimeout(toast.z); toast.z = setTimeout(() => { el.hidden = true; }, 2200);
  }
  const datum = (s) => { if (!s) return ''; const [y, m, d] = s.split('-'); return `${+d}.${+m}.${y}`; };
  function zeitraum(p) {
    if (p.von && p.bis) return `${datum(p.von)} – ${datum(p.bis)}`;
    return datum(p.von || p.bis) || 'Zeitraum offen';
  }
  function countdown(p) {
    if (!p.von) return '';
    const heute = new Date(); heute.setHours(0, 0, 0, 0);
    const von = new Date(p.von + 'T00:00'); const bis = new Date((p.bis || p.von) + 'T00:00');
    const tage = Math.round((von - heute) / 864e5);
    if (tage > 1) return `in ${tage} Tagen`;
    if (tage === 1) return 'morgen';
    if (heute <= bis) return 'läuft gerade';
    return 'vorbei';
  }
  function stand(p) {
    const ges = p.shots.length, fertig = p.shots.filter((s) => s.fertig).length;
    return { ges, fertig, prozent: ges ? Math.round((fertig / ges) * 100) : 0 };
  }

  // ---------- Startseite ----------
  function startseite() {
    const kopf = h('div', {}, h('h1', {}, 'Bucket Shot'),
      h('p', { class: 'sub' }, 'Shotlists für deine Videos'));
    const liste = db.projekte.length
      ? db.projekte.map((p) => {
          const s = stand(p);
          return h('div', { class: 'karte', onclick: () => { ansicht = { projekt: p.id, tab: 'shots', filter: 'alle' }; zeige(); } },
            h('div', { class: 't' }, p.name),
            h('div', { class: 'sub' }, [p.ort, zeitraum(p), countdown(p)].filter(Boolean).join(' · ')),
            h('div', { class: 'balken' + (s.ges && s.fertig === s.ges ? ' fertig' : '') }, h('i', { style: `width:${s.prozent}%` })),
            h('div', { class: 'zahl' }, `${s.fertig} von ${s.ges} Shots im Kasten`));
        })
      : [h('div', { class: 'leer' }, 'Noch kein Projekt. Leg eins an oder lass dir von Claude Shot-Ideen liefern und füge sie über „Import“ ein.')];
    $app.replaceChildren(kopf,
      h('div', { class: 'knoepfe' },
        h('button', { class: 'btn primary', onclick: () => projektDialog() }, '+ Neues Projekt'),
        h('button', { class: 'btn', onclick: datenDialog }, 'Import / Export'),
        !db.projekte.length && h('button', { class: 'btn', onclick: beispiel }, 'Beispiel laden')),
      h('div', { style: 'margin-top:14px' }, liste));
  }

  // ---------- Projektseite ----------
  function projektseite() {
    const p = projekt();
    if (!p) { ansicht.projekt = null; return startseite(); }
    const s = stand(p);
    const kopf = h('div', {},
      h('button', { class: 'zurueck', onclick: () => { ansicht.projekt = null; zeige(); } }, '‹ Alle Projekte'),
      h('h1', {}, p.name),
      h('p', { class: 'sub' }, [p.ort, zeitraum(p), countdown(p), p.mit && 'mit ' + p.mit].filter(Boolean).join(' · ')),
      h('div', { class: 'balken' + (s.ges && s.fertig === s.ges ? ' fertig' : '') }, h('i', { style: `width:${s.prozent}%` })),
      h('div', { class: 'zahl' }, `${s.fertig} von ${s.ges} im Kasten · ${s.ges - s.fertig} offen`),
      h('div', { class: 'tabs', role: 'tablist' },
        ['shots', 'infos'].map((t) => h('button', { class: 'tab', role: 'tab', 'aria-selected': ansicht.tab === t, onclick: () => { ansicht.tab = t; zeige(); } }, t === 'shots' ? 'Shots' : 'Infos & Ideen'))));
    const inhalt = ansicht.tab === 'shots' ? shotsTab(p) : infosTab(p);
    $app.replaceChildren(kopf, inhalt);
  }

  function shotsTab(p) {
    const feld = h('input', { type: 'text', placeholder: 'Neuer Shot / B-Roll …', enterkeyhint: 'done', autocomplete: 'off' });
    const kat = h('select', { 'aria-label': 'Kategorie', style: 'width:auto;max-width:130px' }, KATS.map((k) => h('option', { value: k, selected: k === 'B-Roll' }, k)));
    const add = () => {
      const t = feld.value.trim(); if (!t) return;
      p.shots.push({ id: id(), titel: t, kat: kat.value, ort: '', notiz: '', fertig: false, eigen: true });
      speichern(); zeige(); toast('Shot hinzugefügt');
    };
    feld.addEventListener('keydown', (e) => { if (e.key === 'Enter') add(); });
    const neu = h('div', { class: 'neu' }, feld, kat, h('button', { class: 'btn primary', onclick: add, 'aria-label': 'Hinzufügen' }, '+'));
    const chips = h('div', { class: 'chips' }, [['alle', 'Alle'], ['offen', 'Offen'], ['fertig', 'Im Kasten']].map(([f, l]) =>
      h('button', { class: 'chip', 'aria-pressed': ansicht.filter === f, onclick: () => { ansicht.filter = f; zeige(); } }, l)));
    const sichtbar = p.shots.filter((x) => ansicht.filter === 'alle' || (ansicht.filter === 'fertig') === !!x.fertig);
    const gruppen = [...new Set([...KATS, ...p.shots.map((x) => x.kat)])].map((k) => [k, sichtbar.filter((x) => x.kat === k)]).filter(([, l]) => l.length);
    const liste = gruppen.length ? gruppen.map(([k, l]) => h('div', {},
      h('h2', {}, k, h('span', {}, `${l.filter((x) => x.fertig).length}/${l.length}`)),
      h('ul', { class: 'liste' }, l.map((x) => shotZeile(p, x)))))
      : [h('div', { class: 'leer' }, p.shots.length ? 'Hier ist nichts in dieser Ansicht.' : 'Noch keine Shots. Tipp oben einen ein oder importiere Ideen.')];
    return h('div', {}, neu, chips, liste,
      h('div', { class: 'knoepfe', style: 'margin-top:24px' },
        fehltStandard(p).length > 0 && h('button', { class: 'btn', onclick: () => {
          const n = ergaenzeStandard(p); speichern(); zeige(); toast(`${n} Standard-Shots ergänzt`);
        } }, `Standard-Shots ergänzen (${fehltStandard(p).length})`),
        h('button', { class: 'btn', onclick: () => ideenDialog(p) }, `Shot-Ideen (${ideenFuer(p).length})`),
        h('button', { class: 'btn', onclick: () => shotlisteKopieren(p) }, 'Shotliste kopieren'),
        h('button', { class: 'btn', onclick: () => projektDialog(p) }, 'Projekt bearbeiten')));
  }

  function ideenDialog(p) {
    const auswahl = new Set();
    const liste = ideenFuer(p);
    const tage = dauerTage(p);
    const zu = sheet('Shot-Ideen',
      h('p', { class: 'muted', style: 'margin-bottom:6px;font-size:.9rem' },
        `${p.art ? ART[p.art] : 'Alle Arten'} · ${tage < 99 ? tage + ' Tage' : 'Dauer offen'}. Ankreuzen, was du drehen willst.`),
      liste.length
        ? KATS.filter((k) => liste.some((i) => i.kat === k)).map((k) => h('div', {},
            h('h2', {}, k),
            liste.filter((i) => i.kat === k).map((i) => h('label', { class: 'idee' },
              h('input', { type: 'checkbox', style: 'width:auto;margin:0 10px 0 0', onchange: (e) => { e.target.checked ? auswahl.add(i) : auswahl.delete(i); } }),
              h('span', {}, i.titel),
              i.hinweis && h('small', { class: 'muted' }, i.hinweis)))))
        : h('div', { class: 'leer' }, 'Für diese Art und Dauer ist schon alles drin.'),
      h('div', { class: 'knoepfe' },
        h('button', { class: 'btn primary', onclick: () => {
          if (!auswahl.size) { toast('Nichts ausgewählt'); return; }
          auswahl.forEach((i) => p.shots.push({ id: id(), titel: i.titel, kat: i.kat, ort: '', notiz: i.hinweis, fertig: false, eigen: false }));
          const n = auswahl.size; speichern(); zu(); zeige(); toast(`${n} Shots hinzugefügt`);
        } }, 'Ausgewählte hinzufügen'),
        h('button', { class: 'btn', onclick: () => zu() }, 'Schließen')));
  }

  function shotZeile(p, x) {
    return h('li', { class: 'shot' + (x.fertig ? ' fertig' : '') },
      h('button', { class: 'haken', 'aria-label': x.fertig ? 'Wieder offen' : 'Im Kasten', onclick: () => { x.fertig = !x.fertig; speichern(); zeige(); } }, x.fertig ? '✓' : ''),
      h('div', { class: 'inhalt', onclick: () => shotDialog(p, x) },
        h('div', { class: 'titel' }, x.titel, x.eigen && h('span', { class: 'eigen' }, 'eigen')),
        (x.tag || x.ort || x.notiz) && h('div', { class: 'meta' }, [x.tag && `Tag ${x.tag}`, x.ort, x.notiz].filter(Boolean).join(' · '))));
  }

  // Shotliste als Text für den Schnitt: nach Drehtag gruppiert, Haken für „im Kasten“
  function shotlisteText(p) {
    const zeile = (x) => `  ${x.fertig ? '[x]' : '[ ]'} ${x.titel}${x.ort ? ' (' + x.ort + ')' : ''}${x.notiz ? ' – ' + x.notiz : ''}`;
    const tage = [...new Set(p.shots.filter((x) => x.tag).map((x) => x.tag))].sort((a, b) => a - b);
    const teile = [`${p.name}${p.ort ? ' · ' + p.ort : ''}`, zeitraum(p) + (p.mit ? ' · mit ' + p.mit : ''), ''];
    tage.forEach((t) => {
      teile.push(`Tag ${t}`, ...p.shots.filter((x) => x.tag === t).map(zeile), '');
    });
    const ohne = p.shots.filter((x) => !x.tag);
    if (ohne.length) teile.push('Ohne Drehtag', ...ohne.map(zeile), '');
    teile.push(`Stand: ${stand(p).fertig} von ${stand(p).ges} im Kasten`);
    return teile.join('\n');
  }
  async function shotlisteKopieren(p) {
    const text = shotlisteText(p);
    try {
      await navigator.clipboard.writeText(text);
      toast('Shotliste kopiert');
    } catch (e) {
      const ta = h('textarea', { style: 'min-height:200px;font:13px ui-monospace,monospace' });
      ta.value = text;
      const zu = sheet('Shotliste', h('p', { class: 'muted' }, 'Zum Kopieren markieren:'), ta, h('div', { class: 'knoepfe' }, h('button', { class: 'btn', onclick: () => zu() }, 'Schließen')));
      ta.select();
    }
  }

  function infosTab(p) {
    return h('div', {},
      p.infos ? h('div', { class: 'infos' }, p.infos) : h('div', { class: 'leer' }, 'Hier landen Recherche und Ideen: Orte in der Nähe, Instagram-Hotspots, was zum Aktivitätsprofil passt. Claude kann sie per Import füllen.'),
      h('div', { class: 'knoepfe' }, h('button', { class: 'btn', onclick: () => projektDialog(p) }, 'Infos bearbeiten')));
  }

  // ---------- Dialoge ----------
  function sheet(titel, ...inhalt) {
    const zu = () => back.remove();
    const back = h('div', { class: 'overlay', onclick: (e) => { if (e.target === back) zu(); } }, h('div', { class: 'sheet' }, h('h2', {}, titel), inhalt));
    document.body.append(back);
    return zu;
  }
  const lab = (text, el) => h('label', {}, text, el);

  function projektDialog(p) {
    const neu = !p;
    const f = {
      name: h('input', { type: 'text', value: p ? p.name : '', placeholder: 'z. B. Hotel-Urlaub Februar' }),
      ort: h('input', { type: 'text', value: p ? p.ort : '', placeholder: 'Ort / Region' }),
      von: h('input', { type: 'date', value: p ? p.von : '' }),
      bis: h('input', { type: 'date', value: p ? p.bis : '' }),
      mit: h('input', { type: 'text', value: p ? p.mit : '', placeholder: 'Mit wem?' }),
      art: h('select', {}, [['', 'Alle Arten'], ['urlaub', 'Urlaub'], ['event', 'Event / Markt'], ['stadt', 'Stadt'], ['natur', 'Natur']]
        .map(([v, l]) => h('option', { value: v, selected: (p ? p.art || '' : '') === v }, l))),
      infos: h('textarea', { placeholder: 'Recherche, Ideen, Stil …' }),
    };
    f.infos.value = p ? p.infos : '';
    const zu = sheet(neu ? 'Neues Projekt' : 'Projekt bearbeiten',
      lab('Name', f.name), lab('Ort', f.ort),
      h('div', { class: 'paar' }, lab('Von', f.von), lab('Bis', f.bis)),
      lab('Mit', f.mit), lab('Art (für Shot-Ideen)', f.art), lab('Infos & Ideen', f.infos),
      h('div', { class: 'knoepfe' },
        h('button', { class: 'btn primary', onclick: () => {
          const name = f.name.value.trim(); if (!name) { toast('Bitte einen Namen eintragen'); return; }
          const daten = { name, ort: f.ort.value.trim(), von: f.von.value, bis: f.bis.value, mit: f.mit.value.trim(), art: f.art.value, infos: f.infos.value.trim() };
          if (neu) { const np = { id: id(), shots: [], ...daten }; ergaenzeStandard(np); db.projekte.push(np); ansicht = { projekt: np.id, tab: 'shots', filter: 'alle' }; }
          else Object.assign(p, daten);
          speichern(); zu(); zeige();
        } }, 'Speichern'),
        h('button', { class: 'btn', onclick: () => zu() }, 'Abbrechen'),
        !neu && h('button', { class: 'btn danger', onclick: () => {
          if (!confirm(`„${p.name}“ mit allen Shots löschen?`)) return;
          db.projekte = db.projekte.filter((q) => q !== p); ansicht.projekt = null; speichern(); zu(); zeige();
        } }, 'Löschen')));
  }

  function shotDialog(p, x) {
    const t = h('input', { type: 'text', value: x.titel });
    const k = h('select', {}, [...new Set([...KATS, x.kat])].map((o) => h('option', { value: o, selected: o === x.kat }, o)));
    const o = h('input', { type: 'text', value: x.ort || '', placeholder: 'Wo?' });
    const n = h('textarea', {}); n.value = x.notiz || ''; n.placeholder = 'Kamerawinkel, Licht, Idee …';
    const tage = Math.min(30, dauerTage(p) >= 99 ? 30 : dauerTage(p));
    const tagWahl = h('select', {}, [h('option', { value: '' }, 'kein Drehtag'),
      ...Array.from({ length: tage }, (_, i) => h('option', { value: String(i + 1), selected: x.tag === i + 1 }, `Tag ${i + 1}`))]);
    const zu = sheet('Shot', lab('Shot', t), lab('Kategorie', k), lab('Drehtag', tagWahl), lab('Ort', o), lab('Notiz', n),
      h('div', { class: 'knoepfe' },
        h('button', { class: 'btn primary', onclick: () => {
          const titel = t.value.trim(); if (!titel) { toast('Der Shot braucht einen Titel'); return; }
          Object.assign(x, { titel, kat: k.value, ort: o.value.trim(), notiz: n.value.trim(), tag: tagWahl.value ? Number(tagWahl.value) : undefined }); speichern(); zu(); zeige();
        } }, 'Speichern'),
        h('button', { class: 'btn', onclick: () => zu() }, 'Abbrechen'),
        h('button', { class: 'btn danger', onclick: () => { p.shots = p.shots.filter((q) => q !== x); speichern(); zu(); zeige(); } }, 'Löschen')));
  }

  // ---------- Import / Export ----------
  function datenDialog() {
    const ta = h('textarea', { placeholder: 'JSON hier einfügen …', style: 'min-height:140px;font:13px ui-monospace,monospace' });
    const zu = sheet('Import / Export',
      h('p', { class: 'muted', style: 'margin-bottom:10px;font-size:.9rem' }, 'Claude liefert Shot-Ideen als JSON. Einfügen und „Importieren“ tippen. Gleiche Projektnamen werden ergänzt, nichts doppelt angelegt.'),
      ta,
      h('div', { class: 'knoepfe' },
        h('button', { class: 'btn', onclick: async () => { try { ta.value = await navigator.clipboard.readText(); } catch (e) { toast('Bitte per Hand einfügen'); } } }, 'Aus Zwischenablage'),
        h('button', { class: 'btn primary', onclick: () => { try { const r = importieren(ta.value); speichern(); zu(); zeige(); toast(r); } catch (e) { toast('Das war kein gültiges JSON'); } } }, 'Importieren')),
      h('h2', {}, 'Export'),
      h('div', { class: 'knoepfe' },
        h('button', { class: 'btn', onclick: async () => { try { await navigator.clipboard.writeText(JSON.stringify(db, null, 1)); toast('Kopiert'); } catch (e) { toast('Kopieren nicht möglich'); } } }, 'Backup kopieren'),
        h('button', { class: 'btn', onclick: () => zu() }, 'Schließen')));
  }

  function importieren(text) {
    const d = JSON.parse(text);
    const liste = Array.isArray(d) ? d : d.projekte ? d.projekte : [d];
    let neuP = 0, neuS = 0;
    liste.forEach((q) => {
      if (!q || !q.name) return;
      let p = db.projekte.find((e) => e.name.toLowerCase() === String(q.name).toLowerCase());
      if (!p) { p = { id: id(), name: String(q.name), ort: '', von: '', bis: '', mit: '', infos: '', shots: [] }; neuS += ergaenzeStandard(p); db.projekte.push(p); neuP++; }
      ['ort', 'von', 'bis', 'mit', 'art'].forEach((k) => { if (q[k]) p[k] = String(q[k]); });
      if (q.infos) p.infos = p.infos && p.infos !== q.infos ? p.infos + '\n\n' + q.infos : String(q.infos);
      (q.shots || []).forEach((s) => {
        const titel = String(typeof s === 'string' ? s : s.titel || '').trim();
        if (!titel || p.shots.some((e) => e.titel.toLowerCase() === titel.toLowerCase())) return;
        p.shots.push({ id: id(), titel, kat: (s && s.kat) || 'Sonstiges', ort: (s && s.ort) || '', notiz: (s && s.notiz) || '', fertig: !!(s && s.fertig), eigen: !!(s && s.eigen) });
        neuS++;
      });
    });
    return `${neuP} neue Projekte, ${neuS} neue Shots`;
  }

  function beispiel() {
    importieren(JSON.stringify({ name: 'Beispiel: Wochenend-Trip', ort: 'Irgendwo schön', infos: 'Das ist ein Beispiel. Lösch es einfach, wenn du dein eigenes Projekt anlegst.', shots: [
      { titel: 'Ankunft: Auto von außen, Tür auf', kat: 'Ankunft' },
      { titel: 'Zimmer: Totale und Details (Bett, Fenster, Licht)', kat: 'Unterkunft' },
      { titel: 'Frühstück: Nahaufnahmen, Dampf, Hände', kat: 'Essen & Trinken' },
      { titel: 'Spaziergang: Gegenlicht, Schritte, Blick zurück', kat: 'Aktivität' },
      { titel: 'Sonnenuntergang als Zeitraffer', kat: 'Landschaft' },
      { titel: 'Drohne: Hotel von oben', kat: 'Drohne' },
      { titel: 'Abschied: Zimmertür zu', kat: 'Intro / Outro' },
    ] }));
    speichern(); zeige();
  }

  function zeige() { ansicht.projekt ? projektseite() : startseite(); }
  zeige();
})();
