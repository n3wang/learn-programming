import {MODULES, confHash, newHost} from './modules';
import {AnsibleError, groupHosts, groupsOf, keyValues, loadYaml, matchPattern, parseInventory, scalar} from './inventory';
import {TemplateError, Undefined, evaluate, renderText, renderValue, toJson, toText, truthy} from './jinja';

export {parseInventory, matchPattern, groupsOf, groupHosts} from './inventory';
export {confHash, summary} from './modules';

const WIDTH = 72;
const FQCN = /^(ansible\.(builtin|posix|windows)|community\.\w+)\./;

const PLAY_KEYS = ['name', 'hosts', 'tasks', 'pre_tasks', 'post_tasks', 'handlers', 'roles', 'vars', 'vars_files', 'vars_prompt', 'become', 'become_user', 'become_method', 'gather_facts', 'gather_subset', 'serial', 'max_fail_percentage', 'any_errors_fatal', 'strategy', 'tags', 'environment', 'connection', 'remote_user', 'force_handlers', 'order', 'collections', 'module_defaults', 'port', 'debugger', 'no_log', 'ignore_errors', 'throttle', 'check_mode', 'diff', 'user', 'ignore_unreachable', 'fact_path', 'timeout'];
const TASK_KEYS = ['name', 'when', 'loop', 'loop_control', 'register', 'changed_when', 'failed_when', 'ignore_errors', 'ignore_unreachable', 'until', 'retries', 'delay', 'delegate_to', 'delegate_facts', 'run_once', 'no_log', 'become', 'become_user', 'become_method', 'vars', 'tags', 'notify', 'listen', 'environment', 'check_mode', 'diff', 'any_errors_fatal', 'args', 'async', 'poll', 'throttle', 'action', 'local_action', 'connection', 'remote_user', 'collections', 'debugger', 'module_defaults', 'block', 'rescue', 'always', 'timeout', 'max_fail_percentage'];
const ACTIONS = ['debug', 'set_fact', 'assert', 'fail', 'meta', 'include_vars', 'add_host', 'group_by', 'pause', 'async_status', 'include_tasks', 'import_tasks', 'include_role', 'import_role'];
const FREE_FORM = ['command', 'shell', 'raw', 'script', 'meta', 'include_tasks', 'import_tasks', 'include_vars'];

const clone = (v) => JSON.parse(JSON.stringify(v));
const list = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);
const tagList = (v) => list(v).flatMap((t) => String(t).split(',')).map((s) => s.trim()).filter(Boolean);
const banner = (s) => `${s} ${'*'.repeat(Math.max(3, WIDTH - s.length))}`;

export function createWorld(spec, inv) {
  const hosts = {};
  const localhost = newHost('localhost', {});
  localhost.local = true;
  Object.keys(inv.hosts).forEach((h) => {
    hosts[h] = newHost(h, {...(spec.all || {}), ...(spec.hosts?.[h] || {})});
  });
  hosts.localhost = hosts.localhost || localhost;
  return {hosts, facts: {}};
}

class Runner {
  constructor({files, inventory, world, state, options}) {
    this.files = files;
    this.inv = inventory;
    this.world = world || {};
    this.state = state;
    this.o = options || {};
    this.out = [];
    this.stats = {};
    this.events = [];
    this.setFacts = {};
    this.registered = {};
    this.failed = new Set();
    this.warned = new Set();
    this.lb = {};
    this.minUp = null;
  }

  print(text, cls = '') {
    String(text).split('\n').forEach((t) => this.out.push({text: t, cls}));
  }

  warn(text) {
    if (this.warned.has(text)) return;
    this.warned.add(text);
    this.print(`[WARNING]: ${text}`, 'warn');
  }

  stat(h, k, n = 1) {
    this.stats[h] = this.stats[h] || {ok: 0, changed: 0, unreachable: 0, failed: 0, skipped: 0, rescued: 0, ignored: 0};
    this.stats[h][k] += n;
  }

  yamlFile(path) {
    return this.files[path] === undefined ? undefined : loadYaml(this.files[path], path);
  }

  // ---------- loading ----------

  parseTasks(raw, where) {
    if (raw === undefined || raw === null) return [];
    if (!Array.isArray(raw)) throw new AnsibleError(`ERROR! A malformed block was encountered while loading ${where}: a list of tasks is expected, got ${typeof raw === 'object' ? 'a dictionary' : 'a string'}.\nDoes every task start with a dash?`);
    return raw.map((t) => this.parseTask(t, where));
  }

  parseTask(t, where) {
    if (t === null || typeof t !== 'object' || Array.isArray(t)) throw new AnsibleError(`ERROR! A malformed task was found in ${where}: ${toJson(t)}`);
    const keys = Object.keys(t);
    if (t.block) {
      const bad = keys.find((k) => !TASK_KEYS.includes(k));
      if (bad) throw new AnsibleError(`ERROR! '${bad}' is not a valid attribute for a Block`);
      return {...t, kind: 'block', block: this.parseTasks(t.block, where), rescue: this.parseTasks(t.rescue, where), always: this.parseTasks(t.always, where), hasRescue: Boolean(t.rescue)};
    }
    const loops = keys.filter((k) => k.startsWith('with_'));
    const names = keys.filter((k) => !TASK_KEYS.includes(k) && !loops.includes(k));
    if (t.local_action || t.action) names.push(String(t.local_action || t.action).split(' ')[0]);
    const known = names.filter((k) => this.resolve(k));
    if (known.length > 1) throw new AnsibleError(`ERROR! conflicting action statements: ${known.join(', ')}\n\nThe error appears to be in ${where}, task "${t.name || known[0]}".\nOne task runs exactly one module: split this into ${known.length} tasks.`);
    const strange = names.find((k) => !known.includes(k));
    if (strange) {
      if (known.length) throw new AnsibleError(`ERROR! '${strange}' is not a valid attribute for a Task\n\nThe error appears to be in ${where}, task "${t.name || known[0]}".\nIs '${strange}' a module argument? Then indent it under '${known[0]}:'.`);
      throw new AnsibleError(`ERROR! couldn't resolve module/action '${strange}'. This often indicates a\nmisspelling, missing collection, or incorrect module path.\n\nThe error appears to be in ${where}, task "${t.name || strange}".`);
    }
    if (!known.length) throw new AnsibleError(`ERROR! no module/action detected in task.\n\nThe error appears to be in ${where}, task "${t.name || '(no name)'}".`);
    const as = known[0];
    const module = this.resolve(as);
    let args = t[as];
    if (typeof args === 'string') {
      if (FREE_FORM.includes(module)) {
        const {vars} = keyValues(args);
        const extra = Object.fromEntries(Object.entries(vars).filter(([k]) => ['creates', 'removes', 'chdir'].includes(k)));
        args = {...extra, _raw: args.replace(/\b(creates|removes|chdir)=\S+\s*/g, '').trim()};
      } else {
        const kv = keyValues(args);
        if (kv.rest.length) throw new AnsibleError(`ERROR! this task '${as}' has extra params, which is only allowed in the following modules: command, shell, raw, script, include_tasks, ...\n\nThe error appears to be in ${where}, task "${t.name || as}".`);
        args = kv.vars;
      }
    } else if (Array.isArray(args)) throw new AnsibleError(`ERROR! unexpected parameter type in action: list\n\nThe error appears to be in ${where}, task "${t.name || as}".`);
    args = {...(args || {}), ...(t.args || {})};
    const task = {...t, kind: 'task', as, module, args, loops};
    if (t.local_action) task.delegate_to = 'localhost';
    return task;
  }

  resolve(name) {
    const short = name.replace(FQCN, '');
    return MODULES[short] || ACTIONS.includes(short) ? short : null;
  }

  role(spec) {
    const r = typeof spec === 'string' ? {role: spec} : {...spec};
    const name = (r.role || r.name || '').split('/').pop();
    const dir = `roles/${name}`;
    if (!Object.keys(this.files).some((f) => f.startsWith(`${dir}/`))) {
      throw new AnsibleError(`ERROR! the role '${name}' was not found in ./roles:~/.ansible/roles:/usr/share/ansible/roles:/etc/ansible/roles`);
    }
    const load = (part) => this.yamlFile(`${dir}/${part}/main.yml`);
    const known = ['role', 'name', 'vars', 'tags', 'when', 'become', 'become_user', 'tasks_from', 'public'];
    const params = Object.fromEntries(Object.entries(r).filter(([k]) => !known.includes(k)));
    const role = {name, dir, defaults: load('defaults') || {}, vars: load('vars') || {}, params: {...(r.vars || {}), ...params}, tags: tagList(r.tags), when: r.when, become: r.become, become_user: r.become_user};
    role.deps = list(load('meta')?.dependencies).map((d) => this.role(d));
    role.tasks = this.parseTasks(r.tasks_from ? this.yamlFile(`${dir}/tasks/${r.tasks_from.replace(/\.yml$/, '')}.yml`) : load('tasks'), `${dir}/tasks/main.yml`);
    role.handlers = this.parseTasks(load('handlers'), `${dir}/handlers/main.yml`);
    return role;
  }

  // ---------- variables ----------

  hostVars(host) {
    const v = [];
    const fileVars = (kind, name) => {
      const out = {};
      Object.keys(this.files).sort().filter((f) => new RegExp(`^${kind}/${name}(\\.ya?ml|/.*\\.ya?ml)?$`).test(f)).forEach((f) => Object.assign(out, this.yamlFile(f) || {}));
      return out;
    };
    v.push(this.inv.groups.all.vars, fileVars('group_vars', 'all'));
    groupsOf(this.inv, host).forEach((g) => v.push(this.inv.groups[g].vars, fileVars('group_vars', g)));
    v.push(this.inv.hosts[host] || {}, fileVars('host_vars', host));
    return v;
  }

  scope(host, c = {}) {
    const play = this.play || {vars: {}, files: [], roles: []};
    const inv = this.inv;
    const facts = this.state.facts[host];
    const base = this.hostVars(host);
    const roleDefaults = play.roles.map((r) => r.defaults);
    // lowest to highest precedence
    const layers = [
      ...roleDefaults,
      ...(c.role ? [c.role.defaults] : []),
      ...base,
      {raw: true, v: facts ? Object.fromEntries([['ansible_facts', facts], ...Object.entries(facts).map(([k, x]) => [`ansible_${k}`, x])]) : {}},
      play.vars,
      ...play.files,
      ...play.roles.map((r) => r.vars),
      ...(c.role ? [c.role.vars] : []),
      ...(c.vars || []),
      {raw: true, v: this.setFacts[host] || {}},
      {raw: true, v: this.registered[host] || {}},
      ...(c.role ? [c.role.params] : []),
      ...(c.params ? [c.params] : []),
      this.o.extraVars || {},
      ...(c.item ? [{raw: true, v: c.item}] : []),
    ].map((l) => (l && l.raw === true && 'v' in l ? l : {raw: false, v: l || {}}));
    const self = this;
    const magic = {
      inventory_hostname: () => host,
      inventory_hostname_short: () => host.split('.')[0],
      group_names: () => groupsOf(inv, host).sort(),
      groups: () => Object.fromEntries(Object.keys(inv.groups).map((g) => [g, g === 'ungrouped' ? inv.groups[g].hosts : groupHosts(inv, g)])),
      hostvars: () => ({isScope: true, label: 'hostvars', has: (h) => h in inv.hosts || h === 'localhost', get: (h) => self.scope(h)}),
      play_hosts: () => this.batch || [],
      ansible_play_batch: () => this.batch || [],
      ansible_play_hosts: () => (this.playHosts || []).filter((h) => !this.failed.has(h)),
      ansible_play_hosts_all: () => this.playHosts || [],
      ansible_check_mode: () => Boolean(this.o.check),
      ansible_version: () => ({full: '2.15.8', major: 2, minor: 15}),
      playbook_dir: () => '/home/you/project',
      ansible_date_time: () => (facts ? {date: '2024-01-08', iso8601: '2024-01-08T09:41:07Z', epoch: '1704706867'} : new Undefined("'ansible_date_time' is undefined")),
      role_name: () => c.role?.name ?? new Undefined("'role_name' is undefined"),
      omit: () => '__omit__',
    };
    let depth = 0;
    const scope = {
      isScope: true,
      label: 'ansible.vars.hostvars.HostVarsVars object',
      has: (n) => n in magic || layers.some((l) => Object.prototype.hasOwnProperty.call(l.v, n)),
      get: (n) => {
        for (let i = layers.length - 1; i >= 0; i -= 1) {
          const l = layers[i];
          if (Object.prototype.hasOwnProperty.call(l.v, n)) {
            if (l.raw) return l.v[n];
            depth += 1;
            if (depth > 40) {
              depth = 0;
              throw new TemplateError(`recursive loop detected in template string: {{ ${n} }}`);
            }
            const got = renderValue(l.v[n], scope);
            depth -= 1;
            return got;
          }
        }
        return n in magic ? magic[n]() : new Undefined(`'${n}' is undefined`);
      },
      call: (fn, args) => this.lookup(fn, args),
    };
    return scope;
  }

  lookup(fn, args) {
    if (!['lookup', 'query', 'q'].includes(fn)) throw new TemplateError(`'${fn}' is undefined`);
    const [kind, ...rest] = args;
    const plugin = String(kind).replace(FQCN, '');
    if (plugin === 'env') return {HOME: '/home/you', USER: 'you', ...(this.world.env || {})}[rest[0]] ?? '';
    if (plugin === 'file') {
      const f = this.files[rest[0]] ?? this.files[`files/${rest[0]}`];
      if (f === undefined) throw new TemplateError(`could not locate file in lookup: ${rest[0]}`);
      return f.trimEnd();
    }
    if (plugin === 'password') return 'xK4-generated-9Qz';
    if (plugin === 'pipe') return this.world.pipe?.[rest[0]] ?? '';
    throw new TemplateError(`lookup plugin (${plugin}) not found`);
  }

  // ---------- running ----------

  tagged(task, inherited) {
    const tags = [...inherited, ...tagList(task.tags)];
    const only = tagList(this.o.tags);
    const skip = tagList(this.o.skipTags);
    const hit = (l) => tags.some((t) => l.includes(t)) || (l.includes('tagged') && tags.length > 0) || (l.includes('untagged') && !tags.length);
    if (skip.length && hit(skip)) return false;
    if (tags.includes('never') && !hit(only)) return false;
    if (!only.length || only.includes('all')) return true;
    return tags.includes('always') || hit(only);
  }

  /** Runs tasks on hosts. Returns the hosts that failed on the way. */
  runList(tasks, hosts, ctx) {
    const lost = new Set();
    for (const task of tasks) {
      const live = hosts.filter((h) => !lost.has(h) && !this.failed.has(h) && !this.ended?.has(h));
      if (!live.length || this.abort) break;
      this.runOne(task, live, ctx).forEach((h) => lost.add(h));
      this.limits(ctx, lost);
    }
    return lost;
  }

  limits(ctx, lost) {
    if (ctx.guarded || !lost.size) return;
    const down = this.batch.filter((h) => this.failed.has(h) || lost.has(h)).length;
    const max = this.play.raw.max_fail_percentage;
    if ((max !== undefined && (down / this.batch.length) * 100 > Number(max)) || this.play.raw.any_errors_fatal) this.abort = true;
  }

  runOne(task, hosts, ctx) {
    if (task.kind === 'block') return this.runBlock(task, hosts, ctx);
    if (['include_tasks', 'import_tasks', 'include_role', 'import_role'].includes(task.module)) return this.runInclude(task, hosts, ctx);
    if (!this.tagged(task, ctx.tags)) return [];
    if (this.o.startAt && !this.started) {
      if (this.title(task, ctx) !== this.o.startAt && task.name !== this.o.startAt) return [];
      this.started = true;
    }
    return this.runTask(task, hosts, ctx);
  }

  inherit(task, ctx) {
    return {
      ...ctx,
      tags: [...ctx.tags, ...tagList(task.tags)],
      when: [...ctx.when, ...list(task.when)],
      vars: [...(ctx.vars || []), task.vars || {}],
      become: task.become ?? ctx.become,
      become_user: task.become_user ?? ctx.become_user,
      ignore_errors: task.ignore_errors ?? ctx.ignore_errors,
      delegate_to: task.delegate_to ?? ctx.delegate_to,
      notify: [...(ctx.notify || []), ...list(task.notify)],
    };
  }

  runBlock(task, hosts, ctx) {
    const inner = this.inherit(task, ctx);
    const lost = this.runList(task.block, hosts, {...inner, guarded: ctx.guarded || task.hasRescue});
    let bad = [...lost];
    if (task.hasRescue && bad.length) {
      bad.forEach((h) => {
        this.stat(h, 'failed', -1);
        this.stat(h, 'rescued');
      });
      bad = [...this.runList(task.rescue, bad, inner)];
    }
    const aborted = this.abort;
    this.abort = false;
    const after = this.runList(task.always, hosts, inner);
    this.abort = aborted || this.abort;
    return [...new Set([...bad, ...after])];
  }

  runInclude(task, hosts, ctx) {
    const isRole = task.module.endsWith('role');
    const isStatic = task.module.startsWith('import');
    if (!isStatic && !this.tagged(task, ctx.tags)) return [];
    const plan = new Map();
    const lost = [];
    if (!isStatic) this.header(task, ctx);
    hosts.forEach((h) => {
      try {
        const items = this.items(task, h, ctx);
        (items || [undefined]).forEach((item) => {
          const c = this.itemCtx(task, ctx, item);
          const s = this.scope(h, {...c, vars: [...(c.vars || []), task.vars || {}]});
          if (!isStatic && !this.allowed([...ctx.when, ...list(task.when)], s)) {
            this.print(`skipping: [${h}]${item === undefined ? '' : ` => (item=${toText(item)})`}`, 'skip');
            this.stat(h, 'skipped');
            return;
          }
          const name = renderValue(isRole ? task.args.name || task.args.role : task.args.file || task.args._raw, s);
          const key = `${name}|${toJson(item ?? null)}`;
          if (!plan.has(key)) plan.set(key, {name, item, hosts: []});
          plan.get(key).hosts.push(h);
        });
      } catch (e) {
        if (!(e instanceof TemplateError)) throw e;
        this.fatal(h, {msg: `The task includes an option with an undefined variable. The error was: ${e.message}`});
        lost.push(h);
      }
    });
    plan.forEach(({name, item, hosts: on}) => {
      const c = this.itemCtx(task, isStatic ? this.inherit(task, ctx) : {...ctx, vars: [...(ctx.vars || []), task.vars || {}], become: task.become ?? ctx.become}, item);
      let tasks;
      if (isRole) {
        const role = this.role({...task.args, name});
        if (!this.play.handlers.some((x) => x.role?.name === role.name)) role.handlers.forEach((x) => this.play.handlers.push({task: x, role}));
        c.role = role;
        tasks = role.tasks;
      } else {
        const paths = [ctx.role && `${ctx.role.dir}/tasks/${name}`, name, `tasks/${name}`].filter(Boolean);
        const file = paths.find((p) => this.files[p] !== undefined);
        if (!file) {
          if (isStatic) throw new AnsibleError(`ERROR! Unable to retrieve file contents\nCould not find or access '${name}' on the Ansible Controller.`);
          on.forEach((h) => {
            this.fatal(h, {msg: `Could not find or access '${name}' on the Ansible Controller.`, reason: 'include_tasks'});
            lost.push(h);
          });
          return;
        }
        tasks = this.parseTasks(this.yamlFile(file), file);
      }
      if (!isStatic) {
        this.print(`included: ${isRole ? name : `/home/you/project/${name}`} for ${on.join(', ')}${item === undefined ? '' : ` => (item=${toText(item)})`}`, 'skip');
        on.forEach((h) => this.stat(h, 'ok'));
      }
      this.runList(tasks, on, c).forEach((h) => lost.push(h));
    });
    return lost;
  }

  allowed(conds, scope) {
    return conds.every((c) => {
      if (typeof c === 'boolean') return c;
      if (/\{\{/.test(c)) this.warn(`conditional statements should not include jinja2 templating delimiters such as {{ }} or {% %}. Found: ${c}`);
      const src = String(c).replace(/^\s*\{\{\s*|\s*\}\}\s*$/g, '');
      try {
        return truthy(evaluate(src, scope));
      } catch (e) {
        if (e instanceof TemplateError) throw new TemplateError(`The conditional check '${c}' failed. The error was: error while evaluating conditional (${c}): ${e.message}`);
        throw e;
      }
    });
  }

  items(task, h, ctx) {
    const s = this.scope(h, {...ctx, vars: [...(ctx.vars || []), task.vars || {}]});
    if (task.loop !== undefined) {
      const v = renderValue(task.loop, s);
      if (!Array.isArray(v)) throw new TemplateError(`Invalid data passed to 'loop', it requires a list, got this instead: ${toText(v)}. Hint: If you passed a list/dict of just one element, try adding wantlist=True to your lookup invocation or use q/query instead of lookup.`);
      return v;
    }
    const key = task.loops?.[0];
    if (!key) return null;
    const v = renderValue(task[key], s);
    if (key === 'with_dict') return Object.entries(v).map(([k, value]) => ({key: k, value}));
    if (key === 'with_sequence') {
      const kv = keyValues(String(v)).vars;
      return Array.from({length: (kv.end ?? kv.count) - (kv.start ?? 1) + 1}, (_, i) => String((kv.start ?? 1) + i));
    }
    return key === 'with_items' ? list(v).flat(1) : list(v);
  }

  itemCtx(task, ctx, item, index = 0) {
    if (item === undefined) return ctx;
    const lc = task.loop_control || {};
    return {...ctx, item: {...(ctx.item || {}), [lc.loop_var || 'item']: item, ...(lc.index_var ? {[lc.index_var]: index} : {})}};
  }

  title(task, ctx) {
    let name = task.name || task.as;
    if (/\{\{/.test(name)) {
      try {
        name = toText(renderValue(name, this.scope(this.batch[0], ctx)));
      } catch {
        // Ansible also shows the raw name when it cannot be rendered.
      }
    }
    return ctx.role ? `${ctx.role.name} : ${name}` : name;
  }

  header(task, ctx) {
    this.print('');
    this.print(banner(`${ctx.handler ? 'RUNNING HANDLER' : 'TASK'} [${this.title(task, ctx)}]`), 'head');
  }

  fatal(h, res, {ignored = false, where = h} = {}) {
    const {diff, _loop, failed: _f, ...shown} = res;
    this.print(`fatal: [${where}]: FAILED! => ${toJson({changed: false, ...shown})}`, 'bad');
    if (ignored) {
      this.print('...ignoring', 'skip');
      this.stat(h, 'ok');
      if (res.changed) this.stat(h, 'changed');
      this.stat(h, 'ignored');
    } else this.stat(h, 'failed');
  }

  runTask(task, live, ctx) {
    this.header(task, ctx);
    if (task.module === 'meta') return this.meta(task, live, ctx);
    const lost = [];
    const hosts = task.run_once ? live.slice(0, 1) : live;
    hosts.forEach((h) => {
      const res = this.onHost(task, h, ctx);
      if (task.register) (task.run_once ? live : [h]).forEach((x) => { this.registered[x] = {...(this.registered[x] || {}), [task.register]: res.value}; });
      if (task.run_once && task.module === 'set_fact') live.forEach((x) => { this.setFacts[x] = {...(this.setFacts[x] || {}), ...this.setFacts[h]}; });
      if (res.lost) lost.push(h);
      if (res.value.changed && !res.value.failed) list(task.notify).concat(ctx.notify || []).forEach((n) => this.notify(n, h, task, ctx));
    });
    return task.run_once && lost.length ? live : lost;
  }

  notify(name, h, task, ctx) {
    const n = /\{\{/.test(name) ? toText(renderValue(name, this.scope(h, ctx))) : name;
    const hits = this.play.handlers.filter((x) => x.task.name === n || `${x.role?.name} : ${x.task.name}` === n || list(x.task.listen).includes(n));
    if (!hits.length) throw new AnsibleError(`ERROR! The requested handler '${n}' was not found in either the main handlers list nor in the listening handlers list`);
    // Among handlers sharing a name, only the last one loaded can be notified by name.
    const byName = hits.filter((x) => !list(x.task.listen).includes(n));
    [...hits.filter((x) => list(x.task.listen).includes(n)), ...byName.slice(-1)].forEach((x) => {
      x.for = x.for || new Set();
      x.for.add(h);
    });
  }

  flush(hosts) {
    for (let round = 0; round < 5; round += 1) {
      let any = false;
      for (const x of this.play.handlers) {
        const on = hosts.filter((h) => x.for?.has(h) && (!this.failed.has(h) || this.play.raw.force_handlers));
        if (on.length && !this.abort) {
          x.for = new Set([...x.for].filter((h) => !on.includes(h)));
          any = true;
          const c = {tags: [], when: x.role?.when ? list(x.role.when) : [], vars: [], become: x.role?.become ?? this.play.become, become_user: x.role?.become_user ?? this.play.raw.become_user, role: x.role, handler: true};
          const t = {...x.task, tags: []};
          const bad = t.kind === 'block' ? this.runBlock(t, on, c) : t.module.startsWith('include') || t.module.startsWith('import') ? this.runInclude(t, on, c) : this.runTask(t, on, c);
          [...bad].forEach((h) => this.failed.add(h));
          this.limits(c, new Set(bad));
        }
      }
      if (!any) break;
    }
  }

  meta(task, live, ctx) {
    const what = task.args._raw;
    this.out.splice(-2, 2);
    if (what === 'flush_handlers') this.flush(live);
    else if (what === 'end_play' || what === 'end_host') {
      this.ended = this.ended || new Set();
      live.filter((h) => this.allowed(list(task.when), this.scope(h, ctx))).forEach((h) => this.ended.add(h));
    }
    return [];
  }

  /** One task on one host, with its loop, retries and result handling. */
  onHost(task, h, ctx) {
    const machine = this.state.hosts[h];
    if (machine.unreachable && !task.delegate_to && !['debug', 'set_fact', 'assert', 'fail', 'include_vars'].includes(task.module)) {
      this.print(`fatal: [${h}]: UNREACHABLE! => ${toJson({changed: false, msg: `Failed to connect to the host via ssh: ssh: connect to host ${h} port 22: Connection timed out`, unreachable: true})}`, 'bad');
      this.stat(h, 'unreachable');
      this.failed.add(h);
      return {lost: true, value: {unreachable: true, changed: false, failed: true}};
    }
    const ignore = Boolean(task.ignore_errors ?? ctx.ignore_errors);
    let items;
    try {
      const early = {...ctx, vars: [...(ctx.vars || []), task.vars || {}]};
      items = task.loop !== undefined || task.loops?.length ? this.items(task, h, early) : null;
    } catch (e) {
      if (!(e instanceof TemplateError)) throw e;
      if (task.when !== undefined) {
        try {
          if (!this.allowed(list(task.when), this.scope(h, ctx))) items = [];
        } catch {
          // Report the loop error below.
        }
      }
      if (!items) {
        const value = {failed: true, changed: false, msg: /^Invalid data/.test(e.message) ? e.message : `The task includes an option with an undefined variable. The error was: ${e.message}`};
        this.fatal(h, value, {ignored: ignore});
        return {lost: !ignore, value};
      }
    }
    if (!items) {
      const value = this.attempt(task, h, ctx);
      return {value, lost: this.report(task, h, value, ignore)};
    }
    const results = items.map((item, i) => {
      const r = this.attempt(task, h, this.itemCtx(task, ctx, item, i), item);
      const lc = task.loop_control || {};
      let label = item;
      if (lc.label !== undefined) label = renderValue(lc.label, this.scope(h, this.itemCtx(task, ctx, item, i)));
      this.line(task, h, r, ` => (item=${task.no_log ? 'None' : toText(label)})`);
      return {...r, [lc.loop_var || 'item']: item, ansible_loop_var: lc.loop_var || 'item'};
    });
    const value = {results, changed: results.some((r) => r.changed && !r.failed), msg: 'All items completed'};
    if (results.some((r) => r.failed)) {
      value.failed = true;
      value.msg = 'One or more items failed';
    }
    if (results.length && results.every((r) => r.skipped)) value.skipped = true;
    if (!results.length) value.skipped = true;
    if (value.failed) {
      if (ignore) this.print('...ignoring', 'skip');
      this.stat(h, ignore ? 'ok' : 'failed');
      if (ignore) this.stat(h, 'ignored');
    } else if (value.skipped) {
      if (!results.length || results.length) this.print(`skipping: [${h}]`, 'skip');
      this.stat(h, 'skipped');
    } else {
      this.stat(h, 'ok');
      if (value.changed) this.stat(h, 'changed');
    }
    return {value, lost: Boolean(value.failed) && !ignore};
  }

  /** Result line for one host or one loop item. */
  line(task, h, r, suffix = '') {
    const to = r._delegate ? `${h} -> ${r._delegate}` : h;
    if (r.skipped) this.print(`skipping: [${h}]${suffix}`, 'skip');
    else if (r.failed) {
      const {_delegate, _output, diff, failed: _f, ...shown} = r;
      this.print(`failed: [${to}]${suffix.replace(/^ =>/, '')} => ${toJson(task.no_log ? {censored: "the output has been hidden due to the fact that 'no_log: true' was specified for this result"} : shown)}`, 'bad');
    } else {
      this.print(`${r.changed ? 'changed' : 'ok'}: [${to}]${suffix}${r._output && !task.no_log ? `${suffix ? '' : ''} => ${r._output}` : ''}`, r.changed ? 'changed' : 'ok');
    }
  }

  report(task, h, r, ignore) {
    if (r.failed) {
      const {_delegate, _output, ...shown} = r;
      this.fatal(h, task.no_log ? {censored: "the output has been hidden due to the fact that 'no_log: true' was specified for this result"} : shown, {ignored: ignore, where: _delegate ? `${h} -> ${_delegate}` : h});
      return !ignore;
    }
    if (this.o.diff && r.diff && !r.skipped && !task.no_log) this.printDiff(r.diff);
    this.line(task, h, r);
    if (r.skipped) this.stat(h, 'skipped');
    else {
      this.stat(h, 'ok');
      if (r.changed) this.stat(h, 'changed');
    }
    return false;
  }

  printDiff(d) {
    const a = d.before.split('\n');
    const b = d.after.split('\n');
    this.print(`--- before: ${d.path}`, 'bad');
    this.print(`+++ after: ${d.path}`, 'ok');
    a.filter((l) => l && !b.includes(l)).forEach((l) => this.print(`-${l}`, 'bad'));
    b.filter((l) => l && !a.includes(l)).forEach((l) => this.print(`+${l}`, 'ok'));
    this.print('');
  }

  attempt(task, h, ctx, item) {
    const c = {...ctx, vars: [...(ctx.vars || []), task.vars || {}]};
    const tries = task.until ? Number(task.retries ?? 3) + 1 : 1;
    let r;
    for (let n = 1; n <= tries; n += 1) {
      r = this.once(task, h, c, item);
      if (!task.until || r.skipped) break;
      const saved = this.registered[h];
      this.registered[h] = {...(saved || {}), ...(task.register ? {[task.register]: r} : {})};
      let done = false;
      try {
        done = this.allowed(list(task.until), this.scope(h, c));
      } finally {
        this.registered[h] = saved || {};
      }
      r = {...r, attempts: n};
      if (done) {
        delete r.failed;
        break;
      }
      if (n < tries) this.print(`FAILED - RETRYING: [${h}]: ${this.title(task, ctx)} (${tries - n} retries left).`, 'skip');
      else r = {...r, failed: true};
    }
    this.events.push({play: this.play.name, task: task.name || task.as, module: task.module, host: h, delegate: r._delegate, item, args: r._args, become: r._root, handler: Boolean(ctx.handler), role: ctx.role?.name, changed: Boolean(r.changed), failed: Boolean(r.failed), skipped: Boolean(r.skipped), attempts: r.attempts});
    delete r._args;
    delete r._root;
    return r;
  }

  once(task, h, c, item) {
    try {
      let s = this.scope(h, c);
      if (!this.allowed([...(c.when || []), ...list(task.when)], s)) return {changed: false, skipped: true, skip_reason: 'Conditional result was False'};
      const delegate = (task.delegate_to ?? c.delegate_to) !== undefined ? toText(renderValue(task.delegate_to ?? c.delegate_to, s)) : null;
      let args;
      try {
        args = ['assert'].includes(task.module) ? task.args : task.module === 'debug' && task.args.var !== undefined ? task.args : renderValue(task.args, s);
      } catch (e) {
        if (e instanceof TemplateError) return {changed: false, failed: true, msg: `The task includes an option with an undefined variable. The error was: ${e.message}`, _delegate: delegate};
        throw e;
      }
      args = Object.fromEntries(Object.entries(args).filter(([, v]) => v !== '__omit__'));
const wants = task.become ?? c.become ?? (s.has('ansible_become') ? s.get('ansible_become') : false);
      const become = truthy(renderValue(wants, s));
      const user = task.become_user ?? c.become_user ?? 'root';
      let r = this.action(task, h, args, s, {become, user, delegate, c});
      r = {...r, _args: args, _root: become};
      if (delegate) r._delegate = delegate;
      if (r.skipped) return r;
      if (task.changed_when !== undefined || task.failed_when !== undefined) {
        const saved = this.registered[h];
        this.registered[h] = {...(saved || {}), ...(task.register ? {[task.register]: r} : {})};
        s = this.scope(h, c);
        try {
          if (task.failed_when !== undefined) {
            const bad = this.allowed(list(task.failed_when), s);
            r = {...r, failed: bad, failed_when_result: bad};
            if (!bad) delete r.failed;
            this.registered[h] = {...this.registered[h], ...(task.register ? {[task.register]: r} : {})};
          }
          if (task.changed_when !== undefined && !r.failed) r = {...r, changed: this.allowed(list(task.changed_when), this.scope(h, c))};
        } finally {
          this.registered[h] = saved || {};
        }
      }
      return r;
    } catch (e) {
      if (e instanceof TemplateError) return {changed: false, failed: true, msg: e.message};
      throw e;
    }
  }

  action(task, h, args, s, {become, user, delegate, c}) {
    switch (task.module) {
      case 'debug': {
        if (args.var !== undefined) {
          let v;
          try {
            v = evaluate(String(args.var), s);
          } catch (e) {
            if (!(e instanceof TemplateError)) throw e;
            v = new Undefined('');
          }
          if (v instanceof Undefined) v = 'VARIABLE IS NOT DEFINED!';
          if (v?.isScope) v = '{ ...all variables of this host... }';
          return {changed: false, _output: toJson({[args.var]: v}, 4), [args.var]: v};
        }
        const msg = args.msg ?? 'Hello world!';
        return {changed: false, msg, _output: toJson({msg}, 4)};
      }
      case 'set_fact': {
        const {cacheable, ...facts} = args;
        this.setFacts[h] = {...(this.setFacts[h] || {}), ...facts};
        return {changed: false, ansible_facts: facts};
      }
      case 'assert': {
        const bad = list(args.that).find((x) => !this.allowed([x], s));
        const say = (m) => toText(renderValue(m, s));
        if (bad !== undefined) return {changed: false, failed: true, assertion: String(bad), evaluated_to: false, msg: args.fail_msg || args.msg ? say(args.fail_msg || args.msg) : 'Assertion failed'};
        const msg = args.success_msg ? say(args.success_msg) : 'All assertions passed';
        return {changed: false, msg, _output: toJson({changed: false, msg}, 4)};
      }
      case 'fail': return {changed: false, failed: true, msg: args.msg || 'Failed as requested from task'};
      case 'pause': return {changed: false};
      case 'async_status': return {changed: true, finished: 1, ansible_job_id: args.jid};
      case 'include_vars': {
        const f = args.file || args._raw;
        const path = [c.role && `${c.role.dir}/vars/${f}`, `vars/${f}`, f].filter(Boolean).find((p) => this.files[p] !== undefined);
        if (!path) return {changed: false, failed: true, msg: `Could not find or access '${f}' on the Ansible Controller.`};
        this.setFacts[h] = {...(this.setFacts[h] || {}), ...this.yamlFile(path)};
        return {changed: false, ansible_included_var_files: [path]};
      }
      case 'add_host': case 'group_by': {
        const name = args.name || args.hostname || h;
        const groups = list(args.groups ?? args.group ?? args.key).flatMap((g) => String(g).split(','));
        if (!this.inv.hosts[name]) {
          this.inv.hosts[name] = {};
          this.state.hosts[name] = newHost(name, {});
        }
        groups.forEach((g) => {
          this.inv.groups[g] = this.inv.groups[g] || {hosts: [], children: [], vars: {}};
          if (!this.inv.groups[g].hosts.includes(name)) this.inv.groups[g].hosts.push(name);
        });
        return {changed: true};
      }
      default:
    }
    const [run, allowed, required = []] = MODULES[task.module];
    const odd = Object.keys(args).filter((k) => !allowed.includes(k));
    if (odd.length) return {changed: false, failed: true, msg: `Unsupported parameters for (${task.as}) module: ${odd.join(', ')}. Supported parameters include: ${allowed.filter((x) => !x.startsWith('_')).sort().join(', ')}.`};
    const lacks = required.filter((k) => args[k] === undefined || args[k] === null);
    if (lacks.length) return {changed: false, failed: true, msg: `missing required arguments: ${lacks.join(', ')}`};
    const where = delegate || h;
    let machine = this.state.hosts[where] || (['localhost', '127.0.0.1'].includes(where) ? this.state.hosts.localhost : null);
    if (!machine) return {changed: false, failed: true, unreachable: true, msg: `Failed to connect to the host via ssh: Could not resolve hostname ${where}`};
    const check = task.check_mode ?? this.o.check;
    if (check) machine = clone(machine);
    const roleDir = c.role?.dir;
    const paths = (src, kind) => [roleDir && `${roleDir}/${kind}/${src}`, roleDir && `${roleDir}/${src}`, `${kind}/${src}`, src].filter(Boolean);
    const ctx = {
      root: become ? user === 'root' : Boolean(s.has('ansible_user') && s.get('ansible_user') === 'root'),
      user: become ? user : 'ansible',
      check,
      world: this.world,
      module: task.module,
      find: (n) => this.state.hosts[n],
      localFile: (src, kind) => {
        const p = paths(src, kind).find((x) => this.files[x] !== undefined);
        return p ? this.files[p] : null;
      },
      searched: (src, kind) => paths(src, kind).map((p) => `/home/you/project/${p}`),
      renderFile: (text) => renderText(text, s),
      note: (host, state) => {
        this.lb[host] = state;
        const pool = this.world.pool || [];
        if (pool.length) {
          const up = pool.filter((x) => this.lb[x] !== 'disabled').length;
          this.minUp = Math.min(this.minUp ?? pool.length, up);
        }
      },
    };
    const forced = this.world.breaks?.find((b) => b.host === h && (b.task ? b.task === task.name : b.module === task.module) && (!b.times || (machine.flags[`break:${b.task || b.module}`] = (machine.flags[`break:${b.task || b.module}`] || 0) + 1) <= b.times));
    if (forced) return {changed: false, failed: true, msg: forced.msg || 'Simulated failure', ...(forced.rc ? {rc: forced.rc} : {})};
    if (task.async && Number(task.poll) === 0) {
      run(machine, args, ctx);
      return {changed: true, started: 1, finished: 0, ansible_job_id: `j${Math.abs(this.events.length * 7919 + 1000)}.4242`};
    }
    const r = run(machine, args, ctx);
    if (r.ansible_facts && task.module === 'setup' && !check) this.state.facts[h] = r.ansible_facts;
    return r;
  }

  // ---------- plays ----------

  batches(hosts, serial, s) {
    if (serial === undefined || serial === null) return [hosts];
    const steps = list(serial).map((x) => {
      const v = String(renderValue(x, s));
      const n = v.endsWith('%') ? Math.floor((parseFloat(v) / 100) * hosts.length) : Number(v);
      return Math.max(1, n || hosts.length);
    });
    const out = [];
    let at = 0;
    for (let i = 0; at < hosts.length; i += 1) {
      const n = steps[Math.min(i, steps.length - 1)];
      out.push(hosts.slice(at, at + n));
      at += n;
    }
    return out;
  }

  runPlay(raw, file) {
    if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) throw new AnsibleError(`ERROR! playbook entries must be either valid plays or 'import_playbook' statements\n\nThe error appears to be in '${file}'.`);
    const imp = raw.import_playbook || raw['ansible.builtin.import_playbook'];
    if (imp) {
      this.playbook(imp);
      return;
    }
    const bad = Object.keys(raw).find((k) => !PLAY_KEYS.includes(k));
    if (bad) {
      const hint = this.resolve(bad) ? `'${bad}' is a module: it belongs in a task, under 'tasks:'.` : bad === 'task' ? "Did you mean 'tasks'?" : '';
      throw new AnsibleError(`ERROR! '${bad}' is not a valid attribute for a Play\n\nThe error appears to be in '${file}'.${hint ? `\n${hint}` : ''}`);
    }
    if (raw.hosts === undefined || raw.hosts === null) throw new AnsibleError("ERROR! the field 'hosts' is required but was not set");
    const roles = list(raw.roles).map((r) => this.role(r));
    const flat = [];
    const addRole = (r) => {
      r.deps.forEach(addRole);
      if (!flat.some((x) => x.name === r.name && toJson(x.params) === toJson(r.params))) flat.push(r);
    };
    roles.forEach(addRole);
    const vars = Array.isArray(raw.vars) ? Object.assign({}, ...raw.vars) : raw.vars || {};
    this.play = {raw, name: raw.name || String(raw.hosts), vars, files: [], roles: flat, become: raw.become};
    const probe = this.scope(Object.keys(this.inv.hosts)[0] || 'localhost');
    list(raw.vars_files).forEach((f) => {
      const path = toText(renderValue(f, probe));
      const got = this.yamlFile(path);
      if (got === undefined) throw new AnsibleError(`ERROR! vars file ${path} was not found\nCould not find file on the Ansible Controller.`);
      this.play.files.push(got || {});
    });
    this.play.handlers = [
      ...flat.flatMap((r) => r.handlers.map((task) => ({task, role: r}))),
      ...this.parseTasks(raw.handlers, file).map((task) => ({task})),
    ];
    const sect = {pre: this.parseTasks(raw.pre_tasks, file), main: this.parseTasks(raw.tasks, file), post: this.parseTasks(raw.post_tasks, file)};

    const {hosts: matched, unknown} = matchPattern(this.inv, renderValue(raw.hosts, probe));
    unknown.forEach((u) => this.warn(`Could not match supplied host pattern, ignoring: ${u}`));
    let hosts = matched;
    if (this.o.limit) {
      const lim = matchPattern(this.inv, this.o.limit).hosts;
      hosts = hosts.filter((h) => lim.includes(h));
    }
    this.print('');
    this.print(banner(`PLAY [${this.play.name}]`), 'head');
    hosts = hosts.filter((h) => !this.failed.has(h));
    if (!hosts.length) {
      this.print('skipping: no hosts matched', 'skip');
      return;
    }
    this.playHosts = hosts;
    this.abort = false;
    this.ended = new Set();
    const playTags = tagList(raw.tags);
    const root = {tags: playTags, when: [], vars: [], become: raw.become, become_user: raw.become_user, ignore_errors: raw.ignore_errors};

    for (const batch of this.batches(hosts, raw.serial, probe)) {
      this.batch = batch;
      this.batchLog = [...(this.batchLog || []), batch];
      const stage = (tasks, ctx) => {
        const lost = this.runList(tasks, batch, ctx);
        lost.forEach((h) => this.failed.add(h));
      };
      if (raw.gather_facts !== false) {
        this.print('');
        this.print(banner('TASK [Gathering Facts]'), 'head');
        batch.forEach((h) => {
          const m = this.state.hosts[h];
          if (m.unreachable) {
            this.print(`fatal: [${h}]: UNREACHABLE! => ${toJson({changed: false, msg: `Failed to connect to the host via ssh: ssh: connect to host ${h} port 22: Connection timed out`, unreachable: true})}`, 'bad');
            this.stat(h, 'unreachable');
            this.failed.add(h);
          } else {
            this.state.facts[h] = clone(m.facts);
            this.print(`ok: [${h}]`, 'ok');
            this.stat(h, 'ok');
          }
        });
        this.limits(root, new Set(batch.filter((h) => this.failed.has(h))));
      }
      stage(sect.pre, root);
      this.flush(batch);
      flat.forEach((r) => stage(r.tasks, {...root, tags: [...playTags, ...r.tags], when: list(r.when), become: r.become ?? raw.become, become_user: r.become_user ?? raw.become_user, role: r}));
      stage(sect.main, root);
      this.flush(batch);
      stage(sect.post, root);
      this.flush(batch);
      this.play.handlers.forEach((x) => { x.for = new Set(); });
      if (this.abort || batch.every((h) => this.failed.has(h))) {
        this.print('');
        this.print(banner('NO MORE HOSTS LEFT'), 'head');
        this.stopped = true;
        return;
      }
    }
  }

  playbook(file) {
    if (this.files[file] === undefined) throw new AnsibleError(`ERROR! the playbook: ${file} could not be found`);
    const data = this.yamlFile(file);
    if (data === null || data === undefined) throw new AnsibleError(`ERROR! Empty playbook, nothing to do: ${file}`);
    if (!Array.isArray(data)) throw new AnsibleError(`ERROR! A playbook must be a list of plays, got a dictionary instead\n\nThe error appears to be in '${file}': line 1.\nStart the play with a dash: "- name: ..."`);
    for (const play of data) {
      if (this.stopped) break;
      this.runPlay(play, file);
    }
  }

  recap() {
    this.print('');
    this.print(banner('PLAY RECAP'), 'head');
    const pad = Math.max(12, ...Object.keys(this.stats).map((h) => h.length));
    Object.keys(this.stats).sort().forEach((h) => {
      const s = this.stats[h];
      this.print(`${h.padEnd(pad)} : ${Object.entries(s).map(([k, v]) => `${k}=${String(v).padEnd(4)}`).join('')}`.trimEnd(), s.failed || s.unreachable ? 'bad' : s.changed ? 'changed' : 'ok');
    });
  }
}

/** Runs one playbook. `state` is changed in place unless this is a check run. */
export function runPlaybook({files, playbook = 'site.yml', inventory, world, state, options = {}}) {
  const inv = clone(inventory);
  const live = options.check ? clone(state) : state;
  const r = new Runner({files, inventory: inv, world, state: live, options});
  let error = null;
  try {
    r.playbook(playbook);
    r.recap();
  } catch (e) {
    if (e instanceof AnsibleError || e instanceof TemplateError) {
      error = e.message;
      r.print(e.message, 'bad');
    } else throw e;
  }
  const bad = Object.values(r.stats).some((s) => s.failed || s.unreachable);
  return {lines: r.out, stats: r.stats, events: r.events, error, ok: !error && !bad, batches: r.batchLog || [], minUp: r.minUp, vars: r.registered};
}

/** Splits a command line like a shell would, keeping quoted parts whole. */
export function words(line) {
  const out = [];
  const re = /((?:"(?:[^"\\]|\\.)*"|'[^']*'|[^\s"'])+)/g;
  for (let m = re.exec(line); m; m = re.exec(line)) out.push(m[1].replace(/"((?:[^"\\]|\\.)*)"|'([^']*)'/g, (_, a, b) => (a !== undefined ? a.replace(/\\(.)/g, '$1') : b)));
  return out;
}

const FLAGS = {
  '-i': 'inventory', '--inventory': 'inventory', '-l': 'limit', '--limit': 'limit', '-t': 'tags', '--tags': 'tags', '--skip-tags': 'skipTags', '-e': 'extra', '--extra-vars': 'extra', '-m': 'module', '--module-name': 'module', '-a': 'args', '--args': 'args', '--start-at-task': 'startAt', '-f': 'forks', '--forks': 'forks', '-u': 'user', '--user': 'user', '--become-user': 'becomeUser', '--vault-password-file': 'vault', '--vault-id': 'vault', '--host': 'host',
};
const SWITCHES = {'-C': 'check', '--check': 'check', '-D': 'diff', '--diff': 'diff', '-b': 'become', '--become': 'become', '--syntax-check': 'syntax', '--list-hosts': 'listHosts', '--list-tasks': 'listTasks', '--list-tags': 'listTags', '--graph': 'graph', '--list': 'list', '-K': 'ask', '--ask-become-pass': 'ask', '--ask-vault-pass': 'ask', '-o': 'oneline', '--version': 'version', '-v': 'v', '-vv': 'v', '-vvv': 'v', '-vvvv': 'v', '--step': 'step'};

function parseArgs(argv) {
  const o = {pos: [], extraVars: {}};
  for (let i = 0; i < argv.length; i += 1) {
    let w = argv[i];
    let val;
    if (/^--[\w-]+=/.test(w)) {
      val = w.slice(w.indexOf('=') + 1);
      w = w.slice(0, w.indexOf('='));
    } else if (/^-[letmafiu]./.test(w)) {
      val = w.slice(2);
      w = w.slice(0, 2);
    }
    if (FLAGS[w]) {
      if (val === undefined) {
        i += 1;
        val = argv[i];
      }
      if (val === undefined) throw new AnsibleError(`error: argument ${w}: expected one argument`);
      const k = FLAGS[w];
      if (k === 'extra') {
        if (val.startsWith('@')) o.extraFiles = [...(o.extraFiles || []), val.slice(1)];
        else Object.assign(o.extraVars, val.trim().startsWith('{') ? loadYaml(val, '--extra-vars') : Object.fromEntries(Object.entries(keyValues(val).vars).map(([a, b]) => [a, String(b === true ? 'true' : b === false ? 'false' : b)])));
      } else o[k] = k === 'tags' && o.tags ? `${o.tags},${val}` : val;
    } else if (SWITCHES[w]) o[SWITCHES[w]] = true;
    else if (w.startsWith('-')) throw new AnsibleError(`error: unrecognized arguments: ${w}`);
    else o.pos.push(w);
  }
  return o;
}

function inventoryFor(files, name) {
  if (name && /,/.test(name)) return parseInventory(name.split(',').filter(Boolean).join('\n'));
  const file = name || Object.keys(files).find((f) => /^(inventory|hosts)(\.ini|\.ya?ml)?$/.test(f));
  if (!file || files[file] === undefined) throw new AnsibleError(`[WARNING]: Unable to parse /home/you/project/${file || 'inventory'} as an inventory source`);
  return parseInventory(files[file], file);
}

export const loadInventory = inventoryFor;

function graph(inv, name = 'all', pad = '', seen = new Set()) {
  const out = [`${pad}${pad ? '|--' : ''}@${name}:`];
  if (seen.has(name)) return out;
  const g = inv.groups[name];
  const kids = name === 'all' ? ['ungrouped', ...Object.keys(inv.groups).filter((x) => !['all', 'ungrouped'].includes(x) && !Object.entries(inv.groups).some(([p, q]) => p !== 'all' && q.children.includes(x)))] : g.children;
  const deeper = pad ? `${pad}|  ` : '  ';
  kids.forEach((k) => out.push(...graph(inv, k, deeper, new Set([...seen, name]))));
  if (name !== 'all') g.hosts.forEach((h) => out.push(`${deeper}|--${h}`));
  return out;
}

/** The lab's terminal: ansible, ansible-playbook, ansible-inventory, ls, cat. */
export function runCommand(line, {files, world, state}) {
  const text = (t, cls = '') => ({lines: String(t).split('\n').map((x) => ({text: x, cls})), events: [], stats: {}, ok: cls !== 'bad'});
  const argv = words(line.trim().replace(/^\$\s*/, ''));
  const cmd = argv.shift();
  if (!cmd) return text('');
  try {
    if (cmd === 'ls') return text(Object.keys(files).sort().join('\n'));
    if (cmd === 'cat') return files[argv[0]] === undefined ? text(`cat: ${argv[0]}: No such file or directory`, 'bad') : text(files[argv[0]].trimEnd());
    if (cmd === 'help') return text('ansible-playbook site.yml [--check] [--diff] [--limit HOSTS] [--tags T] [-e k=v] [--list-tasks] [--list-hosts] [--syntax-check]\nansible PATTERN -m MODULE [-a "ARGS"] [-b]\nansible-inventory --graph | --list | --host NAME\nls, cat FILE');
    if (!['ansible', 'ansible-playbook', 'ansible-inventory'].includes(cmd)) return text(`${cmd}: command not found. This terminal knows: ansible, ansible-playbook, ansible-inventory, ls, cat, help`, 'bad');
    const o = parseArgs(argv);
    if (o.version) return text(`${cmd} [core 2.15.8]\n  python version = 3.11.6\n  jinja version = 3.1.2`);
    const inv = inventoryFor(files, o.inventory);
    Object.keys(inv.hosts).forEach((h) => {
      if (!state.hosts[h]) state.hosts[h] = newHost(h, {...(world?.all || {}), ...(world?.hosts?.[h] || {})});
    });
    (o.extraFiles || []).forEach((f) => Object.assign(o.extraVars, loadYaml(files[f] ?? '', f)));
    if (cmd === 'ansible-inventory') {
      if (o.host) {
        const r = new Runner({files, inventory: inv, world, state, options: {}});
        return text(toJson(Object.assign({}, ...r.hostVars(o.host)), 4));
      }
      if (o.graph) return text(graph(inv, o.pos[0]).join('\n'));
      const groups = Object.fromEntries(Object.entries(inv.groups).filter(([n]) => !['all'].includes(n)).map(([n, g]) => [n, {hosts: g.hosts, ...(g.children.length ? {children: g.children} : {})}]));
      return text(toJson({_meta: {hostvars: inv.hosts}, ...groups}, 4));
    }
    if (cmd === 'ansible') {
      if (!o.pos.length) return text('usage: ansible [-m MODULE] [-a ARGS] [-b] pattern\nansible: error: the following arguments are required: pattern', 'bad');
      const {hosts, unknown} = matchPattern(inv, o.pos[0]);
      if (o.listHosts) return text(`  hosts (${hosts.length}):\n${hosts.map((h) => `    ${h}`).join('\n')}`);
      if (!hosts.length) return text(`[WARNING]: Could not match supplied host pattern, ignoring: ${unknown[0]}\n[WARNING]: No hosts matched, nothing to do`, 'warn');
      return adhoc(o, hosts, {files, world, state, inv});
    }
    const book = o.pos[0];
    if (!book) return text('usage: ansible-playbook [options] playbook [playbook ...]\nansible-playbook: error: the following arguments are required: playbook', 'bad');
    if (o.syntax || o.listHosts || o.listTasks) return dryList(o, book, {files, world, state, inv});
    return runPlaybook({files, playbook: book, inventory: inv, world, state, options: {check: o.check, diff: o.diff, tags: o.tags, skipTags: o.skipTags, limit: o.limit, extraVars: o.extraVars, startAt: o.startAt}});
  } catch (e) {
    if (e instanceof AnsibleError || e instanceof TemplateError) return {...text(e.message, 'bad'), error: e.message};
    throw e;
  }
}

function dryList(o, book, {files, world, state, inv}) {
  const trial = runPlaybook({files, playbook: book, inventory: inv, world, state: clone(state), options: {check: true}});
  if (trial.error) return {lines: trial.lines.filter((l) => l.cls === 'bad'), error: trial.error, events: [], stats: {}, ok: false};
  const lines = [{text: '', cls: ''}, {text: `playbook: ${book}`, cls: ''}];
  if (o.syntax) return {lines, events: [], stats: {}, ok: true};
  const r = new Runner({files, inventory: inv, world, state, options: o});
  loadYaml(files[book], book).forEach((p, i) => {
    let {hosts} = matchPattern(inv, p.hosts || 'all');
    if (o.limit) hosts = hosts.filter((h) => matchPattern(inv, o.limit).hosts.includes(h));
    lines.push({text: '', cls: ''}, {text: `  play #${i + 1} (${toText(p.hosts)}): ${p.name || toText(p.hosts)}\tTAGS: [${tagList(p.tags).join(', ')}]`, cls: 'head'});
    if (o.listHosts) lines.push({text: `    hosts (${hosts.length}):`, cls: ''}, ...hosts.map((h) => ({text: `      ${h}`, cls: ''})));
    if (o.listTasks) {
      lines.push({text: '    tasks:', cls: ''});
      const show = (tasks, tags, prefix = '') => tasks.forEach((t) => {
        if (t.kind === 'block') show([...t.block, ...t.rescue, ...t.always], [...tags, ...tagList(t.tags)], prefix);
        else if (r.tagged(t, tags)) lines.push({text: `      ${prefix}${t.name || t.as}\tTAGS: [${[...tags, ...tagList(t.tags)].join(', ')}]`, cls: ''});
      });
      const tags = tagList(p.tags);
      show(r.parseTasks(p.pre_tasks, book), tags);
      list(p.roles).map((x) => r.role(x)).forEach((x) => show(x.tasks, [...tags, ...x.tags], `${x.name} : `));
      show(r.parseTasks(p.tasks, book), tags);
      show(r.parseTasks(p.post_tasks, book), tags);
    }
  });
  return {lines, events: [], stats: {}, ok: true};
}

function adhoc(o, hosts, {files, world, state, inv}) {
  const module = o.module || 'command';
  const short = module.replace(FQCN, '');
  if (!MODULES[short] && !['debug', 'set_fact'].includes(short)) throw new AnsibleError(`ERROR! couldn't resolve module/action '${module}'. This often indicates a misspelling, missing collection, or incorrect module path.`);
  const free = FREE_FORM.includes(short);
  if (free && !o.args) throw new AnsibleError(`ERROR! No argument passed to ${short} module`);
  const task = {name: 'adhoc', [module]: free ? o.args : {...keyValues(o.args || '').vars}};
  const r = new Runner({files, inventory: clone(inv), world, state: o.check ? clone(state) : state, options: {check: o.check, extraVars: o.extraVars}});
  r.play = {raw: {}, name: 'adhoc', vars: {}, files: [], roles: [], handlers: [], become: o.become};
  r.batch = hosts;
  r.playHosts = hosts;
  const t = r.parseTask(task, 'the command line');
  const lines = [];
  hosts.forEach((h) => {
    if (state.hosts[h].unreachable) {
      lines.push(...`${h} | UNREACHABLE! => ${toJson({changed: false, msg: `Failed to connect to the host via ssh: ssh: connect to host ${h} port 22: Connection timed out`, unreachable: true}, 4)}`.split('\n').map((x) => ({text: x, cls: 'bad'})));
      return;
    }
    const res = r.attempt(t, h, {tags: [], when: [], vars: [], become: o.become, become_user: o.becomeUser});
    const {diff, _delegate, _output, failed: _f, ...shown} = res;
    const cls = res.failed ? 'bad' : res.changed ? 'changed' : 'ok';
    const out = free && res.rc !== undefined
      ? `${h} | ${res.failed ? 'FAILED' : res.changed ? 'CHANGED' : 'SUCCESS'} | rc=${res.rc} >>\n${[res.stdout, res.stderr].filter(Boolean).join('\n')}${res.failed ? res.msg : ''}`
      : `${h} | ${res.failed ? 'FAILED!' : res.changed ? 'CHANGED' : 'SUCCESS'} => ${toJson(short === 'setup' ? {ansible_facts: Object.fromEntries(Object.entries(state.hosts[h].facts).map(([k, v]) => [`ansible_${k}`, v]).filter(([k]) => !keyValues(o.args || '').vars.filter || new RegExp(`^${String(keyValues(o.args).vars.filter).replace(/\*/g, '.*')}$`).test(k))), changed: false} : shown, 4)}`;
    lines.push(...out.split('\n').map((x) => ({text: x, cls})));
  });
  return {lines, events: r.events, stats: {}, ok: !r.events.some((e) => e.failed)};
}

export {scalar, clone};
