/* Builds the site's index.html from template.html, art.js, projects.js and the SVGs in assets/.
   Run from anywhere: node src/hub/build.js */
'use strict';
const fs = require('fs'), path = require('path');
const here = __dirname, logo = path.join(here, 'assets', 'logo');
const clean = (s, prefix) => s
  .replace(/<metadata>[\s\S]*?<\/metadata>/g, '')
  .replace(/\s*xmlns:c2pa="[^"]*"/, '')
  .replace(/<svg[^>]*>/, t => t.replace(/\s(width|height)="\d+"/g, ''))
  .replace(/id="front"/g, `id="${prefix}-front"`).replace(/url\(#front\)/g, `url(#${prefix}-front)`);
const lockup = clean(fs.readFileSync(path.join(logo, 'metadevworld-lockup.svg'), 'utf8'), 'lk')
  .replace('<svg ', '<svg role="img" aria-label="MetaDevWorld" ')
  .replace('<path fill="#2a1030" d=', '<path class="wm-ink" fill="#2a1030" d=');
const icon = clean(fs.readFileSync(path.join(logo, 'metadevworld-icon.svg'), 'utf8'), 'ic');
const big = icon.replace('<svg ', '<svg class="big" aria-hidden="true" ');
const foot = clean(fs.readFileSync(path.join(logo, 'metadevworld-icon.svg'), 'utf8'), 'ft').replace('<svg ', '<svg aria-hidden="true" ');
const iconDir = path.join(here, 'assets', 'icons');
const inner = name => fs.readFileSync(path.join(iconDir, name + '.svg'), 'utf8')
  .replace(/<metadata>[\s\S]*?<\/metadata>/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  .replace(/id="([^"]+)"/g, 'id="$1__K__"').replace(/url\(#([^)]+)\)/g, 'url(#$1__K__)');
const icons = 'var MDW_ICONS = ' + JSON.stringify({ fashionPlanet: inner('fashion-planet'), jacket: inner('letterman-jacket'), lipstick: inner('lipstick') }) + ';\n';
fs.writeFileSync(path.join(here, 'icons.gen.js'), icons + "if (typeof module !== 'undefined') module.exports = MDW_ICONS;\n");
const art = fs.readFileSync(path.join(here, 'art.js'), 'utf8').replace("if (typeof module !== 'undefined') module.exports = MDW_ART;", '');
const projects = fs.readFileSync(path.join(here, 'projects.js'), 'utf8').replace("if (typeof module !== 'undefined') module.exports = MDW_PROJECTS;", '');
/* Email sign-ups. Paste a newsletter platform's embed code into signup-list-embed.html (the MetaDevWorld list)
   or signup-early-embed.html (Brightloom early access) and build again. Until then the form says sign-ups open soon. */
const embed = name => { const f = path.join(here, name); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim() : ''; };
const soon = (id, label) => `<form class="form" data-signup-soon><label for="${id}">Email</label><input id="${id}" type="email" required autocomplete="email" placeholder="you@example.com"><button class="btn pri" type="submit">${label}</button><p class="msg" role="status"></p></form>`;
const signupList = embed('signup-list-embed.html') || soon('le', 'Join the list');
const signupEarly = embed('signup-early-embed.html') || soon('je', 'Get early access');
const out = fs.readFileSync(path.join(here, 'template.html'), 'utf8')
  .replace('{{LOCKUP}}', () => lockup).replace('{{ICON}}', () => big).replace('{{FOOTICON}}', () => foot)
  .replace('{{ART}}', () => icons + art).replace('{{SIGNUP_LIST}}', () => signupList).replace('{{SIGNUP_EARLY}}', () => signupEarly).replace('{{PROJECTS}}', () => projects);
fs.writeFileSync(path.join(here, '..', '..', 'index.html'), out);
console.log('index.html', out.length, 'bytes');
