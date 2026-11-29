---
id: EEL-R-2026-11-29-INTERSECTION
date: 2026-11-29
publication: background-only
chapters: [2]
tags: [traffic observations, turning movements, waiting time, detectors, signal control, queue simulation]
---

# Intersection observations and control concepts

<!-- EEL_RESEARCH_NOT_FOR_PUBLICATION -->

Primary source notes for the Chapter 2 workshop follow-up in PR #119. Checked November 29, 2026.

| Primary source | Chapter use and evidence boundary |
| --- | --- |
| [FHWA Traffic Monitoring Guide (2022), traffic data collection](https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/traffic-data-collection.cfm) | Sections 2.1.1–2.1.3 describe individual observations and time aggregates, manual turning counts and checks of automated counts, and technologies including loops, radar, and video. The chapter defines observation windows and queue and wait measures for the workshop example. |
| [FHWA Improving Intersections for Pedestrians and Bicyclists (2022)](https://rosap.ntl.bts.gov/view/dot/66821) | The traditional signalized intersection assessment discusses turning conflicts and the effect of added phases and long cycles on pedestrian delay. The chapter uses these considerations to frame a comparison. |
| [FHWA Signalized Intersections Informational Guide, second edition](https://rosap.ntl.bts.gov/view/dot/42546) | Chapters 5 and 11 cover signal phasing and turn treatments, including left-turn demand, lane use, competing movements, and pedestrian conflicts. The chapter leaves turning indications as candidates for study. |
| [MathWorks Model Traffic Intersections as a Queuing Network](https://www.mathworks.com/help/simevents/ug/generate-random-numbers-in-simevents.html) | The vendor example models arrivals, route shares, queues, and mean waiting time under its stated assumptions. The workshop's proposed simulation would need its own arrival and timing inputs. |

All workshop movement counts and turning shares are illustrative. The example uses the east approach's 40 left turns out of 50 morning arrivals and 12 out of 30 midday arrivals. The observation plan and conceptual signal arrangements are proposals. The runnable T1 fixture has separately maintained synthetic inputs, two vehicle groups, and eight abstract slots.
