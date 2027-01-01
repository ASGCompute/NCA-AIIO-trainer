
# Rear door heat exchangers (RDHx)

**Short answer:** A rear door heat exchanger (RDHx) is a water-cooled coil that replaces the back door of a server rack. Hot exhaust air from the servers passes through the coil, gives up its heat to the water, and returns to the room cooler. RDHx units let air-cooled servers run in denser racks, typically about 20 to 80 kW.

## What is a rear door heat exchanger?

A rear door heat exchanger is an air-to-liquid cooling device mounted on the back of a rack. Servers still move air from front to back with their own fans, so the IT hardware does not change. The difference is where the heat goes: instead of leaving the rack as hot air that the room must cool, most of it passes to water inside the door and leaves through pipes ([Schneider Electric blog, December 10, 2026](https://blog.se.com/datacenter/2026/12/10/rear-door-heat-exchangers-explained-cooling-capacity-applications-considerations/)). 

## How a rear door heat exchanger works

1. Servers draw room air in at the front and push heated air out at the back.
2. The exhaust air passes through the coil in the rear door, and water in the coil absorbs the heat.
3. The cooled air leaves the door and returns to the room.
4. The warmed water returns to the facility cooling system, such as a chiller plant or a heat exchanger connected to a cooling tower.

There are two designs ([Vertiv](https://www.vertiv.com/en-ca/insights/articles/educational-articles/how-rear-door-heat-exchangers-rdhx-support-high-density-rack-cooling/)):

- **Passive RDHx.** The door has no fans and relies on the server fans, so the rack and door must be well sealed and the server fans must be able to push air through the coil.
- **Active RDHx.** The door adds its own fans, which can change speed with the rack load. The extra fans help overcome the coil's airflow resistance and can support higher cooling capacity ([Schneider Electric blog, December 10, 2026](https://blog.se.com/datacenter/2026/12/10/rear-door-heat-exchangers-explained-cooling-capacity-applications-considerations/)).

## Typical numbers for rear door heat exchangers

| Item | Typical value | Source |
|---|---|---|
| Rack density where conventional air cooling starts to reach its practical limits | Around 20 kW | [Vertiv](https://www.vertiv.com/en-ca/insights/articles/educational-articles/how-rear-door-heat-exchangers-rdhx-support-high-density-rack-cooling/) |
| Rack density range supported by RDHx | About 20 to 80 kW | [Vertiv](https://www.vertiv.com/en-ca/insights/articles/educational-articles/how-rear-door-heat-exchangers-rdhx-support-high-density-rack-cooling/); [Schneider Electric blog, 2026-12-10](https://blog.se.com/datacenter/2026/12/10/rear-door-heat-exchangers-explained-cooling-capacity-applications-considerations/) |
| Residual rack heat not removed by direct-to-chip cooling | 20% to 30% | [Schneider Electric blog, 2026-12-10](https://blog.se.com/datacenter/2026/12/10/rear-door-heat-exchangers-explained-cooling-capacity-applications-considerations/) |
| Coolant flow per door | 4 to over 15 gallons per minute | [LBNL / US DOE FEMP case study, June 2010](https://datacenters.lbl.gov/sites/default/files/rdhx-doe-femp.pdf) |
| Drop in exhaust air temperature across the door | 10°F to 35°F (5.5°C to 19.4°C) | [LBNL / US DOE FEMP case study, June 2010](https://datacenters.lbl.gov/sites/default/files/rdhx-doe-femp.pdf) |
| Rack with four NVIDIA DGX H100 systems | About 40.8 kW | [NVIDIA DGX SuperPOD data center design guide](https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html) |

The LBNL figures are from 2010, with lower rack densities than today's GPU racks; use them to understand behavior, not to size a GPU deployment.

## When to use a rear door heat exchanger

- **Retrofits.** RDHx units can be fitted to many standard racks, which suits existing halls that cannot yet pipe liquid to every server. Check aisle spacing for the extra rack depth, door clearance, hose routing and extra weight on a raised floor ([Schneider Electric blog, 2026-12-10](https://blog.se.com/datacenter/2026/12/10/rear-door-heat-exchangers-explained-cooling-capacity-applications-considerations/)).
- **Air-cooled racks of roughly 20 to 80 kW**, such as a rack with four DGX H100 systems at about 40.8 kW.
- **Together with direct-to-chip cooling.** Cold plates cool CPUs and GPUs only; an RDHx can capture residual heat from storage, power supplies and networking, which helps keep the rack room-neutral, a common requirement in colocation and hyperscale sites (same source).

RDHx is usually not the main cooling method for the densest liquid-cooled racks, such as a GB200 NVL72 rack at about 120 kW ([NVIDIA DGX GB rack scale systems user guide](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html)).

## Rear door heat exchanger vs CDU vs direct-to-chip

- A **rear door heat exchanger** cools air leaving the rack; the servers stay air-cooled.
- **Direct-to-chip cooling** puts cold plates on the chips and moves heat through liquid.
- A **coolant distribution unit (CDU)** separates facility water from the loop that feeds cold plates and controls its flow, temperature and pressure.

## Operations notes

Passive doors have no moving parts, but the coil needs occasional cleaning on the air side and proper water treatment. Because discharge temperature depends on server workload, water flow or temperature should be adjustable ([LBNL / US DOE FEMP case study, June 2010](https://datacenters.lbl.gov/sites/default/files/rdhx-doe-femp.pdf)). Water in the hall also calls for leak detection.

## FAQ

### What is a rear door heat exchanger in a data center?
It is a water-cooled coil that replaces the rear door of a server rack. It removes heat from the servers' exhaust air before the air returns to the room, so air-cooled servers can run in denser racks.

### What is the difference between passive and active rear door heat exchangers?
A passive RDHx has no fans and relies on the server fans to push air through the coil. An active RDHx adds its own fans, which helps overcome the coil's airflow resistance and can support higher cooling capacity.

### How many kW can a rear door heat exchanger cool?
Vendors typically quote about 20 to 80 kW per rack for water-based RDHx units. Actual capacity depends on server airflow, exhaust air temperature, water supply temperature and flow, and the coil design.

### Does a rear door heat exchanger replace room cooling units?
Not always. It can remove most of the rack heat, but the hall still needs air movement and humidity control, and room units may compensate when the air leaving the door is warmer than the target inlet temperature.

### Is a rear door heat exchanger the same as a CDU?
No. A CDU serves a liquid loop that feeds cold plates. An RDHx is an air-to-water coil on the rack door, and the servers behind it stay air-cooled.

### Can a rear door heat exchanger work with direct-to-chip cooling?
Yes. Direct-to-chip cooling removes heat from CPUs and GPUs, and an RDHx can capture residual heat from other components, often 20% to 30% of rack heat.

## Sources

- Schneider Electric blog, "Rear-door heat exchangers explained", December 10, 2026: https://blog.se.com/datacenter/2026/12/10/rear-door-heat-exchangers-explained-cooling-capacity-applications-considerations/
- Vertiv, "How rear door heat exchangers (RDHx) support high-density rack cooling": https://www.vertiv.com/en-ca/insights/articles/educational-articles/how-rear-door-heat-exchangers-rdhx-support-high-density-rack-cooling/
- Lawrence Berkeley National Laboratory for the US DOE FEMP, "Data Center Rack Cooling with Rear-door Heat Exchanger", June 2010: https://datacenters.lbl.gov/sites/default/files/rdhx-doe-femp.pdf
- NVIDIA DGX SuperPOD Data Center Design Guide (DGX H100): https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html
- NVIDIA DGX GB Rack Scale Systems User Guide: https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html

All sources opened on 2027-01-01. Figures are planning references from public vendor and government pages. Confirm the specific product and facility design before sizing a hall.
