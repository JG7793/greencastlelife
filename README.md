# Greencastle Life website

## Editing words on the site
All headlines, paragraphs, buttons and contact details live in `content/`. They are edited in the site editor (Pages CMS), which shows each one as a labelled form field. Saving a change publishes it automatically within a few minutes.

In headlines, the accented word goes between asterisks: `Welcome *in*.`

## Publishing
Cloudflare builds the site from this repository on every change (settings in `wrangler.jsonc`).

- Build command: `npm ci && npm run build`
- Deploy command: `npx wrangler deploy`

## Structure
- `content/` editable copy (JSON), described for the editor by `.pages.yml`
- `site/` design, code, images and the walk-through frames
- `src/index.tpl.html` page shell, assembled into `site/index.html` at build time
- `build.js`, `build-dist.js`, `tools/content.js` build steps

The layout, animation and images are not editable in the site editor. Changes to those go through the developer.
