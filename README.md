# Lernhilfe

Eltern laden Schulstoff hoch (PDF, Word, Text). Die Lernhilfe ordnet ihn nach Seitenzahlen, teilt ihn in kleine Lerneinheiten und macht daraus ein **vorgelesenes Hörbuch** und ein **Quiz** mit Sternen, Punkten und Zielen. Für Volksschule bis Mittelschule.

- **Gratis**, kein Konto, kein Server: alle Daten bleiben auf dem eigenen Gerät.
- **Web-App:** im Browser öffnen, fertig. Die natürliche Stimme wird einmalig (ca. 60 MB) geladen.
- **Windows-App:** Installationsdatei unter [Releases](../../releases/latest). Natürliche Stimme ist eingebaut und funktioniert offline.

> Windows warnt beim ersten Start eventuell mit „Der Computer wurde durch Windows geschützt“, weil die App nicht kostenpflichtig signiert ist. Auf **Weitere Informationen › Trotzdem ausführen** klicken.

## Aufbau

| Ordner | Inhalt |
| --- | --- |
| `web/app.html` | Die ganze App (HTML, CSS, JavaScript) |
| `web/build.mjs` | Baut `dist/index.html` (eine Datei, offline lauffähig) und `dist/piper.js` (Stimme fürs Web) |
| `src-tauri/` | Windows-App (Tauri) mit Piper-Sprachausgabe |
| `.github/workflows/pages.yml` | Veröffentlicht die Web-App bei jedem Push auf GitHub Pages |
| `.github/workflows/release.yml` | Baut die Windows-Installationsdatei (bei Tag `v*` oder per Knopf) |

## Neue Version der Windows-App

Ab Version 0.2.0 prüft die App beim Start, ob es ein Update gibt, und fragt „Jetzt installieren?“. Updates sind mit einem Schlüssel signiert (Repo-Secret `TAURI_SIGNING_PRIVATE_KEY`).

1. Versionsnummer in `package.json`, `src-tauri/Cargo.toml` und `src-tauri/tauri.conf.json` erhöhen.
2. Auf GitHub: **Actions › Windows-App bauen › Run workflow**. Nach ca. 15 Minuten liegt die `.exe` unter **Releases**.

## Lizenzen

Sprachausgabe: [Piper](https://github.com/rhasspy/piper) (MIT), Stimme „Thorsten“ (CC0). PDF: pdf.js (Apache 2.0). Word: mammoth (BSD).
