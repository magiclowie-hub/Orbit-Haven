# Orbit Haven 🚀

Een eerste prototype van een browsergame waarin je een ruimtestation bouwt en beheert. De naam is een werknaam en kan veranderen.

## Spelen

Open `index.html` in een moderne browser. Er is geen installatie of server nodig. Kies een module rechts en klik op een leeg vak naast je station. De voortgang wordt automatisch opgeslagen in de lokale opslag van je browser. Met **Nieuw spel** begin je opnieuw.

## Hoe werkt het?

- De kern levert 2 energie per seconde. Een generator levert er 4 extra.
- Zuurstofmodules produceren zuurstof zolang de energieproductie voldoende is; bemanning verbruikt zuurstof.
- Verblijven geven extra slaapplaatsen. Je start met twee bemanningsleden; nieuwe bemanning toevoegen zit nog niet in dit prototype.
- Kantines verbeteren de tevredenheid. Te weinig energie of zuurstof maakt de bemanning ontevreden.
- Materialen komen langzaam bij. Stuur daarnaast je mijnschip via **Stuur mijnschip uit** op expeditie: na 30 seconden brengt het 25 materialen mee. Er kan één expeditie tegelijk lopen. Gebruik de materialen om modules te bouwen.

De simulatie loopt alleen zolang het tabblad open is. Dit is een prototype: er zijn nog geen rondlopende bemanningsleden, gebeurtenissen of een verliesconditie.

## Op GitHub zetten

1. Maak op GitHub een nieuwe, lege repository, bijvoorbeeld `orbit-haven`.
2. Pak het ZIP-bestand uit en open de map `orbit-haven`.
3. Open de repository op GitHub, kies **Add file → Upload files** en sleep de bestanden uit de map naar de pagina. Zorg dat `index.html` rechtstreeks in de hoofdmap van de repository staat.
4. Klik op **Commit changes**.
5. Optioneel: ga naar **Settings → Pages**, kies bij **Build and deployment** de optie **Deploy from a branch**, selecteer `main` en `/ (root)`, en sla op. GitHub toont daarna de link naar je spel op de Pages-pagina.

Je kan de bestanden ook lokaal met Git beheren en later wijzigingen pushen. Bewaar geen persoonlijke gegevens of geheimen in een publieke repository.
