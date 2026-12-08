# Modely AI a nastavení

## Poskytovatelé a modely

Modely a klíče se nastavují v Nastavení (řádek účtu vlevo dole na domovské stránce):

![Okno Nastavení](img/settings-general.png)

- **Claude (předplatné)** (výchozí): používá vaše místní přihlášení `claude` CLI — jednou spusťte `claude login`; modely sonnet, opus, haiku; pouze text, bez obrázků. Podporováno je i **Codex CLI** a místní servery jako Ollama nebo LM Studio fungují jako vlastní koncové body kompatibilní s OpenAI.
- **Webové vyhledávání a média**: webové vyhledávání funguje bez klíče (bezplatný řetězec; poskytovatelé s klíčem jsou volitelní). Generování obrázků a analýza médií zůstávají vypnuté, dokud nenastavíte poskytovatele AI Media.
- **Vlastní koncové body (BYOK)**: Nastavení ▸ Model AI přijímá základní URL a klíč API pro každý protokol — kompatibilní s OpenAI, Anthropic, Gemini, DeepSeek, DashScope (qwen) a další. Klíče se ukládají do souboru nastavení aplikace na tomto počítači a odesílají pouze v hlavičkách požadavků. Atlas Cloud patří mezi zabudované protokoly.
- Pro každou schopnost lze zvolit jiný model: chat/generování, generování obrázků, analýza obrázků.
- Pro generování obrázků jsou k dispozici **MiniMax H3-Image** a **MiniMax H3-Image Highspeed** vedle image-01 (až 16 referenčních obrázků při úpravě).
- **Otestovat připojení**: ověří dosažitelnost koncového bodu a viditelnost modelu před uložením.
- Základní URL může obsahovat cestu a dotaz (ve stylu brány); cesty koncových bodů se správně připojují.

## Integrace s příkazovou řádkou (třída Codex)

- Nastavení přijímá cestu k místnímu programu CLI (domovské adresáře s neasci znaky a předpona ~ fungují; ~ se rozbalí automaticky); Zjistit modely se dotáže CLI na dostupné modely.
- Ověření kontroluje pouze existenci — žádné omezení znakové sady.

## Kdy se změny projeví

- Změny modelu a koncového bodu působí okamžitě; probíhající konverzace si drží původní nastavení až do svého dalšího kroku.
