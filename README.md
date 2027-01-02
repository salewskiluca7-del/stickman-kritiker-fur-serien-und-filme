# stickman-kritiker-fur-serien-und-filme

Quellcode für animierte 9:16-Kurzvideos mit Strichmännchen: Film- und Serienkritiken, Geschichten, Fakten und Werbeclips. Alles ist programmiert (Three.js-Welten, Canvas-Figuren, eigener Ton), ohne KI-Videogeneratoren.

## Aufbau

- `video/<projekt>/` – ein Ordner pro Video. Die Kritiker-Serie: `kritiker` (Figur), `cube` (9/10), `doomsday` (6/10), `longwalk` (Buch und Film, 7/10), `dunepart3` (8/10), `from9` (9/10), `severance` (7/10), `potter` (noch ohne Wertung). Doom-Geschichten: `doom6` („Unthinkable“), `doom7` (Mädchen mit Eichhörnchen), zuletzt `doomiron` (Doom wird Iron Man), `doomcamelot` (mit Iron Man im Mittelalter) und `doombast` (die Panthergöttin). Harry-Potter-Geschichten: `neville` (zweiter Auserwählter), `neville2` (Kaugummipapiere). Weitere Geschichten: `hercules` (die Strafe der Hera), `loki` (der kaputte Thron), `wanda` (drei Worte), `sisyphus` (der Mann, der den Tod zweimal austrickst). Neueste Werbung: `ahead`. Zweiter Stil (echte 3D-Vinylfiguren, mit Blender gerechnet): `marspizza` (die Pizza auf dem falschen Planeten), `doomschlaf` (Doom ist so müde, dass er ein Universum löscht), `ironliebe` (Iron Mans Rüstung ist so verliebt, dass sie ihn entführt).
- `stimme/` – Skripte für die frühere deutsche Erzählstimme, ohne Aufnahmen.
- `stimme/en/` – aktuelle englische Stimme (Kokoro). Spricht jeden Satz einzeln in 5 Varianten, hört sie mit Whisper ab, nimmt die beste und setzt feste Pausen. Eigene Pausen je Satz stehen in `pausen.json`, Aussprachen in `sprech.json`.

Die neueren Projekte enthalten:

| Datei | Inhalt |
|---|---|
| `skript.txt` | Sprechertext mit Marken `{n}` |
| `leute.js`, `stick.js` | Figuren |
| `sets.js` | Kulissen |
| `szenen.js` | Kamera, Handlung, Effekte |
| `bauSfx.py` | Musik und Geräusche |
| `zeit.json`, `woerter.json` | Zeitpunkte der Wörter |

Sie bauen auf Dateien aus `../doom4` auf, deshalb die Ordner nicht einzeln verschieben.

## Einrichten

Nötig sind Node mit Playwright/Chromium, ffmpeg und Python. `./einrichten.sh` installiert three.js. Für den Ton erwarten die Skripte Python-Umgebungen unter `/home/user/kok-env` (Kokoro), `/home/user/tts-env` (numpy, soundfile) und `/home/user/asr-env` (faster-whisper). Einige Skripte enthalten feste Pfade auf `/home/user/stickman-kritiker-fur-serien-und-filme`.

## Ein Video bauen

    cd video/ahead
    ../../stimme/en/sprich.sh 1.22            # Stimme Satz für Satz, geprüft, mit Wortzeiten
    python3 zus.py && python3 bau.py           # Welt und Szenen zusammensetzen
    python3 bauSfx.py && /home/user/tts-env/bin/python sfx.py stimme_final.wav mix.wav
    ./film.sh 64.11 ahead_werbung.mp4          # Dauer in Sekunden, Ausgabedatei

## Blender-Stil (`video/marspizza`)

Braucht Python 3.13 mit `bpy==5.2.6`, `pillow`, `fonttools`, `brotli` (etwa 1 GB) und die freien Schriften Fredoka und Luckiest Guy als `fredoka.ttf` und `lucky.ttf` in `/dev/shm/fonts` (npm: `@fontsource/fredoka`, `@fontsource/luckiest-guy`, von woff2 nach ttf umgewandelt).

- `kit.py` Formen, Material, Figur mit Gelenken; `leute.py` Besetzung; `welt.py` Kulissen und Licht; `szenen.py` alle Einstellungen
- `./v.sh "0 5 12" ".2,.8" 33 va 6` Vorschau, `python rend.py film alle 1` (viermal parallel starten) rechnet die Bilder, `./fertig.sh ausgabe.mp4` setzt Untertitel (`ueber.py`) und Ton zusammen
- Rechenzeit: ungefähr 2 Stunden pro Minute Video auf 4 Kernen

## Nicht enthalten

Fertige Videos, Tonspuren, Einzelbilder, installierte Pakete, Stimmaufnahmen und fremde Downloads (3D-Modelle und Original-Panoramen für `flug`).

Bildquellen für `flug` stehen in `video/flugzeug_quellen.txt`. Produktbilder und Marken in den Werbeprojekten gehören den jeweiligen Herstellern.
