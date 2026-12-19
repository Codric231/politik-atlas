/* Politik-Atlas – App-Logik (Hash-Routing, Ansichten) */
{
const L = window.LAENDER, F = window.FAMILIEN, T = window.TYPEN, TH = window.THEMEN;
const ART = window.THEMENTEXTE, GL = window.GLOSSAR, QZ = window.QUIZ, W = window.WORLD;
const view = document.getElementById("view");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = Object.fromEntries(L.map(c => [c.id, c]));
const ALL = L.flatMap(c => c.parteien.map(p => ({ ...p, c, key: c.id + ":" + p.id })));
const byKey = Object.fromEntries(ALL.map(p => [p.key, p]));
const plink = p => "#partei-" + p.c.id + "-" + p.id;
const fam = k => F[k] || F.sonst;
const famTag = k => `<a class="tag" href="#familie-${k}"><i class="dot" style="background:${fam(k).c}"></i>${esc(fam(k).n)}</a>`;
const WEB = window.WEB || {}, FT = window.FAMTEXT || {}, KZ = window.KOMPASS, FP = window.FAMPOS;
const wiki = q => "https://de.wikipedia.org/w/index.php?search=" + encodeURIComponent(q);
const ext = (h, t) => `<a href="${esc(h)}" target="_blank" rel="noopener">${t}</a>`;

/* Live-Daten (Wikidata) und Korrekturen – werden beim Start geladen */
let LIVE = null, KORR = null;
const MON = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const fmtDate = d => { const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?/.exec(d || ""); return m ? `${MON[+m[2] - 1]} ${m[1]}` : ""; };
const fmtDay = d => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ""); return m ? `${+m[3]}. ${MON[+m[2] - 1]} ${m[1]}` : ""; };
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const nameIn = (name, text) => { const t = norm(name).split(/\s+/).filter(Boolean); return t.length > 0 && norm(text).includes(t[t.length - 1]); };
const fmtLive = x => `${x.amt ? x.amt + " " : ""}${x.name}${x.partei && !/^(independent|parteilos)/i.test(x.partei) ? " (" + x.partei + ")" : ""}${x.seit ? ", seit " + fmtDate(x.seit) : ""}`;
/* stimmt die Live-Angabe mit dem Atlas überein? (Präsidialsysteme: Regierungschef = Staatsoberhaupt) */
const liveOk = (c, k) => {
  const r = LIVE?.laender?.[c.id], x = r?.[k];
  if (!x?.name) return true;
  if (nameIn(x.name, c[k])) return true;
  return k === "regierung" && r.staat?.qid === x.qid && nameIn(r.staat.name, c.staat);
};
const wdUrl = q => /^Q\d+$/.test(q || "") ? "https://www.wikidata.org/wiki/" + q : null;
const wikiUrl = (title, fallback) => title ? "https://de.wikipedia.org/wiki/" + encodeURIComponent(title.replace(/ /g, "_")) : wiki(fallback);
/* Abweichungen zwischen Atlas und Wikidata */
function diffs() {
  if (!LIVE) return [];
  const out = [];
  L.forEach(c => {
    const r = LIVE.laender?.[c.id];
    if (!r) return;
    [["staat", "Staatsoberhaupt"], ["regierung", "Regierung"]].forEach(([k, n]) => {
      const x = r[k];
      if (!liveOk(c, k)) out.push({ wo: c.name, href: "#land-" + c.id, feld: n, atlas: c[k], wd: fmtLive(x), q: x.qid });
    });
    c.parteien.forEach(p => {
      const x = LIVE.parteien?.[c.id + ":" + p.id];
      if (!x?.vorsitz?.length) return;
      if (!x.vorsitz.some(v => nameIn(v, p.vorsitz))) out.push({ wo: p.name + " (" + c.name + ")", href: "#partei-" + c.id + "-" + p.id, feld: "Vorsitz", atlas: p.vorsitz, wd: x.vorsitz.join(", "), q: x.qid });
    });
  });
  return out;
}
function applyKorr(k) {
  if (!k) return;
  const LF = ["staat", "regierung", "koalition", "parlament", "letzteWahl", "naechsteWahl", "intro"], PF = ["vorsitz", "rolle", "kurz"];
  Object.entries(k.laender || {}).forEach(([cid, f]) => { const c = byId[cid]; if (c && f) LF.forEach(x => { if (typeof f[x] === "string" && f[x].trim()) c[x] = f[x]; }); });
  Object.entries(k.parteien || {}).forEach(([key, f]) => { const p = byKey[key]; if (p && f) PF.forEach(x => { if (typeof f[x] === "string" && f[x].trim()) p[x] = f[x]; }); });
}
const korrCount = () => KORR ? Object.keys(KORR.laender || {}).length + Object.keys(KORR.parteien || {}).length : 0;

/* gespeicherte Vorlieben (nur Komfort) */
const store = {
  get(k, d) { try { const v = localStorage.getItem("pa-" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("pa-" + k, JSON.stringify(v)); } catch {} }
};
let state = {
  cmp: store.get("cmp", ["de:spd", "gb:lab", "us:dem"]),
  famF: null, regF: "", q: "",
  quiz: { i: 0, score: 0, pick: null },
  komp: {}
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ cmp: state.cmp, quiz: state.quiz, komp: state.komp }));

/* ───────── Bausteine ───────── */
function worldMap() {
  const cov = Object.fromEntries(L.filter(c => c.iso).map(c => [c.iso, c]));
  const paths = W.c.map(f => {
    const c = cov[f.id];
    if (!c) return `<path d="${f.d}"/>`;
    return `<a href="#land-${c.id}" aria-label="${esc(c.name)}"><title>${esc(c.name)} – ${esc(T[c.typ].n)}</title><path d="${f.d}" style="fill:${T[c.typ].c}"/></a>`;
  }).join("");
  return `<svg viewBox="0 0 ${W.w} ${W.h}" role="img" aria-label="Weltkarte der Länder im Atlas, eingefärbt nach Regierungssystem">${paths}</svg>`;
}

function legend() {
  const cnt = {};
  L.forEach(c => cnt[c.typ] = (cnt[c.typ] || 0) + 1);
  return `<div class="legend">${Object.entries(T).filter(([k]) => k !== "supra").map(([k, t]) =>
    `<span><i style="background:${t.c}"></i>${esc(t.n)} (${cnt[k] || 0})</span>`).join("")}
    <span><i style="background:var(--land)"></i>noch nicht im Atlas</span></div>`;
}

function hemicycle(seats) {
  const N = seats.reduce((a, s) => a + s[1], 0);
  const R = Math.min(14, Math.max(4, Math.round(Math.sqrt(N) / 1.9)));
  const radii = Array.from({ length: R }, (_, i) => 0.46 + 0.54 * i / (R - 1));
  const rs = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map(r => Math.round(N * r / rs));
  counts[R - 1] += N - counts.reduce((a, b) => a + b, 0);
  const pts = [];
  radii.forEach((r, i) => {
    const n = counts[i];
    for (let j = 0; j < n; j++) {
      const a = n === 1 ? Math.PI / 2 : Math.PI * (1 - j / (n - 1));
      pts.push({ a, x: r * Math.cos(a), y: -r * Math.sin(a) });
    }
  });
  pts.sort((p, q) => q.a - p.a);
  const dr = Math.min(0.54 / (R - 1), Math.PI * rs / N) * 0.42;
  let k = 0, out = "";
  for (const [name, n, col] of seats) {
    for (let j = 0; j < n; j++, k++) {
      const p = pts[k];
      out += `<circle cx="${(p.x * 100).toFixed(1)}" cy="${(p.y * 100).toFixed(1)}" r="${(dr * 100).toFixed(2)}" fill="${col}"><title>${esc(name)}: ${n}</title></circle>`;
    }
  }
  const maj = Math.floor(N / 2) + 1;
  return `<svg viewBox="-104 -104 208 112" role="img" aria-label="Sitzverteilung, ${N} Sitze">${out}
    <text x="0" y="-2" text-anchor="middle" font-family="Source Serif 4, Georgia, serif" font-weight="700" font-size="20" fill="currentColor">${N}</text></svg>
    <figcaption style="text-align:center;margin-top:-2px">Sitze · Mehrheit ab ${maj}</figcaption>`;
}

function spectrumAll(list) {
  const rows = Object.keys(F).map(k => {
    const ps = list.filter(p => p.fam === k).sort((a, b) => a.lr - b.lr);
    if (!ps.length) return "";
    const lanes = [];
    const dots = ps.map(p => {
      let l = lanes.findIndex(x => p.lr - x > 0.28);
      if (l < 0) { l = lanes.length; lanes.push(p.lr); } else lanes[l] = p.lr;
      return `<a href="${plink(p)}" style="left:${p.lr * 10}%;top:${4 + l * 13}px;background:${fam(k).c}" title="${esc(p.name)} (${esc(p.c.name)})" aria-label="${esc(p.name)}, ${esc(p.c.name)}"></a>`;
    }).join("");
    return `<div class="srow"><span><i class="dot" style="background:${fam(k).c}"></i>${esc(fam(k).n)} <span class="mut">${ps.length}</span></span>
      <div class="track" style="height:${Math.max(22, lanes.length * 13 + 10)}px">${dots}</div></div>`;
  }).join("");
  return `<div class="spec">${rows}<div class="axis"><span></span><div><span>← links</span><span>Mitte</span><span>rechts →</span></div></div></div>`;
}

function lrRows(c) {
  const ps = c.parteien.map(p => byKey[c.id + ":" + p.id]).sort((a, b) => a.lr - b.lr);
  return `<div class="lrrows">${ps.map(p => `<a class="lrrow" href="${plink(p)}"><b>${esc(p.name)}</b>
    <span class="track"><i style="left:${p.lr * 10}%;background:${fam(p.fam).c}"></i></span></a>`).join("")}
    <div class="axis small"><span></span><div><span>← links</span><span>Mitte</span><span>rechts →</span></div></div></div>`;
}

function partyCard(p) {
  const inCmp = state.cmp.includes(p.key);
  return `<article class="party" id="p-${p.c.id}-${p.id}">
    <div class="phead"><div><h3>${esc(p.name)}</h3><div class="mut">${esc(p.voll)}</div></div>
      <button class="btn${inCmp ? " on" : ""}" data-cmp="${p.key}" aria-pressed="${inCmp}">${inCmp ? "Im Vergleich" : "Zum Vergleich"}</button></div>
    <div class="meta">${famTag(p.fam)}<span>${esc(p.rolle)}</span><span>Gegründet ${esc(p.gegr)}</span>${p.vorsitz && p.vorsitz !== "—" ? `<span>Führung: ${esc(p.vorsitz)}</span>` : ""}</div>
    <p>${esc(p.kurz)}</p>
    <dl class="pos">${TH.map(([k, n]) => p.pos[k] && p.pos[k] !== "—" ? `<dt>${n}</dt><dd>${esc(p.pos[k])}</dd>` : "").join("")}</dl>
    ${partyLive(p)}
  </article>`;
}

function partyLive(p) {
  const x = LIVE?.parteien?.[p.key] || {};
  const web = WEB[p.key] || x.web;
  let note = "";
  if (x.vorsitz?.length && !x.vorsitz.some(v => nameIn(v, p.vorsitz)))
    note = `<p class="wdnote">Vorsitz laut Wikidata (Stand ${esc(fmtDay(LIVE.stand))}): ${esc(x.vorsitz.join(", "))}</p>`;
  return `${note}<p class="links small" style="margin:14px 0 0">Quellen: ${web ? ext(web, "Offizielle Website") + " · " : ""}${ext(wikiUrl(x.wiki, p.voll), "Wikipedia")}${wdUrl(x.qid) ? " · " + ext(wdUrl(x.qid), "Wikidata") : ""}</p>`;
}

function liveLine(c, k) {
  const x = LIVE?.laender?.[c.id]?.[k];
  if (!x?.name) return "";
  return liveOk(c, k)
    ? `<span class="wdok">durch Wikidata bestätigt (Stand ${esc(fmtDay(LIVE.stand))})</span>`
    : `<span class="wdnote">Laut Wikidata (Stand ${esc(fmtDay(LIVE.stand))}): ${esc(fmtLive(x))}</span>`;
}

function countryCard(c) {
  return `<a class="card" href="#land-${c.id}"><h3>${esc(c.name)}</h3>
    <div class="tag"><i class="dot" style="background:${c.typ === "supra" ? "var(--ink)" : T[c.typ].c};outline:1px solid var(--line)"></i>${esc(T[c.typ].n)}</div>
    <p class="small mut" style="margin:8px 0 0">${esc(c.regierung)}</p></a>`;
}

/* Suche über Länder, Parteien, Themen und Glossar */
function searchAll(q) {
  q = q.trim().toLowerCase();
  if (q.length < 2) return [];
  const has = s => String(s).toLowerCase().includes(q);
  const r = [];
  L.forEach(c => { if (has(c.name) || has(c.system)) r.push([`#land-${c.id}`, c.name, "Land"]); });
  ALL.forEach(p => { if (has(p.name) || has(p.voll) || has(p.vorsitz)) r.push([plink(p), p.name, p.c.name]); });
  Object.entries(F).forEach(([k, f]) => { if (has(f.n)) r.push([`#familie-${k}`, f.n, "Parteifamilie"]); });
  ART.forEach(a => { if (has(a.titel) || a.teile.some(t => has(t[0]))) r.push([`#thema-${a.id}`, a.titel, "Grundlagen"]); });
  GL.forEach(g => { if (has(g[0])) r.push(["#glossar", g[0], "Glossar"]); });
  return r.slice(0, 14);
}
function bindSearch(inp, box) {
  const draw = () => {
    const r = searchAll(inp.value);
    box.hidden = !r.length;
    box.innerHTML = r.map(([h, t, s]) => `<a href="${h}">${esc(t)}<small>${esc(s)}</small></a>`).join("");
  };
  inp.addEventListener("input", draw);
  inp.addEventListener("keydown", e => { if (e.key === "Enter") { const a = box.querySelector("a"); if (a) location.hash = a.getAttribute("href"); } if (e.key === "Escape") { inp.value = ""; draw(); } });
  document.addEventListener("click", e => { if (!box.contains(e.target) && e.target !== inp) box.hidden = true; });
}

/* ───────── Ansichten ───────── */
function vStart() {
  const nP = ALL.length, nC = L.length;
  const regions = [...new Set(L.map(c => c.region))];
  return `<section class="band field"><div class="wrap hero">
    <div>
      <h1>Die politische Welt auf einen Blick</h1>
      <p class="lead">Regierungssysteme, Parteien und ihre Programme in ${nC - 1} Ländern und der Europäischen Union – neutral zusammengefasst und vergleichbar.</p>
      <div class="search"><input id="q-start" type="search" placeholder="Land, Partei oder Begriff suchen" aria-label="Suche" autocomplete="off"><div class="res" id="r-start" hidden></div></div>
      <div class="figs"><div><b>${nC - 1}</b><span>Länder + EU</span></div><div><b>${nP}</b><span>Parteien und Fraktionen</span></div><div><b>${ART.length}</b><span>Grundlagen-Themen</span></div></div>
    </div>
    <div class="map">${worldMap()}${legend()}</div>
  </div></section>

  <section class="band"><div class="wrap">
    <div class="sect"><div><h2>Parteifamilien weltweit</h2><p class="mut">Jeder Punkt ist eine Partei, eingeordnet auf der Links-Rechts-Achse. Ähnliche Parteien finden sich über Ländergrenzen hinweg wieder.</p></div><a class="btn" href="#parteien">Alle Parteien</a></div>
    ${spectrumAll(ALL)}
  </div></section>

  <section class="band field"><div class="wrap sect" style="margin:0">
    <div><h2>Wo stehst du?</h2><p class="mut">Beantworte ${KZ.length} Thesen und sieh, welchen Parteifamilien deine Antworten am nächsten kommen. Deine Antworten werden nicht gespeichert.</p></div>
    <a class="btn pri" href="#kompass">Politik-Kompass starten</a>
  </div></section>

  <section class="band pan"><div class="wrap">
    <div class="sect"><h2>Länder nach Regionen</h2><a class="btn" href="#laender">Zur Länderliste</a></div>
    ${regions.map(r => `<h3 style="margin:22px 0 12px">${esc(r)}</h3><div class="grid">${L.filter(c => c.region === r).map(countryCard).join("")}</div>`).join("")}
  </div></section>

  <section class="band"><div class="wrap">
    <div class="sect"><h2>Grundlagen verstehen</h2><a class="btn" href="#quiz">Wissen testen</a></div>
    <div class="grid">${ART.map(a => `<a class="card" href="#thema-${a.id}"><h3>${esc(a.titel)}</h3><p class="mut small" style="margin:0">${esc(a.kurz)}</p></a>`).join("")}</div>
  </div></section>`;
}

function vLaender() {
  const regs = [...new Set(L.map(c => c.region))];
  return `<section class="band field"><div class="wrap"><h1>Länder</h1><p class="lead">${L.length - 1} Länder und die EU mit Regierungssystem, Machtverhältnissen und Parteien.</p></div></section>
  <section class="band"><div class="wrap">
    <div class="filters"><input class="inp" id="q-l" type="search" placeholder="Land filtern" aria-label="Land filtern" value="${esc(state.q)}">
      <select class="inp" id="reg-l" aria-label="Region" style="max-width:220px"><option value="">Alle Regionen</option>${regs.map(r => `<option${state.regF === r ? " selected" : ""}>${esc(r)}</option>`).join("")}</select></div>
    <div class="scroll"><table class="stack" id="ltab"><thead><tr><th>Land</th><th>System</th><th>Regierung</th><th>Nächste Wahl</th></tr></thead><tbody></tbody></table></div>
  </div></section>`;
}
function drawLaender() {
  const q = state.q.toLowerCase();
  const rows = L.filter(c => (!state.regF || c.region === state.regF) && (!q || c.name.toLowerCase().includes(q)));
  document.querySelector("#ltab tbody").innerHTML = rows.map(c => `<tr><td><a href="#land-${c.id}">${esc(c.name)}</a></td><td>${esc(T[c.typ].n)}</td><td>${esc(c.regierung)}</td><td>${esc(c.naechsteWahl)}</td></tr>`).join("")
    || `<tr><td colspan="4">Kein Land gefunden.</td></tr>`;
}

function vLand(c, hl) {
  const pending = /nicht in diesem Datenstand/.test(c.naechsteWahl);
  return `<section class="band field"><div class="wrap">
    <div class="crumb"><a href="#laender">Länder</a> · ${esc(c.region)}</div>
    <div class="facts">
      <div>
        <h1>${esc(c.name)}</h1>
        <div class="systag"><i class="dot" style="background:${T[c.typ].c}"></i>${esc(c.system)}</div>
        <p>${esc(c.intro)}</p>
        <p class="small">${ext(LIVE?.laender?.[c.id]?.qid ? wdUrl(LIVE.laender[c.id].qid) : wiki(c.name), "Wikidata")} · ${ext(wiki(c.typ === "supra" ? "Politisches System der Europäischen Union" : "Politisches System " + c.name), "Politisches System auf Wikipedia")}</p>
        ${pending ? `<p class="note">Hinweis: ${esc(c.naechsteWahl)}.</p>` : ""}
      </div>
      <div>
        ${c.sitze ? `<figure class="hemi" style="margin:0 0 22px">${hemicycle(c.sitze)}
          <div class="seats">${c.sitze.map(s => `<span><i class="dot" style="background:${s[2]}"></i>${esc(s[0])} ${s[1]}</span>`).join("")}</div>
          <figcaption>${esc(c.sitzeTitel || "Sitzverteilung nach der letzten Wahl")}; spätere Fraktionswechsel sind nicht berücksichtigt.</figcaption></figure>` : ""}
        <dl class="kv">
          <dt>Staatsoberhaupt</dt><dd>${esc(c.staat)}${liveLine(c, "staat")}</dd>
          <dt>Regierung</dt><dd>${esc(c.regierung)}${liveLine(c, "regierung")}</dd>
          <dt>Mehrheit</dt><dd>${esc(c.koalition)}</dd>
          <dt>Parlament</dt><dd>${esc(c.parlament)}</dd>
          <dt>Wahlsystem</dt><dd>${esc(c.wahlsystem)}</dd>
          <dt>Letzte Wahl</dt><dd>${esc(c.letzteWahl)}</dd>
          ${pending ? "" : `<dt>Nächste Wahl</dt><dd>${esc(c.naechsteWahl)}</dd>`}
          <dt>Einwohner</dt><dd>${esc(c.einwohner)}</dd>
        </dl>
      </div>
    </div>
  </div></section>
  <section class="band"><div class="wrap">
    <div class="sect"><div><h2>${c.typ === "supra" ? "Fraktionen" : "Parteien"} und ihre Positionen</h2><p class="mut">Ungefähre Einordnung auf der Links-Rechts-Achse; ein Klick springt zum Programm.</p></div><a class="btn" href="#vergleich">Zum Vergleich (${state.cmp.length})</a></div>
    ${lrRows(c)}
    <div style="margin-top:28px">${c.parteien.map(p => partyCard(byKey[c.id + ":" + p.id])).join("")}</div>
  </div></section>`;
}

function vParteien() {
  return `<section class="band field"><div class="wrap"><h1>Parteien</h1><p class="lead">${ALL.length} Parteien und EU-Fraktionen, gruppiert nach Parteifamilie.</p></div></section>
  <section class="band"><div class="wrap">
    <h3>Parteifamilien</h3>
    <div class="grid" style="margin-bottom:32px">${Object.entries(F).map(([k, f]) => `<a class="card" href="#familie-${k}"><span class="tag"><i class="dot" style="background:${f.c}"></i>${ALL.filter(p => p.fam === k).length} Parteien</span><h3 style="margin-top:6px;font-size:19px">${esc(f.n)}</h3></a>`).join("")}</div>
    <div class="filters" role="group" aria-label="Nach Parteifamilie filtern">
      <button class="chip" data-fam="" aria-pressed="${!state.famF}">Alle</button>
      ${Object.entries(F).map(([k, f]) => `<button class="chip" data-fam="${k}" aria-pressed="${state.famF === k}"><i class="dot" style="background:${f.c}"></i>${esc(f.n)}</button>`).join("")}
    </div>
    <div class="filters"><input class="inp" id="q-p" type="search" placeholder="Partei oder Land suchen" aria-label="Partei suchen" value="${esc(state.q)}"></div>
    <div id="pspec" style="margin-bottom:28px"></div>
    <div class="scroll"><table class="stack" id="plist"><thead><tr><th>Partei</th><th>Land</th><th>Familie</th><th>Rolle</th></tr></thead><tbody></tbody></table></div>
  </div></section>`;
}
function filteredParties() {
  const q = state.q.toLowerCase();
  return ALL.filter(p => (!state.famF || p.fam === state.famF) && (!q || (p.name + " " + p.voll + " " + p.c.name).toLowerCase().includes(q)));
}
function drawParteien() {
  const ps = filteredParties();
  document.getElementById("pspec").innerHTML = ps.length ? spectrumAll(ps) : "";
  document.querySelector("#plist tbody").innerHTML = ps.sort((a, b) => a.c.name.localeCompare(b.c.name, "de") || a.lr - b.lr).map(p =>
    `<tr><td><a href="${plink(p)}">${esc(p.name)}</a></td><td>${esc(p.c.name)}</td><td>${famTag(p.fam)}</td><td>${esc(p.rolle)}</td></tr>`).join("")
    || `<tr><td colspan="4">Keine Partei gefunden.</td></tr>`;
}

function vVergleich() {
  const opts = sel => L.map(c => `<optgroup label="${esc(c.name)}">${c.parteien.map(p => {
    const k = c.id + ":" + p.id; return `<option value="${k}"${sel === k ? " selected" : ""}>${esc(p.name)}</option>`; }).join("")}</optgroup>`).join("");
  const s = [0, 1, 2].map(i => state.cmp[i] || "");
  return `<section class="band field"><div class="wrap"><h1>Parteien vergleichen</h1><p class="lead">Bis zu drei Parteien nebeneinander – auch über Ländergrenzen hinweg. Voreingestellt sind drei sozialdemokratische Parteien aus drei Ländern.</p></div></section>
  <section class="band"><div class="wrap">
    <div class="cmpsel">${s.map((v, i) => `<label for="cmp${i}">Partei ${i + 1}<select class="inp" id="cmp${i}" data-i="${i}"><option value="">– keine –</option>${opts(v)}</select></label>`).join("")}</div>
    <div id="cmpout"></div>
  </div></section>`;
}
function drawVergleich() {
  const ps = state.cmp.map(k => byKey[k]).filter(Boolean);
  const out = document.getElementById("cmpout");
  if (!ps.length) { out.innerHTML = `<p class="mut">Wähle oben mindestens eine Partei aus.</p>`; return; }
  const who = p => `<span class="who">${esc(p.name)} · ${esc(p.c.name)}</span>`;
  const row = (n, f) => `<h3 class="topic">${n}</h3>${ps.map(p => `<div class="cell">${who(p)}${f(p)}</div>`).join("")}`;
  out.innerHTML = `<div class="cmpgrid" style="--n:${ps.length}">
    ${ps.map(p => `<div class="chead"><a href="${plink(p)}">${esc(p.name)}</a><small>${esc(p.c.name)} · ${esc(p.rolle)}</small></div>`).join("")}
    ${row("Parteifamilie", p => famTag(p.fam))}
    ${row("Links–rechts", p => `<div class="track lr"><i style="left:${p.lr * 10}%;background:${fam(p.fam).c}"></i></div>`)}
    ${TH.map(([k, n]) => row(n, p => esc(p.pos[k] === "—" ? "Keine ausgeprägte Position" : p.pos[k]))).join("")}
  </div>`;
}

function vGrundlagen() {
  const cnt = {};
  L.forEach(c => cnt[c.typ] = (cnt[c.typ] || 0) + 1);
  const max = Math.max(...Object.values(cnt));
  return `<section class="band field"><div class="wrap"><h1>Grundlagen der Politik</h1><p class="lead">Wie Staaten regiert werden, wie Wahlen funktionieren und was hinter politischen Richtungen steckt.</p></div></section>
  <section class="band"><div class="wrap">
    <h3>Regierungssysteme im Atlas</h3>
    <div class="bars">${Object.entries(T).filter(([k]) => cnt[k]).map(([k, t]) => `<div class="bar"><span>${esc(t.n)}</span><div style="width:${cnt[k] / max * 100}%;background:${k === "supra" ? "var(--ink)" : t.c};outline:1px solid var(--line)"></div><b>${cnt[k]}</b></div>`).join("")}</div>
    <div class="grid">${ART.map(a => `<a class="card" href="#thema-${a.id}"><h3>${esc(a.titel)}</h3><p class="mut small" style="margin:0 0 10px">${esc(a.kurz)}</p><span class="small">${a.teile.map(t => esc(t[0])).join(" · ")}</span></a>`).join("")}</div>
  </div></section>`;
}

function vThema(a) {
  const i = ART.indexOf(a), next = ART[(i + 1) % ART.length];
  return `<section class="band field"><div class="wrap"><div class="crumb"><a href="#grundlagen">Grundlagen</a></div><h1>${esc(a.titel)}</h1><p class="lead">${esc(a.kurz)}</p></div></section>
  <section class="band"><div class="wrap art">
    ${a.teile.map(([h, t]) => `<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join("")}
    <p style="margin-top:32px"><a class="btn pri" href="#thema-${next.id}">Weiter: ${esc(next.titel)}</a></p>
  </div></section>`;
}

function vGlossar() {
  return `<section class="band field"><div class="wrap"><h1>Glossar</h1><p class="lead">${GL.length} Begriffe aus Politik und Staatskunde, kurz erklärt.</p></div></section>
  <section class="band"><div class="wrap art">
    <div class="filters"><input class="inp" id="q-g" type="search" placeholder="Begriff suchen" aria-label="Begriff suchen"></div>
    <dl class="gl" id="gl"></dl>
  </div></section>`;
}
function drawGlossar(q = "") {
  q = q.toLowerCase();
  const r = GL.filter(g => !q || (g[0] + " " + g[1]).toLowerCase().includes(q)).sort((a, b) => a[0].localeCompare(b[0], "de"));
  document.getElementById("gl").innerHTML = r.map(([b, e]) => `<dt>${esc(b)}</dt><dd>${esc(e)}</dd>`).join("") || `<dd>Kein Begriff gefunden.</dd>`;
}

function vQuiz() {
  return `<section class="band field"><div class="wrap"><h1>Quiz</h1><p class="lead">${QZ.length} Fragen zu Regierungssystemen, Wahlen und Parteien weltweit.</p></div></section>
  <section class="band"><div class="wrap quiz" id="quiz"></div></section>`;
}
function drawQuiz() {
  const z = state.quiz, box = document.getElementById("quiz");
  if (!box) return;
  if (z.i >= QZ.length) {
    box.innerHTML = `<h2>${z.score} von ${QZ.length} richtig</h2><p>${z.score >= 10 ? "Sehr gut – du kennst dich aus." : z.score >= 6 ? "Solide Grundlage. In den Grundlagen-Texten steckt noch mehr." : "Ein guter Anfang. Die Grundlagen-Texte helfen weiter."}</p>
      <p><button class="btn pri" id="qrestart">Noch einmal</button> <a class="btn" href="#grundlagen">Zu den Grundlagen</a></p>`;
    return;
  }
  const [f, o, ok, ex] = QZ[z.i];
  const done = z.pick !== null;
  box.innerHTML = `<div class="prog" aria-hidden="true"><i style="width:${z.i / QZ.length * 100}%"></i></div>
    <p class="mut small">Frage ${z.i + 1} von ${QZ.length} · ${z.score} richtig</p>
    <h2>${esc(f)}</h2>
    <div class="qopts">${o.map((t, j) => `<button data-a="${j}" ${done ? "disabled" : ""} class="${done && j === ok ? "ok" : done && j === z.pick ? "no" : ""}">${esc(t)}</button>`).join("")}</div>
    ${done ? `<p class="note">${z.pick === ok ? "Richtig. " : "Leider falsch. "}${esc(ex)}</p><button class="btn pri" id="qnext">${z.i + 1 < QZ.length ? "Nächste Frage" : "Ergebnis zeigen"}</button>` : ""}`;
}

function vFamilie(k) {
  const f = F[k], t = FT[k] || {}, ps = ALL.filter(p => p.fam === k).sort((a, b) => a.lr - b.lr);
  return `<section class="band field"><div class="wrap">
    <div class="crumb"><a href="#parteien">Parteien</a> · Parteifamilie</div>
    <h1>${esc(f.n)}</h1>
    <div class="systag"><i class="dot" style="background:${f.c}"></i>${ps.length} Parteien in ${new Set(ps.map(p => p.c.id)).size} Ländern bzw. der EU</div>
    <p class="lead">${esc(t.text || "")}</p>
  </div></section>
  <section class="band"><div class="wrap facts">
    <div>
      <h3>Typische Positionen</h3>
      <dl class="pos" style="margin-bottom:24px">${TH.map(([key, n], i) => t.pos ? `<dt>${n}</dt><dd>${esc(t.pos[i])}</dd>` : "").join("")}</dl>
      <p class="small mut">Verallgemeinerung – einzelne Parteien weichen davon teils deutlich ab.</p>
      <h3 style="margin-top:24px">Wurzeln</h3><p>${esc(t.wurzeln || "—")}</p>
      <h3>International vernetzt</h3><p>${esc(t.netz || "—")}</p>
    </div>
    <div>
      <h3>Parteien dieser Familie</h3>
      <div class="lrrows wide">${ps.map(p => `<a class="lrrow" href="${plink(p)}"><b>${esc(p.name)} <span class="mut" style="font-weight:400">${esc(p.c.name)}</span></b>
        <span class="track"><i style="left:${p.lr * 10}%;background:${f.c}"></i></span></a>`).join("")}
        <div class="axis small"><span></span><div><span>← links</span><span>Mitte</span><span>rechts →</span></div></div></div>
    </div>
  </div></section>
  <section class="band pan"><div class="wrap"><h3>Weitere Parteifamilien</h3><div class="filters">${Object.entries(F).filter(([x]) => x !== k).map(([x, g]) => `<a class="chip" href="#familie-${x}" style="text-decoration:none"><i class="dot" style="background:${g.c}"></i>${esc(g.n)}</a>`).join("")}</div></div></section>`;
}

function vKompass() {
  return `<section class="band field"><div class="wrap"><h1>Politik-Kompass</h1>
    <p class="lead">${KZ.length} Thesen, zwei Achsen: wirtschaftlich (Staat oder Markt) und gesellschaftlich (progressiv oder traditionell). Das Ergebnis zeigt, welchen Parteifamilien deine Antworten typischerweise nahekommen.</p>
    <p class="note">Stark vereinfacht und keine Wahlempfehlung. Verglichen wird mit typischen Positionen ganzer Parteifamilien, nicht mit einzelnen Parteien. Deine Antworten werden nicht gespeichert.</p></div></section>
  <section class="band"><div class="wrap komp">
    <div>${KZ.map(([t], i) => `<div class="these"><p><span class="mut">${i + 1} / ${KZ.length}</span> ${esc(t)}</p><div class="ans" role="group" aria-label="Antwort auf These ${i + 1}">
      ${[[1, "Stimme zu"], [0, "Neutral"], [-1, "Lehne ab"]].map(([v, l]) => `<button data-k="${i}" data-v="${v}" aria-pressed="${state.komp[i] === v}">${l}</button>`).join("")}</div></div>`).join("")}
    </div>
    <aside class="kres" id="kres" aria-live="polite"></aside>
  </div></section>`;
}
function drawKompass() {
  const box = document.getElementById("kres");
  if (!box) return;
  const ks = Object.keys(state.komp), n = ks.length;
  let e = 0, g = 0, ne = 0, ng = 0;
  ks.forEach(i => { const [, ax, d] = KZ[i], v = state.komp[i] * d; if (ax === "e") { e += v; ne++; } else { g += v; ng++; } });
  e = ne ? e / ne : 0; g = ng ? g / ng : 0;
  const X = v => 150 + v * 125, Y = v => 150 - v * 125;
  const fams = Object.entries(FP).map(([k, [fx, fy]]) => `<a href="#familie-${k}"><circle cx="${X(fx)}" cy="${Y(fy)}" r="7" fill="${fam(k).c}"/>
    <text x="${X(fx) + (fx > 0 ? -11 : 11)}" y="${Y(fy) + 4}" text-anchor="${fx > 0 ? "end" : "start"}" font-size="12" fill="currentColor">${esc(fam(k).n.split(" /")[0])}</text></a>`).join("");
  const ready = n >= 5;
  const me = ready ? `<circle cx="${X(e)}" cy="${Y(g)}" r="10" fill="none" stroke="var(--acc)" stroke-width="3"/><circle cx="${X(e)}" cy="${Y(g)}" r="4" fill="var(--acc)"/><text x="${X(e)}" y="${Y(g) - 15}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accink)">Du</text>` : "";
  const sim = Object.entries(FP).map(([k, [fx, fy]]) => [k, Math.round(100 - Math.hypot(fx - e, fy - g) / (2 * Math.SQRT2) * 100)]).sort((a, b) => b[1] - a[1]);
  box.innerHTML = `<h3>Dein Ergebnis</h3>
    <p class="small mut">${n} von ${KZ.length} Thesen beantwortet${ready ? "" : " – ab 5 Antworten erscheint dein Punkt"}.</p>
    <div class="kplot"><svg viewBox="0 0 300 300" role="img" aria-label="Zweidimensionale Karte der Parteifamilien${ready ? " mit deiner Position" : ""}">
      <rect x="25" y="25" width="250" height="250" fill="var(--pan)"/>
      <line x1="25" y1="150" x2="275" y2="150" stroke="var(--line)" stroke-width="1.5"/><line x1="150" y1="25" x2="150" y2="275" stroke="var(--line)" stroke-width="1.5"/>
      <text x="150" y="16" text-anchor="middle" font-size="11" fill="var(--mut)">traditionell / autoritär</text>
      <text x="150" y="294" text-anchor="middle" font-size="11" fill="var(--mut)">progressiv / liberal</text>
      <text x="29" y="144" font-size="11" fill="var(--mut)">Staat</text><text x="271" y="144" text-anchor="end" font-size="11" fill="var(--mut)">Markt</text>
      ${fams}${me}</svg></div>
    ${ready ? `<h3 style="margin-top:18px;font-size:18px">Nähe zu Parteifamilien</h3><div class="bars">${sim.map(([k, v]) => `<a class="bar" href="#familie-${k}" style="text-decoration:none"><span>${esc(fam(k).n)}</span><div style="width:${Math.max(v, 2)}%;background:${fam(k).c}"></div><b>${v} %</b></a>`).join("")}</div>` : ""}
    ${n ? `<button class="btn" id="kreset">Antworten löschen</button>` : ""}`;
}

function vAktuell() {
  const d = diffs();
  return `<section class="band field"><div class="wrap"><h1>Aktualität der Daten</h1>
    <p class="lead">Der Atlas kombiniert drei Ebenen: redaktionelle Basisdaten, einen automatischen Abgleich mit Wikidata und eigene Korrekturen.</p></div></section>
  <section class="band"><div class="wrap">
    <div class="figs" style="margin-top:0"><div><b style="color:var(--ink)">${esc(window.STAND)}</b><span class="mut">Basisdaten (Programme, Einordnung)</span></div>
      <div><b style="color:var(--ink)">${LIVE ? esc(fmtDay(LIVE.stand)) : "–"}</b><span class="mut">Letzter Wikidata-Abgleich</span></div>
      <div><b style="color:var(--accink)">${d.length}</b><span class="mut">Abweichungen zu prüfen</span></div>
      <div><b style="color:var(--ink)">${korrCount()}</b><span class="mut">Eigene Korrekturen aktiv</span></div></div>
    <h3>So bleibt der Atlas aktuell</h3>
    <div class="bars" style="gap:12px">
      <p style="margin:0"><b>Basisdaten</b> – Programme, Einordnungen und Länderprofile in <code>data-laender.js</code> und <code>data-extra.js</code>.</p>
      <p style="margin:0"><b>Wikidata-Abgleich</b> – das Skript <code>tools/update-wikidata.mjs</code> holt Staats- und Regierungschefs, Parteivorsitze, Websites und Wikipedia-Artikel. Auf GitHub läuft es wöchentlich automatisch und speichert <code>data-live.json</code>.</p>
      <p style="margin:0"><b>Korrekturen</b> – in <code>data-korrekturen.json</code> lassen sich einzelne Angaben überschreiben, etwa nach einer Wahl. Sie haben Vorrang vor den Basisdaten.</p>
    </div>
    <h3 style="margin-top:28px">Abweichungen zwischen Atlas und Wikidata</h3>
    ${!LIVE ? `<p class="mut">Noch kein Wikidata-Abgleich geladen.</p>` : d.length ? `<p class="mut small">Wikidata wird von Freiwilligen gepflegt und kann selbst veraltet sein. Prüfe jede Abweichung und trage bestätigte Änderungen in <code>data-korrekturen.json</code> ein.</p>
    <div class="scroll"><table class="stack"><thead><tr><th>Wo</th><th>Feld</th><th>Im Atlas</th><th>Laut Wikidata</th></tr></thead><tbody>
      ${d.map(x => `<tr><td><a href="${x.href}">${esc(x.wo)}</a></td><td>${esc(x.feld)}</td><td>${esc(x.atlas)}</td><td>${wdUrl(x.q) ? ext(wdUrl(x.q), esc(x.wd)) : esc(x.wd)}</td></tr>`).join("")}
    </tbody></table></div>` : `<p>Keine Abweichungen – alle geprüften Angaben stimmen mit Wikidata überein.</p>`}
  </div></section>`;
}

/* ───────── Router ───────── */
const navLinks = [...document.querySelectorAll("nav a")];
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || "start";
  let m, html, after = () => {}, sect = h, title = "Politik-Atlas", focus = null;
  if (h === "laender") { state.q = ""; html = vLaender(); after = () => {
      drawLaender();
      document.getElementById("q-l").addEventListener("input", e => { state.q = e.target.value; drawLaender(); });
      document.getElementById("reg-l").addEventListener("change", e => { state.regF = e.target.value; drawLaender(); });
    }; title = "Länder – Politik-Atlas"; }
  else if ((m = h.match(/^land-([a-z]+)$/)) && byId[m[1]]) { const c = byId[m[1]]; html = vLand(c); sect = "laender"; title = c.name + " – Politik-Atlas"; }
  else if ((m = h.match(/^partei-([a-z]+)-(.+)$/)) && byKey[m[1] + ":" + m[2]]) { const c = byId[m[1]]; html = vLand(c); sect = c.typ === "supra" ? "laender" : "parteien"; focus = "p-" + m[1] + "-" + m[2]; title = byKey[m[1] + ":" + m[2]].name + " – Politik-Atlas"; }
  else if (h === "parteien") { state.q = ""; html = vParteien(); after = () => {
      drawParteien();
      document.getElementById("q-p").addEventListener("input", e => { state.q = e.target.value; drawParteien(); });
      view.querySelectorAll("[data-fam]").forEach(b => b.addEventListener("click", () => {
        state.famF = b.dataset.fam || null;
        view.querySelectorAll("[data-fam]").forEach(x => x.setAttribute("aria-pressed", String((x.dataset.fam || null) === state.famF)));
        drawParteien();
      }));
    }; title = "Parteien – Politik-Atlas"; }
  else if (h === "vergleich") { html = vVergleich(); after = () => {
      drawVergleich();
      view.querySelectorAll("select[data-i]").forEach(s => s.addEventListener("change", () => {
        state.cmp = [0, 1, 2].map(i => document.getElementById("cmp" + i).value).filter(Boolean);
        store.set("cmp", state.cmp); drawVergleich();
      }));
    }; title = "Vergleich – Politik-Atlas"; }
  else if (h === "grundlagen") { html = vGrundlagen(); title = "Grundlagen – Politik-Atlas"; }
  else if ((m = h.match(/^thema-(.+)$/)) && ART.find(a => a.id === m[1])) { const a = ART.find(a => a.id === m[1]); html = vThema(a); sect = "grundlagen"; title = a.titel + " – Politik-Atlas"; }
  else if (h === "glossar") { html = vGlossar(); after = () => { drawGlossar(); document.getElementById("q-g").addEventListener("input", e => drawGlossar(e.target.value)); }; title = "Glossar – Politik-Atlas"; }
  else if (h === "aktualitaet") { html = vAktuell(); sect = ""; title = "Aktualität – Politik-Atlas"; }
  else if (h === "kompass") { html = vKompass(); after = drawKompass; title = "Politik-Kompass – Politik-Atlas"; }
  else if ((m = h.match(/^familie-([a-z]+)$/)) && F[m[1]]) { html = vFamilie(m[1]); sect = "parteien"; title = F[m[1]].n + " – Politik-Atlas"; }
  else if (h === "quiz") { html = vQuiz(); after = drawQuiz; title = "Quiz – Politik-Atlas"; }
  else { html = vStart(); sect = "start"; after = () => bindSearch(document.getElementById("q-start"), document.getElementById("r-start")); }

  view.innerHTML = html;
  document.title = title;
  navLinks.forEach(a => a.getAttribute("href") === "#" + sect ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  after();
  const el = focus && document.getElementById(focus);
  if (el) { el.classList.add("hl"); el.scrollIntoView({ block: "start" }); } else window.scrollTo(0, 0);
}

/* Klicks innerhalb der Ansichten */
view.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.cmp) {
    const k = b.dataset.cmp, i = state.cmp.indexOf(k);
    if (i >= 0) state.cmp.splice(i, 1); else { state.cmp.push(k); if (state.cmp.length > 3) state.cmp.shift(); }
    store.set("cmp", state.cmp);
    view.querySelectorAll("[data-cmp]").forEach(x => { const on = state.cmp.includes(x.dataset.cmp); x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); x.textContent = on ? "Im Vergleich" : "Zum Vergleich"; });
    const link = view.querySelector('a[href="#vergleich"]'); if (link) link.textContent = `Zum Vergleich (${state.cmp.length})`;
  } else if (b.dataset.a !== undefined && state.quiz.pick === null) {
    state.quiz.pick = +b.dataset.a; if (state.quiz.pick === QZ[state.quiz.i][2]) state.quiz.score++; drawQuiz();
    document.getElementById("qnext")?.focus();
  } else if (b.id === "qnext") { state.quiz.i++; state.quiz.pick = null; drawQuiz(); view.querySelector(".qopts button")?.focus(); }
  else if (b.dataset.k !== undefined) {
    const k = +b.dataset.k, v = +b.dataset.v;
    if (state.komp[k] === v) delete state.komp[k]; else state.komp[k] = v;
    b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(state.komp[k] === +x.dataset.v)));
    drawKompass();
  } else if (b.id === "kreset") { state.komp = {}; view.querySelectorAll("[data-k]").forEach(x => x.setAttribute("aria-pressed", "false")); drawKompass(); }
  else if (b.id === "qrestart") { state.quiz = { i: 0, score: 0, pick: null }; drawQuiz(); }
});

/* Markdown-Export: vollständige Parteienliste */
addEventListener("claude:export", e => {
  if (!document.getElementById("plist")) return;
  e.detail.setRows("#plist", filteredParties().map(p => ({ Partei: p.name, Land: p.c.name, Familie: fam(p.fam).n, Rolle: p.rolle, Link: plink(p) })));
});

document.getElementById("stand").textContent = window.STAND;
addEventListener("hashchange", route);
const getJSON = f => fetch(f, { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null);
const loaded = Promise.race([Promise.all([getJSON("data-live.json"), getJSON("data-korrekturen.json")]), new Promise(r => setTimeout(() => r([null, null]), 4000))])
  .then(([live, korr]) => {
    if (live?.laender) LIVE = live;
    if (korr) { KORR = korr; applyKorr(korr); }
    const st = document.getElementById("stand");
    st.textContent = window.STAND + (LIVE ? " · Wikidata-Abgleich " + fmtDay(LIVE.stand) : "") + (korrCount() ? " · " + korrCount() + " Korrekturen" : "");
  });
const start = d => { if (d?.cmp) state.cmp = d.cmp; if (d?.quiz) state.quiz = d.quiz; if (d?.komp) state.komp = d.komp; loaded.then(route); };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
