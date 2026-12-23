# Hvor lenge til

En visuell nedtelling for barn som synes det er vanskelig å forstå tid. Et kjøretøy beveger seg langs en vei mot målet, og veien som er igjen blir kortere og kortere.

- **Noe som skal skje:** hver måne på veien er én natt. Er det lenge til, er hver stein én eller flere uker. På selve dagen telles timer, og den siste timen telles minutter.
- **En reise:** appen teller først ned til avreise og deretter til dere er fremme. Knappene −10 og +10 min justerer ankomsten underveis.
- **Klistremerker:** hver stein som passeres, blir en gave som kan åpnes.

## Publisere med GitHub Pages

Gå til **Settings → Pages**, velg **Deploy from a branch**, `main` og `/ (root)`. Siden får adressen `https://<bruker>.github.io/<repo>/`.

På mobil og nettbrett: åpne siden og velg **Legg til på Hjem-skjerm**. Da åpnes den i fullskjerm og virker også uten nett.

## Lagring

Nedtellingene lagres bare i nettleseren på enheten. De sendes ikke noe sted og deles ikke mellom enheter.

## Utvikling

Ingen byggesteg eller avhengigheter. Alt ligger i `index.html`. Start en lokal server med `python3 -m http.server`.

## Versjoner

Første versjon er v0.1, neste er v0.2 og så videre. Ved ny versjon: øk `VERSION` i `index.html`, skriv en linje i `CHANGELOG.md` og lag en git-tag med samme nummer.

Skriften er Baloo 2 (SIL Open Font License, se `assets/baloo-2-LICENSE.txt`).
