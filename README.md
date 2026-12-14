# Kiteglass UI

Three alpine workshop controls with translucent paper, stitched bamboo and original layered SVG. The flagship Bridle Pad accepts real constrained 2D placement with snap targets, or the same choices from a native select.

[Live gallery](https://brajesh31-dev.github.io/kiteglass-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release guide](RELEASE.md)

## Contents

- [Controls](#controls)
- [Quickstart](#quickstart)
- [GitHub Packages](#github-packages)
- [Interaction and accessibility](docs/INTERACTION.md)
- [Local verification](docs/VERIFICATION.md)
- [Artwork and demo data](NOTICE)

## Controls

| Control | Element | Use |
| --- | --- | --- |
| [Bridle Pad](bridle-pad/README.md) | `<kiteglass-bridle-pad>` | Five-position two-dimensional bridle placement with a constrained drag and native select. |
| [Gust Limit](gust-limit/README.md) | `<kiteglass-gust-limit>` | Compare four fictional gust samples with a native alert threshold. |
| [Line Reel](line-reel/README.md) | `<kiteglass-line-reel>` | Wind or release line in five-meter increments, with a following thread guide. |

## Quickstart

Serve the repo with `python3 -m http.server 8000 --bind 127.0.0.1`. Open the root or `/bridle-pad/`. Drag near a socket and release to commit; a distant or canceled drop returns. The peg leads, the line and tissue follow, and an arrival glow marks the settle. Reduced motion reveals the same committed layout without choreography.

~~~html
<script type="module" src="./bridle-pad/bridle-pad.js"></script>
<kiteglass-bridle-pad value="neutral"></kiteglass-bridle-pad>
~~~

The modules are browser-only; defer client-side registration during SSR. They do not participate in forms automatically. Read the component API and normalized event detail before wiring app state. Gust examples do not represent measurements or advice for flight.

[Interaction and accessibility](docs/INTERACTION.md) · [Local verification](docs/VERIFICATION.md)

## GitHub Packages

Configure the `@brajesh31-dev` scope for authenticated GitHub Packages, then choose a single browser module or the umbrella. The client registers its custom element when you import it.

| Use | Install |
| --- | --- |
| Bridle Pad | `npm install @brajesh31-dev/kiteglass-ui-bridle-pad` |
| Gust Limit | `npm install @brajesh31-dev/kiteglass-ui-gust-limit` |
| Line Reel | `npm install @brajesh31-dev/kiteglass-ui-line-reel` |
| All three | `npm install @brajesh31-dev/kiteglass-ui` |

Use `npm pack ./bridle-pad --ignore-scripts` for a local independent archive. These install names refer to GitHub Packages, not proof of public npm publication.

Original artwork and code © 2026 Brajesh Kumar, [MIT](LICENSE).
