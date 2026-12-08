# KI-Modelle und Einstellungen

## Anbieter und Modelle

Modelle und Schlüssel werden in den Einstellungen konfiguriert (die Kontenzeile unten links auf der Startseite):

![Das Einstellungsfenster](img/settings-general.png)

- **Claude (Abonnement)** (Standard): nutzt Ihre lokale `claude`-CLI-Anmeldung — einmal `claude login` ausführen; Modelle sonnet, opus, haiku; nur Text, keine Bilder. Auch **Codex CLI** wird unterstützt, und lokale Server wie Ollama oder LM Studio funktionieren als eigene OpenAI-kompatible Endpunkte.
- **Websuche und Medien**: Die Websuche funktioniert ohne Schlüssel (kostenlose Kette; Anbieter mit Schlüssel sind optional). Bildgenerierung und Medienanalyse bleiben aus, bis ein AI-Media-Anbieter konfiguriert ist.
- **Eigene Endpunkte (BYOK)**: Einstellungen ▸ KI erwartet eine Basis-URL und einen API-Schlüssel pro Protokoll — OpenAI-kompatibel, Anthropic, Gemini, DeepSeek, DashScope (qwen) und mehr. Schlüssel werden in der Einstellungsdatei der App auf diesem Rechner gespeichert und nur in den Anfrage-Headern gesendet. Atlas Cloud gehört zu den eingebauten Protokollen.
- Je nach Fähigkeit lässt sich ein anderes Modell wählen: Chat/Erzeugung, Bilderzeugung, Bildanalyse.
- **MiniMax H3-Image** und **MiniMax H3-Image Highspeed** stehen neben image-01 für die Bilderzeugung bereit (bis zu 16 Referenzbilder pro Bearbeitung).
- **Verbindung testen**: prüft die Erreichbarkeit des Endpunkts und die Sichtbarkeit des Modells, bevor gespeichert wird.
- Basis-URLs dürfen Pfad und Abfragezeichenfolge enthalten (Gateway-Stil); Endpunktpfade werden korrekt angehängt.

## CLI-Integration (Codex-Klasse)

- Die Einstellungen nehmen einen Pfad zu einem lokalen CLI-Programm auf (Heimatverzeichnisse mit Nicht-ASCII-Zeichen und ein ~-Präfix funktionieren; ~ wird automatisch aufgelöst); Modelle erkennen tastet die verfügbaren Modelle der CLI ab.
- Die Prüfung kontrolliert nur die Existenz — keine Einschränkung des Zeichensatzes.

## Wann Änderungen wirksam werden

- Änderungen an Modell und Endpunkt gelten sofort; eine laufende Unterhaltung behält die alte Konfiguration bis zu ihrem nächsten Durchgang.
