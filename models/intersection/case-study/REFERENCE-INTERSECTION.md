# Reference intersection

## The shared engineering question

> How could a city improve traffic flow through a busy four-way intersection while maintaining safe, understandable and maintainable signal operation?

This is **engineering intent**, not a verified performance target, an authorized traffic engineering project, or an implementation contract.

We know **neither** the optimum control strategy nor the appropriate sensing/installation design. Start with questions, not a preselected AI solution:
- Whose travel and waiting conditions matter, including pedestrians and cyclists?
- What does “better traffic flow” mean in operational context, across different arrival patterns?
- Which movements conflict, and which signal sequences are intended to separate them?
- Can the controller, electrical installation, detectors, cabinets and interfaces be integrated and maintained?
- What must be established before anyone could trust a physically installed system?

## The T1 model boundary

The city, signal controller and operating situation are fictional. T1 represents two vehicle groups, an eight-slot fixed signal sequence and specified north–south and east–west arrivals. Each slot adds arrivals before service. Pedestrians, cyclists, turns, detector failures, emergency priorities and field equipment can matter to the city’s investigation. T1 supplies no observations about them.

The [source graph](source-graph-v1.json) records identifiers and typed relationships between the proposed system elements. A proposed link identifies a question to investigate. The [inputs](model-inputs-v1.json), [reference trace](trace-v1.csv) and [independent checks](MODEL-CHECK.md) identify what the team can reproduce. The [integration decision](DECISION-CHAIN.md) explains why a message receipt leaves the physical indication unresolved.
