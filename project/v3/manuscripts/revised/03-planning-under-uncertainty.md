---
id: eel-v3-ch03-planning
chapter: 3
part: "I — Frame the Work"
title: "Planning Under Uncertainty"
status: draft
publication: published
reference_case: four-way-traffic-intersection
teaching_fixture: "T1 — fictional planning decision"
---

# Planning Under Uncertainty

*How can a team plan when learning may change what it should build?*

When the solution is uncertain, a plan must help a team decide both what to deliver and what to learn. Committing too much before a key assumption is understood can make a later change expensive. Deferring every commitment has a cost too: people need a useful next result and a basis for coordinating their work.

A team can make the next piece of work small enough to review and connect it to a decision. It weighs the cost of an investigation against the decision it could change, the delay it could avoid, and the consequences of choosing wrongly. New findings can change the next investigation. A change in the problem or its priority can prompt a review of the initiative.

<span id="begin-with-the-next-decision-not-a-backlog"></span>

## Trace the plan to intent

A requirements-led waterfall plan can allocate an agreed requirement to disciplines and trace their work to a check of fulfillment. Its requirements can be revised, but a revision also calls for affected work and evidence to be reviewed. Agile planning can begin with an outcome while some requirements are still taking shape, then refine both the plan and the definitions as evidence becomes available.

Two levels of intent give that evolving plan a purpose. A **vision** states the lasting outcome and the people it serves. An **initiative** identifies a problem worth pursuing toward that vision and explains why it matters now.

The relationship works in both directions. The team can follow a requirement or design decision back to its initiative and vision. If the outcome or an assumption changes, those same links help the team find work that needs review. A decision record preserves the reason for the change.

## Give AI agents the context behind the plan

A requirement can state a precise condition a solution must meet. On its own, it may not explain the purpose, the people affected, the reasons for a choice or which questions are still open. A well-connected requirement can carry links to that context; intent gives the team a place to express it before every detail is settled.

An AI agent given the relevant vision, initiative, constraints and task can use that context to find supporting information and propose an investigation or a change. Agile planning and an AI-native workflow therefore complement one another when this information is accessible and kept current. Context does not guarantee a correct proposal or authorize the agent to make the decision: engineers still review its interpretation, the evidence and the next action. [Chapter 8 develops how a team supplies context and sets a task boundary](08-directing-ai-engineering-agents.md#context-is-an-engineering-capability).

The intersection introduced in Chapter 2 shows how these principles affect a concrete planning choice in our fictional case.

## Choose the next investigation

The city wants traffic to flow more easily through its four-way intersection while people can cross safely. The workshop team can start exploring that intent while the control requirements are still taking shape. Its proposed prototype follows a fixed signal cycle. If the same number of vehicles arrive during that cycle, does the queue at the end depend on when they arrive?

The answer would shape the team's next request to operations staff. Counts for a whole period might be easy to supply. If arrival timing matters, the engineers have a reason to seek records they can match to the signal phases.

Before the next concept review, the team has time for one substantial investigation. Each option would prepare it for a different decision.

| Investigation | What the team could bring to the review | Decision it would inform |
| --- | --- | --- |
| Map conflicting movements | A sketch of vehicle and pedestrian movements, reviewed with operators and road users | Which movements would a proposed change to the signal sequence need to protect? |
| Compare arrival patterns | A prototype that traces two invented patterns through the same fixed phases | How much detail about arrivals does the team need to study queues? |
| Investigate detector feasibility | An account of what a candidate detector can report and what installation would require | Once the team knows what it needs to observe, could this equipment supply it? |

The team chooses the arrival comparison. The north–south and east–west vehicle groups in the workshop sketch are enough to start. Fixed phases give the engineers a reference for a later proposal, such as a controller that adjusts its phases in response to arrivals. Mapping conflicts takes priority before a change to which movements can proceed together.

If the team asks an agent to prepare the comparison, the city vision and queue initiative explain why arrival timing matters and why safe crossings remain an open concern. The task could ask the agent to identify relevant input records and assumptions. An engineer would check that proposal; the task does not authorize the agent to change the signals.

## Apply the levels of intent

The city's vision gives the workshop a shared purpose. The queue initiative explains why arrival timing is worth investigating now, while the team is still deciding what a change to the signals would have to achieve.

| Level of intent | Intersection example |
| --- | --- |
| **Vision** | Improve traffic flow for people traveling through the intersection while keeping crossings safe and usable. |
| **Initiative** | Understand how arrival timing affects vehicle queues under fixed phases so the team can decide what arrival records to ask operations for. [Queue initiative INIT-QUEUE-001](../../case-study/queue-initiative.json). |

A proposed requirement to reduce the queue can point back to the initiative. The arrival-timing question gives the team a reason to include a burst when it compares two phase plans. The city's vision gives the team a reason to review what each plan would mean for people crossing. An engineer and an AI agent can follow those links from the requirement to both levels of intent. A reviewer can use the same sources to check the proposal's rationale.

The team then turns intent into bounded work, prioritizes it, and schedules it around dependencies. [Chapter 10 shows how to plan the work for a product increment](10-from-models-to-an-integrated-product.md#plan-the-work-and-its-dependencies).

## Three possible initiatives

### Reduce queues during bursts

The first investigation compares two invented arrival patterns under the same fixed phases. It varies arrivals to learn which field records to request. A possible later requirement for an updated signal plan is: **for an agreed burst scenario, fewer vehicles shall remain on the north approach at the end of eight slots than under the reference plan**. The requirement and the following test are illustrative proposals, not an agreed city target or a completed test.

The proposed test, **Compare the candidate and reference plans under the same burst**, starts both plans with the same initial queues and identical arrivals, then counts vehicles waiting on the north approach after service in slot eight. Unlike the first investigation, it holds arrivals fixed and varies the plan. The present T1 model combines north and south approaches, so a test of the north arm alone would need separately represented approaches and suitable inputs before it could support that requirement.

### Protect people crossing a turning path

People crossing, including those with different mobility needs, want a usable crossing without conflict with turning vehicles. Drivers need understandable indications; operators need to know how a change affects movements they manage. The team can map crossings and turning paths with those users and ask what is known about indications, crossing distances, how people use the crossing and vehicle movements. Which conflicts need protection, and what evidence would let the team assess them? The queue model does not answer those questions.

### Keep signals understandable and diagnosable

Operators and maintainers need to recognize a wrong or missing indication and know what the controller requested. An investigation could identify the information available to them and the observations needed to distinguish a command from what a signal actually shows. This investigation supports the same city vision but needs interface and physical evidence beyond the queue traces.

<span id="two-roadmaps-should-influence-each-other"></span>

## Plan for more than software

<span id="exploration-and-delivery-can-run-together"></span>

The product roadmap leaves the choice of controller open, but the team can commit to delivering a trace for the review. Choose the least costly investigation that could credibly change the next decision. Two colleagues can check one disputed slot by hand before investing in a model. If they expect to compare many candidate plans, keeping inputs, expected results and the reasons for choices together can make later comparisons cheaper and preserve learning. Compare the cost of building and maintaining that check with repeated manual work, delay and the potential cost of committing to the wrong design. The [case source collection](../../case-study/README.md) includes inputs and a reference trace for that purpose.

The modelers can try a change as soon as the inputs are ready. Assessing a new detector also depends on a supplier's interface definition and access to a sample. An installation trial would need cabinet access and a work window agreed with operators. Electrical and operations staff can identify those dependencies on the roadmap now, then schedule the physical work if the team takes the detector option forward.

## Define a stopping and replanning rule

Before the comparison, the groups agree that if they cannot reproduce one slot by hand from the same inputs, they will pause before interpreting the full traces. Otherwise, a difference caused by how they counted could look like an effect of the arrival pattern.

Suppose this happens at the review. In the first slot of the staggered pattern, the north–south queue starts empty. The signal is green for that group and one vehicle arrives. The modelers add the vehicle before serving the queue, so it leaves on green. In the operations group's sketch, service comes first. The group serves an empty queue, adds the arrival and records one vehicle waiting. What would you do before requesting data? How would that change the investigation or the initiative behind it?

> **Explore further**
>
> In each slot the model adds arrivals, serves at most one vehicle from the green group and records the remaining queues. Check the first slot of scenario A against the [event-order rule and scenario inputs](../../case-study/model-inputs-v1.json).

## Keep a small decision record

The systems lead records why the next investigation has changed and what would make the team ready to move on.

| Planning decision | Entry for the concept review |
| --- | --- |
| Provisional choice and reason | Keep fixed phases as the working baseline. The first-slot disagreement concerns when a vehicle can leave, and the prototype already defines that rule. |
| Intent served | Understand how arrival timing affects vehicle queues under the fixed sequence. |
| Revised investigation | Postpone the data request until both groups can use the recorded counting convention to reproduce the comparison. |
| Review trigger | When the modeler and operations engineer can account for the same queues slot by slot, return to the data request. Ask which available records could place an arrival within a signal phase. |

> **Concept**
>
> The first-slot disagreement changes the next investigation. The queue initiative still serves the city's vision. If the city makes crossing conflicts its immediate priority, the team would revisit the initiative and bring the movement-conflict investigation forward. The decision record explains what changed and why.

For the next worked example, suppose the modeler and operations engineer check the first row together and agree to use the documented arrival-before-service convention. They can then compare both traces before requesting field records.

<!-- interactive: chapter-quiz -->

<span id="why-the-information-must-become-connected"></span>

## From a planning decision to shared knowledge

The decision record explains why the work changed. Where should the event-order rule live so both teams use the same version as the prototype evolves? [Chapter 4 shows how teams connect shared definitions to the models that use them](04-engineering-knowledge-as-code.md).
