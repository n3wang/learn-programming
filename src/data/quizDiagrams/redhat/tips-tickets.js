export default {
  'alarm-critical': {
    hook: "Service down = Critical.",
    draw: (p) => [p.chain([["core switch\nfails", "bad"], ["floor has\nno network", "warn"], ["Critical:\nact now", "bad", 1]], {y: 80, h: 90})],
  },
  'alarm-warning': {
    hook: "Not yet hurting = Warning.",
    draw: (p) => [p.chain([["disk predicts\nfailure", "warn"], ["service still\nworks", "good"], ["Warning", "info", 1]], {y: 80, h: 90})],
  },
  'alarm-cleared': {
    hook: "Cleared: the condition left, the homework stays.",
    draw: (p) => [p.chain([["fault", "bad"], ["condition\nends", "good"], ["Cleared", "info", 0, {"m": 1}]], {y: 80, h: 90})],
  },
  'alarm-ack': {
    hook: "Ack = \"I have it\", not \"I fixed it\".",
    draw: (p) => [p.rows([["alarm raised", "still active", "warn", ""], ["acknowledged", "owned, not fixed"]], {"lw": 220, "m": 0})],
  },
  'syslog-order': {
    hook: "Lower number, louder alarm.",
    draw: (p) => [p.cards([{"top": "notice", "big": "5", "sub": "", "hit": 0}, {"top": "critical", "big": "2", "sub": "more serious", "hit": 1}, {"top": "info", "big": "6", "sub": "", "hit": 0}, {"top": "debug", "big": "7", "sub": "", "hit": 0}], {y: 24, h: 200})],
  },
  'p1': {
    hook: "All + core = P1.",
    draw: (p) => [p.rows([["who", "all customers", "bad", ""], ["what", "core unavailable", "bad", ""], ["level", "P1"]], {"lw": 150, "m": 0})],
  },
  'p2': {
    hook: "Core, but not everyone = P2.",
    draw: (p) => [p.rows([["who", "one region", "warn", ""], ["what", "core: payments", "bad", ""], ["level", "P2"]], {"lw": 150, "m": 0})],
  },
  'p3': {
    hook: "Non-core errors = P3.",
    draw: (p) => [p.rows([["who", "some users", "warn", ""], ["what", "non-core errors", "warn", ""], ["level", "P3"]], {"lw": 150, "m": 0})],
  },
  'p4': {
    hook: "Slow, not broken, not core = P4.",
    draw: (p) => [p.rows([["who", "dashboard users", "info", ""], ["what", "non-core, slow", "warn", ""], ["level", "P4"]], {"lw": 150, "m": 0})],
  },
  'p5': {
    hook: "A question is a P5.",
    draw: (p) => [p.rows([["broken?", "no", "good", ""], ["ask", "how to change it", "info", ""], ["level", "P5"]], {"lw": 150, "m": 0})],
  },
  'core-down': {
    hook: "Core down: a quarter of an hour.",
    draw: (p) => [p.cards([{"top": "core\ndown", "big": "15m", "sub": "", "hit": 1}, {"top": "production\nimpaired", "big": "3h", "sub": "", "hit": 0}, {"top": "system\nimpaired", "big": "8h", "sub": "", "hit": 0}, {"top": "general\nguidance", "big": "16h", "sub": "", "hit": 0}], {y: 24, h: 200})],
  },
  'response-def': {
    hook: "Response is a hello, not a repair.",
    draw: (p) => [p.chain([["request\narrives", "info"], ["officially\nconfirmed", "good", 1], ["service\nrestored", "gray"]], {y: 80, h: 90})],
  },
  'matrix': {
    hook: "Impact times urgency.",
    draw: (p) => [p.rows([["impact", "how much"], ["urgency", "how soon"]], {"lw": 180, "m": 0})],
  },
  'lifecycle': {
    hook: "Unaccepted, accepted, handled, verified, done.",
    draw: (p) => p.steps([["unaccepted", "question"], ["accepted", "unlock"], ["handled", "gear"], ["to verify", "search"], ["completed", "check"]]),
  },
  'fix-order': {
    hook: "Own, size, restore, explain, close.",
    draw: (p) => p.steps([["acknowledge", "edit"], ["assess", "question"], ["restore", "reload"], ["root cause", "search"], ["close", "check"]]),
  },
  'rollback': {
    hook: "Release broke it? Put it back.",
    draw: (p) => [p.chain([["release", "info"], ["errors in\n5 minutes", "bad"], ["roll back", "good", 1]], {y: 80, h: 90})],
  },
  'update': {
    hook: "Impact, action, state, next time.",
    draw: (p) => [p.term(30, 45, 580, 165, ["10:30 status update", "impact : {?|EU logins fail since 10:05}", "action : {?|rolled back at 10:20}", "next   : {?|10:45}"])],
  },
  'escalate': {
    hook: "Stuck against the clock? Raise your hand.",
    draw: (p) => [p.chain([["target:\n4 h", "info"], ["2 h gone,\nno progress", "warn"], ["escalate", "good", 1]], {y: 80, h: 90})],
  },
  'reopen': {
    hook: "Failed check, back to work.",
    draw: (p) => [p.chain([["handled", "info"], ["verification\nfails", "bad"], ["back to the\nowner", "warn", 1]], {y: 80, h: 90})],
  },
  'sli': {
    hook: "I = indicator = what you read.",
    draw: (p) => [p.rows([["measured", "SLI"], ["target", "SLO", "info"], ["promise", "SLA", "info"]], {"lw": 200, "m": 0})],
  },
  'slo': {
    hook: "O = objective = what you aim at.",
    draw: (p) => [p.rows([["measured", "SLI", "info"], ["target", "SLO"], ["promise", "SLA", "info"]], {"lw": 200, "m": 0})],
  },
  'budget': {
    hook: "Three nines: about 43 minutes a month.",
    draw: (p) => [p.term(30, 45, 580, 165, ["30 days = 43200 minutes", "allowed failure = 0.1%", "", "budget = {?|43 minutes}"])],
  },
  'burn': {
    hook: "Burn rate = actual / allowed.",
    draw: (p) => [p.term(30, 45, 580, 165, ["allowed errors : 0.1%", "actual errors  : 1%", "", "burn rate = {?|10}"])],
  },
  'mttr': {
    hook: "Mean = total / count.",
    draw: (p) => [p.term(30, 45, 580, 165, ["incident 1 : 10 min", "incident 2 : 20 min", "incident 3 : 60 min", "MTTR = {?|30 min}"])],
  },
  'rpo': {
    hook: "P = point you go back to.",
    draw: (p) => [p.chain([["backup\n02:00", "good"], ["disk dies\n17:00", "bad"], ["lost data:\nRPO", "warn", 1]], {y: 80, h: 90})],
  },
  'toil': {
    hook: "Toil: again, by hand, nothing gained.",
    draw: (p) => [p.cards([{"top": "design a\ncluster", "big": "no", "sub": "", "hit": 0}, {"top": "daily manual\nrestart", "big": "toil", "sub": "", "hit": 1}, {"top": "write a\npostmortem", "big": "no", "sub": "", "hit": 0}, {"top": "read release\nnotes", "big": "no", "sub": "", "hit": 0}], {y: 24, h: 200})],
  },
  'blameless': {
    hook: "Fix the system, not the person.",
    draw: (p) => [p.rows([["who did it?", "people hide things", "bad", ""], ["how could it happen?", "the system improves"]], {"lw": 260, "m": 0})],
  },
  'problem': {
    hook: "Many incidents, one problem.",
    draw: (p) => [p.chain([["crash, crash,\ncrash, crash", "bad"], ["restore each:\nincident", "warn"], ["find why:\nproblem", "good", 1]], {y: 80, h: 90})],
  },
  'change': {
    hook: "Planned = change.",
    draw: (p) => [p.rows([["unplanned outage", "incident", "bad", ""], ["planned patching", "change"]], {"lw": 250, "m": 0})],
  },
  'evidence': {
    hook: "Photograph before you tidy.",
    draw: (p) => [p.chain([["service\nhangs", "bad"], ["collect logs\nand state", "info", 1], ["restart", "good"]], {y: 80, h: 90})],
  },
  'vrp': {
    hook: "Huawei says display.",
    draw: (p) => [p.term(30, 45, 580, 165, ["<Switch> {?|display alarm active}", "Sequence  Severity  Name", "1         Critical  linkDown"])],
  },
  'nines': {
    hook: "One more nine, ten times less.",
    draw: (p) => [p.cards([{"top": "99.9%", "big": "43m", "sub": "", "hit": 0}, {"top": "99.99%", "big": "4m", "sub": "a month", "hit": 1}], {y: 24, h: 200})],
  },
};
