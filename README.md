# KS-Cleaning

De tien pagina’s staan als bewerkbare HTML in `dist`. Bewerk ze rechtstreeks. Er is geen buildopdracht nodig.

- Cloudflare Pages publiceert de map `dist` zodra de branch `main` verandert.
- De Cloudflare Worker `ks-cleaning` geeft dezelfde pagina’s en bestanden door vanaf https://ks-cleaning.pages.dev. Voor wijzigingen aan de Worker zelf moet `worker.mjs` ook bij Cloudflare worden bijgewerkt.
- De stijl en bediening staan in `dist/assets/site.css` en `dist/assets/site.js`. De footer volgt de kalender van Europe/Brussels.
- De richtprijs opent het bestaande Typeform. Het contactformulier opent een ingevulde e-mail, die de bezoeker zelf verzendt. De tweede contactoptie verwijst naar de huidige Wix-site.
- Beide previewlinks gebruiken noindex. Controleer het contactformulier en de indexeringsinstellingen voor een overstap op het klantdomein.

De vorige versie is bewaard op `backup/voor-vervanging-2026-12-23`.
