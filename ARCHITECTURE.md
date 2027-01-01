# How Giants of Mozambique works

A web page that draws the real coast of Mozambique in 3D, flies you along it, and judges the pictures you take. It is all static files: no server, no build step, no accounts. Read this first, then `docs/js/main.js`, which wires everything together.

![How the parts fit together](architecture/how-it-works.png)

## From opening the page to a picture in the notebook

1. **The page opens.** `docs/index.html` checks for WebGL 2, shows a loading bar and starts `js/main.js`. The import map in the page points `three` at the copy in `docs/lib`.
2. **`boot()` builds the world.** It loads your saved notebook (`store.js`), picks a quality level, then creates the renderer (`render.js`), the line of flight (`flight.js`) and the land (`world/terrain.js`). Then it loads each file in the `MODULES` list, calls its `create(ctx)`, and collects what comes back into one list, `game.items`.
3. **The title page.** `chooser.js` shows one flight at a time: a map of the country, a picture and a button. A flight other than the loaded one loads the page again and then takes off by itself. While it shows, `rehearse()` draws each kind of animal once out of sight, so that nothing stutters when you first meet it.
4. **Take off.** The mode goes from `title` to `fly`, and on landing to `landed`.
5. **You press the button.** `player.js` calls `shutter()` in `main.js`. It copies the picture off the screen as a 1080 by 720 JPEG and asks `photo.js` to judge it.
6. **The picture is kept.** Every frame goes on the camera roll. If it shows a subject and beats your best one, it also goes in the notebook.

## One game, several flights

`which.js` decides which flight this is: `?place=` in the address, else the last one chosen, else the first in its list. Everything that belongs to one flight is in `docs/places/<name>/`:

| File | What is in it |
|---|---|
| `place.js` | origin, light, the list for the notebook, where the animals are, the pilot's places |
| `people.js` | who is on the beaches and in the boats |
| `sites.js`, `airfield.js` | the landmarks and the airport |
| `en.js`, `pt.js` | its words, with the same keys in both |
| `data/` | its map, see below |

`i18n.js` puts these words on top of the shared ones in `js/text/`. What the pilot says travels as a pair, `{ en, pt }`, so that a caption can be turned over with one tap. `store.js` keeps a notebook for each flight. To add a flight: a file in `tools/pipeline/places/`, run the pipeline with `PLACE=<name>`, make the folder above, and add the name to `PROVINCES` in `which.js`, with four lines for the title page under `flights` in `js/text/`. The title page also wants two pictures in the folder, `card.jpg` (960 × 600) and `card-small.jpg` (256 × 160), and the place on the map, which `tools/pipeline/country.py` works out.

Inland flights have a few options of their own. In the pipeline: `LAKE` and `DATUM` (a lake that plays the part of the sea, and its height), `level(x, z)` (a second water that stands lower, such as the river below a dam), `SIGMA` (tighter circles) and `CLEAR_BY` (how close to the ground she may fly between mountains). In `place.js`: `savanna`, `mountains` (steep ground is bare rock, and the skyline hides the sun), `level` with `levelGLSL` (the same second water, for the game), and `trees` (how many stand in the open, and their tones). See Gorongosa and Cahora Bassa. For mountains there are also `CLIMB` in the pipeline (metres above the field after eleven kilometres) and, in `place.js`, `granite` (smooth domes with dark streaks instead of layered rock), `open(x, z)` (ground on which the scatter plants nothing, such as a tea field) and `santaAt` (a pond of your own choice for him). `strand(..., { inland: true })` places people away from any shore. `tools/pipeline/places/gurue.py` and `docs/places/gurue/fields.js` (rows of tea and macadamia grown from the outlines of the map) are the example. For a dry season there are `COPPER = True` in the pipeline (the picture keeps its reds) and, in `place.js`, `copper` (the share of trees that have turned) and `bars` (nothing grows on sandbanks). A river can play the part of the lake although it falls on its way: `level` then follows the valley, see `docs/places/niassa/water.js`. `HIGH` in the pipeline lifts the line where she should look at something from above, such as the people on a summit, and `stony` in `place.js` is the height above which the grey of the picture is bare stone; see Chimanimani. A real lake: `LAKE = 'map'` with `SHORE` takes the water from the map, and `WET` lists boxes where a lagoon of the picture is kept as water. In `place.js`, `tideless` keeps the wet sand narrow, `soft` leaves out bare cliffs, and `nests`, `rocks`, `flies`, `lamps` and `otters` place the life of `js/life/lake.js`; see Lake Niassa. `hours` of an afternoon flight are clock hours.

## The parts

| Part | Files in `docs/js` | What it does |
|---|---|---|
| Conductor | `main.js` | starts everything, owns the clock, the modes and the saved state |
| Flight | `flight.js` | moves the plane along `route.json`, one point every 100 m, and flies the circles |
| You | `player.js` | mouse, keys and touch; where you look, the zoom, the raised camera |
| Judge | `photo.js` | what is in the frame, the focus, the stars |
| Pilot | `pilot.js` | what Tia Celeste says, the place names, the hints |
| Land and sea | `world/` | map tiles, ground, waves, spray |
| Animals | `life/` | `fish.js` (everything that swims, except whales), `tracks.js` (what turtles leave on the beach, and one still on her way: `tracks` in `place.js`), `whales.js`, `birds.js`, `shore.js` |
| Places and people | `scenery/`, `secrets.js` | airport, lighthouse, houses, trees, boats, surfers, one surprise |
| Picture | `render.js`, `render/` | sun, sky, haze, depth of field, the final image |
| Aeroplane | `cockpit.js`, `cockpit/` | the cabin around you and the plane on the title page |
| Title page | `chooser.js`, `country.js` | the map of Mozambique, the pictures, the choice of a flight |
| Screens | `ui.js`, `place.js` | viewfinder, notebook, map, credits |
| The rest | `audio.js`, `store.js`, `app.js`, `sw.js` | sound, saving, phones, playing offline |

`shared.js` holds the values all of them read, such as the time, the sun and the quality level.

**The one contract that matters** is the item. A module returns `{ items, update }`, and each item is one thing you can photograph:

```js
{ id, center, reach, size, points(), facing(), special, visible, update(dt, t, env) }
```

`reach` is how close the plane must be before it wakes, `points()` gives a few places on its body with the head first, and `special` is true during its great moment, such as a leap. The judge, the pilot and the main loop know nothing else about an animal.

## One frame

`frame(dt)` in `main.js` runs each time the browser draws:

1. `flight.update` moves the plane. She slows down when something you have not photographed well is near.
2. `player.update` points the camera.
3. `photo.update` finds what is in the viewfinder and focuses on it.
4. `world(dt)` sets the sun, moves the waves, streams the land, and updates the items within reach and then the modules.
5. Sound, the pilot and the numbers on the screen follow.
6. `view.render` draws it.

A module that throws an error is switched off and the flight goes on, so look in the console if something is missing. If frames take too long, `pace()` lowers the picture quality.

## Where the map comes from

The game only reads finished files from `docs/places/<name>/data`. World units are metres: x east, y up, z south, with an origin of its own for each flight (`origin` in `place.js`).

| In `data` | What it is |
|---|---|
| `route.json`, `index.json` | the line of flight; the list of tiles that exist |
| `c`, `x`, `h` | tiles 4096 m wide: satellite colour, distance to the shore and kind of ground, heights |
| `f`, `o`, `g` | tiles 1024 m wide: finer heights, houses, roads and gardens |
| `m`, `far.*`, `farx.webp` | tarred roads for the cars; one coarse sheet out to the horizon |

They were made once by the Python scripts in `tools/pipeline`, in this order, with `PLACE` set to the name of the flight:

1. `overture.py` reads coast, water, roads and buildings (OpenStreetMap and others). `rivers.py`, only for a flight with `RIVERS`, adds the rivers that the map knows only as a line, from the satellite picture, and cuts every river into pieces of 400 m, each with its own level.
2. `land.py` works out what is land and how far everything is from the shore.
3. `route.py` draws the line of flight along that shore.
4. `cells.py` makes the large tiles from Sentinel-2 colour and Copernicus heights.
5. `fine.py`, `ground.py` and `roads.py` make the small tiles, the horizon sheet and the roads.
6. `clouds.py` takes clouds off the open sea of the horizon sheet (only where the place asks for it).
7. `skyline.py`, for a flight over a big city (`SKYLINE` in its file): a plain box for every tall or large building, `data/skyline.bin`, drawn by `js/scenery/skyline.js` far beyond the houses of `towns.js`. `city` in `place.js` says where the ground keeps the satellite's colours. Cars on a bridge or a road of a landmark: `S.traffic(path, lanes, far, gap)` in `js/scenery/landmarks.js` drives them; `S.cars` is for parked ones.

Three more things a file in `places/` may say: `BAYS` (points inside lagoons that people know as a bay, with beaches and boats of their own), `LANDING_Y` (the height of the landing field, where the game's ground differs from the map's) and `SLOPE` (a strip that is not level).
8. `bay.py` marks the bays as sheltered water. Run it again after `cells.py`.

`scans.py`, `nature.py` and `palm.py` made the ground, plants and rocks in `docs/assets`. The raw downloads (`raw/`) are not in this repository, so running the pipeline again means fetching them first.

## How animals are placed

By hand, and nearly all relative to the flight. `place.js` holds places such as `{ km: 16.4, right: 330 }`: 16.4 km along the line and 330 m to the right of it, or to the left if negative. Only the monkeys, the beaches and the landmarks are given in world metres. Every line goes out and comes home, with the coast in the right-hand window for as much of it as possible. Movement is code with some chance in it, so no two flights are quite the same.

## How a photo is recognised

There is no image model. The game put the animals there, so it knows where they are:

1. `measure()` projects each item's `points()` through the camera to see how much of it is in the frame, how large, and which way it faces.
2. For the best three candidates, the graphics card reads the depth at those points. If something nearer covers them, the subject is hidden.
3. `judge()` scores size, framing, clear view, sharpness, pose, light and the special moment out of 100. From 38, 58, 74 and 86 points a picture earns 2, 3, 4 and 5 stars. The fifth star also needs the special moment, or everything else right.

## Where pictures are stored

In the browser, in an IndexedDB database called `giants-of-tofo`. `state` holds the notebook, the settings and how far you have flown. `roll` holds the last 60 frames. Nothing is uploaded. Another browser or device starts with an empty notebook, and clearing the site's data deletes it.

## Common changes

**Move an animal, or add another group of one we have.** Change or add a row in the places list of its file. In `life/fish.js` and `life/birds.js` that list is `SITES`.

**Add a new sea animal.**

1. `subjects.js`: add a line with its `id`, name, size, how rare it is, where to look and its special moment. The notebook page appears by itself.
2. `life/fish.js`: add its shape and skin to `K`, a function that moves it (copy `turtles`, the simplest), its places to `SITES`, and the pair to the list in `create()`.
3. `life/fish.js`: add a sentence for it to `LINES`. This one is required: without it the file's own update fails when the animal comes near, and is switched off.
4. `pilot.js`: add its short call to `COLD`, or she will never point it out.
5. `data/facts.json` and `research/tofo-wildlife.json`: a fact for the notebook, and where it came from.

Look at the model alone at `/docs/studio.html?m=life/fish&model=whale_shark&dist=20&water=1`, and at a spot on the route at `/docs/index.html?dev&s=16&look=-90,-18&fov=20`. There `s` is kilometres and `look` is degrees from the nose, right being negative.

**Change the credits.** Names and roles are in `TEAM` in `docs/js/place.js`. The sources are in `about()` in `docs/js/ui.js`, in `README.md`, and in `docs/assets/sound/CREDITS.md` for recordings.

**Change the title, the pilot's name or the loading lines.** Also `docs/js/place.js`.

## Good to know

- Run it with `python3 tools/serve.py`. Opening `index.html` as a file does not work, because browsers block modules there.
- The code is dense, with long lines. Most files start with a comment that says what they are for.
- `CONTRACT.md` has the full rules for a module. It still speaks of a morning flight in places, but the game now flies from mid-afternoon to sunset (`render/palette.js`).
