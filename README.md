# serv8-site

**Website: [serv.sentin8.dev](https://serv.sentin8.dev/)** - the rendered site this repo builds and deploys.

The Serv8 vertical's public website - [serv.sentin8.dev](https://serv.sentin8.dev).

Built with Docusaurus on the shared [`@sentin8/site-engine`](https://github.com/Sentin8/sentin8-site-engine).
This repository is content and configuration only: the theme, the layouts, the
landing-page components and the harvest pipeline all arrive from the engine as a
pinned npm dependency.

## How the content is assembled

Three sources feed the site, and each is the authority for what it contributes.

**`site.json`** is the inventory: the vertical's identity, its hero copy, its
pillars, and one entry per unit - each naming the repository to harvest from.

**Harvested pages.** On every build, `npm run harvest` pulls `README.md`,
`DESIGN.md`, `BUSINESS.md`, `SECURITY.md` and `CHANGELOG.md` from each unit's own
repository and renders them as reference pages. The repositories stay the source
of truth; this site never edits a harvested document.

**`docs/` prose.** The landing pages, the security summary, the developer
quickstart and the samples are written here, because they describe the vertical
as a whole rather than one unit.

The API explorer is built from `docs/openapi.json` in each service repository -
the same document the binary emits with
`--print-registration --section=openapi`. The document a client browses is the one
the service serves.

## Local development

```bash
make install    # npm install
make harvest    # pull the unit docs (needs network, or sibling checkouts)
make start      # dev server
make build      # production build
```

The harvester resolves a unit's documents from a sibling checkout first
(`../../serv8-agent/`), then over the network. Working inside the `serv8` tree
therefore needs no network for the harvest.

## Brand assets

The mark exists once, at `static/img/serv8-logo.{svg,png}`, copied byte for
byte from `serv8/logo/`. Nothing below is drawn by hand - each is a resize or a
composite of that PNG, so changing the logo is one file plus `make brand`.

| File | Size | Used by |
| --- | --- | --- |
| `serv8-logo.svg` | vector | navbar, favicon (`link rel="icon"`), JSON-LD `logo` |
| `serv8-logo.png` | 512 | source for every raster below |
| `favicon-16x16.png`, `favicon-32x32.png` | 16, 32 | browser tabs without SVG support |
| `favicon.ico` | 16/32/48/64 | `/favicon.ico`, requested regardless of the `link` |
| `favicon-48x48.png` | 48 | Windows shortcut tiles |
| `apple-touch-icon.png` | 180 | iOS home screen |
| `icon-192.png`, `icon-512.png` | 192, 512 | `manifest.json`, `msapplication-TileImage` |
| `og-card.png` | 1200x630 | `og:image`, `twitter:image` |

```bash
make icons      # favicons, touch icon, manifest icons, favicon.ico
make og-card    # the 1200x630 social card
make brand      # both
```

`scripts/make-icons.py` and `scripts/make-og-card.py` need Pillow
(`pip install Pillow`). They exist rather than reusing the engine's
`scripts/og-images.mjs` because that script loads `sharp` from the engine
package's own `node_modules`, and the engine arrives as a git dependency with
devDependencies omitted - so on a clean clone it is not there. The social card
is a committed artifact, not a build step, for the same reason.

The touch icon and the manifest icons carry a navy plate and keep the mark
inside the maskable safe circle; the tab icons are transparent. `make icons`
measures the artwork against that circle and fails if a launcher would crop it.

## Metadata

`docusaurus.config.js` completes the `<head>` the engine leaves partial:

- **`themeConfig.image`** is the `og:image`/`twitter:image` pair. Docusaurus
  resolves it to an absolute URL and lets any page override it.
- **`themeConfig.metadata`** adds the descriptors around it - type, dimensions,
  `secure_url`, and the alt text. Both channels render in a later `<Head>` than
  the page's own `og:title`, so they override defaults instead of colliding.
- **`headTags`** carries the icon set, `manifest.json`, `theme-color`, and the
  iOS/Windows app tags.

The engine's own `og:*` tags are removed before the new ones are added. They
are *static* tags, pasted unmodified into every document, so leaving them would
put two `og:image` elements on each page - and a scraper reading the first would
ignore a page that had legitimately overridden it.

`theme-color` is `#1b1b1d`, measured from the rendered document rather than
assumed. The site is dark-first and its own toggle outranks
`prefers-color-scheme`, so a media-query pair would repaint the browser chrome
light on a machine whose OS is light while the page is dark.

## Deployment

`static/CNAME` pins the custom domain, and `.github/workflows/ci.yml` calls the
shared Sentin8 site lane, which harvests, builds and publishes to GitHub Pages on
every push to `main`.

## Licence

Apache-2.0. See `LICENSE` and `NOTICE`.
