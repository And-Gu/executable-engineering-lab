# Coverage model and internal checks

The internal coverage regression uses one fixed, ideal circular sensor in a rectangular area. The [scenario](../../engineering/scenarios/SCN-001.yaml) provides the bounds and sensor geometry. The [requirement](../../engineering/requirements/REQ-COV-001.yaml) supplies the threshold. The [manifest](../../engineering/manifest.yaml) connects the model, configuration and test.

[Coverage](coverage.ts) counts covered cell centers in a fixed 100 by 100 grid. A center on the disk boundary counts as covered. A zero-radius sensor covers zero cells. [Evaluation](evaluate.ts) compares the unrounded percentage with the threshold and accepts equality. The reference input produces 38.52% against a 50% threshold. A successful [regression test](verification.test.ts) verifies this expected failure.

`npm run validate` checks the source records. `npm test` runs the registered tests. `npm run evidence` generates a revision-identified result using the coverage calculation and evaluator. `npm run proposals` evaluates isolated proposals against their inputs and keeps their records separate from the reference test. The commands and ownership rules are maintained in the [repository workflow](../../README.md#delivery-commands-and-ownership).
