# Orbit Haven 🚀

Orbit Haven is a browser-based space station management and exploration game inspired by space strategy games. Build a station, explore a sector, meet alien civilizations and defend your crew.

## Getting started

Open `index.html` in a modern browser. No installation, build tools or server are required. The game starts in English; use the language selector to switch between English and Dutch. Your language choice and game progress are stored in the browser. Saves are separate for each browser and website address. **New game** resets your station.

## Tutorial

The tutorial opens the first time you play and highlights each part of the interface. Use Next and Back to navigate, or skip it; reopen it any time with **Tutorial** in the header. The simulation pauses during the tour. Your tutorial preference is stored in this browser independently of save slots.

## Save slots

Use **Save / Load** for up to 15 manual snapshots alongside the automatic save. Save, load or delete each slot; overwriting and loading require confirmation. Loading replaces the current automatic save, so save that game in another slot first if you want to keep it. Manual snapshots stay unchanged until you overwrite or delete them and do not simulate time while stored. Saves are local to the same browser and site address; clearing site data can remove them.

## Mission: restore the hypergate

Explore **Nexus** to locate the abandoned hypergate. Find components by exploring **Vega**, **Draco** and **Eos**, then build its three upgrades using materials and research. Research survey drives I and II to reach more distant systems. Complete the final upgrade to win. Your existing save can continue; if Nexus was previously discovered, the gate is already available.

Emergencies occur periodically: oxygen leaks and power faults hurt production, while pirate raids threaten your materials. Resolve an emergency for 20 materials before its timer runs out, or suffer the consequences. A warship can repel pirates instead, taking hull damage. Attacks become stronger as the gate is repaired. Emergencies pause while the game is closed; other resources continue to simulate as described below.

## How to play

- Build modules adjacent to your station, and manage energy, oxygen, materials and crew happiness.
- Send your mining ship out to collect materials. Upgrade it with research.
- Explore nine systems on the sector map. They offer several encounter types with choices; random encounters may also occur as time passes.
- Build a warship to fight pirates, repair it and send it on patrol. Combat damage varies, and a ship can be destroyed.
- Befriend merchants and trade materials for research. Research reactor, weapon, shield, survey drive and mining upgrades. Each upgrade shows its cost and how much research you have; gain research over time or through encounters.
- Keep oxygen above zero. If it stays at zero for 60 consecutive seconds, the game ends. Use **New game** to try again.

The simulation also advances while the page is closed or in the background, up to a maximum of eight hours each time it resumes. Encounters wait for your decision. Results are saved locally; clearing browser data can remove your save.

Complete optional contracts for extra materials and research. Each reward can be claimed once.

## Project files

- `index.html` — page structure
- `style.css` — presentation and animations
- `game.js` — station, resources, simulation and saving
- `galaxy.js` — exploration, encounters, fleet and research
- `mission.js` — campaign objective and emergencies
- `saves.js` — manual save slots
- `tutorial.js` — guided tour
- `translations.js` — English and Dutch interface text

## Current scope

This is an early prototype. Crew animation is decorative rather than individual crew simulation; systems and encounter types are limited; playtime and balance still need playtesting. Combat and diplomacy are simplified, and there is no multiplayer.
