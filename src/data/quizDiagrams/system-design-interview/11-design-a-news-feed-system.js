export default {
  'fanout-count': {
    hook: 'One post, a letter to each friend.',
    draw: ({q, chain}) => [chain([['1 post', 'info', 0, {z: 21}], ['5,000 friends', 'gray', 0, {z: 21}], ['5,000 writes', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'celebrity-pull': {
    hook: 'The star does not send letters. Fans come and look.',
    draw: (p) => p.rows([['normal user', 'push at once', 'good'], ['star', 'push: millions of writes', 'bad'], ['star', 'fans pull when they read', 'good']], {m: 0}),
  },
  'feed-ids-only': {
    hook: 'Keep the number, not the photo.',
    draw: (p) => p.rows([['full post in 5,000 feeds', 'huge', 'bad'], ['ID in 5,000 feeds', 'tiny', 'good']], {m: 0}),
  },
  'inactive-user': {
    hook: 'Letters for someone who is never home.',
    draw: (p) => p.rows([['push', 'writes all year,\nnobody reads', 'bad'], ['pull', 'works only at login', 'good']], {m: 0}),
  },
  'feed-read-flow': {
    hook: 'Ask, pass, IDs, fill, send.',
    draw: ({steps}) => steps(['GET /v1/me/feed', 'balancer →\nweb server', 'ask the feed\nservice', 'read the post IDs', 'fill in\nposts, users', 'send JSON']),
  },
};
