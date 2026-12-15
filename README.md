# Kiteglass UI

Three alpine workshop controls with translucent paper, stitched bamboo and original layered SVG. The flagship Bridle Pad accepts real constrained 2D placement with snap targets, or the same choices from a native select.

[![Live gallery](https://img.shields.io/badge/GitHub%20Pages-alpine%20workshop-675342)](https://brajesh31-dev.github.io/kiteglass-ui/) [![Release](https://img.shields.io/github/v/release/brajesh31-dev/kiteglass-ui)](https://github.com/brajesh31-dev/kiteglass-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-A78861)](LICENSE)

[Live gallery](https://brajesh31-dev.github.io/kiteglass-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release guide](RELEASE.md)

## Contents

- [Controls](#controls)
- [Quickstart](#quickstart)
- [Workshop card](#workshop-card)
- [GitHub Packages](#github-packages)
- [Guides and model boundaries](#guides-and-model-boundaries)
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

## Workshop card

🧵 [Open the workshop card](https://brajesh31-dev.github.io/kiteglass-ui/examples/workshop-card/). Choose a socket, move the sample threshold, and operate the display reel. A canceled socket preview doesn't change the printed record. Restoring sample settings assigns the originals silently and updates only the card. The example does not recommend any actual equipment setting.

[Host code](examples/workshop-card/workshop-card.js) · [Integration](docs/INTEGRATION.md) · [Bench model](docs/BENCH-MODEL.md)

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

## Guides and model boundaries

See the [docs index](docs/README.md), [compatibility](COMPATIBILITY.md), [privacy](PRIVACY.md), [limits of use](DISCLAIMER.md), and [support](SUPPORT.md). The original controls model fictional settings; they do not measure wind or control actual equipment.
