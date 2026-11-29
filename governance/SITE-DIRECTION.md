# Site direction — Executable Engineering

Executable Engineering is an article in chapters for technical leaders, managers, and senior engineers. It explores how engineering changes when people can bring information from different tools and disciplines into the same investigation. Readers can follow a question into a model, try an idea against data, and see how an engineer and an AI agent can use what comes back. For people making investment decisions, those examples show what a team needs to develop, run, and improve that way of working.

## Purpose, vision and mission

The purpose is to support informed adoption in R&D. Teams should be able to explore more alternatives, test ideas earlier, and carry what they learn into useful changes. The article shows how these practices extend from early investigation into software, electronics, physical design, and operation.

> We develop, operate and improve the engineering environment alongside the product.

“We build the machine that builds the machine” describes this practical investment. The product includes its behavior, interfaces, and use. The engineering environment includes the people, methods, models, data, tools, and feedback that help teams develop it. Product questions reveal where a capability is needed. Teams can then reuse a model or method, connect existing tools, or build the smallest new capability that helps answer the question.

## The engineering argument

An engineering investigation begins with an uncertain product opportunity. Engineering intent frames what the team needs to learn. Bring AI into the first investigation to clarify the problem, develop use cases, draft technical documentation, and propose requirements and architecture options. Work that previously took substantial time to assemble can now inform the first iterations, while the team is still comparing alternatives.

Use AI to turn selected use cases and assumptions into executable models and checks. Run the model early. When an experiment exposes a missing scenario, an unrealistic assumption, or a conflict in the proposed behavior, review the finding and revise the relevant use cases, requirements, architecture, or documentation. The next run starts from what the team learned.

Teams have traditionally captured specifications in Word documents, tracked requirements in Excel, and drawn flows in separate tools. Prompts give teams a way to explore or update engineering information with AI assistance. People review the proposed changes to the maintained sources. Those versioned sources can then provide the content for familiar documents, tables, diagrams, and interactive views. Show how separating engineering information from its presentation lets several views reuse the same definitions. [Document as Code tutorials](https://and-gu.github.io/document-as-code-lab/).

Connected information helps people and agents follow the reasoning across files and disciplines. A model may use an assumption, a test may check an agreed behavior, and a result may apply to a particular configuration. Maintain the names, relationships, and versions that make these connections useful. Show where shorter feedback helps the team decide and where software, electronics, physical prototypes, and validation move at different rates.

### Build the model and its test environment together

Start with the first executable model. Exercise it under conditions as close to intended use as the question allows, using representative scenarios, inputs, and interfaces. Assess engineering validity by checking whether the model's assumptions and the test conditions support the decision at hand. As the design develops, bring in integrated software and hardware, physical tests, and observations from operation where they can answer the next question. Engineering judgment, safety, and security inform what needs to be tested and who can accept the results.

Developing an executable model and developing a product for release draw on the same practices. Both need versioned sources, development and test environments, and repeatable runs whose results identify the configuration tested. Carry forward scenarios, interfaces, checks, and automation where they apply as the team moves into implementation, integration, and release. This is how the team builds the machine that builds the machine. Each product question helps the team improve the environment it will use for the next change.

### Give AI agents feedback they can act on

Use the same development and test environments to make an AI agent’s work checkable. An open-ended customer support question can have several useful answers. An engineering assignment can give an agent a specific behavior to implement or preserve, versioned sources, and checks to run after each change. When a check reports a discrepancy, the agent can investigate it, make a correction, and rerun the model or code. This executable feedback lets the agent and engineer see whether the correction worked while the work is still under way.

Base acceptance checks on agreed behavior or an independent reference. Keep the expected results independent of the proposed change. Give the agent room to retry within its assignment and return unresolved discrepancies or decisions outside its authority to the responsible engineer.

Explain repeatability where it matters to the work. Identify inputs, state, and execution conditions. Controlled seeds can support replay of stochastic work. To compare two experiments, check that their metrics, units, configurations, and conditions support the intended comparison. Use this context to show what the team can learn and decide.

## Engineering concepts

**Systems engineering** defines the scope across disciplines, people, and operating conditions. **Executable engineering** describes the article's approach of running and evaluating models, analyses, tests, and parts of the workflow. **Software-driven workflows** bring these capabilities to the whole engineering effort, including physical work and release preparation.

**AI-assisted engineering** includes interactive help and delegated work. An **AI agent** can pursue an objective, use tools, inspect feedback, and adapt its next steps within an agreed boundary. Explain the engineering context the team supplies, the checks that guide the task, and the decisions people own. Agentic engineering puts those capabilities to work within an engineering team.

Discuss **AI in products** as part of product behavior, such as prediction or perception. A **large language model (LLM)** can be part of an assistant or agent. The surrounding tools, versions, context, and checks determine what the system can actually do.

For the scope of systems engineering across disciplines, see [INCOSE's definition](https://www.incose.org/about-systems-engineering/). For the distinction between predefined workflows and agents that choose their next steps, see [Building effective agents](https://www.anthropic.com/research/building-effective-agents).

## How information moves through the article

Chapter 1 introduces the ideas and currents behind the digital engineering environment. Software-driven engineering, agile development, model-based systems engineering, and AI-native engineering give readers a shared language for the product and the environment used to develop it. Earlier feedback is one example of what changes when people work this way.

Chapter 2 gives the early chapters a common setting. The fictional intersection workshop establishes who uses and operates the intersection, what the city wants to improve, what remains uncertain, and which observations could help. Chapter 3 connects that understanding to the city's vision and the initiatives worth investigating. Breaking work into increments, prioritizing it, and scheduling integration belong with implementation, currently in Chapter 10. [Intersection model and sources](../models/intersection/case-study/README.md).

The diagram follows information that someone can use again. Solid arrows show what one piece of work contributes to another. Dashed arrows show where a finding might lead a team back to an earlier source. Those returns are proposals for engineering review.

```mermaid
flowchart TD
    W["Workshop observations and needs · Ch 2"] -->|"frame the question"| I["Vision and initiatives · Ch 3"]
    I -->|"select a question"| S["Maintained engineering sources · Ch 4"]
    S -->|"provide rules and inputs"| M["Model and test environment · Ch 5"]
    M -->|"compare runs and qualify results"| R["Findings and data needs · Ch 5–6"]
    R -->|"supply a reference behavior"| A["Specification and agent work · Ch 7–9"]
    A -->|"carry reviewed definitions and checks"| P["Product interfaces and integration · Ch 10–11"]
    P -->|"identify the configuration under review"| D["Authority, integration and release · Ch 12–14"]
    R -.->|"revise the initiative"| I
    R -.->|"revise a hypothesis or requirement"| S
    R -.->|"request another observation"| W
    A -.->|"propose a model change"| M
    P -.->|"revise an interface or architecture"| S
    D -.->|"improve a reusable check or working method"| S
```

These dependencies can branch. Chapter 5 moves one arrival in pattern B. Chapter 6 starts from the original B for its two-cycle run. Chapters 7–9 revisit that experiment to specify behavior and give an agent an independent check. The queue calculation leaves open which signal a driver would see. Chapter 10 proposes a separate physical observation for that question. [Chapter 5 model inputs](../models/intersection/case-study/model-inputs-v1.json) · [Recorded two-cycle run](../models/intersection/case-study/two-cycle-run.json).

As the work moves toward the whole product, the team uses the same approach across more disciplines, with more dependencies and checks tied to the integrated configuration. Identify which paths can proceed in parallel and where a new result changes their direction. Use fewer callbacks to the intersection at this scale. A later chapter can stand entirely on its own engineering subject.

The closing chapter follows the decisions through to a useful release and then explains ideas the reader can apply elsewhere. Develop software-driven product development, agentic engineering, and context engineering using moments the reader already knows. [Closing chapter brief](https://github.com/And-Gu/executable-engineering-lab/issues/82).

The flow draws on the November 28 discussion *Uppdaterat flöde*. A follow-up review compared local revision `57819c8` with the then-published `c8f4015`. The scope and the position of planning reflect the later owner decisions. [Continuity brief](https://github.com/And-Gu/executable-engineering-lab/issues/103) · [Chapter review](https://github.com/And-Gu/executable-engineering-lab/issues/117) · [Owner decisions and source draft](https://github.com/And-Gu/executable-engineering-lab/issues/121).

## Editorial baseline and public edition

The substance of the [published chapters](../content/chapters/) is the starting point for future work. Read the passages that introduce or reuse a concept before proposing a change. A factual revision needs a concrete reason. Scope changes to the wording or structure in the relevant editorial assignment. The current edition includes the chapters, the intersection model, its references, and the [companion article](../content/companion/). Chapter metadata supplies the reading order and addresses.

Use the [editorial guide](EDITORIAL-GUIDE.md) for language, voice, and flow, and [reading design](READING-DESIGN.md) for presentation and accessibility. The [repository README](../README.md) describes the delivery and publication process.

## Source history

The [original brief](https://chatgpt.com/space/page_52692f0497f48191bc7e6b4a254696a0) and [revised brief and review rationale](https://chatgpt.com/space/page_ddc0b4dd8ea88191afe241eed2019b95) record how the direction developed. [Issue 121](https://github.com/And-Gu/executable-engineering-lab/issues/121) preserves the owner's full Site Direction v3 draft and subsequent decisions for this edition.
