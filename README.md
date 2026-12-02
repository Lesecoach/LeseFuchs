# LeseFuchs

Prototyp eines Lesecoachs für Kinder der 2. Klasse mit Deutsch als Zweitsprache. Das Förderziel ist **Lesegenauigkeit**: Das Kind liest laut vor, der Fuchs gibt gestufte Hilfen (Fehler zeigen, nochmal lesen, Silbenschwingen, gemeinsam erlesen, vorsagen).

Die App steckt in einer einzigen Datei: `index.html` (HTML, CSS und JavaScript, ohne Server). Für die Azure-Ausspracheanalyse liegt daneben das Microsoft Speech SDK für den Browser (`speech-sdk.min.js`, Version 1.44.0, MIT-Lizenz, siehe `LICENSE-speech-sdk.txt`).

## Öffnen

- Online über GitHub Pages: https://lesecoach.github.io/LeseFuchs/ (Groß- und Kleinschreibung beachten)
- Auf dem iPad den Link in Safari öffnen und über Teilen › „Zum Home-Bildschirm“ hinzufügen.
- Den Bereich für Erwachsene öffnet man, indem man das Zahnrad oben rechts 1 Sekunde gedrückt hält.

## Ablauf

Fantasiename → Interessen → Diagnose (Wörter, dann ein Satz) → Wörter → Silben → Sätze → Lese-Mal-Aufgaben → kurzer Text → (Verständnisfragen) → Selbsteinschätzung und Rückmeldung.

## Wichtig: simulierte Funktionen

- Die **Fehlererkennung** nutzt die Spracherkennung des Browsers und vergleicht deren Text mit dem Zieltext. Der Vergleich ist klangtolerant (Kölner Phonetik). Das ist **keine phonetische Ausspracheanalyse**.
- Empfohlen ist der **Bestätigungsmodus**: Die Erkennung schlägt Fehler vor, eine erwachsene Person bestätigt sie. Ohne Spracherkennung gibt es den **Beobachtungsmodus**.
- Lesetempo und Pausen sind nur grobe Schätzungen.
- **Azure AI Speech (Pronunciation Assessment):** Mit einem eigenen Azure-Schlüssel (Bereich für Erwachsene › Einstellungen) bewertet Azure jedes Wort und jeden Laut. Der Schlüssel bleibt nur im Browser des Geräts und wird nicht exportiert. Schwellenwerte (Fehler / unsicher) sind einstellbar.

## Daten

Die Kinder benutzen Fantasienamen. Die Ergebnisse werden nur lokal im Browser des jeweiligen Geräts gespeichert (Export und Import im Bereich für Erwachsene). Bei der Spracherkennung schickt der Browser die Aufnahme an den Dienst des Herstellers (Apple bzw. Google). Im Azure-Modus geht sie an Microsoft Azure in der gewählten Region.

## Material

Übungstexte nach den Arbeitsblättern „Lese-Mal-ABs Winter“ und „Der Frosch im Glas“, ergänzt durch eigene Texte.
