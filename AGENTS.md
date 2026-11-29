# Contributor and agent guidance

Start with the current assignment and the owner's decisions about its scope. The [README](README.md) identifies the active sources and delivery commands.

- Use [Site Direction](governance/SITE-DIRECTION.md) for the article's purpose, concepts, and information flow. Use the [editorial guide](governance/EDITORIAL-GUIDE.md) for language and the [reading design guide](governance/READING-DESIGN.md) for presentation.
- Read the relevant [published manuscripts](content/chapters/) to establish the factual starting point. Preserve their substance during governance and source-layout changes. A proposed change to an engineering claim needs a specific reason and an assignment that covers the text.
- Use the [intersection sources](models/intersection/case-study/) for model inputs, configuration, checks, and results. Keep calculations in the model and resolve source IDs and paths. A page should display the result of the maintained calculation. Identify illustrative assumptions, recorded model results, and any physical measurements accurately.
- For research, start with the [research index](research/INDEX.md) and the relevant source notes. Check primary sources for the exact claim, context, date, and applicability. Research stays outside the published site unless a specific use has been reviewed and authorized. Follow the [research instructions](research/README.md) and run the repository's research and build checks when that boundary is affected.

## Editorial work

For new or substantially revised chapters, use the [chapter issue template](.github/ISSUE_TEMPLATE/chapter.md) and the [Editor](agents/EDITOR.md). The editor reviews the proposed direction before full drafting and reads the completed text with its relevant neighbors. Consult the [Modeler](agents/ENGINEERING-MODELER.md) or [Visual Designer](agents/UX-VISUAL-DESIGNER.md) when their subject is in scope. An [independent reviewer](.github/agents/article-reviewer.agent.md) reports findings on the assigned revision. The [integrator](agents/REVIEWER-INTEGRATOR.md) coordinates changes and verification.

## Delivery and review

Read `npm run delivery -- report` before delivery work. Preserve the active delivery owner and use an explicit, reasoned handoff. Only that owner edits shared sources, builds, switches branches, or performs authorized commit, merge, and publication actions. Assign each check, revision, stage, and target once and record a reason for a rerun. Use the Node version in [.nvmrc](.nvmrc), the shared preflight, isolated run records, and the [delivery commands](README.md#delivery-commands-and-ownership). The CI impact report is advisory. Reuse valid CI and hosted results for the exact revision checked.

Use the local interactive site as the default editorial review copy. Reuse a suitable checkout and running preview without disturbing another owner. Verify the actual page, share its URL, revision, and working-tree status early, and keep it available through review. Identify outstanding checks when sharing a work in progress. Generate Word, PDF or page-image review copies only when explicitly requested.

Collect the current review's findings before making a follow-up candidate. Group related corrections where practical. Preserve every assigned iteration and independent review on its exact revision. Run the complete assigned preview check before handoff and the clean-release checks after an authorized commit. For web changes check current routes, Pages base-path links and fragments, mobile layout, keyboard operation, labels, and text outcomes. Record the request time, first verified preview time and URL, review-ready time, and count of corrective revisions. Distinguish an expected model failure from a failed test, and report what was actually run.

A delivery record tracks ownership, and a successful check supports a technical judgment. Obtain the applicable owner authorization for merge and publication. For retained internal calculations and their gates, follow the [README](README.md).
