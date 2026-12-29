export default {
  'single-replica-sla': {
    hook: 'One shop, closed at each update.',
    draw: (p) => p.rows([['1 replica', 'each deploy: closed', 'bad'], ['2 or more', 'one stays open', 'good']], {m: 0}),
  },
  'stateless': {
    hook: 'Any waiter can serve you.',
    draw: (p) => p.rows([['request 1', 'replica A', 'info'], ['request 2', 'replica C: also fine', 'good']], {m: 0}),
  },
  'readiness-probe': {
    hook: 'Open the door when the kitchen is ready.',
    draw: (p) => p.rows([['liveness', 'passes: it is alive', 'info'], ['readiness', 'fails: no traffic yet', 'good']], {m: 0}),
  },
  'nat-affinity': {
    hook: 'A whole office behind one door.',
    draw: ({q, chain}) => [chain([['500 people', 'info', 0, {z: 21}], ['NAT', 'gray', 0, {z: 21}], ['one IP', 'bad', 1, {z: 21}], ['all on one\nreplica', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};
