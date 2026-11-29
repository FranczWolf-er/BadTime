// Nastavení cloudové zálohy (viz NAVOD.md). Stačí vyplnit jedno úložiště, nebo žádné a zálohovat do souboru.
window.BADTIME_CONFIG = {
  // OneDrive: "Application (client) ID" z registrace aplikace v Microsoft Entra (vlastní registrace BadTime, viz NAVOD.md).
  clientId: '',
  tenant: 'common',      // 'common' = osobní i pracovní/školní účty Microsoft
  // redirectUri: 'https://franczwolf-er.github.io/BadTime/',  // jen když je potřeba adresu vynutit (jinak se bere adresa stránky)
  // Google Drive: "Client ID" (končí na .apps.googleusercontent.com) z Google Cloud Console.
  googleClientId: ''
};
