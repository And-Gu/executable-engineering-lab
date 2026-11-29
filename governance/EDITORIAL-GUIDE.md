# Editorial guide

Write in clear American English for a colleague who knows engineering and may be new to this particular method. Picture someone interested enough to try an idea and experienced enough to ask what the result would tell them. A technical leader may also want to know what the team would need to do differently. The [site direction](SITE-DIRECTION.md) sets out the article's subject and engineering concepts.

## Give the reader a reason to keep reading

Find the point where the subject becomes interesting to someone doing the work. It might be a result they could reproduce, a problem they recognize across two disciplines, a surprising constraint, or a question worth exploring with a model. Show enough of the mechanism for the reader to decide whether it matters. The invitation can grow out of a plain observation. Give every chapter that genuine reason to keep reading. Across the article, make room both for the ideas engineers can try with models, data, or AI and for what changes in their work when information and tools connect. Choose the emphasis and the opening that suit the chapter.

A claim about faster work earns its place when the text shows what used to take time and why the new arrangement changes that. General promises about transforming engineering leave the reader to supply both the mechanism and the benefit. A concrete possibility can be more inviting. It lets a reader imagine trying something, even while the outcome is uncertain.

**Writing exercise 1 · An opening.** Both exercises use situations outside the article.

*Before*

“AI and simulation unlock faster, smarter engineering.”

*After*

“Two workshops use the same drawing, but their fixtures leave different marks on the part. The engineer can give an agent the two setup records and ask which settings differ. That gives her something specific to check at the bench.”

The second version puts an investigation within reach. Comparing the records gives the engineer a difference she can investigate at the bench. A passage about investment might start with how much time the workshops spend reconstructing their setups.

## Carry a thought across the break

Let the reader meet something familiar at the start of a sentence or paragraph. Pick up the observation they just encountered and show its consequence, the question it raises, or the part another discipline sees differently. An ordinary phrase like “that delay” can carry the connection. A transition earns its place by showing what changed. Words like “moreover” cannot supply a missing relationship.

**Writing exercise 2 · A handoff between paragraphs.**

*Before*

“The inspection drawing gives the hole diameter.

Tool wear affects manufacturing quality.”

*After*

“The inspection drawing gives the hole diameter.

That dimension tells the inspector what to expect. When the measured holes grow a little wider with each batch, she has a reason to inspect the cutting tool.”

The second paragraph picks up the dimension and gives it a practical use. The pattern across batches makes the change of subject to tooling feel natural.

Two passages in *Document as Code* show how this works over a longer stretch. In [From a document to maintained information](https://github.com/And-Gu/document-as-code-lab/blob/3444d6f738fe1304efcca7e4e2261d5e87747103/docs/01-introduction.md#from-a-document-to-maintained-information), one instruction appears in several publications. When it changes, the reader can see why the team would maintain it once. In [Structure Makes Information Actionable](https://github.com/And-Gu/document-as-code-lab/blob/3444d6f738fe1304efcca7e4e2261d5e87747103/docs/05-structured-content.md#L20-L46), a team needs to find a procedure awaiting review. A status field helps answer that question. The author introduces *metadata* once the reader has a use for it, then shows what becomes possible when several procedures use the same fields.

## Sound like someone who understands the work

Name the person when their perspective matters. The engineer can change an assumption. The operator can report what happened. The agent can propose a requirement, while the engineer reviews the source and the test that would establish whether it holds. Concrete verbs help readers follow both the work and the decisions people retain.

Use “you” when inviting a reader to inspect something they can actually see or try. Use “the team” or a specific role for actions inside the case. Vary the pace. A short sentence can give a finding room to land. The next one can explain the conditions that made it possible. Keep one main movement in a paragraph and place supporting detail near the claim it qualifies.

Introduce specialized terms through a familiar task. Expand “large language model (LLM)” on first use when the technology matters. “AI agents” works well as an introduction to delegated work. Readers can meet *agentic engineering* once the article has shown what the engineer delegates, what the agent can inspect, and who accepts the result.

Name the source of a conclusion, such as an arrival record, a simulation result or a physical test. Name the action a reader can take, such as moving an arrival or comparing runs. Reserve *evidence* and *lab* for situations where those words have a specific technical meaning or belong to a proper name. Prefer a comma or a new sentence for a change of thought in reading prose. Keep the punctuation that technical notation requires.

## Read the passage back

- Read the opening without its heading. What could the reader investigate or understand here? Can you point to the concrete detail that made it interesting?
- Read the last two sentences of one section with the first two of the next. Which fact, question, or consequence crosses the break? If the answer lives only in the author's notes, put that connection on the page.
- Check a technical claim against its source. Does the sentence distinguish what ran, what someone observed, and what the team only proposes? Keep a qualification where it affects the interpretation.
- Read the passage once without its example. Can you still follow the idea? Restore the details that make the idea tangible and trim the details that just make the case longer.

The [editor's role](../agents/EDITOR.md) describes when these checks are used. [Reading design](READING-DESIGN.md) covers how figures and interactions support the text.
