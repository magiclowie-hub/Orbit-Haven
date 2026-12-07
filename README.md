# Orbit Haven 🚀

Een browsergame over het beheren van een ruimtestation en het verkennen van een onbekende sector. Dit is een vroege, speelbare basis die verder uitgebreid kan worden.

## Starten

Download of clone de repository en open `index.html` in een moderne browser. Er is geen installatie, server of buildstap nodig. Je spel wordt automatisch in de lokale opslag van je browser bewaard. Een ander adres of een andere browser gebruikt een aparte opslag. Met **Nieuw spel** wis je de voortgang van het huidige spel.

## Spelen

- **Station:** kies een module en bouw die op een leeg vak naast je station. Beheer je energie, zuurstof, materialen en tevredenheid. Een generator produceert energie; een zuurstofmodule verbruikt energie en produceert zuurstof. Je begint met twee bemanningsleden.
- **Mijnschip:** stuur het schip op expeditie. Na 30 seconden komt het terug met 25 materialen, of 40 na onderzoek van mijnlasers. Eén expeditie tegelijk.
- **Sterrenkaart:** klik op een onverkend systeem. Na 12 seconden komt je verkenningsschip aan en krijg je een gebeurtenis met keuzes. Handel met een vreedzame groep, ontdek grondstoffen, onderzoek ruïnes of ontmoet piraten. Los een ontmoeting op voor je verder verkent.
- **Gevechten:** bouw een gevechtsschip voor 60 materialen. Je kunt piraten betalen of bestrijden. Een gevecht brengt gegarandeerde schade toe en geeft beloningen. Repareer je schip voor 15 materialen als het beschadigd is.
- **Onderzoek:** je ontvangt 1 onderzoek per 10 seconden en kunt meer vinden bij ontmoetingen. Ontgrendel betere reactoren, wapens en mijnlasers.

De tijd loopt alleen zolang het tabblad actief is. Je kunt terugvallen op de langzame automatische productie van materialen (+1 per 5 seconden). De sector bevat momenteel vier vaste ontdekkingen; er zijn nog geen willekeurige gebeurtenissen, uitgebreide diplomatie, scheepsbewegingen tussen systemen of verliesconditie.

## Bestanden

- `index.html` — pagina en interface
- `style.css` — uiterlijk en responsive layout
- `game.js` — station, hulpbronnen, mijnbouw en opslag
- `galaxy.js` — sterrenkaart, ontmoetingen, onderzoek en vloot

## Op GitHub zetten

1. Maak een nieuwe lege repository, bijvoorbeeld `orbit-haven`.
2. Pak de ZIP uit. Open de repository op GitHub en kies **Add file → Upload files**.
3. Sleep alle bestanden uit de uitgepakte map naar de uploadpagina, zodat `index.html` in de hoofdmap van de repository staat.
4. Klik op **Commit changes**. Om een eerdere versie te vervangen, upload je de bestanden met dezelfde namen opnieuw en commit je de wijziging.
5. Optioneel: ga naar **Settings → Pages**, kies **Deploy from a branch**, selecteer de branch `main` en map `/ (root)`, en sla op. Zodra de site gebouwd is, verschijnt de URL bij Pages.

### Met Git op je computer

Maak eerst een lege GitHub-repository. Open een terminal in de projectmap en voer uit:

```bash
git init
git add .
git commit -m "Start Orbit Haven"
git branch -M main
git remote add origin https://github.com/GEBRUIKERSNAAM/orbit-haven.git
git push -u origin main
```

Vervang `GEBRUIKERSNAAM` en zo nodig de repositorynaam door je eigen gegevens. Om latere wijzigingen op te slaan: `git add .`, `git commit -m "Beschrijf je wijziging"`, en `git push`. GitHub kan je vragen om je aan te melden.
