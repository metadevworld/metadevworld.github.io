# metadevworld.github.io
Main website for MetaDevWorld courses and programs

## What's here

- `index.html`: the front page. It is the walkable world, a 3D MetaDevWorld: you land a ship on the home planet,
  walk your character, and fly to a planet for each project.
- `countdown/index.html`: the coming soon page with the countdown. Until the launch time, the front page sends
  visitors here. When the countdown reaches zero, this page says MetaDevWorld is open and steps into the front page.
- `launch.js`: the launch time, the one setting both pages read.
- `world/`: the files the walkable world uses (character, music, video clips, 3D library, fonts). The old address
  `/world/` forwards to the front page.
- `assets/`: the logo files and the floating planet on the countdown page.
- `server/dev.mjs`: the preview server for your computer.

## Run it on your computer

You need git and Node.js 18 or newer. There is nothing to install. From this repo's folder:

```bash
git checkout claude/walkable-world
node server/dev.mjs
```

Then open one of these. Stop the server with Ctrl+C. To use another port, run `node server/dev.mjs 3000`.

- http://localhost:8000/ is the front page as a visitor gets it: the countdown before the launch time, the walkable
  world after it.
- http://localhost:8000/?early is the walkable world right now, before the launch time. The `?early` on the end
  skips the countdown, here and on the live site.
- http://localhost:8000/countdown/ is the countdown page.

The world has to be opened through the server: opened straight from the folder, the browser blocks its character,
music and video files.

## The launch time

The launch time is the one line in `launch.js`, written with its offset from UTC (Detroit in winter is -05:00).
It's set to `2026-12-30T00:00:00-05:00`, midnight Eastern at the end of Tue Dec 29.

- Before that time, the front page shows the countdown.
- At zero, the countdown says MetaDevWorld is open and opens the walkable world. Nobody has to refresh.
- After that time, the front page is the walkable world.
- With the time left empty (`''`), the front page is always the walkable world and the countdown page just says
  coming soon.

To see what happens at zero, set the time in `launch.js` to a minute from now, open http://localhost:8000/ and wait.
Set it back afterwards.

## Countdown page

While the countdown runs, a playful line under it changes every few seconds. If a visitor comes back after the
launch time has changed, a note says the landing moved. If the page is open when a new launch time goes live, the
page picks up the new time within a few minutes, jumps to it and shows a note. That part only works through a
server or on the live site, not when the file is opened straight from the folder.

The MetaDevWorld planet floats in 3D at the top of the page (`assets/planet3d.js`, plain WebGL with no library).
If a browser can't draw it, the page shows the flat logo instead.

For the holidays the page has falling snow, string lights, snow on the countdown tiles and a snow drift, all in
the logo's colors. The snow stays still for visitors who turn motion down in their device settings.

While the countdown runs there is a tiny waiting game. Stars fall over the page, and a tap or a click catches
one. Lime stars are rare and count for three. The count sits above the clock and is kept in the visitor's own
browser, with a little cheer at 10, 25, 50 and 100 stars. The stars go away when the countdown ends, and they
appear in place instead of falling for visitors who turn motion down. The game is plain JavaScript inside
`countdown/index.html` and loads nothing new.

## Walkable world

The whole world is one page, `index.html`. The words on each planet are in the `PLACES` list near the top of its
script. What's in `world/`:

- `world/models/sample-character.glb`: the character you walk.
- `world/audio/devlog-backdrop-beat-soft.mp3`: the background music. It starts on the first tap; the round button
  at the bottom right, or the M key, switches it off.
- `world/clips/`: the three short videos the TV on the Media planet plays, each 17 seconds, 960 by 540, with no
  sound track (about 0.9 MB together). Their names and order are in the `CLIPS` list in `index.html`. To change
  what's on, replace the files or edit that list. MP4 files in H.264 play in every current browser.
- `world/vendor/three/`: the 3D library the world is drawn with (three.js 0.160.0), kept in the repo so the page loads it
  from this site. Its MIT license is in `world/vendor/three/LICENSE` and has to stay with the files.
- `world/fonts/`: the two fonts, Fredoka and Nunito, also served from this site. Their Open Font License texts sit
  beside them.

Everything the world needs is in this repo: it loads nothing from other sites, so it also runs with no internet
connection once the server is running. Its one link to another site is the YouTube button on the Media planet.

On the Media planet, walk up to the lounge and press **Sit down and watch**. The TV plays its clips while the
music carries on. The buttons flip channels, pause and stand you back up; on a keyboard, the left and right arrows
flip channels, Space pauses and Escape stands up. The clips only start loading when a visitor reaches the lounge.

A **Flat version** link sits under the Touch down button on the start screen, and on the message a visitor sees when
their browser can't run 3D. Both open `flat/`, the address set aside for the flat hub page. That page is not on
this branch, so until it is added at `flat/index.html` the link leads to a missing page. To send the link somewhere
else, change the two `href="flat/"` links marked `class="flat"` in `index.html`.
