# Hvor lenge til

En visuell nedtelling for barn som synes det er vanskelig å forstå tid. Et kjøretøy beveger seg langs en vei mot målet, og veien som er igjen blir kortere og kortere.

Appen åpner med to valg:

- **På tur:** hvor lenge det er til dere er fremme. Søk opp målet, og GPS-en flytter bilen på veien og regner ut tiden på nytt underveis. Knappen «Er vi fremme ennå?» svarer med tid, antall poster som er igjen og litt tull. Uten GPS går bilen etter reisetiden du skriver inn, og −10/+10 min justerer den.
- **Vente på tur:** hvor lenge det er til dere drar, eller til noe annet skal skje. Hver måne på veien er én natt. Er det lenge til, er hver post én eller flere uker. På selve dagen telles timer, og den siste timen telles minutter. Når avreisetiden kommer, går reisen over til «På tur».

Hver post som passeres, åpner ett kort minispill og gir et klistremerke: sprekk ballonger, finn to like, finn den som er annerledes, tell, fang stjerner eller se ut av vinduet. Etter spillet vises tiden som er igjen. Appen finnes på 25 språk og følger språket på enheten. Det kan byttes på startskjermen.

## Publisere med GitHub Pages

Gå til **Settings → Pages**, velg **Deploy from a branch**, `main` og `/ (root)`. Siden får adressen `https://<bruker>.github.io/<repo>/`.

På mobil og nettbrett: åpne siden og velg **Legg til på Hjem-skjerm**. Da åpnes den i fullskjerm og virker også uten nett.

## Personvern

- Nedtellingene lagres bare i nettleseren på enheten og deles ikke mellom enheter.
- Posisjonen brukes på enheten og sendes ikke noe sted, med mindre du slår på «Nøyaktigere tid langs veien». Da sendes den til [rutetjenesten](https://routing.openstreetmap.de/about.html) hos OpenStreetMap når du regner ut reisetiden, og omtrent hvert 5. minutt underveis.
- Forslagene mens du skriver, kommer fra `places.txt` på enheten. Når du trykker Søk, sendes søketeksten til [Nominatim](https://nominatim.org) hos OpenStreetMap, som også finner småsteder og adresser.

## Slik regnes tiden med GPS

Appen starter med reisetiden i skjemaet og vektlegger etter hvert farten dere faktisk har holdt. Hvor langt dere har kommet, regnes ut fra luftlinje eller, hvis du slår det på, fra kjøretiden langs veien. Ingen av delene kjenner trafikken. GPS virker bare mens appen er åpen, så skjermen holdes våken der nettleseren støtter det.

## Data

- Kart, søk og ruter: © [OpenStreetMap-bidragsyterne](https://www.openstreetmap.org/copyright).
- `places.txt`: steder i Europa med over 1000 innbyggere fra [GeoNames](https://www.geonames.org) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), forkortet og med noen lokale navn lagt til.

- `voice/`: innleste setninger laget med [Piper](https://github.com/OHF-Voice/piper1-gpl). Stemmer: [nb_NO-vox](https://huggingface.co/rasmusjs/nb_NO-vox-medium) (CC0), LJ Speech (engelsk, falt i det fri), NST (svensk, CC0) og Harri (finsk, CC0). Hvert kjøretøy har sin egen tonehøyde. Andre språk bruker stemmen på enheten.

## Utvikling

Ingen byggesteg eller avhengigheter. Appen ligger i `index.html` og tekstene i `lang.js`. Start en lokal server med `python3 -m http.server`.

## Versjoner

Første versjon er v0.1, neste er v0.2 og så videre. Ved ny versjon: øk `VERSION` i `index.html` og `CACHE` i `sw.js`, skriv en linje i `CHANGELOG.md` og lag en git-tag med samme nummer.

Skriften er Baloo 2 (SIL Open Font License, se `assets/baloo-2-LICENSE.txt`).
