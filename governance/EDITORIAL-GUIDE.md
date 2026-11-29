# Editorial guide

## Who we are writing for

Write for technical leaders, managers, and senior engineers. They know the demands of complex engineering work from different vantage points. A manager may be weighing the cost of changing a familiar practice. An engineer may know exactly where that practice causes delays and want to understand what the team could do differently. Write in clear American English and give each reader enough context to follow the argument when it moves beyond their own experience.

The article teaches the principles behind changing how products are developed. Explain the idea in terms an experienced reader can follow, show how it works across disciplines, and bring out a possibility the reader can now understand and evaluate. A senior engineer should be able to inspect the assumptions, and a manager weighing an investment should be able to see what capability it would buy. Where a derivation would interrupt the argument, link to the source that lets an interested reader go further. The [site direction](SITE-DIRECTION.md) sets out the article's purpose and engineering concepts.

## Give the reader a reason to keep reading

Match the opening to the scale of the engineering idea. When a chapter introduces a change in product development, give the reader an early sense of what is changing across teams, why the familiar way of working is under pressure, and what engineers might now be able to do together. A principle can carry a whole introduction in its own right. Choose the starting point that best serves the argument.

Choose a heading that tells the reader what the section covers. An opening can state a principle, describe a familiar practice, set two reasonable expectations side by side, trace a consequence, or introduce a capability. Choose the form that makes the idea easiest to teach. A direct question is useful where the author goes on to examine the answer.

Be precise about the predicament. A team developing a product no one has built can be asked to deliver complete requirements before it has permission to explore the product. Some of those requirements may only emerge once several disciplines have compared possible designs. Allowing that comparison to inform the specification changes both the order of the work and the choices still open to the team.

Disconnected documents pose a related problem. Each discipline can keep its own account up to date while the product team struggles to see which decisions still hold across those accounts. Under pressure to develop faster, a team may improve how quickly it produces each document and still have to wait for several disciplines to reconcile their accounts before a decision can go ahead. Connected engineering information matters because it can change when the team discovers a disagreement and who can act on it. Choose the relationship that belongs to the chapter. A chapter can follow one of these questions as far as its subject warrants.

Let examples earn their space once the reader understands the principle they illuminate. A technical passage can go into the detail its subject needs. An overview can stay with the implications for the product, the organization, and the environment in which engineers work. The [site direction](SITE-DIRECTION.md#how-information-moves-through-the-article) gives the first chapter that broader purpose and introduces the shared intersection case in the second.

## Carry a thought across the break

Let the reader meet something familiar at the start of a sentence or paragraph. Pick up the observation they just encountered and show its consequence, the question it raises, or the part another discipline sees differently. An ordinary phrase like “that delay” can carry the connection. A transition earns its place by showing what changed. Words like “moreover” cannot supply a missing relationship.

Use *Document as Code* as a reference for pacing and continuity. In [From a document to maintained information](https://github.com/And-Gu/document-as-code-lab/blob/3444d6f738fe1304efcca7e4e2261d5e87747103/docs/01-introduction.md#from-a-document-to-maintained-information), the need to keep publications consistent gives the reader a reason to consider a shared source. In [Structure Makes Information Actionable](https://github.com/And-Gu/document-as-code-lab/blob/3444d6f738fe1304efcca7e4e2261d5e87747103/docs/05-structured-content.md#L20-L46), the reader understands the need to find work awaiting review before the author introduces *metadata*. Carry that courtesy into an argument at any scale. When moving from fragmented information to an integrated development environment, for instance, let the difficulty of following a decision across disciplines give the next paragraph its subject.

## Tone and point of view

Write with the warmth and precision of an experienced colleague. Take seriously the reasons people work as they do. Teams ask for complete specifications because rework can be costly. A reader who shares that concern has a reason to consider which requirements can be settled early and which depend on what the teams discover together.

State what you know about the work. Be direct about what an engineering decision changes and precise about any assumptions your claim depends on.

When a sentence sounds strained, try saying what you mean to a colleague. If one team revised a requirement and another is still using the earlier version, say so. Readers can then follow the implications for the whole development effort. A striking description that they have to translate back into ordinary English makes that harder.

Use “you” where the reader really has a choice to make or a result to inspect. Give an explanation the space it needs. If a decision in one discipline affects several others, help the reader understand what each team knew and how the decision reached them. Read two paragraphs aloud together. Where they sound like a series of separate points, restore the connection you would naturally explain in conversation.

Introduce specialized terms through a familiar task. Expand “large language model (LLM)” on first use when the technology matters. “AI agents” works well as an introduction to delegated work. Readers can meet *agentic engineering* once the article has shown what the engineer delegates, what the agent can inspect, and who accepts the result.

Name the source of a conclusion, such as an arrival record, a simulation result or a physical test. Where an action matters, name who can take it and how it affects the work. Reserve *evidence* and *lab* for situations where those words have a specific technical meaning or belong to a proper name. Prefer a comma or a new sentence for a change of thought in reading prose. Keep the punctuation that technical notation requires.

## Help the reader judge a claim

Help readers judge whether a claim holds in their own setting. Distinguish what a team observed, what you infer from it, and what another organization could try. If an approach might shorten development time, explain which wait it could remove and which dependencies would still set the pace. Use a measured result only where the source supports it. A possibility can be worth exploring while its value is still an open question.

Choose technical depth by what the reader needs to understand the argument. Explain a term when two disciplines use it differently or when its meaning changes the decision. Name sections so readers can find a subject, an argument, or a decision they want to return to.

## Give the reader somewhere useful to go

Choose a supporting element when you know what the reader can do with it. The main argument should read comfortably from one paragraph to the next even if the reader follows none of the links.

- **A concept card** gives a reader a distinction worth keeping in mind. For example, a model run records what happened under particular assumptions. A measurement records what someone observed in the physical system. A short card can hold that distinction while the prose moves on to what a team can decide.
- **The intersection example** can make a relationship visible. Use it where seeing the case helps someone understand a principle already in view. In the early chapters a second visit can build on something familiar. A chapter about product integration may have a better example from its own disciplines.
- **A question or quiz** gives a reader the chance to test an idea they could use elsewhere. A question in the prose can invite a prediction before revealing a result. Standalone quizzes are paused in the current edition. If they return, ask about a concept and explain why the answer follows. Remembering a vehicle count says little about whether the reader understands the limits of a simulation.
- **Further reading** opens a side path for someone who wants more. Say what the detour offers where you place the link. A reader curious about investment in the engineering environment can follow [the companion essay on building that environment](../content/companion/building-the-machine-that-builds-the-machine.md) and return to the argument.
- **A link ahead** makes a promise specific enough to remember. Once readers have seen a model produce a surprising result, they may want to know how to trace it back to the decision that shaped it. [The digital thread in Chapter 9](../content/chapters/09-engineering-in-small-reviewable-increments.md#the-digital-thread) takes up that question. Give readers what they need to follow the present paragraph before inviting them onward.

Use [reading design](READING-DESIGN.md) when deciding how a card, link, or interaction should appear and work on the page.

## Writing samples for future chapters

Read each passage in full to get a feel for the voice and how the writer carries an idea from one paragraph into the next. When reviewing a draft on a different subject, read it alongside either passage. Pay attention to how easily you can follow the reasoning, and let the subject of the chapter guide its opening and structure.

### Starting work while the requirements are still taking shape

> Teams can start work on a new product while some of its requirements are still taking shape. Some requirements may already be firm enough for several disciplines to use. Others depend on choices those same disciplines need to explore together. It helps everyone to know which is which before they commit to a design.
>
> That distinction belongs in the plan. When the engineers agree on which requirements they can already use, they can also decide who will investigate the open assumptions and which decisions should wait for the results. That gives people doing work elsewhere in the program a chance to make progress with a clear understanding of what may still change.

### The work behind the specification

> When a team copies a requirement from the last product, a decision made for that product can become a constraint on the next one. A limit that looks like a customer demand on the page might have been the best the engineers could achieve with the components available at the time.
>
> Keeping the comparison that led to that limit changes what the next team can do. If the model still represents the behavior they care about, the engineers can run it with the components available today and see whether the old limit still makes sense. That gives them grounds to reopen a design choice while they are still deciding what to offer the customer.

## Read the passage back

- Read the title and opening, then stop. What principle is the chapter introducing? Can a reader explain why it matters to the people developing the product? If their answer only describes an incident, bring the larger argument into view.
- When comparing treatments, name the principle each one teaches and the change in practice the reader can now explain. Point to the passage that connects the two. If the text stops at a familiar problem, develop the explanation of what the team could do differently and why it would work. Then assess how the voice and pacing help the argument.
- Read the last two sentences of one section with the first two of the next. Which fact, question, or consequence crosses the break? If the answer lives only in the author's notes, put that connection on the page.
- Check a technical claim against its source. Does the sentence distinguish what ran, what someone observed, and what the team only proposes? Keep a qualification where it affects the interpretation.
- If the passage uses an example, read it once without that example. Can you still follow the idea? Restore the details that make the idea tangible and trim the details that just make the case longer.

The [editor's role](../agents/EDITOR.md) describes when these checks are used. [Reading design](READING-DESIGN.md) covers how figures and interactions support the text.
