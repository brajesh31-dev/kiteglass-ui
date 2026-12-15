# Integrate the workshop controls

Import the leaf module for one control or the umbrella for all three. Registration happens in the browser, so defer imports during server rendering. Serve modules over HTTP.

~~~html
<script type="module" src="./bridle-pad/bridle-pad.js"></script>
<kiteglass-bridle-pad value="neutral"></kiteglass-bridle-pad>
~~~

Listen for `kiteglass-change` on the specific element. Bridle Pad exposes an accepted socket and normalized art coordinates. Gust Limit exposes a threshold and the sample marks above it. Line Reel exposes a displayed meter value. The shared name does not mean a shared payload. Use the public `value` getters to combine accepted values, never SVG transforms or transitions.

The [workshop card](../examples/workshop-card/index.html) does not update during the pad's moving preview. If the drop misses or is canceled, the recorded socket is unchanged. Reset assigns silent properties and redraws one summary. See [Interaction](INTERACTION.md) and [Bench model](BENCH-MODEL.md). The values are fictional demonstration inputs, not guidance or real equipment settings.
