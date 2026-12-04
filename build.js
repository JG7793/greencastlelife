/* Build: inlines the logo SVGs (untouched geometry) into the page shell. */
const fs = require('fs');
const path = require('path');
const R = __dirname;
const logo = (n) => fs.readFileSync(path.join(R, 'site/assets/logo', n), 'utf8').trim();

function prep(svg, label) {
  // Geometry and colors are exactly the supplied files. Only hooks for animation are added.
  return svg
    .replace(/ id="arch"/, ' class="mk-arch" pathLength="1"')
    .replace(/ id="door"/, ' class="mk-door" pathLength="1"')
    .replace(/<path d="M/g, '<path class="mk-word" d="M')
    .replace(/ width="\d+" height="\d+">/, ' role="img" aria-label="' + label + '" focusable="false">');
}
const parts = {
  'svg:mark': prep(logo('mark-gold-on-forest-transparent.svg'), 'Greencastle Life mark'),
  'svg:stacked-gold': prep(logo('logo-stacked-gold-on-forest-transparent.svg'), 'Greencastle Life'),
  'arr': '<svg class="arr" viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true" focusable="false"><path d="M0 5h15M11 1l4 4-4 4"/></svg>'
};
let html = fs.readFileSync(path.join(R, 'src/index.tpl.html'), 'utf8');
html = html.replace(/<!--@([\w:-]+)-->/g, (m, k) => {
  if (!(k in parts)) throw new Error('Unknown part ' + k);
  return parts[k];
});
const C = require('./tools/content.js').build();
const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dg = String(C.settings.phone).replace(/\D/g, '');
const tok = { PHONE: C.settings.phone, TEL: '+' + (dg.length === 10 ? '1' + dg : dg), EMAIL: C.settings.email, HOME_TITLE: C.copy.home.title, HOME_DESC: C.copy.home.desc };
html = html.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in tok)) throw new Error('Unknown token ' + k); return esc(tok[k]); });
fs.writeFileSync(path.join(R, 'site/index.html'), html);
console.log('built site/index.html', html.length, 'bytes');
