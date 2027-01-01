import { comparisons } from './comparisons.mjs';
import { glossary } from './glossary.mjs';

export const SITE = {
  origin: 'https://learn.asgcompute.com',
  updated: '2026-12-27',
};

export const hub = {
  slug: 'hub',
  path: '/reference/',
  kind: 'hub',
  kicker: 'Reference',
  title: 'AI infrastructure reference hub',
  navTitle: 'Reference hub',
  seoTitle: 'AI Infrastructure Reference: GPU, Network, Cooling Glossary | ASG Academy',
  description: 'Reference pages and comparisons for GPU data centers: H100, H200, B200, NVLink, InfiniBand, GPUDirect RDMA, cooling, PUE, and a rack power calculator.',
  lede: 'Structured notes for people who size racks, pick accelerators, and keep training clusters online. Each page links to the interactive trainer when you want diagrams and exam practice.',
  faqs: [
    { q: 'Who is this reference hub for?', a: 'GPU data center engineers, career switchers, NCA-AIIO learners, and AMD Instinct operators who need short technical pages beside the interactive trainer.' },
    { q: 'Are the GPU numbers official?', a: 'They follow public NVIDIA and AMD datasheets. SKUs change, so confirm the order sheet before you buy hardware.' },
    { q: 'Where do I practice after reading?', a: 'Open the trainer at /app/ for lessons, diagrams, flashcards, and a practice exam.' },
  ],
};

export const compareIndex = {
  slug: 'compare',
  path: '/reference/compare/',
  kind: 'index',
  kicker: 'Comparisons',
  title: 'GPU and AI accelerator comparisons',
  navTitle: 'Comparisons',
  seoTitle: 'GPU and accelerator comparisons | ASG Academy',
  description: 'Side by side notes on H100, H200, B200, B300, GB200 NVL72, MI300X, MI325X, Vera Rubin, cluster fabrics, and hall cooling.',
  lede: 'Use these pages when a SKU change also changes memory, NVLink domain size, NIC generation, or the cooling plant.',
  faqs: [
    { q: 'Do these comparisons replace vendor datasheets?', a: 'No. They translate public specs into cluster and hall consequences. Keep the datasheet for the exact SKU.' },
    { q: 'Why mix NVIDIA and AMD pages?', a: 'Many operators see both in RFPs. The pages keep CUDA and ROCm vocabularies separate.' },
  ],
};

export const glossaryIndex = {
  slug: 'glossary',
  path: '/reference/glossary/',
  kind: 'index',
  kicker: 'Glossary',
  title: 'AI infrastructure glossary',
  navTitle: 'Glossary',
  seoTitle: 'AI infrastructure glossary | ASG Academy',
  description: 'Focused reference pages on NVLink, InfiniBand, Spectrum-X, DCGM, MIG, NCCL, CDU sizing, PUE, and related cluster terms.',
  lede: 'Short technical pages for terms that show up in NCA-AIIO study, AMD Instinct operations, and day-2 GPU cluster work.',
  faqs: [
    { q: 'Is this the in-app glossary?', a: 'The trainer still has flashcards. These pages are public, indexable notes with sources and related links.' },
    { q: 'How often do terms change?', a: 'When a new GPU or NIC generation ships. Rebuild the hub from the catalog after you update the structured data.' },
  ],
};

export const calculator = {
  slug: 'rack-power-calculator',
  path: '/reference/rack-power-calculator/',
  kind: 'calculator',
  kicker: 'Calculator',
  title: 'Rack power and cooling calculator',
  navTitle: 'Rack power calculator',
  seoTitle: 'Rack power and CDU calculator | ASG Academy',
  description: 'Estimate IT load, facility load, N+1 capacity, CDU count, liquid flow, residual airflow, and 415 V or 480 V feed current for GPU racks.',
  lede: 'Enter rack count, kilowatts per rack, cooling mode, CDU size, and feed voltage. The planner returns heat, flow, N+1 capacity, and a first-pass breaker size.',
  related: ['rack-power-120kw-cdu', 'cdu', 'pue-wue', 'liquid-cooling-vs-air-cooling', 'direct-to-chip-cooling'],
  sections: [
    {
      h: 'How the numbers are computed',
      p: [
        'IT load is rack count times kilowatts per rack. Almost all of that electrical load leaves the hall as heat, so heat rejection starts from the same IT kilowatts.',
        'Liquid flow uses Q = m cp delta T with water at 4.186 kJ/kg-K. A 10 C rise is a common planning start. Residual air uses air density 1.2 kg/m3 and cp 1.005 kJ/kg-K.',
        'CDU count is liquid heat divided by nameplate capacity, rounded up. N+1 adds one spare CDU and raises installed power capacity by one module.',
        'Three-phase current uses I = P / (sqrt(3) x V x PF) at 415 V or 480 V with PF 0.95. The recommended breaker is the next standard size at 125 percent of that continuous current.',
      ],
    },
    {
      h: 'Where this helps',
      p: [
        'Use it in a design review to see whether a 120 kW rack plan still fits the CDU row, or whether leftover air load after direct-to-chip cooling still needs CRAH capacity.',
        'Pair the result with the 120 kW rack and CDU page, then practice the same tradeoffs in the AI factory track.',
      ],
    },
  ],
  faqs: [
    { q: 'Does this replace a mechanical engineer?', a: 'No. It is a planning check. Pipe size, redundancy, water chemistry, and local code still need a stamped design.' },
    { q: 'Why is air cooling flagged above 40 kW per rack?', a: 'Many halls can still cool denser racks with rear doors or containment, but classic room air gets hard. The flag is a prompt to check the cooling path, not a hard code limit.' },
    { q: 'Should PUE include the GPU rack only?', a: 'PUE is a facility ratio. The calculator multiplies IT load by the PUE you enter so you can see a rough utility draw.' },
  ],
};

export { comparisons, glossary };

export const pages = [hub, compareIndex, glossaryIndex, calculator, ...comparisons, ...glossary];

const index = new Map(pages.map((p) => [p.slug, p]));
export function bySlug(slug) {
  return index.get(slug);
}
