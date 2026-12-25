# metadevworld.github.io

The MetaDevWorld website, served at https://metadevworld.com by GitHub Pages from the `main` branch.

For the holidays the page has falling snow, string lights, snow on the countdown tiles and a snow drift, all in
the logo's colors. The snow stays still for visitors who turn motion down in their device settings.

## Run it on your computer

You need git and Node.js 18 or newer. There are no packages to install.

```bash
git clone https://github.com/metadevworld/metadevworld.github.io.git
cd metadevworld.github.io
git checkout <branch you want to test>   # for example claude/hub-world
npm run dev
```

Then open these in your browser:

- Hub: http://localhost:8000/index.html
- Patch Notes: http://localhost:8000/news/index.html
- Sign-up page: http://localhost:8000/index.html#list
- Brightloom demo: http://localhost:8000/brightloom/index.html

`npm run dev` runs `server/dev.mjs`, a small preview server in plain Node. It uses port 8000, so it can run beside the Brightloom demo's `npm run dev` on 8787. Stop it with Ctrl+C. To use another port, run `node server/dev.mjs 3000`.

The built pages are committed, so you don't need to build anything just to look at the site.

## Change it and rebuild

GitHub Pages serves the files as they are and runs no build, so after any change in `src/`, run the build and commit the source and the rebuilt pages together. `npm run build` runs both builds at once.

| You changed | Run | It rewrites |
| --- | --- | --- |
| A planet, its words or its art (`src/hub/`) | `node src/hub/build.js` | `index.html`, `signup.js` |
| A Patch Notes issue (`src/news/`) | `node src/news/build.mjs` | everything in `news/` |
| The sign-up form or its script link (`src/signup/`) | `node src/hub/build.js` | `index.html`, `signup.js` |

Then refresh the page in your browser to see it.

## What's where

- `index.html`: the hub, a little universe where each project is a planet. Built from `src/hub/`:
  - `projects.js`: the planets and what each one says
  - `art.js`: the planet drawings
  - `template.html`: the page itself
  - `icons.gen.js`: written by the build, don't edit it
- `news/`: Patch Notes, built from `src/news/`. See `src/news/README.md` for adding an issue.
- `signup.js` and `src/signup/`: the one sign-up form. See `src/signup/README.md`.
- `assets/`: MetaDevWorld logo and icon SVGs.
- `brightloom/index.html`: the free Brightloom demo, one ready-made page built in the Brightloom game repo; see below.
- `server/dev.mjs` and `package.json`: the local preview server and the `npm run dev` / `npm run build` commands.
- `CNAME`: the custom domain. Leave it in place, or the domain stops working.

## Brightloom demo

`brightloom/index.html` is the free demo: Brightloom Village plays, Willowbrook Commons shows as locked, Sensei is in her own window,
and every Join early access link opens this site's sign-up page. The hub's Play free button opens it. It's one ready-made page,
so this site needs nothing from the game repo to serve it.

The page is built in the Brightloom game repo, on its `claude/public-demo` branch (see "The free demo" in that repo's README).
To update it, clone the game repo next to this one and run, from the game repo's folder:

```bash
node tools/build-demo.mjs --site --join '../index.html?from=brightloom-demo#join' --out ../metadevworld.github.io/brightloom/index.html
```

Then commit the new `brightloom/index.html` here.

## Email sign-ups

The site has one sign-up form, on the hub's list page; Patch Notes and the Brightloom demo link to it. It saves to a
private Google Sheet through a small Google Apps Script. Until the script is deployed and its link is in
`src/signup/endpoint.txt`, the form says sign-ups open soon. `src/signup/README.md` has the steps.

## Put a change live

Merge the pull request into `main`. GitHub Pages publishes `main` within a few minutes; refresh metadevworld.com to check.
