/* Production build: copies site/ to dist/ and minifies the CSS and JavaScript.
   site/ stays the readable source to edit; dist/ is what gets published. */
const fs = require('fs'), path = require('path'), esbuild = require('esbuild');
const R = __dirname, S = path.join(R, 'site'), D = path.join(R, 'dist');
fs.rmSync(D, { recursive: true, force: true });
fs.cpSync(S, D, { recursive: true, filter: (src) => !src.includes(path.sep + 'enc') });
const mini = (f, loader) => {
  const code = fs.readFileSync(f, 'utf8');
  const out = esbuild.transformSync(code, { loader, minify: true, legalComments: 'none' }).code;
  fs.writeFileSync(f, out);
  return [path.relative(D, f), code.length, out.length];
};
const rows = [mini(path.join(D, 'css/site.css'), 'css')];
/* one script file instead of eight: libraries first, then the site, in the same order as the source page */
const order = ['vendor/gsap.min.js', 'vendor/ScrollTrigger.min.js', 'content.js', 'data.js', 'site.js', 'pages.js', 'intake.js', 'boot.js'];
const bundle = order.map(f => fs.readFileSync(path.join(S, 'js', f), 'utf8')).join('\n;\n');
const min = esbuild.transformSync(bundle, { loader: 'js', minify: true, legalComments: 'none' }).code;
fs.writeFileSync(path.join(D, 'js/app.js'), '/*! GSAP, ScrollTrigger (GreenSock, standard license) and Lenis (MIT) included */\n' + min);
fs.rmSync(path.join(D, 'js/vendor'), { recursive: true }); order.slice(2).forEach(f => fs.rmSync(path.join(D, 'js', f), { force: true }));
let html = fs.readFileSync(path.join(D, 'index.html'), 'utf8');
const tags = /<script src="js\/vendor\/gsap\.min\.js"><\/script>[\s\S]*?<script src="js\/boot\.js"><\/script>/;
if (!tags.test(html)) throw new Error('script tags not found');
html = html.replace(tags, '<script src="js/app.js"></script>');
fs.writeFileSync(path.join(D, 'index.html'), html);
rows.push(['js/app.js (bundle)', bundle.length, min.length]);
rows.forEach(r => console.log(r[0].padEnd(16), (r[1] / 1024).toFixed(1) + 'KB ->', (r[2] / 1024).toFixed(1) + 'KB'));
