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

The hub has two sign-up forms: the MetaDevWorld list and Brightloom early access.
Paste a newsletter platform's embed code into `src/hub/signup-list-embed.html` or
`src/hub/signup-early-embed.html` and rebuild. Until a file has embed code, its form
tells visitors sign-ups open soon and collects nothing.

## News

`/news` is Patch Notes, the MetaDevWorld newsletter, built from `src/news/`.
See `src/news/README.md` to add an issue or turn on its subscribe form, then run `node src/news/build.mjs`.
