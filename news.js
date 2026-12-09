/* Neuigkeiten-Fenster nach einem Update. Bei jeder spürbaren Änderung NEWS_ID und NEWS ersetzen. */
(() => {
  'use strict';
  const NEWS_ID = '2026-12-09-drehtage';
  const TITLE = 'Neu: Bucket Shot';
  const NEWS = [
    ['Drehtage:', 'Jeder Shot bekommt im Fenster „Shot“ einen Drehtag (Tag 1, Tag 2 …). Der Tag steht dann unter dem Shot.'],
    ['Shotliste kopieren:', 'Im Projekt legt der Knopf die ganze Liste als Text in die Zwischenablage, nach Drehtagen sortiert, mit Häkchen für „im Kasten“. Ideal für den Schnitt.'],
  ];
  const KEY = 'bucketshot.news';
  try { if (localStorage.getItem(KEY) === NEWS_ID) return; } catch (e) { return; }
  const el = (tag, style, text) => { const n = document.createElement(tag); if (style) n.style.cssText = style; if (text) n.textContent = text; return n; };
  const back = el('div', 'position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px');
  const card = el('div', 'max-width:420px;width:100%;max-height:85vh;overflow:auto;background:#161932;color:#f4f5ff;border-radius:22px;padding:22px 20px;font:15px/1.45 system-ui,sans-serif');
  card.append(el('h2', 'margin:0 0 12px;font-size:1.2rem', TITLE));
  NEWS.forEach(([k, v]) => { const p = el('p', 'margin:0 0 10px'); p.append(el('strong', '', k + ' '), document.createTextNode(v)); card.append(p); });
  const ok = el('button', 'width:100%;margin-top:6px;padding:13px;border:0;border-radius:14px;background:linear-gradient(135deg,#5ef2c2,#38d6ff);color:#0b0d1e;font:700 16px system-ui,sans-serif;cursor:pointer', 'Alles klar');
  ok.addEventListener('click', () => { try { localStorage.setItem(KEY, NEWS_ID); } catch (e) {} back.remove(); });
  card.append(ok); back.append(card); document.body.append(back);
})();
