# LeseFuchs

Prototyp eines Lesecoachs für Kinder der 2. Klasse mit Deutsch als Zweitsprache. Das Förderziel ist **Lesegenauigkeit**: Das Kind liest laut vor, der Fuchs gibt gestufte Hilfen (Fehlerstelle zeigen, nochmal lesen, Silbenschwingen, gemeinsam erlesen, vorsagen).

## Öffnen

- Online über GitHub Pages: https://lesecoach.github.io/LeseFuchs/ (Groß- und Kleinschreibung beachten)
- Auf dem iPad den Link in Safari öffnen und über Teilen › „Zum Home-Bildschirm“ hinzufügen.
- Den Bereich für Erwachsene öffnet man, indem man das Zahnrad oben rechts 1 Sekunde gedrückt hält.

## Ablauf

Erklärung der Knöpfe → Fantasiename (gesprochen) → Wunschthema (gesprochen) → Diagnose (Wörter, dann ein Satz) → Wörter → Silben → Sätze → kurzer Text → (Verständnisfragen) → Selbsteinschätzung und Rückmeldung mit konkreten Übungsbereichen.

Knöpfe für das Kind: Anhören · Silben · Sprechen (Mikrofon: tippen, sprechen, tippen) · Hilfe · Sagen (Gefühle äußern).

## Auswertung

- **Azure AI Speech (Pronunciation Assessment)**, empfohlen: bewertet jedes Wort und jeden Laut. Schwellen für Fehler und unsichere Ergebnisse sind einstellbar. Die Fehlerstelle wird im Wort orange markiert.
- **Spracherkennung des Browsers**: simuliert (Textvergleich mit Klangtoleranz). Keine phonetische Analyse.
- Nur wenn gar keine Spracherkennung funktioniert, beurteilt ausnahmsweise eine erwachsene Person.

## Stimme und KI-Texte

- Mit Azure-Schlüssel spricht der Fuchs mit einer natürlichen Azure-Stimme (Neural TTS), sonst mit der Browserstimme.
- Mit einem Anthropic-API-Schlüssel schreibt Claude Wörter, Sätze, einen Text und Fragen zum Wunschthema des Kindes (mit Silbentrennung, auf dem Niveau des Kindes, ohne sensible Inhalte).
- Beide Schlüssel werden nur im Browser des Geräts gespeichert und nicht exportiert.

## Dateien

- `index.html` – die App
- `fox.png` – Fuchs-Piktogramm der Projektgruppe
- `speech-sdk.min.js` – Microsoft Speech SDK für den Browser, Version 1.44.0 (MIT, siehe `LICENSE-speech-sdk.txt`)
- `anthropic-sdk.min.js` – Anthropic TypeScript SDK 1.8.0 für den Browser gebündelt (Apache-2.0, siehe `LICENSE-anthropic-sdk.txt`)

## Daten

Die Kinder benutzen Fantasienamen. Die Ergebnisse werden nur lokal im Browser des jeweiligen Geräts gespeichert (Export und Import im Bereich für Erwachsene). Sprachaufnahmen gehen an Microsoft Azure (gewählte Region) bzw. ohne Azure an den Spracherkennungsdienst des Browsers. An Anthropic geht nur das Wunschthema.

## Material

Eingebaute Übungstexte nach den Arbeitsblättern „Lese-Mal-ABs Winter“ und „Der Frosch im Glas“, ergänzt durch eigene Texte. Eigene Texte (mit Piktogrammen) können im Bereich für Erwachsene eingegeben werden.
