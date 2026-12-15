# Kiteglass architecture

The workshop uses three independently registered browser modules. The umbrella imports those modules and has no rendering engine of its own. The standalone and gallery surfaces both use the identical component entry points.

~~~mermaid
flowchart LR
 Native[Native select or button] --> Commit[Normalize and commit public state]
 Pointer[Pointer or touch] --> Draft[Constrain the bridle preview to the frame]
 Draft -->|Near a valid target| Commit
 Draft -->|Cancel or far drop| Revert[Restore the committed seat]
 Commit --> Labels[Update semantic and visible values]
 Commit --> Emits[Emit one composed user event]
 Commit --> Art[Follow with local motion or reduced-motion snap]
~~~

Bridle Pad projects display input into vector space before evaluating snap seats. Its selected socket is the source of truth, never the decorative thread position. Gust Limit and Line Reel own separate independent values and have no information-sharing requirement. There are no requests to a weather service.

The Pages builder copies the source gallery and all standalone routes together with a revision marker. The published packages omit the demo and development tooling. See [the interaction guide](INTERACTION.md) for the pointer and native control contract and [verification](VERIFICATION.md) for how to test changes.

## Event and render boundaries

~~~mermaid
flowchart LR
  Input["Native input or captured peg"] --> Draft["Instrument-local preview"]
  Draft -->|Accepted| Value["Stored value"]
  Draft -->|Cancel or miss| Restore["Restore previous value"]
  Value --> Art["Render original material motion"]
  Value --> Event["kiteglass-change from the original tool"]
  Event --> Host["Workshop card accepted summary"]
~~~

The [workshop card](../examples/workshop-card/index.html) uses the public getters, not internal art positions. Its optional reset sets all three public properties silently and writes a single visible summary. Bridle Pad's pointer and native select expose the same sockets. Gust and reel do not depend on the chosen socket: they are independent demo instruments. See [Integration](INTEGRATION.md) and [Bench model](BENCH-MODEL.md).
