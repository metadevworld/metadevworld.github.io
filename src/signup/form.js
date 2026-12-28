/* One sign-up form for every MetaDevWorld page. Used by src/hub/build.js and src/news/build.mjs.
   formHTML() writes the form; /signup.js (made by build.js here) sends it.
   The site keeps one sign-up form, on the hub's list page. Other pages link to it with
   index.html?from=<page>#list (or #join to tick MetaDevLand), and the Sheet records the from value. */
'use strict';
const INTERESTS = ['MetaDevLand', 'Sparkle.exe RP', 'Free freeCodeCamp Bootcamp', 'Tech Tykes', 'SeekWare', 'fullydeveloped.io', 'Koding Kreations', 'Patch Notes news'];
const LANGUAGES = ['JavaScript / TypeScript', 'Python', 'Java', 'C# / .NET', 'Go', 'Rust', 'C / C++', 'Swift / Kotlin', 'Other'];
const LEVELS = ['Student or learning to code', 'Early career engineer', 'Mid career engineer', 'Senior engineer', 'Tech startup founder', 'Other'];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* id: short unique prefix for this form on its page. form: what this form is, saved in the Sheet (e.g. "list").
   source: where it sits, saved in the Sheet (defaults to the page's own path). checked: interests ticked to start.
   button: the button's words. cls: the form's class on that page. */
function formHTML({ id, form, source = '', checked = [], button = 'Sign up', cls = 'form' }) {
  const pick = (type, name, t, on) => `<label class="pick"><input type="${type}" name="${name}" value="${esc(t)}"${on ? ' checked' : ''}> ${esc(t)}</label>`;
  const boxes = INTERESTS.map(t => pick('checkbox', 'interests', t, checked.includes(t))).join('');
  const langs = LANGUAGES.map(t => pick('checkbox', 'languages', t, false)).join('');
  const levels = LEVELS.map(t => pick('radio', 'level', t, false)).join('');
  return `<form class="${esc(cls)} mdw-signup" data-mdw-signup data-form="${esc(form)}"${source ? ` data-source="${esc(source)}"` : ''} novalidate>` +
    `<label for="${id}-n">First name <span class="opt">(optional)</span></label><input id="${id}-n" name="name" type="text" autocomplete="given-name" maxlength="80">` +
    `<label for="${id}-e">Email</label><input id="${id}-e" name="email" type="email" required autocomplete="email" maxlength="200" placeholder="you@example.com">` +
    `<fieldset class="picks"><legend>What would you like to hear about?</legend>${boxes}</fieldset>` +
    `<fieldset class="picks"><legend>Languages you code in or want to learn <span class="opt">(optional)</span></legend>${langs}</fieldset>` +
    `<fieldset class="picks"><legend>Where are you in tech? <span class="opt">(optional)</span></legend>${levels}</fieldset>` +
    `<div class="hp" aria-hidden="true"><label for="${id}-w">Leave this empty</label><input id="${id}-w" name="website" type="text" tabindex="-1" autocomplete="off"></div>` +
    `<button class="btn pri" type="submit">${esc(button)}</button><p class="msg" role="status"></p></form>`;
}
module.exports = { INTERESTS, LANGUAGES, LEVELS, formHTML };
