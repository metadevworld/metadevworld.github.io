# Sign-ups

The site has one sign-up form, on the hub's list page (`index.html#list`; `#join` opens it with MetaDevLand ticked). It saves to one private Google Sheet:
**MetaDevWorld sign-ups**, which only its owner can open. It has one row per sign-up: time, first name, email,
interests, languages, where they are in tech, the page it came from, and which form. Only email is required.
The pick lists live in `form.js`.

Visitors only see the form and a thank-you line. The Sheet stays private; the page never links to it.

Protection, all in `apps-script.gs`: anything that starts like a formula is saved as plain text, values are cut short,
emails must look like emails, a hidden field that only bots fill turns those sign-ups away, the same email is saved
once per 10 minutes, and no more than 20 sign-ups a minute are taken in all. These limits are rough but fine at this size.

## Turn it on (once)

1. Open the MetaDevWorld sign-ups Sheet. From its Extensions menu, open Apps Script.
2. Delete what's in the code box, paste in all of `apps-script.gs` from this folder, and save.
3. Press Deploy, then New deployment. Pick the type Web app.
   Set "Execute as" to Me and "Who has access" to Anyone. Press Deploy and allow the access Google asks for
   (it lets the script add rows to this one Sheet). Google may warn that it hasn't verified the app, because you wrote it
   yourself: choose Advanced, then go on to the project.
4. Copy the Web app URL (it ends in `/exec`) into `src/signup/endpoint.txt`, then run `node src/hub/build.js`
   and `node src/news/build.mjs`.

Until step 4, the form says "Sign-ups open soon. Check back here." and send nothing.

If you change `apps-script.gs` later, deploy again with Manage deployments > Edit > New version, so the URL stays the same.

## Send people here from another page

Link to the hub with `?from=` and a short name, for example `index.html?from=news#list` or
`https://metadevworld.com/?from=metadevland-demo#join`. The Sheet's "Signed up from" column records that name.
