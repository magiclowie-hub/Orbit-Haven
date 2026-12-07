# Orbit Haven 🚀

Orbit Haven is a browser-based space station management and exploration game inspired by space strategy games. Build a station, explore a sector, meet alien civilizations and defend your crew.

## Getting started

Open `index.html` in a modern browser. No installation, build tools or server are required. The game starts in English; use the language selector to switch between English and Dutch. Your language choice and game progress are stored in the browser. Saves are separate for each browser and website address. **New game** resets your station.

## Command center

Emergencies and critical resource warnings appear in a fixed banner while you scroll. Choose **Go to mission** to jump to the mission panel. Use **Edit layout** to drag panels by their handles or move them with the arrow buttons; panels can be collapsed, and **Reset layout** restores the original order. Layout preferences are saved in the current browser separately from game saves.

## Morale

Station morale is the overall station value. Each crew member also has individual crew morale, which gradually approaches a target based on station morale, facilities and overcrowding. The two values are related but can differ.

## Crew health

An expired emergency injures a random crew member. Someone with less than 30 health cannot provide a role bonus. An active medic in a powered medical bay can treat a crew member for 10 materials, restoring 25 health and 15 morale. A canteen allows a morale break for 5 materials, restoring 15 morale, even without a medic.

## Audio

Use **Music** in the header to turn the original synthesized ambient soundtrack on or off. Browsers require you to click the button before music can play. The separate **Sound** button controls emergency alerts.

## Tutorial

The tutorial opens the first time you play and highlights the interface, including Sector command, fleet operations, crew care, alerts and layout editing. Use Next and Back to navigate, or skip it; reopen it any time with **Tutorial** in the header. The simulation pauses during the tour. Your tutorial preference is stored in this browser independently of save slots.

## Removing modules

Choose **Remove module** above the station grid, then select a built room and confirm. You recover half the original construction cost, rounded down. The core cannot be removed, and rooms cannot be removed if doing so would disconnect any remaining room from the core. Removing a room immediately affects its capacity, resources and workplaces. Choose **Exit demolition** to build again.

## Crew

Every crew member has energy, morale and an assignment. Each active engineer needs a generator to produce +1 energy per second. An assigned engineer with sufficient energy, morale and health can repair a damaged room without a generator, preventing a repair deadlock. Each active scientist needs a laboratory and produces +1 research per 10 seconds. An active medic needs a medical bay and increases the crew morale target by 8. Each room supports one worker; laboratories and medical bays need station energy. Roles without a free workplace have no bonus and do not lose energy working. Workers below 20 energy or morale provide no role bonus. Assign rest to recover energy; quarters speed up recovery and add capacity. Recruit crew for 30 materials when capacity permits, up to 12. Crew need oxygen and appear around the station.

## Save slots

Use **Save / Load** for up to 15 manual snapshots alongside the automatic save. Save, load or delete each slot; overwriting and loading require confirmation. Loading replaces the current automatic save, so save that game in another slot first if you want to keep it. Manual snapshots stay unchanged until you overwrite or delete them and do not simulate time while stored. Saves are local to the same browser and site address; clearing site data can remove them.

## Mission: restore the hypergate

Explore **Nexus** to locate the abandoned hypergate. Find components by exploring **Vega**, **Draco** and **Eos**, then build its three upgrades using materials and research. Research survey drives I and II to reach more distant systems. Complete the final upgrade to win. Your existing save can continue; if Nexus was previously discovered, the gate is already available.

Emergencies occur periodically: oxygen leaks and power faults hurt production, while pirate raids threaten your materials. Resolve an emergency for 20 materials before its timer runs out, or suffer the consequences. A warship can repel pirates instead, taking hull damage. Attacks become stronger as the gate is repaired. Emergencies pause while the game is closed; other resources continue to simulate as described below.

## How to play

- Build modules adjacent to your station, and manage energy, oxygen, materials and crew happiness.
- Send your mining ship out to collect materials. In the mining panel, upgrade cargo, thrusters and scanners up to three levels with materials. Cargo adds 10 materials per level; thrusters shorten trips by 4 seconds per level; scanners add 3 research per level. Mining laser research still adds 15 materials. Trip duration and rewards are fixed when it launches.
- Explore fifteen systems on the sector map. They offer several encounter types with choices; random encounters may also occur as time passes.
- Build a warship to fight pirates, repair it and send it on patrol. Combat damage varies, and a ship can be destroyed.
- Befriend merchants and trade materials for research. Research reactor, weapon, shield, survey drive and mining upgrades. Each upgrade shows its cost and how much research you have; gain research over time or through encounters.
- Keep oxygen above zero. If it stays at zero for 60 consecutive seconds, the game ends. Use **New game** to try again.

The simulation also advances while the page is closed or in the background, up to a maximum of eight hours each time it resumes. Encounters wait for your decision. Results are saved locally; clearing browser data can remove your save.

Complete optional contracts for extra materials and research. Each reward can be claimed once.

## Project files

- `index.html` — page structure
- `css/style.css` — presentation and animations
- `js/game.js` — station, resources, simulation and saving
- `js/crew.js` — individual crew, roles, needs and recruiting
- `js/mining.js` — mining ship upgrades and expeditions
- `js/command.js` — persistent alerts and panel layout
- `js/galaxy.js` — exploration, encounters, fleet and research
- `js/mission.js` — campaign objective and emergencies
- `js/saves.js` — manual save slots
- `js/tutorial.js` — guided tour
- `js/translations.js` — English and Dutch interface text

## Current scope

This is an early prototype. Crew movement is decorative; assigned roles, energy and morale affect the simulation; systems and encounter types are limited; playtime and balance still need playtesting. Combat and diplomacy are simplified, and there is no multiplayer.

## Sector command expansion

The Sector command panel provides a prototype of faction exchanges, additional ships, branch research, system information, room repairs, turn-based pirate combat and alternative victories. Each additional ship class can be sent on a timed independent mission from Fleet operations, with rewards based on its class. Some branches are prerequisites or have small bonuses. Crew gain experience and traits: hard workers tire more slowly, optimists resist stress effects, curious scientists produce more research, and experienced engineers produce extra energy. Stress affects morale. These features are still experimental and require playtesting.

Modes are selected at the beginning of a new game: relaxed and survival affect emergency frequency; sandbox removes the normal gate victory. Story is the default. Layout presets and optional alert sounds are available in the header.

## Fleet operations and planets

Select a discovered system under Sector command. Survey its planet for 10 research, collect surface materials once, and build an outpost for 50 materials to generate a recurring income. Fleet missions return after 30 seconds; rewards vary by ship class. Improve a faction relationship to 2 and pay 30 materials to sign a treaty with recurring benefits. These are simplified systems, not fully simulated fleets or colonies.

Hardcore uses only the current automatic save and blocks manual save/load while active. Custom mode lets you choose the emergency interval before the game starts. Modes can be chosen during the tutorial or immediately after a new game.

## v0.10.2

Manual save slots can be named. A crew member assigned as manager automatically rests workers at 30 energy and restores their previous assignment at 80; the manager also rests and resumes. After a victory select Continue playing to return to the same station. The core cannot be damaged or dismantled; it supplies 2 base energy. The Credits button identifies the game director, tester and code assistance. CSS and JavaScript are organized in folders; keep them when distributing the game.
