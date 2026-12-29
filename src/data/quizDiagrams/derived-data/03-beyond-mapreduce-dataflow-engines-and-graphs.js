import {box} from '../kit.js';

export default {
  'batch-db-writes': {
    hook: 'Do not carry sand with a spoon.',
    draw: (p) => p.rows([['write row by row\nto the live DB', 'slow, too much\nload, half done', 'bad'], ['build files, then swap', 'fast, all or nothing', 'good']], {m: 0}),
  },
  'human-fault-tolerance': {
    hook: 'Oops is allowed.',
    draw: ({q, chain}) => [chain([['bad code', 'bad', 0, {z: 21}], ['go back\nto the\nold code', 'good', 1, {z: 21}], ['run again', 'good', 1, {z: 21}], ['output\nis right', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'schema-on-read': {
    hook: 'Throw it in now, sort it when you read.',
    draw: (p) => p.rows([['schema on write', 'form first, then data', 'info'], ['schema on read', 'raw data first,\nreader gives the form', 'good']], {m: 0}),
  },
  'hbase-and-impala': {
    hook: 'Two kitchens, one cellar.',
    draw: ({q, chain}) => [chain([['HBase', 'info', 0, {z: 21}], ['HDFS files', 'good', 1, {z: 21}], ['Impala', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'same storage, other ways to work', 'good', {z: 21}))],
  },
  'mapreduce-preempt': {
    hook: 'Built to be pushed away.',
    draw: (p) => p.rows([['hardware breaks', 'rare', 'info'], ['a more important\njob needs the place', 'often, about 5% per hour', 'good']], {m: 0}),
  },
  'materialize-cost': {
    hook: 'Everyone waits for the last one.',
    draw: ({q, chain}) => [chain([['job 1', 'info', 0, {z: 21}], ['write all\nto HDFS,\n3 copies', 'bad', 1, {z: 21}], ['wait for\nthe slowest', 'bad', 1, {z: 21}], ['job 2', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'spark-recompute': {
    hook: 'Lost the cake? You have the recipe.',
    draw: ({rows, q}) => [rows([['Spark', 'remembers how\nit was made', 'good'], ['Flink', 'checkpoints', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'compute the lost part again', 'good', {z: 20}))],
  },
  'determinism-recompute': {
    hook: 'Bake again, get the same cake.',
    draw: (p) => p.rows([['same output', 'nobody notices', 'good'], ['other output', 'next step has old\nand new mixed', 'bad']], {m: 0}),
  },
  'pregel-state': {
    hook: 'The vertex remembers.',
    draw: (p) => p.rows([['MapReduce', 'reads the whole\ngraph each round', 'bad'], ['Pregel', 'keeps its state, reads\nonly new messages', 'good']], {m: 0}),
  },
  'graph-partition': {
    hook: 'Friends in other cities: many letters.',
    draw: ({q, chain}) => [chain([['A on machine 1', 'info', 0, {z: 21}], ['network', 'bad', 1, {z: 21}], ['B on machine 2', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'cut by ID: friends land far apart', 'bad', {z: 21}))],
  },
  'one-machine-graph': {
    hook: 'No phone calls when you work alone.',
    draw: (p) => p.rows([['graph fits on 1 machine', 'no network:\nmay be faster', 'good'], ['many machines', 'lots of messages', 'warn']], {m: 0}),
  },
};
