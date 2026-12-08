# Modele AI i ustawienia

## Dostawcy i modele

Modele i klucze konfiguruje się w ustawieniach (wiersz konta w lewym dolnym rogu strony głównej):

![Okno Ustawień](img/settings-general.png)

- **Claude (subskrypcja)** (domyślnie): używa lokalnego logowania CLI `claude` — uruchom raz `claude login`; modele sonnet, opus, haiku; tylko tekst, bez obrazów. Obsługiwany jest też **Codex CLI**, a lokalne serwery, takie jak Ollama czy LM Studio, działają jako własne punkty końcowe zgodne z OpenAI.
- **Wyszukiwanie w sieci i media**: wyszukiwanie w sieci działa bez klucza (darmowy łańcuch; dostawcy z kluczem są opcjonalni). Generowanie obrazów i analiza multimediów pozostają wyłączone, dopóki nie skonfigurujesz dostawcy AI Media.
- **Własne punkty końcowe (BYOK)**: Ustawienia ▸ Model AI przyjmuje adres bazowy i klucz API dla każdego protokołu — zgodny z OpenAI, Anthropic, Gemini, DeepSeek, DashScope (qwen) i inne. Klucze są przechowywane w pliku ustawień aplikacji na tym komputerze i wysyłane wyłącznie w nagłówkach żądań. Atlas Cloud należy do wbudowanych protokołów.
- Dla każdej funkcji można wybrać inny model: czat/generowanie, generowanie obrazów, analiza obrazów.
- Do generowania obrazów dostępne są **MiniMax H3-Image** i **MiniMax H3-Image Highspeed** obok image-01 (do 16 obrazów referencyjnych przy edycji).
- **Testuj połączenie**: sprawdza osiągalność punktu końcowego i widoczność modelu przed zapisaniem.
- Adresy bazowe mogą zawierać ścieżkę i ciąg zapytania (w stylu bramy); ścieżki punktów końcowych są dokładnie doklejane.

## Integracja z wierszem poleceń (klasy Codex)

- Ustawienia przyjmują ścieżkę lokalnego programu CLI (katalogi domowe o znakach spoza ASCII i prefiks ~ działają; ~ jest rozwijany automatycznie); Wykryj modele odpytuje CLI o dostępne modele.
- Walidacja sprawdza wyłącznie istnienie — bez ograniczeń dla zestawu znaków.

## Kiedy zmiany zaczynają obowiązywać

- Zmiany modelu i punktu końcowego działają natychmiast; trwająca rozmowa zachowuje poprzednią konfigurację do swojej następnej tury.
