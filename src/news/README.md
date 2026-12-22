# Patch Notes (MetaDevWorld newsletter), working site

## Preview it on your computer
From the repo folder, run `python3 -m http.server 8000` and open http://localhost:8000/news/index.html. Opening news/index.html straight from the folder works too.

## Add an issue
Each issue is one markdown file in issues/, named by its number (001.md, 002.md, ...). Chat or anyone else can write one; it only has to follow the template.
1. Copy templates/new-issue.md to issues/003.md (next number).
2. Fill in the top block and the stories. Each story starts with `## Headline`, then optional `id:`, `tag:`, `color:` (lime, cyan, pink or blank) and `quest: yes` lines.
3. Inside a story: plain paragraphs, `### Learn it: ...` and `### Try it` boxes, `::formula ...` for a formula, a fenced code block (gets a Copy button), `- ` bullets, and a `Sources:` line with [name](url) links.
4. Run `node src/news/build.mjs`, then commit the new issue file and the rebuilt /news folder together (GitHub Pages serves the built pages; it doesn't run the build). The finished site lands in /news at the top of the repo (home page with every issue, one page per issue, newest first), which is metadevworld.com/news once the site is live. The build stops and lists what to fix if a field is missing.

## Subscribing
Patch Notes has no form of its own. Its Join the list button opens the hub's one sign-up page (index.html?from=news#list), so the sign-ups Sheet records that the person came from the news. See src/signup/README.md.

## Other files
- site.json: name, tagline, cadence and subscribe wording.
- assets/: style.css (MetaDevWorld colours and fonts), site.js (copy buttons, the quest demos), logo.svg.
- Demos: put `<div data-demo="ranker" data-query="..."></div>` in an issue to use a built-in interactive demo from site.js. New demos are added there.
- /news is plain static files served by GitHub Pages with the rest of the site.
