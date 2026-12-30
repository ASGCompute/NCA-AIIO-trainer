// NCA-AIIO lesson texts: every topic has connected paragraphs in every language,
// and translations keep the English numbers, commands and product names.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCourse } from '../mcp/content.mjs';
import { LANGS } from '../mcp/content.mjs';

const TOPICS = ['1.1','1.2','1.3','1.4','1.5','1.6','1.7','1.8','2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8','2.9','2.10','3.1','3.2','3.3','3.4'];
const COMMANDS = [
  'docker run --gpus all',
  'nvidia-smi topo -m',
  'nvidia-smi -pl <watts>',
  'nvidia-smi',
  'dcgmi diag',
  'sbatch --gres=gpu:8 train.sh',
  'sbatch',
  'squeue',
  'scontrol',
  '--gres=gpu:8',
  'nvidia.com/gpu',
];
const PRODUCTS = [
  'NVIDIA', 'CUDA-X', 'CUDA', 'cuDNN', 'NCCL', 'RAPIDS', 'PyTorch', 'NGC', 'Container Toolkit',
  'DGX OS', 'GPU Operator', 'AI Enterprise', 'NIM', 'NeMo', 'Triton', 'TensorRT-LLM', 'TensorRT',
  'Dynamo-Triton', 'DALI', 'NeMo Curator', 'Clara', 'Metropolis', 'Isaac', 'Omniverse', 'Riva',
  'Morpheus', 'Merlin', 'DRIVE', 'cuOpt', 'Base Command Manager', 'Fleet Command', 'Run:ai',
  'DGX Cloud', 'DGX BasePOD', 'DGX SuperPOD', 'DGX H100', 'DGX B200', 'HGX', 'H100', 'H200',
  'B200', 'GB200 NVL72', 'GB300 NVL72', 'NVLink-C2C', 'NVLink', 'NVSwitch', 'ConnectX-7',
  'GPUDirect Storage', 'GPUDirect RDMA', 'InfiniBand', 'RoCE v2', 'RoCE', 'Spectrum-X',
  'BlueField-3', 'BlueField-4', 'BlueField', 'DOCA', 'DCGM Exporter', 'DCGM', 'Fabric Manager',
  'Slurm', 'Kubernetes', 'MIG', 'vGPU', 'Grace Hopper', 'Transformer Engine', 'Transformer',
  'LoRA', 'PEFT', 'RAG', 'MLOps', 'Prometheus', 'Grafana', 'Redfish', 'IPMI', 'ASHRAE', 'SHARP',
  'SuperNIC', 'Quantum-2', 'Quantum-X800', 'ConnectX', 'Jetson', 'HBM3e', 'HBM3', 'SXM', 'PCIe',
  'pandas', 'scikit-learn', 'TensorFlow', 'Helm', 'Ubuntu', 'Intel Xeon Platinum 8480C',
  'NVMe', 'RAID 0', 'Blackwell Ultra', 'Blackwell', 'Rubin', 'Hopper', 'Grace', 'Arm',
  'NVMe-oF', 'IPMI', 'SNMP', 'KVM', 'BMC', 'NVML', 'ECC', 'XID', 'DRAIN', 'Pyxis', 'Enroot',
  'A100', 'L4', 'PFC', 'ECN', 'VLAN', 'VRF', 'RDMA', 'TCP/IP', 'UDP/IP', 'SHARP', 'PUE',
  'CapEx', 'OpEx', 'UPS', 'DAC', 'NFS', 'SM', 'HBM', 'BF16', 'FP16', 'FP32', 'TF32', 'FP8',
  'FP4', 'INT8', 'KV',
];

function numbers(s) {
  return [...String(s).matchAll(/\d+(?:[.,]\d+)*/g)].map(m => m[0]);
}

function hasToken(text, token) {
  const esc = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(^|[^A-Za-z0-9])' + esc + '([^A-Za-z0-9]|$)').test(text);
}

function present(list, text) {
  return list.filter(item => hasToken(text, item));
}

test('NCA-AIIO has connected lesson texts for all 22 topics in every language', () => {
  const en = loadCourse('aiio', 'en');
  assert.ok(en.LESSONS, 'English pack is missing LESSONS');
  assert.deepEqual(Object.keys(en.LESSONS).sort(), [...TOPICS].sort());

  for (const lang of LANGS) {
    const raw = loadCourse('aiio', lang);
    assert.ok(raw.LESSONS, lang + ' is missing LESSONS');
    assert.deepEqual(Object.keys(raw.LESSONS).sort(), [...TOPICS].sort(), lang + ' topic set');
    for (const t of TOPICS) {
      const ps = raw.LESSONS[t];
      assert.ok(Array.isArray(ps) && ps.length >= 2 && ps.length <= 12, lang + ' ' + t + ' paragraph count');
      assert.equal(ps.length, en.LESSONS[t].length, lang + ' ' + t + ' paragraph count vs English');
      ps.forEach((p, i) => {
        assert.equal(typeof p, 'string');
        assert.ok(p.trim().length > 40, lang + ' ' + t + ' paragraph ' + i + ' too short');
        assert.equal(p.includes('\u2014') || p.includes('\u2013'), false, lang + ' ' + t + ' has a dash');
        if (lang !== 'ru') assert.equal(/[А-Яа-яЁё]/.test(p), false, lang + ' ' + t + ' still has Russian');
      });
    }
  }
});

test('lesson translations keep numbers, commands and product names from English', () => {
  const en = loadCourse('aiio', 'en');
  const lost = [];
  for (const lang of LANGS.filter(l => l !== 'en')) {
    const raw = loadCourse('aiio', lang);
    for (const t of TOPICS) {
      en.LESSONS[t].forEach((src, i) => {
        const dst = raw.LESSONS[t][i];
        for (const n of numbers(src)) {
          if (!dst.includes(n)) lost.push(lang + ' ' + t + ' lost number ' + n);
        }
        for (const c of COMMANDS.filter(item => src.includes(item))) {
          if (!dst.includes(c)) lost.push(lang + ' ' + t + ' lost command ' + c);
        }
        for (const name of present(PRODUCTS, src)) {
          if (!(hasToken(dst, name) || dst.includes(name))) lost.push(lang + ' ' + t + ' lost product name ' + name);
        }
      });
    }
  }
  assert.equal(lost.length, 0, lost.join('\n'));
});

test('Vietnamese keeps Transformer as the model name', () => {
  const vi = loadCourse('aiio', 'vi');
  const text = vi.LESSONS['1.3'].join(' ');
  assert.match(text, /Transformer/);
  assert.equal(/máy biến áp/i.test(text), false);
});
