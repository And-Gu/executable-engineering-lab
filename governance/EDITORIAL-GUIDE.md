# Editorial guide

Write in clear American English for a colleague who knows engineering and may be new to this particular method. Picture someone interested enough to try an idea and experienced enough to ask what the result would tell them. A technical leader may also want to know what the team would need to do differently. The [site direction](SITE-DIRECTION.md) sets out the article's subject and engineering concepts.

## Give the reader a reason to keep reading

Read the title and the opening paragraph together. The title gives the reader an idea to hold on to. The first few lines bring it within reach. What might an engineer now be able to try? What becomes visible when two disciplines can work from the same information? Give every chapter a reason to keep reading that belongs to its own subject.

Start where someone doing the work already cares. An engineer may recognize a problem they have lived with for years. Two teams may have sound reasons to expect different things from the same interface. An idea they used to set aside may finally be cheap enough to try. Choose the tension or possibility that reveals the subject. Show who has something at stake and what becomes possible if the team can resolve it.

Consider the objection “We’ve never been able to use the model to write the code.” Give the speaker credit. A model can pass a design review while leaving the developer to decide what should happen when a reply goes missing. That gap gives the reader a reason to explore what the teams could decide together and what a developer could take from the model into a test. An opportunity this specific can carry the opening. Across the article, other subjects will earn the reader’s interest in their own ways.

The opening of [*Document as Code*](https://github.com/And-Gu/document-as-code-lab/blob/3444d6f738fe1304efcca7e4e2261d5e87747103/docs/01-introduction.md#document-as-code-information-we-can-work-with) starts with one changed instruction and three places to update it. By the time the author raises the possibility of sharing one source, the reader already knows who would care and why. An engineering idea can earn that same curiosity through an observation, an unexpected result, or a connection the reader has yet to make. Choose the form that fits. A chapter introducing several ideas can open with the change that brings them together.

Across the article, make room both for ideas engineers can try with models, data, or AI and for what changes in their work when information and tools connect. Give the reader enough of the mechanism to see why the possibility is real.

Give readers their bearings before asking them to care about a small example. If the subject is how work moves between disciplines, help them see what those disciplines have had to do separately and what they could now investigate together. Bring in a case when it lets the reader see that larger change at work. A time saving belongs in the opening when the time itself matters to the engineering argument.

## Carry a thought across the break

Let the reader meet something familiar at the start of a sentence or paragraph. Pick up the observation they just encountered and show its consequence, the question it raises, or the part another discipline sees differently. An ordinary phrase like “that delay” can carry the connection. A transition earns its place by showing what changed. Words like “moreover” cannot supply a missing relationship.

### A handoff between paragraphs

*Before*

“The inspection drawing gives the hole diameter.

Tool wear affects manufacturing quality.”

*After*

“The inspection drawing gives the hole diameter.

That dimension tells the inspector what to expect. When the measured holes grow a little wider with each batch, she has a reason to inspect the cutting tool.”

The words “that dimension” carry the drawing into the next paragraph. The change across batches gives the inspector a reason to look at the tool.

Two passages in *Document as Code* show how this works over a longer stretch. In [From a document to maintained information](https://github.com/And-Gu/document-as-code-lab/blob/3444d6f738fe1304efcca7e4e2261d5e87747103/docs/01-introduction.md#from-a-document-to-maintained-information), one instruction appears in several publications. When it changes, the reader can see why the team would maintain it once. In [Structure Makes Information Actionable](https://github.com/And-Gu/document-as-code-lab/blob/3444d6f738fe1304efcca7e4e2261d5e87747103/docs/05-structured-content.md#L20-L46), a team needs to find a procedure awaiting review. A status field helps answer that question. The author introduces *metadata* once the reader has a use for it, then shows what becomes possible when several procedures use the same fields.

## Sound like someone who understands the work

Name the person when their perspective matters. The engineer can change an assumption. The operator can report what happened. The agent can propose a requirement, while the engineer reviews the source and the test that would establish whether it holds. Concrete verbs help readers follow both the work and the decisions people retain.

Use “you” when inviting a reader to inspect something they can actually see or try. Use “the team” or a specific role for actions inside the case. Vary the pace. A short sentence can give a finding room to land. The next one can explain the conditions that made it possible. Keep one main movement in a paragraph and place supporting detail near the claim it qualifies.

Introduce specialized terms through a familiar task. Expand “large language model (LLM)” on first use when the technology matters. “AI agents” works well as an introduction to delegated work. Readers can meet *agentic engineering* once the article has shown what the engineer delegates, what the agent can inspect, and who accepts the result.

Name the source of a conclusion, such as an arrival record, a simulation result or a physical test. Name the action a reader can take, such as moving an arrival or comparing runs. Reserve *evidence* and *lab* for situations where those words have a specific technical meaning or belong to a proper name. Prefer a comma or a new sentence for a change of thought in reading prose. Keep the punctuation that technical notation requires.

## Give the reader somewhere useful to go

Choose a supporting element when you know what the reader can do with it. The main argument should read comfortably from one paragraph to the next even if the reader follows none of the links.

- **A concept card** gives a reader a distinction worth keeping in mind. For example, a model run records what happened under particular assumptions. A measurement records what someone observed in the physical system. A short card can hold that distinction while the prose moves on to what a team can decide.
- **The intersection example** can make a relationship visible. Introduce the engineering idea first when the reader needs context, then follow one change far enough to see what it means. In the early chapters a second visit can build on something familiar. A chapter about product integration may have a better example from its own disciplines.
- **A question or quiz** gives a reader the chance to test an idea they could use elsewhere. A question in the prose can invite a prediction before revealing a result. Standalone quizzes are paused in the current edition. If they return, ask about a concept and explain why the answer follows. Remembering a vehicle count says little about whether the reader understands the limits of a simulation.
- **Further reading** opens a side path for someone who wants more. Say what the detour offers where you place the link. A reader curious about investment in the engineering environment can follow [the companion essay on building that environment](../content/companion/building-the-machine-that-builds-the-machine.md) and return to the argument.
- **A link ahead** makes a promise specific enough to remember. Once readers have seen a model produce a surprising result, they may want to know how to trace it back to the decision that shaped it. [The digital thread in Chapter 9](../content/chapters/09-engineering-in-small-reviewable-increments.md#the-digital-thread) takes up that question. Give readers what they need to follow the present paragraph before inviting them onward.

Use [reading design](READING-DESIGN.md) when deciding how a card, link, or interaction should appear and work on the page.

## Read the passage back

- Read the title and first paragraph, then stop. Could a colleague name a familiar problem, a meaningful disagreement, or a possibility worth trying? What would it cost to leave things as they are? What do you want to find out? If the opening would fit half the chapters, bring the stakes particular to this one into view.
- Read the last two sentences of one section with the first two of the next. Which fact, question, or consequence crosses the break? If the answer lives only in the author's notes, put that connection on the page.
- Check a technical claim against its source. Does the sentence distinguish what ran, what someone observed, and what the team only proposes? Keep a qualification where it affects the interpretation.
- Read the passage once without its example. Can you still follow the idea? Restore the details that make the idea tangible and trim the details that just make the case longer.

The [editor's role](../agents/EDITOR.md) describes when these checks are used. [Reading design](READING-DESIGN.md) covers how figures and interactions support the text.
