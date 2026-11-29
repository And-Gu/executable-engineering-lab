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

Imagine joining a city workshop about a busy four-way intersection. Drivers describe queues that build when cars arrive in bursts. Someone who walks there every day asks whether clearing those queues faster would make the street harder to cross. One suggestion is to give left-turning drivers from a side street a separate arrow. What would you want to learn before changing the signals?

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

Suppose the north–south road is the main street, with side streets to the east and west. Which approaches have the longest queues? Is the main street busier throughout the day? The workshop starts with reports from road users. The team needs observations to find out when each approach is busiest and where people wait the longest.

Someone in the workshop estimates that 80 percent of vehicles arriving from the east side street in the morning turn left onto the main street. Would a separate left-turn arrow make that movement easier to manage? What would a right-turn arrow address? To compare those options, the team needs the number of vehicles making each turn, the lanes they use, and the paths they share with other vehicles and with people crossing. A separate turn phase may also change waits elsewhere. [FHWA on turn conflicts and signal timing](https://rosap.ntl.bts.gov/view/dot/66821).

## Decide what to observe

Count arrivals by approach and by left turn, through movement, and right turn during comparable windows in the morning, at midday, and in the afternoon. Record queues and waits too. A busy arrival period may differ from the period with the longest waits.

- **Queue length.** Count the vehicles waiting on each approach at a consistent point in the cycle, such as the end of green. Note how far queues extend during the cycle if that affects nearby streets or driveways.
- **Vehicle waiting time.** Measure from when a vehicle joins the back of the queue to when it crosses the stop line. Record how often drivers are still waiting after their next green.
- **Pedestrian waiting time.** Time the wait from reaching the curb to the first walk indication available to that person. How long people need to reach the far curb informs a separate crossing requirement.

The city can discuss reasonable waits with the people using and operating the intersection. What share of drivers already in the queue should make it through on their next green? What share of people at the curb should get a walk indication within one complete cycle of the signals? Compare typical and long waits by approach or crossing and time of day. The results give the city a basis for setting separate criteria for drivers and people walking.

### Choose measurement tools

- **Observers with tally sheets and stopwatches.** A person can classify turns and time a sample of waits.
- **Cameras.** Video can help the team replay and count turning movements and time waits where it can see the relevant parts of the queue or crossing.
- **Vehicle sensors.** Pavement loops and roadside radar can record presence or passage in a defined area, depending on their type and setup. Matching a detected arrival to its eventual turn takes observations of that movement. [FHWA Traffic Monitoring Guide on data collection](https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/traffic-data-collection.cfm).

Repeat the survey on comparable days to see which patterns recur. To measure a change, use the same definitions, observation points, and comparable time windows before and after. Record which signal plan was active and conditions such as a nearby road closure. Check a sample of the camera or sensor counts against a manual count.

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

### Outline a control concept

A first controller concept could follow a fixed timing plan using a clock. The timing plan could vary by time of day. The team could also investigate using requests from vehicle detectors and pedestrian push buttons. The team would define which movements may proceed together and how to leave time for people and vehicles to clear before conflicting movements begin.

The controller would send commands to vehicle signals and pedestrian displays, including turn arrows where the selected design calls for them. The team could record the commands and separately observe the indications that road users actually see. [Chapter 10 on what a signal can confirm](10-from-models-to-an-integrated-product.md#one-word-two-different-interfaces).

## Describe traffic flow

A survey can report how many vehicles arrived at each approach in a time window and the movements they eventually made. The counts below are invented to show what those records could look like.

| Approach and 15-minute window | Arrivals by movement |
| --- | --- |
| East side street, 7:45 to 8:00 a.m. | 40 left, 6 through, 4 right |
| North main street, 7:45 to 8:00 a.m. | 10 left, 100 through, 10 right |
| East side street, 11:45 a.m. to noon | 12 left, 12 through, 6 right |
| North main street, 11:45 a.m. to noon | 8 left, 44 through, 8 right |
| West side street, 4:45 to 5:00 p.m. | 10 left, 22 through, 18 right |

In the morning example, 40 of the 50 vehicles on the east approach turn left. That is 80 percent for that approach and interval. At midday the same approach has 12 left turns out of 30 arrivals, or 40 percent. The north approach has more arrivals in both windows, with most going straight.

Four approaches with three movement counts every 15 minutes give 48 counts in one hour. Observe for an hour in each of the three periods and the survey already has 144 counts in one day, before queue observations, wait times, and signal records.

The team could build separate arrival profiles by approach, movement, and time of day. A turn count at the stop line can include vehicles that joined a queue in an earlier window. Record where and when vehicles were counted before using those counts as arrivals.

With timestamps, the team can place arrivals relative to signal phases. With interval totals, it can try plausible patterns. One could spread the 40 morning left-turn arrivals across the quarter hour. Another could put a burst just after that approach's green ends. Both can use the same reference timing plan. Comparing a turn arrow would require a model with separate turning movements and their competing paths. To estimate waits in seconds, the team would also need actual phase durations and assumptions about how quickly queues discharge.

The first prototype takes one smaller question. Can arrival timing change how many vehicles remain waiting when the total arrivals and phase sequence are held fixed? It combines approaches into north–south (NS) and east–west (EW), starts both queues empty, and uses eight abstract slots without assigning them durations in seconds. The table below comes from the [T1 inputs](../../case-study/model-inputs-v1.json). Each of its two invented patterns contains two NS and two EW arrivals, placed at different times.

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

### Follow the turn question across the records

In a conventional handoff, the question about a left-turn arrow could pass through several files by the time it reached a design review.

| Working record | What the team could capture |
| --- | --- |
| Word workshop notes | The city's intent, whose waits matter, the 80 percent assumption, and why the team is considering separate turn indications. |
| Excel requirements sheet | Draft criteria for driver and pedestrian waits, with the conditions and source observations for each. A separate survey sheet could hold the movement counts and their windows. |
| SysML model | Which controller commands which signals, which crossings are affected, and where the team needs an interface definition. |
| MATLAB simulation | Estimates of queues and wait times for a stated arrival profile and timing plan, with the inputs and assumptions recorded for the comparison. [MathWorks example of modeling traffic queues](https://www.mathworks.com/help/simevents/ug/generate-random-numbers-in-simevents.html). |

If a new survey changes the east approach's morning turn share, the reviewer needs to know which count the proposal used, which draft requirement it informed, and which inputs went into the simulation. Each file can preserve part of that account. Linking the versions lets the team follow the decision across them.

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
