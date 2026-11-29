# Executable Engineering

Executable Engineering is an illustrated article about the changing ways teams develop a product and the environment that helps them engineer it. Fourteen chapters, a runnable intersection model and a companion essay make the ideas available to explore.

[Read the article](https://and-gu.github.io/executable-engineering-lab/learn/) · [Explore the intersection model](https://and-gu.github.io/executable-engineering-lab/lab/) · [Inspect its sources](https://and-gu.github.io/executable-engineering-lab/reference/) · [Read the companion essay](https://and-gu.github.io/executable-engineering-lab/bonus/building-the-machine-that-builds-the-machine/)

Created by **Anders Gustafsson** · [Connect on LinkedIn](https://www.linkedin.com/in/anders-gustafsson-359438/).

## Find the maintained source

| What you need | Where to look |
| --- | --- |
| The article’s purpose, engineering concepts and connections between chapters | [Site Direction](governance/SITE-DIRECTION.md) |
| Language, tone, openings and transitions | [Editorial Guide](governance/EDITORIAL-GUIDE.md) |
| Layout, illustrations, interactions and accessibility | [Reading Design](governance/READING-DESIGN.md) |
| How contributors and agents work on a change | [Agent and contributor guidance](AGENTS.md) |
| The published text and its navigation metadata | [Chapters](content/chapters/) and [companion article](content/companion/) |
| The model, its assumptions, inputs and checks | [Intersection model](models/intersection/) and [case sources](models/intersection/case-study/) |
| Research and provenance | [Research](research/) |
| The website and its verification commands | [Astro site](site/src/) and [scripts](scripts/) |

The chapter loader reads each published manuscript’s number, part, title and stable slug. Home, Learn and the chapter pages use the resulting sequence. Keep a chapter’s existing public address when its source moves. The site renders the maintained manuscript directly.

## Run the site locally

Select the Node version in `.nvmrc` and npm 10. From the repository root:

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the URL printed by Astro with `/executable-engineering-lab/` appended. Source links point to unchanged files at their exact Git revision. If a source exists only in the working copy, the chapter can identify its local path. To make drafts clickable, serve the repository's sources locally and set `ARTICLE_SOURCE_BASE_URL` to that server's base URL for the preview. Use the local interactive site for review. Confirm the changed page, share its URL, source revision and working-tree status, and keep the preview available.

## Verify a change

```sh
npm run check -- --preview
npm run check -- --release
```

Preview checks record the actual working tree. Release checks require an exact, clean commit. Use the delivery commands below when an owner is active. The suite type-checks the site, builds the Pages artifact, checks research isolation, runs unit and delivery-tool tests, and produces reference and proposal records. Test the affected reader journeys in a browser as well. Preview the model, use chapter navigation and check keyboard access at narrow widths.

The [coverage package](models/coverage/) remains an internal regression fixture. Its 50% reference threshold intentionally exceeds the calculated coverage of about 38.5%. A passing unit test observes that result. `npm run evidence` records the calculation and `npm run proposals` analyzes separate, unapproved fixtures in `exercises/`. Managed runs write their outputs under the ignored `artifacts/runs/<run-id>/` directory. Keep generated build and validation artifacts out of commits.

## CI and publication

Pull requests run the [validation workflow](.github/workflows/validate.yml) on the pull request’s head revision. After the owner approves publication, merging to `main` starts the [Pages deployment](.github/workflows/deploy.yml). That workflow validates once, deploys the verified artifact, and checks the hosted revision and reader routes. A new source revision needs its own checks and review.

### Delivery commands and ownership

The delivery pattern is adapted from [Document-as-Code Lab's verified delivery work](https://github.com/And-Gu/document-as-code-lab/issues/37). Commands and source rules are maintained here; execution evidence stays under ignored `artifacts/`. No new service, browser-test framework or teaching material is introduced.

Read `npm run delivery -- report` first. If no delivery is active:

```sh
npm run delivery -- start --owner release-chat
export DELIVERY_ACTOR=release-chat
npm run delivery -- assign --task local-preview --worker release-chat --preview \
  --check typecheck --check build --check unit --check evidence --check proposals
npm run delivery -- test --task local-preview
```

One owner edits sources, changes checkout/build state and performs authorized Git/publication actions. Assign independent checks to named workers with repeated `--check` flags. Build and type checking write shared files and belong to the owner; `unit`, `evidence`, `proposals` and `hosted` can be assigned separately. Identical check/revision/stage/target assignments cannot overlap or run again silently. `delivery retry --task <name> --reason "..."` preserves the earlier attempt. `delivery handoff --owner <next-owner> --reason "..."` transfers ownership after active work ends. This coordinates cooperating processes, not arbitrary Git commands.

After an authorized commit, assign a new task at that revision without `--preview`. Release mode rejects dirty or unexpected sources before expensive work, builds once and checks the manifest before the full unit suite. `dist/build-information.json` identifies clean releases; working-tree builds contain a null commit. CI always uses release mode. A moved/dirty checkout fails the final guard. Local checks outside an active delivery default to preview; supply the mode explicitly when recording evidence.

After authorized publication and checkout of its revision:

```sh
npm run delivery -- assign --task live --worker release-chat --check hosted \
  --target https://and-gu.github.io/executable-engineering-lab/
npm run delivery -- test --task live
```

The Pages workflow already owns the normal hosted check. Inspect and reuse its evidence instead of assigning a duplicate manual run without a failure or changed input to investigate. Outside a managed delivery, the same check is available with `EXPECTED_REVISION=<sha> npm run verify:hosted -- --target=<public-base-url>`; HTTP failures and revision mismatches fail visibly.

`npm run ci:impact -- origin/main` maps engineering sources to model/site/evidence consumers, site and article changes to site consumers, and research or governance Markdown to editorial isolation. Unknown files expand to all consumers. The map is currently **advisory**: every mandatory gate remains enabled until later measurements justify narrower scope. The immediate CI saving is removal of the duplicate main-branch suite/build; elapsed savings are not yet measured.

### Evidence and phase timings

Every managed verification creates a new `artifacts/runs/<timestamp-id>/`; `TEST_RUN_ID` may name it but an existing directory is rejected. `run.json` records the checkout, preview/release status, outcome and each phase's start/end/duration. Vitest writes `tests.json` in that run. Reference/proposal records use the same run's `EVIDENCE_DIR`; standalone commands retain their historical paths and should have one writer. Builds use an exclusive `artifacts/build.lock`; inspect its PID before removing a lock after a crash. The build directory and Astro cache still have one writer.

The owner record is `artifacts/delivery.json`. `DELIVERY_RECORD` may specify an absolute shared path for cooperating checkouts. Short writes are atomic and locked; this does not coordinate separate machines. A new delivery archives the previous explicitly finished record. Run `delivery finish` when the delivery is complete; it is not a declaration of publication success.

Time extra commands with `delivery run --phase <name> -- <command> [args]` (repository-root working directory). Use `delivery begin/end --phase <name> --at <ISO timestamp>` for known review/CI/job boundaries and `--evidence <URL>` on begin. Mark observed milestones with `delivery mark --phase requested|ready|authorized|committed|merged|published --at <ISO timestamp>`. Missing times stay unknown; record creation does not imply request time or permission. Reports preserve overlapping intervals without summing them. Keep Actions queue/job timestamps distinct from command execution, and include rework reasons in the relevant PR/retrospective observation.

For editorial work, record when the request arrived, when the first verified local review URL was available, when the reviewed candidate was ready, and how many corrective revisions followed the planned iterations. Record the URL as phase evidence or in the existing review report. Do not mark an early working preview as the final `ready` milestone. Assess the current review's findings together and batch related corrections when practical; rerun the required checks and exact-revision review for the resulting candidate.
