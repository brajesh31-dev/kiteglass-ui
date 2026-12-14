# Kiteglass UI

Three alpine workshop controls with translucent paper, stitched bamboo and original layered SVG. The flagship Bridle Pad accepts real constrained 2D placement with snap targets, or the same choices from a native select.

| Control | Element | Use |
| --- | --- | --- |
| [Bridle Pad](bridle-pad/README.md) | `<kiteglass-bridle-pad>` | Five-position two-dimensional bridle placement with a constrained drag and native select. |
| [Gust Limit](gust-limit/README.md) | `<kiteglass-gust-limit>` | Compare four fictional gust samples with a native alert threshold. |
| [Line Reel](line-reel/README.md) | `<kiteglass-line-reel>` | Wind or release line in five-meter increments, with a following thread guide. |

Serve the repo with `python3 -m http.server 8000 --bind 127.0.0.1`. Open the root or `/bridle-pad/`. Drag near a socket and release to commit; a distant or canceled drop returns. The peg leads, the line and tissue follow, and an arrival glow marks the settle. Reduced motion reveals the same committed layout without choreography.

~~~html
<script type="module" src="./bridle-pad/bridle-pad.js"></script>
<kiteglass-bridle-pad value="neutral"></kiteglass-bridle-pad>
~~~

The modules are browser-only; defer client-side registration during SSR. They do not participate in forms automatically. Read the component API and normalized event detail before wiring app state. Gust examples do not represent measurements or advice for flight.

[Interaction and accessibility](docs/INTERACTION.md) · [Local verification](docs/VERIFICATION.md)

No remote release, Pages deployment or registry publication is claimed. Use `npm pack ./bridle-pad --ignore-scripts` for a local independent tarball. The optional `@brajesh31-dev/kiteglass-ui` umbrella registers all three.

Original artwork and code © 2026 Brajesh Kumar, [MIT](LICENSE).
