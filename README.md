# KS-Cleaning

De tien pagina’s staan als bewerkbare HTML in `dist`. Bewerk ze rechtstreeks. Er is geen buildopdracht nodig.

- Cloudflare Pages publiceert de map `dist` zodra de branch `main` verandert.
- De Cloudflare Worker `ks-cleaning` geeft dezelfde pagina’s en bestanden door vanaf https://ks-cleaning.pages.dev. Voor wijzigingen aan de Worker zelf moet `worker.mjs` ook bij Cloudflare worden bijgewerkt.
- De stijl en bediening staan in `dist/assets/site.css` en `dist/assets/site.js`. De footer volgt de kalender van Europe/Brussels.
- De richtprijs opent het bestaande Typeform. De pagina’s uit het beheersysteem gebruiken het gekoppelde aanvraagformulier. De statische reservepagina biedt contact via e-mail en telefoon.
- `dist/_worker.js` bewaart de doorverwijzing van nl naar www met pad en zoekparameters. www.ks-cleaning.be is het hoofddomein voor zoekmachines. De Cloudflare-voorbeelden blijven op noindex. De DNS blijft bij Wix.
- Als je een pagina toevoegt, werk dan ook de lijst in `dist/_worker.js` en `dist/sitemap.xml` bij. De oude URL /pages-sitemap.xml toont dezelfde sitemap.

De vorige versie is bewaard op `backup/voor-vervanging-2026-12-23`.
