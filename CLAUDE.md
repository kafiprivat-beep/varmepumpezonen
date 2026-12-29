## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## REGEL: ALLE sider læses igennem som et menneske (aftalt med Kalle 27/11)

Gælder alt der bygger eller ændrer sider på dette site (agenter, skills, sessioner).

- En side er ikke færdig, før den er læst HELT igennem fra top til bund som en besøgende. Stikprøve er ikke nok; automatiske tjek erstatter ikke læsningen.
- Læsningen gøres af en ANDEN agent end forfatteren, og fundne fejl rettes med det samme.
- Tjek: grammatik og småt efter links; ubekræftede eller opdigtede påstande fjernes; ingen kommentarer om lagerstatus; ingen generisk AI-tone; priser, mål og tal stemmer med produktsiden og de andre sider; den besøgende kan svare på "hvad skal jeg vælge, hvad koster det, hvor køber jeg"; interne links er relevante og ankertekster beskriver målet (aldrig "klik her").
- Først derefter markeres siden færdig i KØEN/status.

## REGEL: SKRIVEREN (Kalle 29/12-2026)

- Skriv ALDRIG om egen proces eller kilder: "vi har ikke læst", "ikke verificeret", "læst i fuld tekst", "ifølge varesiden", "butikken skriver". Ved du det ikke, så udelad det.
- Nye sider: højst 5 ad gangen. En anden agent læser dem helt og retter dem, før næste hold skrives.
- Finder en læser en ny slags fejl, skrives den ind her som forbud.
- Bygget stopper, hvis en forbudt sætning står på en side (`scripts/tjek-forbudt.mjs`). Ret sætningen; slå aldrig tjekket fra.
