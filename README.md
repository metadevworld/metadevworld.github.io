# metadevworld.github.io
Main website for MetaDevWorld courses and programs

## Coming soon page

`index.html` is a coming soon page with a countdown. The launch time is the one `LAUNCH` setting near the
bottom of the file, written with its offset from UTC (Detroit in winter is -05:00). When the countdown
reaches zero, the page says MetaDevWorld is open and asks visitors to refresh. It's set to
`2026-12-30T00:00:00-05:00`, midnight Eastern at the end of Tue Dec 29.

While the countdown runs, a playful line under it changes every few seconds. If a visitor comes back after the
launch time has changed, a note says the landing moved. If the page is open when a new `LAUNCH` goes live, the
page picks up the new time within a few minutes, jumps to it and shows a note. That part only works on the live site,
not when the file is opened straight from the folder.

The MetaDevWorld planet floats in 3D at the top of the page (`assets/planet3d.js`, plain WebGL with no library).
If a browser can't draw it, the page shows the flat logo instead.

For the holidays the page has falling snow, string lights, snow on the countdown tiles and a snow drift, all in
the logo's colors. The snow stays still for visitors who turn motion down in their device settings.

While the countdown runs there is a tiny waiting game. Stars fall over the page, and a tap or a click catches
one. Lime stars are rare and count for three. The count sits above the clock and is kept in the visitor's own
browser, with a little cheer at 10, 25, 50 and 100 stars. The stars go away when the countdown ends, and they
appear in place instead of falling for visitors who turn motion down. The game is plain JavaScript inside
`index.html` and loads nothing new.

## Run it on your computer

The page is one file with nothing to build or install. Open `index.html` in a browser, straight from the folder.
To see the open message, set `LAUNCH` to a time that has passed, reload, then set it back.
