const photos = [
  ['Frontier', 'OLCF at ORNL', 'Frontier_Supercomputer_(1).jpg', 'by/2.0', 'BY 2.0', 850],
  ['NVIDIA GA100', 'Wikimedia Commons', 'GA100_Die_Shot.jpg', 'by/3.0', 'BY 3.0', 1616],
  ['CERN, 2010', 'Hugovanmeijeren', 'Cern_datacenter.jpg', 'by-sa/3.0', 'BY-SA 3.0', 853],
];
export function photo(id) {
  const [subject, author, file, license, label, height] = photos[id];
  return `<figure class="field-photo" data-no-i18n dir="ltr">
    <img src="/assets/editorial/${id}.jpg" alt="${subject}" width="1280" height="${height}" loading="lazy" decoding="async">
    <figcaption><a href="https://commons.wikimedia.org/wiki/File:${file}">${subject}</a> · ${author} · <a href="https://creativecommons.org/licenses/${license}/">CC ${label}</a></figcaption>
  </figure>`;
}
export function referencePhoto(path) {
  if (/^\/reference\/(cuda-stack|mig-vs-mps|transformer-engine)\/$/.test(path)) return photo(1);
  if (/^\/reference\/(rack-power-120kw-cdu|pue-wue|leaf-spine|liquid-cooling-vs-air-cooling|busway|rear-door-heat-exchanger)\/$/.test(path)) return photo(2);
  if (/^\/reference\/(rocm|infinity-fabric|slurm-vs-kubernetes-gpu|tensor-parallelism|pipeline-parallelism|rail-optimized-fabric|nccl-allreduce)\/$/.test(path)) return photo(0);
  return '';
}
