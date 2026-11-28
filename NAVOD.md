# BadTime – hosting a záloha

Aplikace je statický web (žádný server). Data jsou v zařízení a jen se zálohují:
- **OneDrive** – soubor `Apps/BadTime/badtime-backup.json` (aplikace vidí jen svou složku),
- **Google Drive** – skrytá data aplikace (volitelné, stejně jako u BadCars),
- **ruční záloha do souboru** – bez registrace, přes Sdílet/Stáhnout.

## 1. GitHub Pages
Settings → Pages → Source: *Deploy from a branch*, větev `main`, složka `/ (root)` → Save.
Za minutu bude web na `https://franczwolf-er.github.io/BadTime/` (velikost písmen podle názvu repozitáře, včetně lomítka na konci).

## 2. Registrace aplikace v Microsoft Entra (jednorázově)
1. Otevři https://entra.microsoft.com a přihlas se účtem Microsoft.
2. Identity → Applications → **App registrations** → **New registration**.
3. Name: `BadTime`.
   Supported account types: **Accounts in any organizational directory and personal Microsoft accounts**.
   Redirect URI: platforma **Single-page application (SPA)**, hodnota přesně `https://franczwolf-er.github.io/BadTime/` → **Register**.
4. Na stránce aplikace zkopíruj **Application (client) ID** a vlož ho do `config.js` do `clientId: ''` (commit).
5. API permissions → Add a permission → Microsoft Graph → **Delegated permissions** →
   zaškrtni `Files.ReadWrite.AppFolder` a `offline_access` (User.Read tam už je) → Add.
   Souhlas udělíš při prvním přihlášení v aplikaci, správce nepotřebuješ.

Záloha se pak ukládá do `Apps/BadTime/badtime-backup.json` na tvém OneDrive.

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
- Přihlášení k Microsoftu vydrží zhruba 24 hodin, pak nahoře naskočí „Přihlášení vypršelo“ a stačí klepnout na Přihlásit.
- Offline: po prvním načtení běží i bez internetu. Při nahrání nové verze zvyš v `sw.js` číslo `CACHE = 'badtime-v1'`.
- Nahrávání dokumentů k zakázce je jen ve verzi v Claude (potřebuje úložiště souborů). Faktury do PDF, Excel import/export a QR platby fungují i tady.

## Když něco nejde
- `AADSTS50011` (redirect URI): adresa v registraci se musí přesně shodovat s adresou aplikace (včetně velkých písmen a `/` na konci).
- Přihlášení se zacyklí nebo je „neplatný stav“: smaž data webu pro tuto adresu a zkus znovu (data v zařízení předtím zazálohuj do souboru).
