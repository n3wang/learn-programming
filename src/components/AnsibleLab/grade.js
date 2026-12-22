import {clone, createWorld, loadInventory, runCommand} from './engine';

export const DEFAULT_COMMAND = 'ansible-playbook site.yml';

export function freshState(lab, files) {
  let inv;
  try {
    inv = loadInventory(files);
  } catch {
    inv = {hosts: {}, groups: {all: {hosts: [], children: [], vars: {}}}};
  }
  return createWorld(lab.world || {}, inv);
}

/** Runs a command on brand-new servers, `times` times (or a list of commands in order), and returns the last run. */
function trial(lab, files, command, times = 1) {
  const state = freshState(lab, files);
  let run;
  const commands = Array.isArray(command) ? command : Array(times).fill(command);
  commands.forEach((c) => { run = runCommand(c, {files, world: lab.world, state}); });
  return {...run, state, host: (h) => state.hosts[h]};
}

const errorOf = (run) => run.error || run.lines.filter((l) => l.cls === 'bad' && /^(fatal|failed|ERROR|\S+ \| (FAILED|UNREACH))/.test(l.text)).map((l) => l.text).slice(0, 2).join('\n') || 'See the terminal output.';

/** Grades a lab: first on fresh servers, then a second time to test idempotence. */
export function gradeLab(lab, files, {history = [], live} = {}) {
  const results = [];
  const add = (name, pass, detail) => results.push({name, pass, detail});
  let t = {files, history, live, text: files[lab.edit?.[0] || 'site.yml'] || ''};
  if (!lab.terminal) {
    const command = lab.command || DEFAULT_COMMAND;
    const first = trial(lab, files, command);
    const after = clone(first.state);
    if (!lab.mayFail) {
      add('The playbook runs without errors', first.ok, first.ok ? '' : errorOf(first));
      if (!first.ok) return results;
    }
    const second = runCommand(command, {files, world: lab.world, state: first.state});
    t = {
      ...t,
      run1: first,
      run2: second,
      host: (h) => after.hosts[h],
      run: (cmd, times, world) => trial(world ? {...lab, world} : lab, files, cmd || command, times),
    };
    if (!lab.mayFail && lab.idempotent !== false) {
      const again = second.events.filter((e) => e.changed).map((e) => `"${e.task}" on ${e.host}`);
      add('A second run changes nothing', second.ok && !again.length, again.length ? `Still reports changed: ${[...new Set(again)].slice(0, 3).join(', ')}` : errorOf(second));
    }
  }
  lab.checks.forEach((c) => {
    let pass = false;
    let detail = c.hint || 'Not yet.';
    try {
      pass = Boolean(c.test(t));
    } catch {
      pass = false;
    }
    add(c.name, pass, pass ? '' : detail);
  });
  return results;
}

/** What a learner would have done: the solution's files, or its commands typed in order. */
export function solve(lab) {
  if (!lab.terminal) return gradeLab(lab, {...lab.files, ...lab.solution});
  const state = freshState(lab, lab.files);
  const history = lab.solution.map((cmd) => ({cmd, ...runCommand(cmd, {files: lab.files, world: lab.world, state})}));
  return gradeLab(lab, lab.files, {history, live: state});
}
