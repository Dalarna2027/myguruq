# MyGuruQ – publicera på Netlify

## Innehåll
- `index.html`, `guru.svg`, `wordmark.svg`, `logo.svg` – själva sidan
- `netlify/functions/guru.mjs` – serverfunktion som hämtar svar från Claude (med webbsökning)
- `netlify.toml` – inställningar för Netlify

## Steg
1. Skaffa en API-nyckel på https://platform.claude.com (Settings > API keys). Lägg in betalning/krediter på kontot.
2. Kontrollera i Claude Console att webbsökning är påslagen för din organisation (en administratör kan slå av den).
3. Lägg upp sidan på Netlify. OBS: vanlig "dra och släpp" tar inte med serverfunktionen, så använd ett av dessa sätt:
   - **GitHub (enklast):** packa upp zip-filen, lägg innehållet i mappen `myguruq` i ett nytt GitHub-repo,
     och välj i Netlify: Add new site > Import an existing project > GitHub > ditt repo. Lämna byggkommandot tomt.
   - **Netlify CLI:** installera Node.js, kör `npm install -g netlify-cli`, gå in i mappen `myguruq`
     och kör `netlify deploy --prod`. Följ instruktionerna för att logga in och skapa sajten.
4. Site configuration > Environment variables > Add variable:
   - Key: `ANTHROPIC_API_KEY`
   - Value: din nyckel
5. Gör en ny deploy (Deploys > Trigger deploy) så att funktionen får nyckeln.

## Bra att veta
- Nyckeln ligger bara på servern och syns aldrig i webbläsaren.
- Gratiskvoten (15/dygn) och tokens sparas i besökarens webbläsare. Den som rensar sin webbläsare får nya gratissvar.
  För en riktig spärr behövs inloggning eller en räknare på servern.
- "Token bank" är en demo – ingen riktig betalning. Koppla t.ex. Stripe eller Swish för riktiga köp.
- Varje svar kostar API-anrop (Claude + webbsökning) på ditt konto.
