# ASG Academy by ASG Compute
## Can this room cool four GPU racks?

**Proposed teaching pilot · Facilitator edition · v0.1 · English**

This exercise is available for curriculum review. It uses a fictional facility. No partner approval, hardware access or student data is required.

### Learner brief

You are reviewing an expansion request. Four racks will each draw 120 kW at steady load. The room has 100 kW of remaining sensible air cooling capacity and 400 kW of usable liquid cooling capacity. Both figures are net of existing loads. For this exercise all rack power becomes heat, and the liquid loop captures 80% of it. Ignore other heat sources and transient conditions.

Can the room meet both loads? What happens if the capture fraction falls to 75%? What would you ask the facility engineer before making a deployment decision?

Submit one page with a heat balance, a diagram showing where the heat goes and a recommendation. Label assumptions and units. Use the [ASG calculator](https://learn.asgcompute.com/reference/rack-power-calculator/) to check the arithmetic. Identify any differences in assumptions.

### Suggested session

Allow 5 minutes to read the brief, 15 minutes to calculate, 10 minutes to review a peer’s diagram and 15 minutes to defend the recommendation. Learners should know percentages and the difference between power and energy.

### Instructor key

| Capture | IT load | Liquid | Air | Liquid headroom | Air headroom |
| --- | --- | --- | --- | --- | --- |
| 80% | 480 kW | 384 kW | 96 kW | 16 kW | 4 kW |
| 75% | 480 kW | 360 kW | 120 kW | 40 kW | −20 kW |

The base case fits the two stated limits with very little air margin. The second case exceeds the air limit even though total capacity exceeds the load. The theoretical capture window is 79.17% to 83.33% rounded. A higher capture fraction can overload the liquid side. Ask for measured capture under peak load, redundancy during maintenance, local airflow and operating margins. This calculation alone cannot approve a deployment.

Award one point each for total load, both heat splits, both capacity checks, identifying the limiting system and naming one measurable uncertainty. A suggested pass is four out of five with the air overload identified. Ask learners who miss the overload to repeat the calculation for three racks.

### Choose a pilot

**Engineering lead · 30 days.** Choose one role and agree on the rubric in week one. Run the exercise, review anonymized errors and repeat with different numbers. Compare matched attempts and report the number of participants alongside each result.

**University or research institute · One semester.** Faculty map the exercise to a course outcome and approve grading. Student teams extend the brief with a failure scenario. Review a sample of anonymized submissions together at the end of term.

**Technology provider · Technical review.** Nominate a public design guide, revision and reviewer. ASG proposes a second edition with source references and a reproducibility checklist. Record corrections and publication permissions separately. No logo or endorsement is implied.

Contact [academy@asgcompute.com](mailto:academy@asgcompute.com?subject=Cooling%20lab%20pilot) with the audience, teaching window and review scope.
