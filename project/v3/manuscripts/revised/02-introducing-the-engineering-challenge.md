---
id: eel-v3-ch02-intersection-challenge
chapter: 2
part: "I — Frame the Work"
title: "Setting Up the Intersection Workshop"
status: draft
publication: published
reference_case: four-way-traffic-intersection
teaching_fixture: "T1 — fictional teaching case, not a qualified controller"
---

<span id="introducing-the-engineering-challenge"></span>

# Setting Up the Intersection Workshop

Imagine joining a city workshop about a busy four-way intersection. Drivers describe queues that build when cars arrive in bursts. Someone who walks there every day asks whether clearing those queues faster would make the street harder to cross. What would you want to learn before changing the signals?

<figure class="intersection-overview">

![Three cars queue on the near approach to a four-way intersection. A pedestrian crosses the street on the left while others wait at the curb beside traffic lights.](../../illustrations/four-way-intersection.jpg)

<figcaption>If the lead car turns left, its driver and the person on the crosswalk need to know whose turn it is to move.</figcaption>
</figure>

<span id="how-the-example-develops-through-the-course"></span>This fictional intersection is our shared case for the course. We will return to it as the work moves from a first model to deciding what evidence the city would need before making a change at the roadside.

> **Explore further**
>
> The [intersection scope](../../REFERENCE-INTERSECTION.md#the-shared-engineering-question) sets out the city's question and the people, movements and equipment it concerns. The [teaching sources](../../case-study/README.md) let you inspect the invented arrival patterns and follow the vehicle counts recorded at each model step.

## Capture the engineering information

The team can describe the intersection in prose, draft a requirement for crossing time, and use a drawing to discuss what a driver sees. A sequence diagram can show when a command or indication occurs. A system model identifies parts such as the controller, signals, and crossings and describes how they fit together.

The opening picture gives the workshop a common scene. To assess a change, an engineer also needs the information behind the view, such as which movements share a path and which parts a drawing represents. The team can maintain its descriptions and model definitions as text with a revision history. Diagrams can then present selected details from those sources, while readers can search, compare, and process the underlying definitions. [Chapter 4 on how one source supports several views](04-engineering-knowledge-as-code.md#one-source-several-useful-perspectives).

## Start with engineering intent

<span id="start-with-outcomes-not-a-favored-solution"></span>The city's **engineering intent** is to improve traffic flow while keeping crossings safe and usable. Cars can still be waiting when their green ends after a burst of arrivals. Giving one approach more green could lengthen waits elsewhere or change when turning vehicles and pedestrians use the same path. The city needs signals people can understand, an intersection operators can keep usable during changes, and faults that maintainers can diagnose.

A different signal sequence, new detectors, and adaptive control are all possible ways to pursue that intent. The questions around the table show what each option would have to account for.

| Who is at the workshop? | What do they need to know? |
| --- | --- |
| Drivers | How many cars are still waiting after a green light? |
| Pedestrians | When can I start across, and could a turning car cross my path? |
| People with different mobility needs | Is there enough time and a usable route to reach the far curb? |
| Operators | How can we keep the intersection usable while a change is in progress? |
| Maintainers | If a signal looks wrong, can we tell what the controller requested and what the lamp actually showed? |

> **Concept**
>
> For drivers, one intended outcome is shorter queues. Their **question** is how many cars are still waiting after a burst has had a chance to clear. A future **requirement** could call for fewer vehicles left waiting than under an agreed reference sequence, given the same arrivals and counting period.

The workshop gives the team a shared starting point. Which queues persist, what do people encounter while crossing, and what can operators manage during a change? Engineers can observe when traffic arrives and explore candidate signal sequences with the people affected. That work helps the team and the city agree on the approach, counting period, and reference conditions for a queue requirement. Observing crossing movements and asking what time and access people need can help the team specify a separate crossing requirement.

## A system view in SysML

Systems engineers use the **Systems Modeling Language (SysML)** to describe parts of a system and how they relate. This SysML v2 example defines an `Intersection` with three parts. Each declaration names a part and its type, as in `controller : Controller`. [OMG SysML v2 specification](https://www.omg.org/spec/SysML/2.0).

<span id="intersection-sysml-definition"></span>

```sysml
part def Intersection {
    part controller : Controller;
    part vehicleSignals : VehicleSignals;
    part crossings : Crossings;
}
part def Controller;
part def VehicleSignals;
part def Crossings;
```

<!-- interactive: intersection-structure -->

The team can use the structure to discuss where the controller sends commands and what indications people see. Crossing indications, turning priority, and physical connections still need definition.

## Describe traffic flow

Traffic-flow information answers a different question: how many vehicles arrive at each approach, and when? The same total can arrive steadily or in a burst. Before combining a count with the system description, someone must identify which modeled approach it describes and the interval it covers.

For example, an invented count might record three arrivals on the north arm from 8:00 to 8:05. To use it with the two-group model, the team would relate that arm to the north–south group and combine it with the corresponding south-arm count. If the interval spans a phase change, the total alone cannot show whether the vehicles arrived before or after green ended. The team would need timestamps or counts grouped by phase. The current model cannot recover a north-arm count from its combined group. Its abstract slots are not those five minutes.

For the first illustrative comparison, the team groups traffic north–south (NS) and east–west (EW), starts both queues empty and uses eight abstract slots, not seconds. Its fixed phase sequence, arrival counts and service rules are maintained in the [T1 inputs](../../case-study/model-inputs-v1.json). The table is generated from those inputs: both invented scenarios contain two NS and two EW arrivals, placed at different times.

<!-- interactive: arrival-patterns -->

## Two views maintained as text

The following sequence shows one illustrative ordering of controller, signal and road-user interactions. The controller requests north–south green, the vehicle signal shows it, and a driver arrives and proceeds if permitted. A pedestrian asks what crossing indication is available. The controller then requests amber. The displayed vehicle indication and driver response are assumptions for this discussion; the queue model does not simulate a signal head or a pedestrian crossing. It has no rule for when a pedestrian may cross or a turning vehicle may proceed. Scroll the diagram horizontally to read the full sequence.

```mermaid
sequenceDiagram
    actor Driver
    participant Intersection
    participant Signal
    participant Controller
    actor Pedestrian
    Controller->>Signal: Request north-south green
    Signal-->>Driver: Show vehicle green (assumed)
    Driver->>Intersection: Arrive and proceed if permitted
    Note over Pedestrian: Which crossing indication is available?
    Note over Pedestrian: Crossing indication and turning priority remain open
    Controller->>Signal: Request north-south amber
```

The flowchart focuses on the vehicle queue in one slot. Arrivals join first. If the group's phase is green and the queue is nonempty, one vehicle leaves; otherwise no vehicle departs. The remaining queue is recorded before the next slot. The pedestrian question raised in the sequence remains open.

```mermaid
flowchart TD
    A[Add arrivals to the group queue] --> B{Green and queue nonempty?}
    B -- Yes --> C[Serve one vehicle]
    B -- No --> D[No vehicle departs]
    C --> E[Record remaining queue]
    D --> E
    E --> F[Continue to next slot]
```

The team can review each Mermaid definition alongside its rendered diagram. When the team specifies a crossing indication, an AI agent could draft a note showing it in the sequence. An engineer would check the proposed text and resulting diagram against the agreed system description.

## Keep the sources connected

System design reviews have long given engineering teams a way to agree on a system-wide **baseline**, an approved set of definitions for a particular stage. In a milestone-based workflow, the systems team might maintain a SysML model of the whole intersection in a dedicated modeling tool. Flowcharts and sequence diagrams might be kept in separate drawing files or shared as exports. The team brings these descriptions together for the review. [NASA’s guidance on configuration baselines](https://www.nasa.gov/reference/6-5-configuration-management/).

Suppose the systems team circulates these views at a monthly design review. The controls team reviews a software increment each sprint. A developer may have the current arrival counts and code for a revised queue rule. The exported flowchart from the last review may still show the earlier rule. A separately shared sequence diagram may omit its source model revision. An engineer or AI agent has to find the applicable sources and match their versions before assessing what the code change affects.

SysML gives teams a shared language for describing a system. Tools and team workflows determine where the model lives, who can read it, and how its revisions reach other teams.

- **Cameo Systems Modeler** can work with server projects in **Teamwork Cloud**, which has project permissions, version numbers, and status tags. The SysML v2 plugin can export a local project and its dependencies as an `.mdszip` archive. [Teamwork Cloud collaboration](https://docs.nomagic.com/CM/2026x/client-side-collaborative-modeling-documentation-256442384.html) · [SysML v2 project storage](https://docs.nomagic.com/SYSML2P/2026x/managing-local-projects-278724936.html).
- **Syside Editor** supports editing textual `.sysml` files in Visual Studio Code. A team can keep those files in Git and review changes alongside related code and data. [Sensmetry editor documentation](https://docs.sensmetry.com/0.10.3/editor/essentials/).

**Document as Code** can link the city's intent, system definitions, traffic data, and assumptions through readable text, shared terms, and identifiable versions. The team's queue question can point to the T1 inputs, which record the invented arrivals and the fixed phase sequence together. If the team adds approach-level counts, it can record which road arms in the traffic records belong to each model group.

If a sprint changes the queue rule, its review can include the revised assumption, the text behind the flowchart, and the model code and check. If an increment changes a signal interface, reviewers can inspect edits to the relevant SysML definition and sequence diagram alongside the controller code. The systems team can use an agreed set of source revisions to review how these changes fit across the whole intersection.

A developer or AI agent preparing a comparison can cite the files and Git commit so reviewers can trace its assumptions to the versions the comparison used. [Chapter 4 on engineering relationships](04-engineering-knowledge-as-code.md#relationships-need-types-direction-and-a-source) · [Document-as-Code Lab on structured information](https://and-gu.github.io/document-as-code-lab/chapters/05-structured-content/#from-fields-to-useful-views).

## A prototype for the first question

<span id="the-first-learning-question"></span>The drivers' accounts suggest a hypothesis about *when* cars arrive. Imagine that two patterns bring the same number of vehicles to each road over the same period. If the signals follow the same sequence, could the timing of the arrivals alone change how many vehicles are still waiting at the end?

<span id="establish-a-whole-system-boundary"></span>We can explore that question with a prototype small enough to follow on paper. Give north–south traffic one queue and east–west traffic another. Start both empty. At each model step, invented arrivals join their queue and the fixed signal phase determines whether one vehicle can leave. Record how many are still waiting after each step.

<span id="two-kinds-of-work-follow-from-the-same-question"></span>An engineer who rarely writes simulations can describe those rules to an AI assistant and ask for a runnable draft. Following one vehicle through a step by hand gives the engineer a way to check the draft and correct a mistaken assumption. Keeping the rules and inputs together lets a colleague move a burst and run the comparison again. If the final count hides a queue that formed and cleared earlier, they can go back to the count for each step.

<span id="what-the-example-willand-will-notprove"></span>That prototype covers vehicle arrivals, signal phases and queues. On the street, the controller, its electrical connections and the signal heads must work together to show people when they may move. Can someone reach the far curb before a turning car is allowed across the same path? To investigate that, the team needs the crossing distance, the indications people actually see and observations of how people use the crossing.

<!-- interactive: chapter-quiz -->

## Choosing the first increment

<span id="the-next-decision"></span><span id="from-the-first-question-to-the-next-experiment"></span>The team could spend its first increment comparing arrival patterns or mapping where turning vehicles and pedestrians share a path. Which uncertainty matters more to the city's next decision? Carry your choice into [Chapter 3, Planning Under Uncertainty](03-planning-under-uncertainty.md).
