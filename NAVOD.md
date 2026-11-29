# BadTime – hosting a záloha

Aplikace je statický web (žádný server). Data jsou v zařízení a jen se zálohují:
- **OneDrive** – soubor `Apps/BadTime/badtime-backup.json` (aplikace vidí jen svou složku),
- **Google Drive** – skrytá data aplikace (volitelné, stejně jako u BadCars),
- **ruční záloha do souboru** – bez registrace, přes Sdílet/Stáhnout.

## 1. GitHub Pages
Settings → Pages → Source: *Deploy from a branch*, větev `main`, složka `/ (root)` → Save.
Za minutu bude web na `https://franczwolf-er.github.io/BadTime/` (velikost písmen podle názvu repozitáře, včetně lomítka na konci).

## 2. Registrace aplikace v Microsoft Entra (jednorázově, asi 5 minut)
Potřebuješ účet Microsoft, pod kterým máš adresář Entra (stejný, kde je registrace BadCars). Pro BadTime zakládáme **novou, samostatnou** registraci.

1. Otevři https://entra.microsoft.com a přihlas se.
   Vlevo **Entra ID** (ve starší podobě *Identity → Applications*) → **App registrations** → **+ New registration**.
2. Vyplň:
   - **Name:** `BadTime`
   - **Supported account types:** *Accounts in any organizational directory and personal Microsoft accounts*
     (aby šlo přihlásit i osobním účtem, kde máš OneDrive).
   - **Redirect URI:** v rozbalovacím seznamu vyber **Single-page application (SPA)** a vlož přesně
     `https://franczwolf-er.github.io/BadTime/`
     (malá písmena v doméně, `BadTime` s velkým B a T jako název repozitáře, lomítko na konci).
   - **Register**.
3. Na stránce **Overview** zkopíruj **Application (client) ID** (tvar `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).
   *Directory (tenant) ID* ani *client secret* nepotřebuješ, secret nevytvářej.
4. **API permissions** → **+ Add a permission** → **Microsoft Graph** → **Delegated permissions** →
   vyhledej a zaškrtni `Files.ReadWrite.AppFolder` a `offline_access` → **Add permissions**.
   `User.Read` tam může zůstat. *Grant admin consent* není potřeba, souhlas dáš sám při prvním přihlášení.
5. **Authentication**: zkontroluj, že pod *Single-page application* je ta adresa z bodu 2.
   Nic dalšího nezaškrtávej (implicit grant ani „public client flows“ nejsou potřeba, aplikace používá bezpečný tok s PKCE).
6. Client ID vlož do `config.js` na GitHubu (soubor otevři → tužka *Edit* → *Commit changes*):
   ```js
   clientId: 'sem-vloz-application-client-id',
   tenant: 'common',
   ```
   Za minutu je nová verze na webu. (Client ID není tajné, v repozitáři být může.)

Záloha se pak ukládá do `Aplikace/BadTime/badtime-backup.json` (anglicky `Apps/BadTime`) na tvém OneDrive. Aplikace nevidí nic jiného než tuto složku.

Pokud by web běžel na jiné adrese (vlastní doména), přidej ji v registraci jako další SPA redirect URI. Při potížích s velikostí písmen můžeš adresu vynutit v `config.js` řádkem `redirectUri: 'https://…/'`.

## 3. První spuštění
1. Otevři adresu na telefonu a **přidej na plochu** (Safari: Sdílet → Přidat na plochu; Chrome: Instalovat aplikaci).
   Na iPhonu má aplikace z plochy vlastní úložiště, odděleně od Safari. Přihlašuj se až v ní.
2. ⚙ → **Připojit OneDrive** → přihlas se a potvrď oprávnění.
3. ⚙ → **Firma, fakturace a stav účtu**: vyplň údaje na fakturu, číslo účtu a zůstatek k 1. 1. 2027.

### Přenos z verze v Claude (bez dat za 2026)
V BadTime v Claude: ⚙ → **Záloha JSON**. Tady: ⚙ → **Obnovit ze souboru**, zaškrtni
*Převzít jen nastavení, firmu, klienty a pravidelné platby* → Sloučit. Zakázky, hodiny a faktury za 2026 zůstanou jen v Claude.
Bez zaškrtnutí se přenese všechno.

## Jak to funguje
- Hlavní jsou data v zařízení. Záloha po každé změně doplní soubor na OneDrive, nikdy ho nepřepíše starším stavem.
  Víc zařízení se tak průběžně slučuje (záznam se pozná podle id, novější úprava vyhrává).
- Na novém zařízení po přihlášení aplikace nabídne **Obnovit** data ze zálohy.
- Přihlášení k Microsoftu vydrží zhruba 24 hodin (pravidlo Microsoftu pro webové aplikace). Pak nahoře naskočí „Přihlášení vypršelo“ a stačí klepnout na Přihlásit: když jsi u Microsoftu pořád přihlášený, vrátí tě to rovnou zpět bez výběru účtu. Mezitím se nic neztratí, změny se dozálohují po přihlášení.
- Výpadek sítě přihlášení neruší, záloha se zkusí znovu při další změně nebo tlačítkem Zálohovat teď.
- Offline: po prvním načtení běží i bez internetu. Při nahrání nové verze zvyš v `sw.js` číslo `CACHE = 'badtime-v…'`.
- Nahrávání dokumentů k zakázce je jen ve verzi v Claude (potřebuje úložiště souborů). Faktury do PDF, Excel import/export a QR platby fungují i tady.

## Když něco nejde
- `AADSTS700016` (aplikace nenalezena): v `config.js` je špatné Client ID, nebo registrace nemá povolené osobní účty (bod 2).
- `AADSTS65001` / chybí souhlas: v registraci chybí oprávnění z bodu 4, nebo jsi souhlas při přihlášení odmítl.
- `AADSTS9002326` (cross-origin): redirect URI je zadaná jako *Web* místo *Single-page application*. Smaž ji a přidej znovu jako SPA.
- `AADSTS50011` (redirect URI): adresa v registraci se musí přesně shodovat s adresou aplikace (včetně velkých písmen a `/` na konci).
- Přihlášení se zacyklí nebo je „neplatný stav“: smaž data webu pro tuto adresu a zkus znovu (data v zařízení předtím zazálohuj do souboru).
