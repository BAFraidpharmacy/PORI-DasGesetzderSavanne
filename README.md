# PORI – Das Gesetz der Savanne

Ein Strategiespiel für den Browser. Zwölf afrikanische Wildtiere kämpfen um die Mehrheit in sieben Gebieten der Savanne. Der Einstieg gelingt mit drei Tieren, danach kommt mit fast jedem Level ein neues dazu.

<p>
<img src="docs/start.png" width="260" alt="Startbildschirm mit Kampagne und freiem Spiel">
<img src="docs/spiel.png" width="260" alt="Laufende Partie auf der Karte mit sieben Gebieten">
</p>

## Spielen

Du brauchst nur einen Browser auf Handy, Tablet oder Computer.

- **Kampagne:** zehn Level, als Entdecker (leicht) oder Stratege (wird immer schwerer)
- **Freies Spiel:** alle Tiere und beide Karten, gegen den Computer oder zu zweit an einem Gerät

Auf dem iPhone oder iPad legst du das Spiel in Safari über „Teilen“ und „Zum Home-Bildschirm“ als App ab, auf Android in Chrome über das Menü und „Zum Startbildschirm hinzufügen“. Nach dem ersten Öffnen läuft es auch ohne Internet.

## Regeln in Kürze

1. Eine Partie dauert drei Tage. Jeden Tag setzt jeder fünf Tiere, immer abwechselnd eines.
2. Bei Sonnenuntergang wird jedes Gebiet gewertet. Wer dort stärker ist, bekommt die Punkte des Gebiets. Bei Gleichstand bekommt sie niemand.
3. Alle Tiere bleiben stehen. Wer nach drei Tagen mehr Punkte hat, gewinnt.
4. Wer nach Punkten führt, beginnt den nächsten Tag.

In den ersten vier Leveln sieht jeder die Tiere des anderen. Ab Level 5 wählt jeder morgens heimlich fünf Tiere aus einem Vorrat von 18.

„Verjagen“ heißt: Ein gegnerisches Tier muss in ein Nachbargebiet umziehen. Kein Tier stirbt.

### Die zwölf Tiere

| Gruppe | Tier | Stärke | Besonderheit |
|---|---|---|---|
| Schwergewicht | Elefant | 2 | Gewinnt bei Gleichstand, wenn der Gegner dort keinen Elefanten hat |
| Schwergewicht | Nashorn | 2 | Der Gegner darf in seinem nächsten Zug nicht in dieses Gebiet setzen |
| Schwergewicht | Nilpferd | 3 am Wasser, sonst 0 | keine weitere |
| Herdentier | Zebra | das erste 1, jedes weitere 4 | Es zählen eigene Zebras im selben Gebiet |
| Herdentier | Büffel | 2 | Ab dem dritten eigenen Büffel im Gebiet verjagt jeder neu gesetzte dort ein Schwergewicht |
| Herdentier | Gnu | 2 | Jeden Morgen nach einer Wertung darf eines deiner Gnus ein Gebiet weiterziehen |
| Jäger | Löwe | 1 | Verjagt beim Setzen ein gegnerisches Tier, aber kein Schwergewicht |
| Jäger | Gepard | 1 | Darf einmal pro Partie kurz vor einer Wertung ein Gebiet weiterlaufen |
| Jäger | Krokodil | 2 | Nur am Wasser. Verjagt einmal das nächste gegnerische Tier, das dorthin gesetzt wird, aber kein Schwergewicht |
| Schlaue | Erdmännchen | 1 | Solange es da ist, kann dort keines deiner Tiere verjagt werden |
| Schlaue | Hyäne | 1, mit einem Löwen im Gebiet 3 | Es zählt auch ein gegnerischer Löwe |
| Schlaue | Geier | 1 | Verlierst du das Gebiet, bekommst du die Hälfte der Punkte, aufgerundet. Mehrere Geier zählen wie einer |

## Mit GitHub Pages online stellen

1. Im Repository **Settings** und dann **Pages** öffnen.
2. Bei **Source** „Deploy from a branch“ wählen, darunter **main** und **/ (root)**, dann speichern.
3. Nach kurzer Zeit zeigt dieselbe Seite die Adresse des Spiels an.

## Für die Entwicklung

Es gibt keinen Build-Schritt und keine Abhängigkeiten. Zum Ausprobieren genügt ein einfacher Webserver:

```sh
python3 -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

| Datei | Inhalt |
|---|---|
| `index.html` | Spielregeln und Computergegner (`<script id="engine">`), Level und Bedienung |
| `art.js` | Landschaft, Licht und Bewegung |
| `fig.js` | Tierfiguren als SVG |
| `sw.js`, `manifest.webmanifest`, `icons/` | Installation als App und Spielen ohne Internet |
| `fonts/` | Schriften Grandstander und Nunito (SIL Open Font License) |

Stärken, Kartenwerte und Vorräte stehen ganz oben im Engine-Skript, die Kampagne in `LEVELS`. Kommt eine neue Datei dazu, gehört sie auch in die Liste `FILES` in `sw.js`.

Spielstände liegen nur im Browser des jeweiligen Geräts. Das Spiel sendet keine Daten.

## Stand

Prototyp. Alle zwölf Tiere und zehn Level sind spielbar. Geplant sind eine große Karte, auf der die Reichweite der Tiere zählt, und ein Finale.
