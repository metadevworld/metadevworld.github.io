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
/* Email sign-ups: one shared form (src/signup/form.js), sent by /signup.js to the private sign-ups Sheet. See src/signup/README.md. */
const { formHTML } = require('../signup/form.js');
require('../signup/build.js')();
const signupList = formHTML({ id: 'le', form: 'MetaDevWorld list', source: 'hub', button: 'Join the list' });
const signupEarly = formHTML({ id: 'je', form: 'Brightloom early access', source: 'hub', checked: ['Brightloom'], button: 'Get early access' });
const out = fs.readFileSync(path.join(here, 'template.html'), 'utf8')
  .replace('{{LOCKUP}}', () => lockup).replace('{{ICON}}', () => big).replace('{{FOOTICON}}', () => foot)
  .replace('{{ART}}', () => icons + art).replace('{{SIGNUP_LIST}}', () => signupList).replace('{{SIGNUP_EARLY}}', () => signupEarly).replace('{{PROJECTS}}', () => projects);
fs.writeFileSync(path.join(here, '..', '..', 'index.html'), out);
console.log('index.html', out.length, 'bytes');
