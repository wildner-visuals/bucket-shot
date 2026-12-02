/* Neuigkeiten-Fenster nach einem Update. Bei jeder spürbaren Änderung NEWS_ID und NEWS ersetzen. */
(() => {
  'use strict';
  const NEWS_ID = '2026-12-02-start';
  const TITLE = 'Neu: Bucket Shot';
  const NEWS = [
    ['Grundgerüst steht:', 'Projekte mit Zeitraum, Shots nach Kategorie, abhaken, Fortschrittsbalken.'],
    ['B-Roll spontan:', 'Eigene Shots tippst du unten ein, sie sind als „eigen“ markiert und stehen in derselben Liste.'],
    ['Import per JSON:', 'Claude liefert Shot-Ideen als JSON, du fügst sie über das Menü ein. Export als Backup geht auch.'],
  ];
  const KEY = 'bucketshot.news';
  try { if (localStorage.getItem(KEY) === NEWS_ID) return; } catch (e) { return; }
  const el = (tag, style, text) => { const n = document.createElement(tag); if (style) n.style.cssText = style; if (text) n.textContent = text; return n; };
  const back = el('div', 'position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px');
  const card = el('div', 'max-width:420px;width:100%;max-height:85vh;overflow:auto;background:#1b1b22;color:#f1f0ec;border-radius:22px;padding:22px 20px;font:15px/1.45 system-ui,sans-serif');
  card.append(el('h2', 'margin:0 0 12px;font-size:1.2rem', TITLE));
  NEWS.forEach(([k, v]) => { const p = el('p', 'margin:0 0 10px'); p.append(el('strong', '', k + ' '), document.createTextNode(v)); card.append(p); });
  const ok = el('button', 'width:100%;margin-top:6px;padding:13px;border:0;border-radius:14px;background:#f5b301;color:#14141a;font:700 16px system-ui,sans-serif;cursor:pointer', 'Alles klar');
  ok.addEventListener('click', () => { try { localStorage.setItem(KEY, NEWS_ID); } catch (e) {} back.remove(); });
  card.append(ok); back.append(card); document.body.append(back);
})();
