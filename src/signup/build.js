/* Writes /signup.js from client.js and endpoint.txt. The hub and news builds run this; you can also run node src/signup/build.js. */
'use strict';
const fs = require('fs'), path = require('path');
module.exports = function buildSignup() {
  const f = path.join(__dirname, 'endpoint.txt');
  const url = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim() : '';
  if (url && !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)) throw new Error('endpoint.txt should hold one web app address ending in /exec');
  const js = fs.readFileSync(path.join(__dirname, 'client.js'), 'utf8').replace('__ENDPOINT__', JSON.stringify(url));
  fs.writeFileSync(path.join(__dirname, '..', '..', 'signup.js'), js);
  return url;
};
if (require.main === module) console.log(module.exports() ? 'signup.js built and sending.' : 'signup.js built. endpoint.txt is empty, so forms say sign-ups open soon.');
