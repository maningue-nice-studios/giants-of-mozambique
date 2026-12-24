# Giants of Tofo

An open window, a long lens, and the sea off Tofo in the late afternoon sun. You sit in the right-hand seat of a small two-seater. Tia Celeste flies. She takes off from Inhambane, follows the real coast past Tofinho, Tofo and the Barra lighthouse, turns out over the reefs, and brings you home across Inhambane Bay. All you have to do is work the camera. Find the whale shark first.

There are 23 subjects for the notebook in a December flight: whale sharks, manta rays, turtles, dolphins, flamingos, monkeys, dhows, surfers and more. Humpback whales come from June to October, so they are only there when you choose August in the settings.

It runs in a browser on a laptop, tablet or phone. Nothing to install. Your pictures stay on your own device.

## Credits first

This game is built on **[Cape of Good Shots](https://github.com/karischoonbee/overstrand_photography_sim) by [karischoonbee](https://github.com/karischoonbee)**, the same kind of flight along the south coast of Africa: the aeroplane, the pilot, the sea, the light, the notebook and most of the engine come from there, and so do the ground scans and every sound recording, which are used here unchanged. That game is based on **[Mabamba](https://github.com/soldierinwhite/mabamba) by [soldierinwhite](https://github.com/soldierinwhite)**, a photo safari by canoe through a papyrus swamp in Uganda. The renderer, the sky and light, the depth of field, the way photographs are judged, the foundations of the sound engine and the test tools began there. If you like this one, go and play those two.

What was changed for this version, in December 2026: the place and all its map data, the line of flight, the animals, people, towns and landmarks, the pilot, the light of the afternoon, and the words.

The people who made this version are named in the game under Notebook, Credits. Their names live in one place: `TEAM` in `docs/js/place.js`.

## Play it on your own computer

You need Python 3, which a Mac offers to install the first time you ask for it.

```
python3 tools/serve.py
```

Then open http://localhost:8777/docs/ in Chrome, Edge, Firefox or Safari.

## Put it on the web

`docs/` is the whole site. On GitHub: Settings, Pages, Deploy from a branch, then the branch and the folder `/docs`. Nothing has to be built and there is no server.
`python3 tools/pack_play.py OUTDIR` writes the same game in about a hundred files, for places that do not take many.

## Controls

| | Mouse and keyboard | Touch |
|---|---|---|
| Look around | Mouse | Drag |
| Raise or lower the camera | Space or right button | Camera button |
| Zoom 150-1200 mm | Wheel | Pinch or slider |
| Take a picture, hold for a burst | Click | White button |
| Hold steadier | Shift | |
| Fly on faster | Hold F | Hold the double arrow |
| Circle here | C | Circle button |
| Ask Tia Celeste | H | Speech button |
| Notebook, map, camera roll | J | Book button |

Quiet stretches go by quickly and she slows down when there is something to see. The map in the notebook takes you straight to any place.

## How real is it?

The coastline, beaches, bay, towns and distances are real, at full scale: a flight of 106 km.

- **Satellite pictures**: Sentinel-2, 2026. Contains modified Copernicus Sentinel data 2026.
- **Heights**: Copernicus DEM GLO-30. Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.
- **Coastline, buildings, roads**: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) and the Overture Maps Foundation, available under the Open Database License (ODbL), with building footprints by Microsoft ([Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints), ODbL) and Google. The files in `docs/data/o`, `docs/data/m`, `docs/data/g` and the shoreline masks are derived from them and are offered under the ODbL too.
- **The sun** follows its true path for Tofo.
- **Wildlife**: which animals, where and when comes from published sources, collected in [`research/`](research). How many you meet in one flight is luck, and this is a very lucky one: divers near Tofo now see far fewer whale sharks and mantas than twenty years ago.

Tia Celeste and her aeroplane are made up.

## How it is made

**[ARCHITECTURE.md](ARCHITECTURE.md) explains how it works, with a drawing.** Plain JavaScript modules and [three.js](https://threejs.org) (MIT), no build step, no server, no accounts. Ground, plants and rocks are scans by [Poly Haven](https://polyhaven.com) (CC0). The animals, people, houses, boats, palms, the camera sounds and the music are made by code. The aeroplane, the air, the sea and some of the voices are recordings under CC0, public domain or CC BY 4.0, listed with their makers in [`docs/assets/sound/CREDITS.md`](docs/assets/sound/CREDITS.md). Lettering: Big Shoulders Display and Instrument Sans (SIL Open Font License).

```
docs/            the game, ready for GitHub Pages
docs/js/world    land, sea, spray
docs/js/life     animals
docs/js/scenery  landmarks, towns, people
docs/js/render   sky, light, haze, lens
docs/data        satellite colour, heights, shore distance, buildings, the flight line
docs/assets      scanned surfaces, plants and rocks
tools/pipeline   how docs/data and docs/assets were made from the public sources
research/        facts and sources
ARCHITECTURE.md  how it works, from opening the page to a picture in the notebook
CONTRACT.md      the rules a module has to keep
BACKLOG.md       ideas for later
```

Made with [Claude Code](https://claude.com/claude-code), December 2026.

## Licence

[GNU General Public License v3.0](LICENSE), the same as Cape of Good Shots and Mabamba. The map data in `docs/data` keeps the terms of its sources listed above.
