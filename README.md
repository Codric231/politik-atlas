# Politik-Atlas

Interaktive Web-App über die politische Welt: Regierungssysteme, Parteien und ihre Programme in 26 Ländern und der EU – mit Weltkarte, Parteienvergleich, Politik-Kompass, Grundlagen-Texten, Glossar und Quiz. Läuft komplett im Browser, ohne Server und ohne Build-Schritt, und lässt sich als App auf den Homebildschirm legen.

**Live:** `https://<dein-github-name>.github.io/politik-atlas/`

## Auf den Homebildschirm legen

- **iPhone/iPad (Safari):** Seite öffnen → Teilen-Symbol → „Zum Home-Bildschirm“.
- **Android (Chrome):** Seite öffnen → Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
- **Desktop (Chrome/Edge):** Installieren-Symbol rechts in der Adressleiste.

Die App öffnet sich dann im Vollbild mit eigenem Icon und funktioniert nach dem ersten Besuch auch offline.

## Wie die Daten aktuell bleiben

| Ebene | Datei | Wer pflegt sie |
|---|---|---|
| Basisdaten (Programme, Einordnung, Länderprofile) | `data-laender.js`, `data-extra.js`, `data-wissen.js` | redaktionell, per Hand |
| Wikidata-Abgleich (Staats- und Regierungschefs, Parteivorsitze, Websites, Wikipedia-Artikel) | `data-live.json` | automatisch, jeden Montag per GitHub Action |
| Korrekturen (überschreiben die Basisdaten) | `data-korrekturen.json` | per Hand, direkt auf GitHub |

Die App vergleicht Basisdaten und Wikidata und markiert Abweichungen im Länderprofil. Die Seite **Aktualität** (Link unten auf jeder Seite) listet alle Abweichungen auf einen Blick.

### Eine Angabe korrigieren

1. Auf GitHub `data-korrekturen.json` öffnen → Stift-Symbol (Bearbeiten).
2. Eintrag ergänzen, zum Beispiel:
   ```json
   "laender": {
     "us": { "naechsteWahl": "Präsidentschaftswahl November 2028" }
   },
   "parteien": {
     "de:cdu": { "vorsitz": "Friedrich Merz (CDU), Markus Söder (CSU)" }
   }
   ```
   Länder-Kürzel: `de`, `fr`, `gb`, `it`, `es`, `pl`, `eu`, `us`, `ca`, `mx`, `br`, `ar`, `in`, `cn`, `jp`, `kr`, `id`, `ru`, `tr`, `za`, `au`, `nl`, `se`, `hu`, `ng`, `il`, `ir`. Partei-Schlüssel stehen in der Adresse einer Partei, z. B. `#partei-de-cdu` → `de:cdu`.
   Felder für Länder: `staat`, `regierung`, `koalition`, `parlament`, `letzteWahl`, `naechsteWahl`, `intro`. Für Parteien: `vorsitz`, `rolle`, `kurz`.
3. „Commit changes“ – nach etwa einer Minute ist die Änderung online.

### Wikidata-Abgleich manuell starten

GitHub → Reiter **Actions** → „Veröffentlichen und Daten aktualisieren“ → **Run workflow**. Lokal: `node tools/update-wikidata.mjs`.

Falsch zugeordnete Parteien lassen sich in `tools/partei-qids.json` korrigieren (Partei-Schlüssel → Wikidata-ID).

## Lokal ansehen

```bash
python3 -m http.server 8000
```

Dann `http://localhost:8000` öffnen. (Direkt per Doppelklick geöffnet funktioniert die App auch, lädt dann aber keine JSON-Daten.)

## Aufbau

- `index.html` – Seitengerüst und Design
- `app.js` – Ansichten und Logik (Hash-Routing, kein Framework)
- `data-*.js`, `data-*.json` – Inhalte
- `map.js` – Weltkarte (Natural Earth, gemeinfrei)
- `manifest.webmanifest`, `sw.js`, `icons/` – Installierbarkeit und Offline-Modus
- `tools/update-wikidata.mjs` – Abgleich mit Wikidata
- `.github/workflows/pages.yml` – Veröffentlichung und wöchentlicher Abgleich

Nach Änderungen an `app.js` oder `index.html` in `sw.js` die Zeile `VERSION` hochzählen (z. B. `pa-v4`), damit installierte Apps die neue Version laden.

## Hinweise

Die Parteiprogramme sind neutral formulierte Kurzfassungen und ersetzen nicht die Originalprogramme. Die Links-Rechts-Einordnung ist eine Annäherung nach gängiger politikwissenschaftlicher Klassifikation. Keine Wahlempfehlung. Daten aus Wikidata stehen unter CC0.
