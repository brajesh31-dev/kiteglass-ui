# Contributing to Kiteglass

Try the gallery and the relevant standalone route before editing. The gallery shows actual custom elements; do not implement a separate demo-only version of the control. Keep one coherent file change per commit and preserve documented attributes and event payloads unless the change is deliberately breaking.

For Bridle Pad changes, verify native select and a near-target selection, as well as the far drop and pointer cancellation. The target selected by the app and the trailing line in the artwork serve different purposes. For Gust Limit and Line Reel, verify readable values at the boundaries and usability without animations. Use only original or properly licensed assets, and document additions in [NOTICE](NOTICE).

Run npm test, npm run build, npm run test:packages, and npm run test:browser. Add a reproducible route, browser/input, and expected versus observed result when reporting a bug. Send sensitive reports using [SECURITY.md](SECURITY.md).
