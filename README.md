# Vivace website

Source of the Vivace project website, built with [Hugo](https://gohugo.io/) and the custom theme in `themes/vivace`.

## Requirements

Hugo 0.146 or newer (developed with 0.171). The standard edition is enough, the site uses no Sass and no image processing.

## Development

```bash
hugo server
```

The site is then available at http://localhost:1313/. A production build for https://vivace-project.org/ goes to
`public/`:

```bash
hugo --minify
```

## Deployment

The workflow `.github/workflows/ci.yml` builds the site with a pinned Hugo release and deploys it to GitHub Pages on
every push to `main`; a pull request only builds. The custom domain `vivace-project.org` is set in the Pages settings
of the repository.

The theme is also the theme of the documentation site
([vivace-project/website-docs](https://github.com/vivace-project/website-docs)), which checks out this repository
next to its own. A change of the theme reaches the documentation with its next build.

## Where things live

| Path | Content |
|---|---|
| `hugo.toml` | Site settings, main and footer menu, links to GitHub |
| `content/_index.md` | All texts of the start page, section by section in the front matter |
| `static/images/screens/` | Admin screenshots used on the start page |
| `themes/vivace/layouts/` | Templates: `baseof.html`, `home.html`, `page.html`, `section.html`, `404.html` and the partials in `_partials/` |
| `themes/vivace/assets/css/main.css` | All styles, colors and fonts as CSS variables at the top |
| `themes/vivace/assets/js/main.js` | Tabs of the admin tour, the color mode toggle, the menu on small screens |
| `themes/vivace/static/fonts/` | Self-hosted fonts with their licenses |
| `themes/vivace/static/images/` | Logo and favicon |

## Editing the start page

Every section of the start page reads its texts from the front matter of `content/_index.md`. Lists such as the core packages, the ecosystem bundles, the tour screens and the principles can be extended there without touching a template. The icons available for ecosystem bundles are `layout`, `history`, `activity` and `flag`; new icons are added in `themes/vivace/layouts/_partials/icon.html`.

The code example in "Get started" is highlighted at build time. Its colors are defined in the Chroma section of `main.css`.

## Screenshots

Each screenshot exists twice in `static/images/screens/`: `name.webp` at 1280 x 720 pixels and `name@2x.webp` at 2560 x 1440 pixels for high-density displays. To replace a screenshot with a real one from the demo application, export it at 1280 x 720 (and ideally at twice the size), convert it to WebP and keep the file name. A new screen for the tour needs both files and an entry under `tour.screens` in `content/_index.md`.

The current screenshots are recreations of the adminlte-theme-bundle demo with example data.

## Further pages

Markdown files in `content/` are rendered with the `page.html` layout, sections with `section.html`. Both share the header and footer of the start page, so documentation or news can be added later without changes to the theme.

## Fonts and privacy

Inter, Space Grotesk, Plus Jakarta Sans and JetBrains Mono are served from the site itself, so no request goes to a third-party font service. All four are licensed under the SIL Open Font License 1.1; the license files are stored next to the font files.

## License

The theme and the site sources are released under the MIT License, see [LICENSE](LICENSE): Copyright (c) 2026
[Byteworks GmbH](https://byteworks.ch). The fonts keep their own licenses (see above).
