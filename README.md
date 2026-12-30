# odin-fc.dev

Source of <https://odin-fc.dev/>, the page of the Odin flight controller
project, in English (`/`), Russian (`/ru/`) and Serbian (`/sr/`, Cyrillic with
an in-page switch to Latin script).

Built with [Microbook](https://github.com/okalachev/microbook): every `.md`
under `site/` becomes a page, everything else is copied as is.

- `site/README.md`, `site/status.md`: the English pages; `site/ru/` and
  `site/sr/` hold the same pages translated. Keep the three in step.
- `SUMMARY.md` (sidebar, page title, description, language) and `HEADER.md`
  (top bar with the language links) exist once per language; `FOOTER.md` is
  shared.
- `site/logo/odin-logo-on-{light,dark}.svg`: the header logo, one per colour theme;
  `site/favicon.svg`: the tab icon (Microbook looks for it in the root).
- `site/custom.css`: additions to Microbook's built-in style.
- `site/sr/translit.js`: the Latin/Cyrillic switch.

## Preview and build

    npm ci --ignore-scripts
    npm run serve     # http://localhost:3000, reloads on change
    npm run build     # -> _site/, fails on broken internal links

Needs Node.js 20.11 or newer.

## Publishing

Woodpecker (`.woodpecker.yaml`) builds on every push and pull request and
syncs `_site/` to the bucket on pushes to `master`.
