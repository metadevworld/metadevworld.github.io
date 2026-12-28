# metadevworld.github.io
Main website for MetaDevWorld courses and programs

## Coming soon page

`index.html` is a coming soon page with a countdown. The launch time is the one `LAUNCH` setting near the
bottom of the file, written with its offset from UTC (Detroit in winter is -05:00). When the countdown
reaches zero, the page says MetaDevWorld is open and asks visitors to refresh. It's set to
`2026-12-29T00:00:00-05:00`, midnight Eastern at the end of Mon Dec 28.

While the countdown runs, a playful line under it changes every few seconds. If a visitor comes back after the
launch time has changed, a note says the landing moved. If the page is open when a new `LAUNCH` goes live, the
page picks up the new time within a few minutes, jumps to it and shows a note. That part only works on the live site,
not when the file is opened straight from the folder.

The MetaDevWorld planet floats in 3D at the top of the page (`assets/planet3d.js`, plain WebGL with no library).
If a browser can't draw it, the page shows the flat logo instead.

For the holidays the page has falling snow, string lights, snow on the countdown tiles and a snow drift, all in
the logo's colors. The snow stays still for visitors who turn motion down in their device settings.

## Run it on your computer

The page is one file with nothing to build or install. Open `index.html` in a browser, straight from the folder.
To see the open message, set `LAUNCH` to a time that has passed, reload, then set it back.

## Walkable world (preview)

`world/index.html` is a 3D MetaDevWorld you can walk around: you land a ship on the home planet, walk your
character, and fly to a planet for each project. It lives at `/world/`. The front page is unchanged.

Run it on your computer (git and Node.js 18 or newer, no packages to install), from this repo's folder:

```bash
git checkout claude/walkable-world
node server/dev.mjs
```

Then open http://localhost:8000/world/. Stop the server with Ctrl+C. To use another port, run
`node server/dev.mjs 3000`. The world has to be opened through the server: opened straight from the folder, the
browser blocks its character and music files.

What's in the folder:

- `world/index.html`: the whole world, one page. The words on each planet are in the `PLACES` list near the top of its script.
- `world/models/sample-character.glb`: the character you walk.
- `world/audio/devlog-backdrop-beat-soft.mp3`: the background music. It starts on the first tap; the round button
  at the bottom right, or the M key, switches it off.

- `world/vendor/three/`: the 3D library the world is drawn with (three.js 0.160.0), kept in the repo so the page loads it
  from this site. Its MIT license is in `world/vendor/three/LICENSE` and has to stay with the files.
- `world/fonts/`: the two fonts, Fredoka and Nunito, also served from this site. Their Open Font License texts sit
  beside them.

Everything the world needs is in this repo: it loads nothing from other sites, so it also runs with no internet
connection once the server is running.

A **Flat version** link sits under the Touch down button on the start screen, and on the message a visitor sees when
their browser can't run 3D. Both open the site's front page (`../`). To send them somewhere else, change the two
`href="../"` links marked `class="flat"` in `world/index.html`.
