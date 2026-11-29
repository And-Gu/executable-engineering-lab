# Intersection model sources

The [reference intersection](REFERENCE-INTERSECTION.md) sets the boundary of the fictional example. T1 supplies the fixed phases and arrivals used in the article’s queue experiments. Its trace records a model calculation. The separate controller and adapter records concern an integration question that requires an independent observation.

| Source | Role | Recorded status |
|---|---|---|
| [source-graph-v1.json](source-graph-v1.json) | Stable teaching IDs, typed relations, source semantics, status and proposed impact | Fictional source assertions; no physical confirmation |
| [model-inputs-v1.json](model-inputs-v1.json) | Fixed eight-slot teaching model, event order, A/B arrival sequences, invalid input rules | Invented model and input assumptions |
| [trace-v1.csv](trace-v1.csv) | Sixteen computed state records, eight per scenario | Calculated T1 values for scenarios A and B |
| [two-cycle-run.json](two-cycle-run.json) | Both scenarios across the cycle boundary with source checksums | Computed by running `node models/intersection/case-study/run-two-cycles.mjs` from the repository root |
| [data-quality-v1.json](data-quality-v1.json) | Legitimate derived comparison and the deliberately inapplicable legacy C row | Editorial data-quality decisions |
| [queue-initiative.json](queue-initiative.json) | Before-and-after planning excerpt linked to the saved arrival-edit observation | Illustrative proposed update for team review, not an actual city or agent decision |
| [DECISION-CHAIN.md](DECISION-CHAIN.md) | Controlled next increment, agent task, reviewable slice, integration mismatch, evidence, governance, release, reuse and capstone | Proposed engineering decisions, not executed project actions |
| [MODEL-CHECK.md](MODEL-CHECK.md) | Exact model formula, checks and limitations for a future implementer/editor | Independent editorial recomputation record; not software/system qualification |

Each record describes its own scope. A graph relation may express an intended check or a proposed impact. Computed queue counts refer to the fixed T1 schedule and the supplied arrivals. A physical indication, controller behavior or completed integration test needs an independent observation.

## Reproduce a change

From the repository root, run `node models/intersection/case-study/verify-fixture.mjs` and `node models/intersection/case-study/run-two-cycles.mjs`. The second command prints the two-cycle result and checksums of its inputs, trace, runner and calculation. Compare it with [the saved run](two-cycle-run.json). The [regression tests](../queue.test.ts) check the original trace independently.

When a queue rule changes, compare original B with the changed arrival pattern and follow queue carry into slot 9. Distinguish the number of vehicles remaining from accrued vehicle-slots and the cohort used for a mean wait. For an integration change, record the controller and adapter revisions and identify the observed signal and time window needed to decide compatibility. [Calculation notes](MODEL-CHECK.md) · [Interface comparison](DECISION-CHAIN.md)
