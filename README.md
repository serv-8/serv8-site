# serv8-site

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

## Deployment

`static/CNAME` pins the custom domain, and `.github/workflows/ci.yml` calls the
shared Sentin8 site lane, which harvests, builds and publishes to GitHub Pages on
every push to `main`.

## Licence

Apache-2.0. See `LICENSE` and `NOTICE`.
