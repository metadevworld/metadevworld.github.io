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
