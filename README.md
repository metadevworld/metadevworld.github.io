# metadevworld.github.io
Main website for MetaDevWorld.

## Hub world

`index.html` is the MetaDevWorld hub: a little universe where each project is a planet.
It is built from `src/hub/`:

- `projects.js`: the planets and what each one says
- `art.js`: the planet drawings
- `template.html`: the page
- `assets/`: logo and icon SVGs

To rebuild after a change: `node src/hub/build.js`

### Email sign-ups

The site has one sign-up form, on the hub's list page; Patch Notes and the Brightloom demo link to it. It saves to a
private Google Sheet through a small script. See `src/signup/README.md` to turn it on. Until then the form says sign-ups open soon.

## News

`/news` is Patch Notes, the MetaDevWorld newsletter, built from `src/news/`.
See `src/news/README.md` to add an issue, then run `node src/news/build.mjs`.
