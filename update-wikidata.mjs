#!/usr/bin/env node
/* Politik-Atlas – Abgleich mit Wikidata
 *
 * Holt für jedes Land die amtierenden Staats- und Regierungschefs (P35/P6, mit Amt, Partei
 * und Amtsbeginn) und für jede Partei Vorsitz (P488), offizielle Website (P856) und den
 * deutschen Wikipedia-Artikel. Ergebnis: ../data-live.json, das die App beim Laden einliest
 * und mit den Basisdaten vergleicht.
 *
 * Aufruf:  node tools/update-wikidata.mjs
 * (hinter einem HTTP-Proxy mit Node ≥ 22.21:  NODE_USE_ENV_PROXY=1 node tools/update-wikidata.mjs)
 */
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const API = "https://www.wikidata.org/w/api.php";
const UA = "PolitikAtlas/1.0 (educational, non-commercial; https://claude.ai)";
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Basisdaten der App laden */
const ctx = { window: {} };
for (const f of ["data-laender.js", "data-wissen.js", "data-extra.js"]) vm.runInNewContext(fs.readFileSync(path.join(DIR, f), "utf8"), ctx);
const LAENDER = ctx.window.LAENDER;

/* Wikidata-Items der Länder */
const LAND_QID = { de: "Q183", fr: "Q142", gb: "Q145", it: "Q38", es: "Q29", pl: "Q36", us: "Q30", ca: "Q16", mx: "Q96", br: "Q155", ar: "Q414",
  in: "Q668", cn: "Q148", jp: "Q17", kr: "Q884", id: "Q252", ru: "Q159", tr: "Q43", za: "Q258", au: "Q408", nl: "Q55", se: "Q34", hu: "Q28",
  ng: "Q1033", il: "Q801", ir: "Q794" };
/* Amtsbezeichnungen, die Wikidata für manche Länder falsch zuordnet */
const AMT_FIX = { "ir:staat": "Revolutionsführer" };
/* Parteien, die bewusst nicht automatisch zugeordnet werden (Lager, Blockparteien, EU-Fraktionen) */
const SKIP = new Set(["cn:blockparteien", "ir:prinzipalisten", "ir:reformer"]);
/* Feste Zuordnungen (Partei → Wikidata-Item). Gefundene Zuordnungen werden in tools/partei-qids.json
   gespeichert; dort lassen sich falsche Treffer korrigieren. Spätere Läufe suchen nur noch Neues. */
const QFILE = path.join(DIR, "tools", "partei-qids.json");
const PARTEI_QID = fs.existsSync(QFILE) ? JSON.parse(fs.readFileSync(QFILE, "utf8")) : {};

async function api(params, tries = 5) {
  const url = API + "?" + new URLSearchParams({ format: "json", formatversion: "2", ...params });
  for (let i = 0; i < tries; i++) {
    const r = await fetch(url, { headers: { "User-Agent": UA } });
    if (r.ok) {
      const j = await r.json();
      if (!j.error) return j;
      if (!/ratelimit|maxlag|toomany/i.test(j.error.code || "")) throw new Error("Wikidata: " + j.error.info);
      await sleep(8000 * (i + 1)); continue;
    }
    if (r.status === 429 || r.status >= 500) { await sleep(5000 * (i + 1)); continue; }
    throw new Error(`HTTP ${r.status} für ${url}`);
  }
  throw new Error("Wikidata antwortet nicht (Rate-Limit). Später erneut versuchen.");
}
async function entities(ids, props = "claims|labels|sitelinks") {
  const out = {};
  ids = [...new Set(ids)].filter(x => /^Q\d+$/.test(x || ""));
  for (let i = 0; i < ids.length; i += 45) {
    const j = await api({ action: "wbgetentities", ids: ids.slice(i, i + 45).join("|"), props, languages: "de|en|mul|fr|es|it|pt", sitefilter: "dewiki|enwiki" });
    Object.assign(out, j.entities);
    await sleep(400);
  }
  return out;
}
const label = e => { const l = e?.labels || {}; return (l.de || l.en || l.mul || Object.values(l)[0] || {}).value || null; };
const idOf = s => s?.mainsnak?.datavalue?.value?.id;
const timeOf = s => (s?.datavalue?.value?.time || "").replace(/^\+/, "").slice(0, 10).replace(/-00/g, "-01");
/* aktuelle Aussagen: ohne Enddatum, bevorzugter Rang zuerst, dann jüngster Beginn */
function current(claims = []) {
  const live = claims.filter(c => c.rank !== "deprecated" && !c.qualifiers?.P582);
  const pref = live.filter(c => c.rank === "preferred");
  return (pref.length ? pref : live).sort((a, b) => timeOf(b.qualifiers?.P580?.[0]).localeCompare(timeOf(a.qualifiers?.P580?.[0])));
}

const OUT = path.join(DIR, "data-live.json");
const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const out = { stand: new Date().toISOString().slice(0, 10), quelle: "Wikidata (CC0)", laender: {}, parteien: {} };
const save = () => {
  /* Parteien, die diesmal nicht abgefragt werden konnten, behalten ihren letzten Stand */
  out.parteien = { ...(prev.parteien || {}), ...out.parteien };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
};

/* 1. Staats- und Regierungschefs */
const lands = await entities(Object.values(LAND_QID), "claims");
const persons = new Set(), offices = new Set();
for (const q of Object.values(LAND_QID)) {
  const c = lands[q].claims;
  [c.P35, c.P6].forEach(cl => current(cl).slice(0, 1).forEach(s => persons.add(idOf(s))));
  [c.P1906, c.P1313].forEach(cl => current(cl).slice(0, 1).forEach(s => offices.add(idOf(s))));
}
const ppl = await entities([...persons, ...offices].filter(Boolean), "claims|labels");
const partyIds = new Set();
Object.values(ppl).forEach(e => current(e.claims?.P102).slice(0, 1).forEach(s => partyIds.add(idOf(s))));
const pparties = partyIds.size ? await entities([...partyIds], "labels|claims") : {};
const shortName = e => { const s = current(e?.claims?.P1813).find(x => ["de", "en"].includes(x.mainsnak?.datavalue?.value?.language)); return s?.mainsnak?.datavalue?.value?.text || label(e); };

for (const [cid, q] of Object.entries(LAND_QID)) {
  const c = lands[q].claims, rec = { qid: q };
  for (const [key, prop, office] of [["staat", "P35", "P1906"], ["regierung", "P6", "P1313"]]) {
    const st = current(c[prop])[0];
    if (!st) continue;
    const pid = idOf(st), pe = ppl[pid];
    const party = current(pe?.claims?.P102)[0];
    rec[key] = { name: label(pe), qid: pid, seit: timeOf(st.qualifiers?.P580?.[0]) || null,
      amt: label(ppl[idOf(current(c[office])[0])]), partei: party ? shortName(pparties[idOf(party)]) : null };
  }
  /* Ämter, die Wikidata uneinheitlich verknüpft */
  if (AMT_FIX[cid + ":staat"] && rec.staat) rec.staat.amt = AMT_FIX[cid + ":staat"];
  /* gleiche Amtsbezeichnung bei verschiedenen Personen: Wikidata-Zuordnung unklar, Amt weglassen */
  if (rec.staat && rec.regierung && rec.regierung.amt === rec.staat.amt && rec.regierung.qid !== rec.staat.qid) rec.regierung.amt = null;
  out.laender[cid] = rec;
}

save();
console.log(`Länder abgeglichen: ${Object.keys(out.laender).length}`);

if (process.argv.includes("--nur-laender")) { save(); console.log("Nur Länder abgeglichen."); process.exit(0); }

/* 2. Parteien: Suche nach Namen, Prüfung über Land (P17) bzw. Instanz „politische Partei“ */
try {
for (const land of LAENDER) {
  const lq = LAND_QID[land.id];
  for (const p of land.parteien) {
    const key = land.id + ":" + p.id;
    if (SKIP.has(key) || land.id === "eu") continue;
    let qid = PARTEI_QID[key];
    if (!qid) {
      const hits = [];
      for (const [term, lang] of [[p.voll, "de"], [p.name, "de"], [p.voll, "en"]]) {
        const j = await api({ action: "wbsearchentities", search: term, language: lang, uselang: lang, type: "item", limit: "7" });
        (j.search || []).forEach(h => hits.includes(h.id) || hits.push(h.id));
        await sleep(300);
        if (hits.length >= 7) break;
      }
      const cand = await entities(hits, "claims");
      qid = hits.find(h => {
        const cl = cand[h]?.claims || {};
        const isParty = (cl.P31 || []).some(s => idOf(s) === "Q7278") || !!(cl.P1142 || cl.P1387 || cl.P488);
        const inLand = (cl.P17 || []).some(s => idOf(s) === lq);
        return isParty && inLand;
      });
    }
    if (!qid) { console.warn("Keine eindeutige Zuordnung:", key, p.voll); continue; }
    out.parteien[key] = { qid };
    if (!PARTEI_QID[key]) { PARTEI_QID[key] = qid; fs.writeFileSync(QFILE, JSON.stringify(PARTEI_QID, null, 1) + "\n"); }
  }
}
const pe = await entities(Object.values(out.parteien).map(x => x.qid));
const chairs = new Set();
Object.values(pe).forEach(e => current(e.claims?.P488).forEach(s => chairs.add(idOf(s))));
const chairE = chairs.size ? await entities([...chairs], "labels") : {};
for (const [key, x] of Object.entries(out.parteien)) {
  const e = pe[x.qid];
  const web = current(e?.claims?.P856)[0]?.mainsnak?.datavalue?.value;
  x.vorsitz = current(e?.claims?.P488).map(s => label(chairE[idOf(s)])).filter(Boolean);
  if (web && /^https:\/\//.test(web)) x.web = web;
  x.wiki = e?.sitelinks?.dewiki?.title || null;
  x.label = label(e);
}
} catch (err) {
  console.warn("Parteien-Abgleich unvollständig:", err.message);
  for (const k of Object.keys(out.parteien)) if (!out.parteien[k].label) delete out.parteien[k];
}

save();
console.log(`data-live.json geschrieben: ${Object.keys(out.laender).length} Länder, ${Object.keys(out.parteien).length} Parteien, Stand ${out.stand}`);
