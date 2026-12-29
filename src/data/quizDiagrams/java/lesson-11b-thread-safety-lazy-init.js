export default {
  'document-safety': {
    hook: 'The word synchronized is not a promise. The text is.',
    draw: (p) => p.rows([['synchronized in the code', 'just how it is built', 'bad'], ['"This class is thread-safe"', 'the promise', 'good', 'b']], {m: 0, z: 20}),
  },
  'synchronizedmap-iterate': {
    hook: 'Lock the map, not the view.',
    draw: (p) => p.rows([['synchronized (keySet)', 'the wrong lock', 'bad'], ['synchronized (m)', 'the lock the map uses', 'good', 'b']], {z: 21}),
  },
  'holder-idiom': {
    hook: 'The holder sleeps until somebody knocks.',
    draw: (p) => p.rows([['if (f == null) f = …', 'two threads, two objects', 'bad'], ['Holder.INSTANCE', 'made once, then free', 'good', 'b']], {z: 20}),
  },
  'normal-init': {
    hook: 'Normal first. Lazy only if the profiler says so.',
    draw: (p) => p.rows([['private final F f = make();', 'normal: simple, safe', 'good', 'b'], ['lazy', 'only when measured', 'warn']], {z: 19, lw: 330}),
  },
  'yield-fix': {
    hook: 'Yield is a wish, not an order.',
    draw: (p) => p.rows([['Thread.yield()', 'works on your laptop only', 'bad'], ['fewer busy threads,\nreal waiting', 'works everywhere', 'good', 'b']], {m: 0, z: 20}),
  },
  'busy-wait': {
    hook: 'Are we there yet? Are we there yet? Are we there yet?',
    draw: (p) => p.rows([['while (count > 0) { }', 'burns the CPU', 'bad'], ['CountDownLatch.await()', 'sleeps until called', 'good', 'b']], {z: 20}),
  },
};
