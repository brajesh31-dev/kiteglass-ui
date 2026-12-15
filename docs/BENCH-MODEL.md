# Workshop model

Kiteglass illustrates three browser interactions. The five socket labels, threshold and reel units are model labels; they do not prescribe kite adjustments, wind limits, equipment deployment or operating conditions. The example does not read sensors or control hardware.

| Instrument | Accepted value | What should be treated as a preview only |
| --- | --- | --- |
| Bridle Pad | One named socket from the original five. | Moving a captured peg, shadow movement and recoil. |
| Gust Limit | The native range's whole sampled threshold. | Travel of the glass and accents during a visual transition. |
| Line Reel | The rounded display length changed in active five-unit steps. | The animated shape of the strand. |

The [workshop card](../examples/workshop-card/index.html) uses separate native elements. It reads the original accepted values and handles the same `kiteglass-change` name with different payloads. On reset, setters are silent and the card updates once. See [Interaction](INTERACTION.md) for cancellation and keyboard alternatives.
