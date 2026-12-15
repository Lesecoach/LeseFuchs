# LeseFuchs

Prototyp eines Lesecoachs für Kinder der 2. Klasse mit Deutsch als Zweitsprache. Das Förderziel ist **Lesegenauigkeit**: Das Kind liest laut vor, der Fuchs gibt gestufte Hilfen (Fehlerstelle zeigen, nochmal lesen, Silbenschwingen, gemeinsam erlesen, vorsagen).

## Öffnen

- Online über GitHub Pages: https://lesecoach.github.io/LeseFuchs/ (Groß- und Kleinschreibung beachten)
- Auf dem iPad den Link in Safari öffnen und über Teilen › „Zum Home-Bildschirm“ hinzufügen.
- Den Bereich für Erwachsene öffnet man, indem man das Zahnrad oben rechts 1 Sekunde gedrückt hält.

## Ablauf

Erklärung der Knöpfe → Fantasiename (gesprochen) → Wunschthema (gesprochen) → Diagnose (6 Wörter, dann 3 Sätze) → Wörter → Silben → Sätze → kurzer Text → (Verständnisfragen) → Selbsteinschätzung und Rückmeldung mit konkreten Übungsbereichen.

Knöpfe für das Kind: Anhören · Silben · Sprechen (Mikrofon: tippen, sprechen, tippen) · Hilfe · Sagen (Gefühle äußern).

## Niveaustufen und Feedback

- Fünf Stufen, orientiert am Niveaustufenmodell nach Wember: Stufe 3 = Basisaufgabe, Stufen 1–2 = Unterstützung, Stufen 4–5 = Erweiterung. Startstufe aus der Diagnose (6 Wörter, 3 Sätze), Anpassung nach jeder Übungsphase.
- Feedback nach Feed up (Ziel und Kriterium), Feed back (konkretes Lob, Ist–Soll) und Feed forward (nächster Schritt mit Tipp).
- Hilfestufen: Fehlerstelle markieren → langsam nochmal (Silben, fehlerhafte Silbe rot) → ersten Laut gemeinsam → alle Laute Schritt für Schritt mit Animation → Silbe für Silbe.

## Auswertung

- **Azure AI Speech (Pronunciation Assessment)**, empfohlen: bewertet jedes Wort und jeden Laut. Schwellen für Fehler und unsichere Ergebnisse sind einstellbar. Die Fehlerstelle wird im Wort orange markiert.
- **Spracherkennung des Browsers**: simuliert (Textvergleich mit Klangtoleranz). Keine phonetische Analyse.
- Fällt die Erkennung aus, versucht die App es erneut, wechselt zu Azure (wenn ein Schlüssel da ist) und liest sonst ohne Auswertung weiter. Es gibt keinen Erwachsenen-Modus mehr.

## Stimme und KI-Texte

- Stimme: ElevenLabs (natürlichste Satzmelodie, Stimmen wie im Lesebegleiter), sonst Azure Neural TTS, sonst Browserstimme. Jeder Satz wird nur einmal erzeugt und auf dem Gerät gespeichert.
- Mit einem Anthropic-API-Schlüssel schreibt Claude Wörter, Sätze, einen Text und Fragen zum Wunschthema des Kindes (mit Silbentrennung, auf dem Niveau des Kindes, ohne sensible Inhalte).
- Alle Schlüssel (ElevenLabs, Azure, Anthropic) werden nur im Browser des Geräts gespeichert und nicht exportiert.

## Dateien

- `index.html` – die App
- `fox.png` – Fuchs-Piktogramm der Projektgruppe
- `speech-sdk.min.js` – Microsoft Speech SDK für den Browser, Version 1.44.0 (MIT, siehe `LICENSE-speech-sdk.txt`)
- `anthropic-sdk.min.js` – Anthropic TypeScript SDK 1.8.0 für den Browser gebündelt (Apache-2.0, siehe `LICENSE-anthropic-sdk.txt`)

## Daten

Die Kinder benutzen Fantasienamen. Die Ergebnisse werden nur lokal im Browser des jeweiligen Geräts gespeichert (Export und Import im Bereich für Erwachsene). Sprachaufnahmen gehen an Microsoft Azure (gewählte Region) bzw. ohne Azure an den Spracherkennungsdienst des Browsers. An Anthropic geht nur das Wunschthema.

## Material

Eingebaute Übungstexte nach den Arbeitsblättern „Lese-Mal-ABs Winter“ und „Der Frosch im Glas“, ergänzt durch eigene Texte. Eigene Texte (mit Piktogrammen) können im Bereich für Erwachsene eingegeben werden.
