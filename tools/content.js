/* Editable copy for the site editor.
   node tools/content.js init  : extracts the copy from site/js/data.js into content/*.json and writes .pages.yml (one-time, or to rebuild the schema)
   node tools/content.js build : turns content/*.json back into site/js/content.js, which data.js merges over its defaults */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), CD = path.join(R, 'content');
const TUP = ['title', 'text', 'extra3', 'extra4', 'extra5'];
const HIDE = new Set(['id', 'num', 'route', 'path', 'img', 'thumb', 'video', 'href', 'attrs', 'world', 'categories', 'onLocation', 'extra3', 'extra4', 'extra5', 'mono']);
const PAGES = [
  ['home', 'Home page'], ['about', 'About page'], ['contact', 'Contact page'], ['proof', 'Home page: Our promise'],
  ['zeal', 'ZEAL page'], ['tiers', 'ZEAL: membership levels'], ['membership', 'Membership page'], ['companies', 'Companies & Hotels page'],
  ['services', 'Services page'], ['signature', 'Signature experiences'], ['world', 'World pages: shared wording'], ['footer', 'Footer'], ['common', 'Buttons and menu'],
  ['affiliate', 'Affiliates section'], ['philosophy', 'Philosophy page'], ['travelForm', 'Travel Discovery Form'],
  ['notFound', 'Page not found'], ['legal', 'Privacy Policy and Terms']
];
const NAMES = { title: 'Title', desc: 'Search engine description', h: 'Headline', p: 'Paragraph', lead: 'Intro', label: 'Section label', cta: 'Button text',
  link: 'Link text', note: 'Small print', hero: 'Opening section', text: 'Text', intro: 'Intro paragraphs', sections: 'Sections', items: 'Items', steps: 'Steps',
  sub: 'Subheading', line: 'Line', tags: 'Tags', name: 'Name', role: 'Role', quote: 'Quote', more: 'More paragraphs', promise: 'One-line promise',
  moment: 'Closing line', alt: 'Image description (for screen readers)', chips: 'Highlight tags', kicker: 'Small heading', benefits: 'Benefits', instagram: 'Instagram', linkedin: 'LinkedIn', num: 'Number', id: 'Id', title_list: 'Headline', foot: 'Footnote line', quote: 'Quote',
  enabled: 'Show this section on the site', showPrices: 'Show prices', priceFrom: 'Put "From" before the price', comingSoon: 'Coming soon (not yet available)', show: 'Show on the site', atelier: 'Atelier', duration: 'Duration', price: 'Price (USD)', ateliers: 'Ateliers', services: 'Experiences' };
const human = (k) => NAMES[k] || k.replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());
const HELP = { h: 'One line per item. Put the accented word between asterisks, like *door*. Keep each line short.', label: 'First item is the small number, second is the label.', atelier: 'One of: crown, hair, skin, longevity, private, finishing.', showPrices: 'Off: each experience says the rate is shared by your concierge.' };

function loadData() { const w = {}; new Function('window', fs.readFileSync(path.join(R, 'site/js/data.js'), 'utf8'))(w); return w.GCL; }
const isTupleList = (v) => Array.isArray(v) && v.length && v.every((t) => Array.isArray(t)) && v[0].length <= 5;
/* JS shape -> editor shape: lists of tuples become lists of named objects; functions are left out */
function toEd(v) {
  if (typeof v === 'function') return undefined;
  if (isTupleList(v)) return v.map((t) => { const o = {}; t.forEach((x, i) => { o[TUP[i]] = toEd(x); }); return o; });
  if (Array.isArray(v)) return v.map(toEd);
  if (v && typeof v === 'object') { const o = {}; for (const k in v) { const x = toEd(v[k]); if (x !== undefined) o[k] = x; } return o; }
  return v;
}
const isTupObj = (o) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).length && Object.keys(o).every((k) => TUP.includes(k));
function fromEd(v) {
  if (Array.isArray(v) && v.length && v.every(isTupObj)) return v.map((o) => TUP.filter((k) => k in o).map((k) => fromEd(o[k])));
  if (Array.isArray(v)) return v.map(fromEd);
  if (v && typeof v === 'object') { const o = {}; for (const k in v) o[k] = fromEd(v[k]); return o; }
  return v;
}
/* the editor schema, inferred from the content itself */
function field(k, v, ind) {
  const pad = ' '.repeat(ind), L = [];
  const hidden = HIDE.has(k);
  const help = HELP[k] || (k === 'title' && Array.isArray(v) ? HELP.h : undefined);
  const head = (type, extra) => { L.push(pad + '- name: ' + JSON.stringify(k)); L.push(pad + '  label: ' + JSON.stringify(k === 'title' && Array.isArray(v) ? 'Headline' : human(k))); L.push(pad + '  type: ' + type); if (extra) L.push(...extra.map((e) => pad + '  ' + e)); if (hidden) L.push(pad + '  hidden: true'); if (help) L.push(pad + '  description: ' + JSON.stringify(help)); };
  if (typeof v === 'boolean') head('boolean');
  else if (typeof v === 'number') head('number');
  else if (typeof v === 'string') head(v.length > 90 ? 'text' : 'string');
  else if (Array.isArray(v)) {
    const first = v.find((x) => x !== undefined);
    if (first && typeof first === 'object' && !Array.isArray(first)) {
      const keys = []; v.forEach((o) => Object.keys(o).forEach((kk) => { if (!keys.includes(kk)) keys.push(kk); }));
      const sumKey = ['title', 'name', 'label'].find((kk) => keys.includes(kk) && typeof first[kk] === 'string');
      head('object', ['list:', '  collapsible:', '    collapsed: true'].concat(sumKey ? ['    summary: ' + JSON.stringify('{index}. {' + sumKey + '}')] : []));
      L.push(pad + '  fields:');
      keys.forEach((kk) => { const sample = v.map((o) => o[kk]).find((x) => x !== undefined); L.push(...field(kk, sample, ind + 4)); });
    } else {
      const long = v.some((x) => typeof x === 'string' && x.length > 90);
      head(long ? 'text' : 'string', ['list: true']);
    }
  } else if (v && typeof v === 'object') {
    head('object'); L.push(pad + '  fields:');
    Object.keys(v).forEach((kk) => L.push(...field(kk, v[kk], ind + 4)));
  }
  return L;
}
function settingsFrom(G) {
  const C = G.CONFIG;
  return { phone: C.CONTACT_PHONE, email: C.CONTACT_EMAIL, location: C.CONTACT_PLACE, instagram: C.SOCIAL.Instagram || '', linkedin: C.SOCIAL.LinkedIn || '' };
}
function init() {
  const G = loadData();
  fs.mkdirSync(CD, { recursive: true });
  const files = [];
  const write = (name, obj) => { fs.writeFileSync(path.join(CD, name + '.json'), JSON.stringify(obj, null, 2) + '\n'); return obj; };
  const st = write('settings', settingsFrom(G));
  files.push(['settings', 'Contact details', st, { phone: 'Shown on the Contact page and in the footer, e.g. (305) 907-4477', email: 'Shown on the Contact page, the footer and the legal pages', location: 'City and state, e.g. Miami Shores, FL', instagram: 'Full link to the profile. Leave empty to hide.', linkedin: 'Full link to the profile. Leave empty to hide.' }]);
  const ed = toEd(G.WORLDS.map((w) => { const o = {}; ['id', 'name', 'num', 'title', 'promise', 'intro', 'moment', 'foot', 'chips', 'alt'].forEach((k) => { if (k in w) o[k] = w[k]; }); return o; }));
  files.push(['worlds', 'The six worlds', write('worlds', { worlds: ed })]);
  PAGES.forEach(([k, label]) => files.push(['page-' + k, label, write('page-' + k, toEd(G.COPY[k]))]));
  const Y = ['# Site editor configuration. Generated by tools/content.js init; edit with care.', 'content:'];
  files.forEach(([name, label, obj, help]) => {
    Y.push('  - name: ' + JSON.stringify(name), '    label: ' + JSON.stringify(label), '    type: file', '    path: ' + JSON.stringify('content/' + name + '.json'), '    fields:');
    Object.keys(obj).forEach((k) => {
      const f = field(k, obj[k], 6);
      if (help && help[k]) f.push('        description: ' + JSON.stringify(help[k]));
      Y.push(...f);
    });
  });
  fs.writeFileSync(path.join(R, '.pages.yml'), Y.join('\n') + '\n');
  console.log('content: wrote', files.length, 'files and .pages.yml');
}
function add(k) {
  const G = loadData(), P = PAGES.find((p) => p[0] === k); if (!P) throw new Error('unknown page ' + k);
  const name = 'page-' + k, obj = toEd(G.COPY[k]), yp = path.join(R, '.pages.yml');
  fs.writeFileSync(path.join(CD, name + '.json'), JSON.stringify(obj, null, 2) + '\n');
  let y = fs.readFileSync(yp, 'utf8'); if (y.includes('name: "' + name + '"')) { console.log('content: section already in .pages.yml'); return; }
  const Y = ['  - name: ' + JSON.stringify(name), '    label: ' + JSON.stringify(P[1]), '    type: file', '    path: ' + JSON.stringify('content/' + name + '.json'), '    fields:'];
  Object.keys(obj).forEach((kk) => Y.push(...field(kk, obj[kk], 6)));
  fs.writeFileSync(yp, y.replace(/\n*$/, '\n') + Y.join('\n') + '\n'); console.log('content: added', name);
}
function build() {
  const rd = (n) => JSON.parse(fs.readFileSync(path.join(CD, n + '.json'), 'utf8'));
  const out = { settings: rd('settings'), worlds: fromEd(rd('worlds').worlds), copy: {} };
  PAGES.forEach(([k]) => { out.copy[k] = fromEd(rd('page-' + k)); });
  fs.writeFileSync(path.join(R, 'site/js/content.js'), '/* Generated from content/*.json by tools/content.js. Do not edit here. */\nwindow.GCL_CONTENT = ' + JSON.stringify(out) + ';\n');
  console.log('content: built site/js/content.js');
  return out;
}
module.exports = { build };
if (require.main === module) (process.argv[2] === 'init' ? init : process.argv[2] === 'add' ? () => add(process.argv[3]) : build)();
