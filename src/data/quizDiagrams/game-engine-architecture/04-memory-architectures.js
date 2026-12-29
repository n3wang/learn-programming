import {box} from '../kit.js';

export default {
  'mapped-range': {
    hook: 'These house numbers belong to that device.',
    draw: (p) => p.rows([['0x0000 – 0x7FFF', 'RAM', 'info'], ['0x8000 – 0x8FFF', 'the graphics card', 'good']], {m: 0}),
  },
  'memory-mapped-io': {
    hook: 'Write to a number, the lamp goes on.',
    draw: ({q, chain}) => [chain([['write to 0x4000', 'info', 0, {z: 21}], ['not RAM:\na device', 'good', 1, {z: 21}], ['LED is on', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'separate-vram': {
    hook: 'Two kitchens, a slow road between.',
    draw: ({q, chain}) => [chain([['main RAM', 'info', 0, {z: 21}], ['PCIe bus: slow', 'bad', 1, {z: 21}], ['VRAM', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'so move little, and in time', 'good', {z: 21}))],
  },
  'mmu-steps': {
    hook: 'Page and place on the page.',
    draw: ({q, chain}) => [chain([['virtual\naddress', 'info', 0, {z: 21}], ['page +\noffset', 'good', 1, {z: 21}], ['page table', 'good', 1, {z: 21}], ['real\naddress', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'page-fault-two': {
    hook: 'Never yours, or just put away.',
    draw: (p) => p.rows([['never asked for', 'crash', 'bad'], ['swapped to disk', 'read back, go on', 'good']], {m: 0}),
  },
  'tlb-cache': {
    hook: 'The last few pages on a small note.',
    draw: (p) => p.rows([['look in the page table', 'slow, each time', 'bad'], ['look in the TLB', 'very fast', 'good']], {m: 0}),
  },
  'latency-factors': {
    hook: 'What it is, how many doors, how far.',
    draw: (p) => p.rows([['kind', 'SRAM or DRAM', 'good'], ['doors', 'number of ports', 'good'], ['way', 'distance to the CPU', 'good']], {m: 0}),
  },
  'memory-gap': {
    hook: 'A fast cook, a slow store.',
    draw: ({rows, q}) => [rows([['CPU step', 'a few cycles', 'info'], ['main RAM', 'hundreds of cycles', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the gap grows', 'good', {z: 20}))],
  },
  'register-price': {
    hook: 'The best seats cost the most.',
    draw: (p) => p.rows([['RAM', 'far, cheap', 'info'], ['registers', 'next to the ALU,\nmany ports, dear', 'good']], {m: 0}),
  },
  'cache-line': {
    hook: 'Take the whole box, not one egg.',
    draw: ({q, chain}) => [chain([['ask for 1 byte', 'info', 0, {z: 21}], ['load 64 bytes', 'good', 1, {z: 21}], ['the next ones\nare there', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'neighbors are used soon', 'good', {z: 21}))],
  },
  'direct-mapped': {
    hook: 'One chair for two people.',
    draw: (p) => p.rows([['direct-mapped', 'A and B push\neach other out', 'bad'], ['2-way', 'both have a chair', 'good']], {m: 0}),
  },
  'write-through-back': {
    hook: 'Now, or when I leave.',
    draw: (p) => p.rows([['write-through', 'RAM gets it at once', 'good'], ['write-back', 'RAM gets it when\nthe line goes', 'good']], {m: 0}),
  },
  'uma-numa': {
    hook: 'One kitchen for all, or your own fridge.',
    draw: (p) => p.rows([['UMA', 'one RAM, same\nfor all cores', 'good'], ['NUMA', 'each core also\nhas near memory', 'good']], {m: 0}),
  },
  'cell-local-store': {
    hook: 'Each worker, a private desk.',
    draw: ({rows, q}) => [rows([['SPU 1', 'its own 256 KiB', 'good'], ['SPU 2', 'its own 256 KiB', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no one else sees it', 'good', {z: 20}))],
  },
  'ps2-scratchpad': {
    hook: 'A side door, not the main road.',
    draw: (p) => p.rows([['L1 miss', 'uses the bus', 'info'], ['scratchpad', 'no bus: DMA can run\nat the same time', 'good']], {m: 0}),
  },
};
