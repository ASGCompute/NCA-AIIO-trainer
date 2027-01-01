<!--
Language: en
Target platforms: DEV.to, Hashnode, Medium, Substack
SEO title: GPU Cluster Architecture, H100 Rack Power and NCA-AIIO Prep
Meta description: How a GPU cluster fits together, how to calculate power for an H100 cluster, 8 kW to 120+ kW racks, and a study plan for NVIDIA NCA-AIIO.
Tags: ai, datacenter, gpu, networking
Canonical URL: https://learn.asgcompute.com
Byline: ASG Academy
-->

# GPU Cluster Architecture, 120 kW Rack Physics, and Preparing for NVIDIA NCA-AIIO and AMD AI Infrastructure Certifications

*By ASG Academy*

## Short answer

A GPU cluster is a set of GPU servers wired to behave like one machine. Inside a node or an NVL rack domain, GPUs talk over NVLink. Between nodes, they use InfiniBand or RoCEv2 Ethernet. A distributed training job is synchronous, so it runs at the speed of its slowest link.

A standard enterprise rack is designed for about 8 kW and is cooled by air. A rack with four NVIDIA DGX H100 systems, at up to about 10.2 kW and about 130 kg each, reaches about 40 kW. An NVIDIA GB200 NVL72 rack draws about 120+ kW, is liquid cooled, and weighs about 1.4 metric tons.

The NVIDIA NCA-AIIO exam covers three domains: AI Basics (38%), Infrastructure (40%), and Operations (22%). ASG Academy has timed 50-question, 60-minute practice exams and an AMD AI infrastructure certification track at [learn.asgcompute.com](https://learn.asgcompute.com).

## How a GPU cluster is put together

Think of a GPU cluster in layers. At the bottom is the node: a server with several GPUs, CPUs, memory, local storage, and network adapters. Above that is the rack, which holds the nodes, the power distribution, and often the top-of-rack switches. Above the rack is the fabric, the network that ties many racks into one cluster.

Each layer fails differently. A node can lose a GPU or an adapter. A rack can run out of power or cooling. The fabric can congest or drop packets on one link. The job feels all of it, because training steps are coordinated across the cluster.

That is why the work sits between data center facilities, systems administration, and networking. Knowing only one of them leads to misreading a problem that started in another.

## NVLink, InfiniBand, and RoCEv2: which network does what

**NVLink** is the high-speed link between GPUs inside a node, and in NVL systems across the GPUs of a rack-scale domain. In a GB200 NVL72, NVLink connects all 72 GPUs in the rack, so they can exchange data as one large domain.

**InfiniBand** and **RoCEv2 Ethernet** carry traffic between nodes and between racks. Both support RDMA, remote direct memory access, which lets one machine write into another machine's memory without passing through the CPU on every transfer. Across nodes, RDMA lets adapters move data directly, and [GPUDirect RDMA](/reference/gpudirect-rdma/) extends this to GPU memory. That matters for collective operations such as all-reduce, where every GPU shares its gradients with the others on every step.

The practical consequence is simple. A training job runs at the speed of its slowest link. If one cable, port, or switch path is degraded, the GPUs behind it finish their part late, and every other GPU waits at the synchronization point. Hundreds of healthy GPUs can sit idle because of one bad link.

So when a job is slower than expected, check the fabric before blaming the GPUs. Look for link errors, retransmissions, and ports that negotiated a lower speed than planned.

## Rack physics: from 8 kW to 120+ kW

Power density is the number that changes everything else in the room. Here is the comparison.

| | Standard enterprise rack | Rack with 4x NVIDIA DGX H100 | NVIDIA GB200 NVL72 rack |
|---|---|---|---|
| Power per rack | About 8 kW | About 40 kW (4 x up to about 10.2 kW) | About 120+ kW |
| Cooling | Air | Air, with much higher airflow demand | Liquid cooling |
| Weight | Standard server loads | About 130 kg per DGX H100 | About 1.4 metric tons per rack |
| GPU networking | Standard Ethernet | NVLink inside each node; InfiniBand or RoCEv2 between nodes | NVLink across all 72 GPUs in the rack; InfiniBand or Ethernet between racks |
| Main operational focus | Server install, cabling, basic monitoring | GPU health, fabric troubleshooting, rack power budget | Liquid loop monitoring, leak response, floor load and delivery path |

### Cooling

Air cooling works at 8 kW and can still work near 40 kW if the hall was designed for it. At 120+ kW per rack, air stops being practical. In direct-to-chip liquid cooling, cold plates sit on the chips and carry heat through a coolant distribution unit (CDU) to the building water loop. That adds new tasks: watching flow and temperature, checking for leaks, and maintaining the CDU. At higher densities, a [rear door heat exchanger](/reference/rear-door-heat-exchanger/) can cool rack exhaust with facility water.

### Weight and the delivery path

One DGX H100 weighs about 130 kg. A GB200 NVL72 rack weighs about 1.4 metric tons. Older raised floors often cannot carry that load, and the route into the hall matters too: ramps, elevators, and door thresholds.

### A calculation worth doing by hand

A hall designed for 8 kW per rack plans to put four DGX H100 systems in one rack. Four times 10.2 kW is 40.8 kW, about five times the rack design. The fix is fewer systems per rack, or an upgrade of power distribution and cooling. Doing this math quickly, before hardware arrives, is a basic skill for the role.

### How to calculate power requirements for an H100 cluster {#h100-cluster-power}

**Short answer:** Multiply the number of DGX H100 systems by 10.2 kW, the maximum system power in the NVIDIA DGX H100/H200 user guide. Then add the network, storage and management equipment, check how many systems fit in each rack against the rack power limit, and add the facility overhead for cooling and power distribution.

1. **Count the compute systems.** A DGX H100 system has 8 H100 GPUs and draws up to 10.2 kW. For example, 32 systems (one scalable unit, 256 GPUs) need 32 x 10.2 = 326.4 kW for the servers alone.
2. **Check the rack limit.** NVIDIA deploys DGX H100 systems at up to four per rack, which is 40.8 kW per rack. At two per rack it is 20.4 kW, at one per rack 10.2 kW. Fewer systems per rack means more racks and more floor space.
3. **Add network, storage and management.** Each scalable unit also needs two management racks for InfiniBand leaf and spine switches, management servers and storage. In NVIDIA's table for a 127-node DGX SuperPOD, the DGX H100 servers account for about 90% of peak power, and the compute fabric switches are the next largest item.
4. **Plan for peak, not idle.** NVIDIA notes that DGX H100 systems operate at or near peak utilization continuously when running AI workloads, so size power and cooling for the maximum.
5. **Add facility overhead.** Cooling and power distribution add load on top of the IT load. The overhead depends on the facility design, so use the site's own efficiency figures rather than a generic factor.
6. **Check cooling airflow or liquid capacity.** For air cooling, NVIDIA gives a general minimum of 157 cubic feet per minute (4.445 cubic meters per minute) per kW, which varies with climate and altitude.

| DGX H100 systems per rack | Racks for 32 systems | Server rack power, 32 systems | Power per rack |
|---|---|---|---|
| 1 | 32 | 326.4 kW | 10.2 kW |
| 2 | 16 | 326.4 kW | 20.4 kW |
| 4 | 8 | 326.4 kW | 40.8 kW |

You can try your own rack layout in the [rack power and CDU calculator](/reference/rack-power-calculator/). For cooling options at these densities, see [rear door heat exchangers](/reference/rear-door-heat-exchanger/) and [direct-to-chip cooling](/reference/direct-to-chip-cooling/).

Sources: [NVIDIA DGX H100/H200 User Guide](https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html); [NVIDIA DGX SuperPOD Data Center Design Guide (DGX H100)](https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html). Checked January 1, 2027.

> "When a training run is slower than it should be, I don't start with the GPUs. I check the fabric for a weak link, and I check whether the rack is hitting its power or cooling limit. Most of the time the answer is in one of those two places."
>
> Aidar Sabirov, Founder & CEO of ASG Compute

## Preparing for NVIDIA NCA-AIIO and AMD AI infrastructure certifications

The NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) is an entry-level certification, and its blueprint maps closely to the work described above.

| Domain | Weight | What it covers |
|---|---|---|
| AI Basics (Essential AI Knowledge) | 38% | AI, ML and deep learning basics; training vs inference; GPU vs CPU; the AI lifecycle; the NVIDIA software stack |
| Infrastructure | 40% | Hardware for training; scaling GPUs; power and cooling; site requirements; cluster components; networking for AI; DPUs |
| Operations | 22% | Management and monitoring; orchestration and schedulers; GPU metrics; virtualization |

Study order:

1. Start with AI Basics to get the vocabulary right.
2. Spend the most time on Infrastructure. It is the largest domain at 40%, and it holds power, cooling, site requirements, and AI networking.
3. Finish with Operations: monitoring, schedulers, and GPU metrics.
4. Take timed practice exams of 50 questions in 60 minutes, then review results by domain. Repeat until the weakest domain is no longer weak.

ASG Academy also has an AMD AI infrastructure certification track, so engineers working with AMD accelerators can prepare in the same structured way.

## Practice with ASG Academy

[ASG Academy](https://learn.asgcompute.com) is a practical trainer for AI infrastructure and GPU data centers, with lessons, exam-style questions, and timed practice exams built around the NCA-AIIO blueprint.

Data center teams and universities that want to train a group can write to [academy@asgcompute.com](mailto:academy@asgcompute.com).

ASG Academy is an independent training resource. It is not affiliated with, endorsed by, or sponsored by NVIDIA or AMD.

## FAQ

### What is the difference between NVLink and InfiniBand?

NVLink connects GPUs inside a node or across an NVL rack domain, such as the 72 GPUs in a GB200 NVL72. InfiniBand, like RoCEv2 Ethernet, connects nodes and racks across the cluster fabric. Both InfiniBand and RoCEv2 support RDMA.

### Why does a training job run at the speed of its slowest link?

Distributed training is synchronous. GPUs exchange gradients and wait for each other at synchronization points. If one link is slow or lossy, the GPUs behind it arrive late, and the rest of the cluster waits.

### How much power does a GB200 NVL72 rack use compared with a standard rack?

A standard enterprise rack is designed for about 8 kW and uses air cooling. A rack with four DGX H100 systems reaches about 40 kW. A GB200 NVL72 rack draws about 120+ kW, uses liquid cooling, and weighs about 1.4 metric tons.

### What does the NVIDIA NCA-AIIO exam cover?

Three domains: AI Basics (38%), Infrastructure (40%), and Operations (22%). ASG Academy practice exams follow the same weights with 50 questions in 60 minutes. ASG Academy also offers an AMD AI infrastructure certification track.

<aside class="more-articles" aria-labelledby="more-articles">
  <h2 id="more-articles">More from ASG Academy</h2>
  <ul>
    <li>Start the year with our note: <a href="/articles/new-year-2027/en/">Happy New Year: start 2027 by learning something new</a>.</li>
    <li>Cooling dense GPU racks: <a href="/reference/rear-door-heat-exchanger/">rear door heat exchangers (RDHx)</a>.</li>
    <li>Cluster networking: <a href="/reference/gpudirect-rdma/">GPUDirect RDMA explained</a>.</li>
  </ul>
</aside>
