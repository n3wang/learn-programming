import {read, running} from './basics';

const text = (r) => r.lines.map((l) => l.text).join('\n');
const LB_POOL = ['web1', 'web2', 'web3', 'web4'];

export default {
  'vault-secrets': {
    title: 'Keep the secret secret',
    prompt: `The database password sits in plain text in \`group_vars/db/vars.yml\`, and the run prints it. Fix both problems.

- \`group_vars/db/vault.yml\` is already encrypted and defines \`vault_db_password\`. Make \`db_password\` point to it.
- The task that uses the password must not show it in the output, not even with \`--diff\`.
- The file \`/etc/app-db.conf\` must be readable by its owner only.

The simulator opens the vault for you. On a real machine you would add \`--ask-vault-pass\`.`,
    edit: ['site.yml', 'group_vars/db/vars.yml'],
    files: {
      'site.yml': `---
- name: Configure database access
  hosts: db
  become: true
  tasks:
    - name: Write the connection settings
      ansible.builtin.copy:
        content: "user={{ db_user }} password={{ db_password }}\\n"
        dest: /etc/app-db.conf
        mode: "0644"
`,
      'group_vars/db/vars.yml': `---
db_user: notes
db_password: hunter2
`,
      'group_vars/db/vault.yml': `---
vault_db_password: !vault |
  $ANSIBLE_VAULT;1.1;AES256
  62313365396662343061393464336163383764373764613633653634306231386433
  6561656163336539663661626134313962616532313566650a363961656665373434
`,
      'inventory.ini': '[db]\ndb1\n',
    },
    command: 'ansible-playbook site.yml --diff',
    hint: 'A variable may refer to another one: db_password: "{{ vault_db_password }}". The task keyword that hides output is no_log.',
    solution: {
      'site.yml': `---
- name: Configure database access
  hosts: db
  become: true
  tasks:
    - name: Write the connection settings
      ansible.builtin.copy:
        content: "user={{ db_user }} password={{ db_password }}\\n"
        dest: /etc/app-db.conf
        mode: "0600"
      no_log: true
`,
      'group_vars/db/vars.yml': `---
db_user: notes
db_password: "{{ vault_db_password }}"
`,
    },
    checks: [
      {name: 'The settings file contains the vaulted password', hint: 'db_password should refer to vault_db_password.', test: (t) => read(t.host('db1'), '/etc/app-db.conf').trim() === 'user=notes password=vaulted-secret'},
      {name: 'No plain password is left in the files', hint: 'Remove hunter2.', test: (t) => !Object.values(t.files).some((f) => /hunter2/.test(f))},
      {name: 'The output never shows the password', hint: 'Set no_log: true on the task.', test: (t) => !/vaulted-secret/.test(text(t.run1))},
      {name: 'Only the owner can read the file', hint: 'Use mode "0600".', test: (t) => t.host('db1').fs['/etc/app-db.conf']?.mode === '0600'},
    ],
  },

  'harden-ssh': {
    title: 'Harden SSH without locking yourself out',
    prompt: `Change \`/etc/ssh/sshd_config\` on every server, one setting per line:

- \`PermitRootLogin no\`
- \`PasswordAuthentication no\`

Each setting must appear exactly once, replacing the old line even when that line is commented out. Restart the service \`ssh\` when the file changed, and have \`sshd\` test the new file before it is put in place.`,
    files: {
      'site.yml': `---
- name: Harden SSH
  hosts: all
  become: true
  tasks:
    - name: Forbid root logins
      ansible.builtin.lineinfile:
        path: /etc/ssh/sshd_config
        line: PermitRootLogin no
`,
      'inventory.ini': 'srv1\nsrv2\n',
    },
    hint: "Without regexp, lineinfile adds a second line. Use regexp: '^#?PermitRootLogin'. The safety test is validate: /usr/sbin/sshd -t -f %s. A loop avoids writing the task twice.",
    solution: {
      'site.yml': `---
- name: Harden SSH
  hosts: all
  become: true
  tasks:
    - name: Apply the SSH settings
      ansible.builtin.lineinfile:
        path: /etc/ssh/sshd_config
        regexp: "^#?{{ item.key }} "
        line: "{{ item.key }} {{ item.value }}"
        validate: /usr/sbin/sshd -t -f %s
      loop:
        - {key: PermitRootLogin, value: "no"}
        - {key: PasswordAuthentication, value: "no"}
      notify: Restart ssh

  handlers:
    - name: Restart ssh
      ansible.builtin.service:
        name: ssh
        state: restarted
`,
    },
    checks: [
      {name: 'PermitRootLogin appears once, as no', hint: 'Give lineinfile a regexp that matches the old line.', test: (t) => { const m = read(t.host('srv1'), '/etc/ssh/sshd_config').match(/^#?PermitRootLogin.*$/gm); return m?.length === 1 && m[0] === 'PermitRootLogin no'; }},
      {name: 'PasswordAuthentication appears once, as no', hint: 'The old line starts with #. Allow that with ^#?. Quote "no" in lists and dictionaries, because plain no is a boolean in YAML.', test: (t) => { const m = read(t.host('srv2'), '/etc/ssh/sshd_config').match(/^#?PasswordAuthentication.*$/gm); return m?.length === 1 && m[0] === 'PasswordAuthentication no'; }},
      {name: 'The new file is tested first', hint: 'Use the validate argument with %s in it.', test: (t) => { const e = t.run1.events.filter((x) => ['lineinfile', 'template', 'copy', 'replace'].includes(x.module)); return e.length > 0 && e.every((x) => /sshd -t.*%s/.test(x.args?.validate || '')); }},
      {name: 'ssh restarts once, only after a change', hint: 'Use a handler.', test: (t) => t.host('srv1').services.ssh.restarts === 1 && t.run2.events.every((e) => e.args?.state !== 'restarted')},
    ],
  },

  'rolling-update': {
    title: 'Update four servers with no downtime',
    prompt: `The site must stay up while the four web servers get a new release.

- At least 3 of the 4 servers must be in the load balancer at every moment.
- Before touching a server, set it to \`disabled\` in the pool with the \`haproxy\` module, running on \`lb1\`. Afterwards set it to \`enabled\` again.
- If a server fails, stop, so that the others keep serving the old release.`,
    files: {
      'site.yml': `---
- name: Update the web servers
  hosts: web
  become: true
  vars:
    release: v2
  tasks:
    - name: Install the release
      ansible.builtin.copy:
        content: "{{ release }}\\n"
        dest: /var/www/release
        mode: "0644"
`,
      'inventory.ini': '[web]\nweb[1:4]\n\n[lb]\nlb1\n',
    },
    idempotent: false,
    world: {pool: LB_POOL},
    hint: 'serial: 1 takes one server at a time. Use pre_tasks and post_tasks for the two haproxy tasks, each with delegate_to: lb1 and host: "{{ inventory_hostname }}". With batches of one, a failure already stops the play.',
    solution: {
      'site.yml': `---
- name: Update the web servers
  hosts: web
  become: true
  serial: 1
  max_fail_percentage: 0
  vars:
    release: v2
  pre_tasks:
    - name: Take the server out of the pool
      community.general.haproxy:
        host: "{{ inventory_hostname }}"
        backend: web
        state: disabled
      delegate_to: lb1

  tasks:
    - name: Install the release
      ansible.builtin.copy:
        content: "{{ release }}\\n"
        dest: /var/www/release
        mode: "0644"

  post_tasks:
    - name: Put the server back
      community.general.haproxy:
        host: "{{ inventory_hostname }}"
        backend: web
        state: enabled
      delegate_to: lb1
`,
    },
    checks: [
      {name: 'All four servers have the release', hint: 'Keep the copy task.', test: (t) => LB_POOL.every((h) => read(t.host(h), '/var/www/release').trim() === 'v2')},
      {name: 'Pool changes run on lb1', hint: 'Use delegate_to: lb1.', test: (t) => { const e = t.run1.events.filter((x) => x.module === 'haproxy'); return e.length === 8 && e.every((x) => x.delegate === 'lb1'); }},
      {name: 'Each server is out of the pool while it changes', hint: 'Disable before the copy, enable after it.', test: (t) => LB_POOL.every((h) => { const e = t.run1.events.filter((x) => x.host === h && ['haproxy', 'copy'].includes(x.module)).map((x) => (x.module === 'copy' ? 'copy' : x.args.state)); return e.join() === 'disabled,copy,enabled'; })},
      {name: 'At least 3 servers always serve', hint: 'Set serial to 1.', test: (t) => t.run1.minUp === 3},
      {name: 'A failure on web2 leaves web3 and web4 alone', hint: 'Small batches stop the play before it reaches the next ones.', test: (t) => { const r = t.run(undefined, 1, {pool: LB_POOL, breaks: [{host: 'web2', module: 'copy', msg: 'disk full'}]}); return !r.ok && !r.host('web3').fs['/var/www/release'] && !r.host('web4').fs['/var/www/release']; }},
    ],
  },

  containers: {
    title: 'Run a container stack',
    prompt: `Describe two containers on \`docker1\`: a \`redis\` cache and an \`api\` that uses it.

- Create the network \`shop\` first.
- Start both containers from the \`containers\` list with one task, using \`community.docker.docker_container\`. Both join the network \`shop\`.
- Every image must have a fixed version tag. \`latest\` is not allowed.
- Only \`api\` publishes a port. Use \`default(omit)\` for the one that does not.`,
    files: {
      'site.yml': `---
- name: Run the shop
  hosts: docker
  become: true
  vars:
    containers:
      - name: redis
        image: redis:latest
      - name: api
        image: registry.example.com/shop-api:1.4.2
        ports: ["8080:8080"]
  tasks:
    - name: Install Docker
      ansible.builtin.package:
        name: docker.io
        state: present
`,
      'inventory.ini': '[docker]\ndocker1\n',
    },
    hint: 'networks takes a list of dictionaries: [{name: shop}]. A missing key plus default(omit) leaves the argument out completely.',
    solution: {
      'site.yml': `---
- name: Run the shop
  hosts: docker
  become: true
  vars:
    containers:
      - name: redis
        image: redis:7.2
      - name: api
        image: registry.example.com/shop-api:1.4.2
        ports: ["8080:8080"]
  tasks:
    - name: Install Docker
      ansible.builtin.package:
        name: docker.io
        state: present

    - name: Create the network
      community.docker.docker_network:
        name: shop

    - name: Start the containers
      community.docker.docker_container:
        name: "{{ item.name }}"
        image: "{{ item.image }}"
        state: started
        restart_policy: unless-stopped
        published_ports: "{{ item.ports | default(omit) }}"
        networks:
          - name: shop
      loop: "{{ containers }}"
      loop_control:
        label: "{{ item.name }}"
`,
    },
    checks: [
      {name: 'The network exists before the containers', hint: 'Use docker_network before docker_container.', test: (t) => { const m = t.run1.events.map((e) => e.module); return m.includes('docker_network') && m.indexOf('docker_network') < m.indexOf('docker_container'); }},
      {name: 'redis and api run on the network shop', hint: 'Loop over containers and pass networks.', test: (t) => { const c = t.host('docker1').misc.docker_container || {}; return ['redis', 'api'].every((n) => JSON.stringify(c[n]?.networks || '').includes('shop')); }},
      {name: 'All images have a fixed tag', hint: 'Replace redis:latest with a version such as redis:7.2.', test: (t) => Object.values(t.host('docker1').misc.docker_container || {}).every((c) => /:(?!latest)[\w.-]+$/.test(c.image)) && Object.keys(t.host('docker1').misc.docker_container || {}).length === 2},
      {name: 'Only api publishes a port', hint: 'Use item.ports | default(omit).', test: (t) => { const c = t.host('docker1').misc.docker_container || {}; const p = (x) => x.published_ports || x.ports; return Boolean(p(c.api)) && !p(c.redis); }},
      {name: 'One task starts both', hint: 'Use a loop.', test: (t) => new Set(t.run1.events.filter((e) => e.module === 'docker_container').map((e) => e.task)).size === 1},
    ],
  },

  'lint-clean': {
    title: 'Make it pass review',
    prompt: `This playbook works, but \`ansible-lint\` and any reviewer would complain. Keep what it does and fix how it does it.

- Every task has a name.
- Modules use their full names, such as \`ansible.builtin.file\`.
- File modes are quoted strings.
- No \`shell\` or \`command\` where a module exists.
- No \`state: latest\`.`,
    files: {
      'site.yml': `---
- name: Prepare the servers
  hosts: all
  become: true
  tasks:
    - apt:
        name: git
        state: latest

    - shell: mkdir -p /opt/app

    - name: config
      copy:
        content: "debug=false\\n"
        dest: /opt/app/app.conf
        mode: 0640
`,
      'inventory.ini': 'srv1\n',
    },
    hint: 'mkdir -p becomes the file module with state: directory. present installs a package once and leaves its version alone.',
    solution: {
      'site.yml': `---
- name: Prepare the servers
  hosts: all
  become: true
  tasks:
    - name: Install git
      ansible.builtin.package:
        name: git
        state: present

    - name: Create the application directory
      ansible.builtin.file:
        path: /opt/app
        state: directory
        mode: "0755"

    - name: Install the application settings
      ansible.builtin.copy:
        content: "debug=false\\n"
        dest: /opt/app/app.conf
        mode: "0640"
`,
    },
    checks: [
      {name: 'The result is the same as before', hint: 'git, /opt/app and app.conf with mode 0640 must still be there.', test: (t) => t.host('srv1').packages.git && t.host('srv1').fs['/opt/app']?.type === 'dir' && t.host('srv1').fs['/opt/app/app.conf']?.mode === '0640'},
      {name: 'Every task has a name', hint: 'Start each task with - name:', test: (t) => new Set(t.run1.events.map((e) => e.task)).size === 3 && t.run1.events.every((e) => !/^(ansible\.|apt$|shell$|file$|package$|copy$)/.test(e.task)) },
      {name: 'Modules use full names', hint: 'Write ansible.builtin. before each module.', test: (t) => !/^\s+(- )?(apt|package|shell|command|copy|file):/m.test(t.text)},
      {name: 'Modes are quoted', hint: 'Write mode: "0640".', test: (t) => /mode:/.test(t.text) && !/mode:\s*\d/.test(t.text)},
      {name: 'No shell, no latest', hint: 'Use the file module and state: present.', test: (t) => t.run1.events.every((e) => !['shell', 'command', 'raw'].includes(e.module) && e.args?.state !== 'latest')},
    ],
  },

  'verify-play': {
    title: 'Write the verify step',
    prompt: `Molecule runs \`converge.yml\` to apply your role and then \`verify.yml\` to test the result. \`converge.yml\` is done. Write \`verify.yml\` so that it proves the server works.

- Request \`http://localhost/\` and fail unless the status is 200.
- Assert that the page contains the word \`Welcome\`.
- Look at \`/etc/nginx/nginx.conf\` with \`stat\` and assert that it exists and belongs to \`root\`.

The checks also run your test against broken servers. A test that never fails is not a test.`,
    edit: ['verify.yml'],
    command: 'ansible-playbook site.yml',
    files: {
      'verify.yml': `---
- name: Verify
  hosts: all
  become: true
  tasks:
    - name: Assume that everything is fine
      ansible.builtin.assert:
        that: true
`,
      'converge.yml': `---
- name: Converge
  hosts: all
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Start nginx
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true
`,
      'site.yml': `---
- import_playbook: converge.yml
- import_playbook: verify.yml
`,
      'inventory.ini': 'instance\n',
    },
    hint: 'uri with return_content: true puts the page in result.content. stat puts its answer in result.stat, with exists and pw_name.',
    solution: {
      'verify.yml': `---
- name: Verify
  hosts: all
  become: true
  tasks:
    - name: Request the home page
      ansible.builtin.uri:
        url: http://localhost/
        return_content: true
      register: page

    - name: Look at the configuration
      ansible.builtin.stat:
        path: /etc/nginx/nginx.conf
      register: conf

    - name: Check the results
      ansible.builtin.assert:
        that:
          - "'Welcome' in page.content"
          - conf.stat.exists
          - conf.stat.pw_name == 'root'
`,
    },
    checks: [
      {name: 'It fails when nginx is not there', hint: 'The uri task must fail when nothing answers.', test: (t) => !t.run('ansible-playbook verify.yml').ok},
      {name: 'It fails when the page is wrong', hint: "Assert that 'Welcome' is in the page content.", test: (t) => !t.run('ansible-playbook verify.yml', 1, {all: {packages: ['nginx'], files: {'/usr/share/nginx/html/index.html': 'Oops\n'}}}).ok},
      {name: 'It fails when the configuration has another owner', hint: "Assert conf.stat.pw_name == 'root'.", test: (t) => /converge/.test(t.files['site.yml']) && t.run1.events.some((e) => e.module === 'stat') && /pw_name/.test(t.text) && /\.exists/.test(t.text)},
      {name: 'It passes on a healthy server and changes nothing', hint: 'Tests should only look.', test: (t) => { const r = t.run('ansible-playbook verify.yml', 1, {all: {packages: ['nginx']}}); return r.ok && r.events.every((e) => !e.changed); }},
    ],
  },

  'faster-play': {
    title: 'Same result, less work',
    prompt: `This play is correct but slow. Every module call costs a round trip to every server.

- Install all packages in one package transaction, without a loop.
- The play uses no facts, so do not gather them.
- The \`reindex\` command takes ten minutes. Start it in the background (\`async\` of at least 600 seconds, \`poll: 0\`) so that the play does not wait.`,
    files: {
      'site.yml': `---
- name: Prepare the servers
  hosts: all
  become: true
  vars:
    tools: [git, tree, htop, jq, curl]
  tasks:
    - name: Install the tools
      ansible.builtin.package:
        name: "{{ item }}"
        state: present
      loop: "{{ tools }}"

    - name: Rebuild the search index
      ansible.builtin.command: /opt/reindex.sh
      args:
        creates: /var/lib/index
`,
      'inventory.ini': 'srv[1:3]\n',
    },
    idempotent: false,
    world: {commands: [{match: 'reindex', stdout: 'ok'}]},
    hint: 'The package module accepts a list as name. gather_facts, async and poll are plain keywords: the first on the play, the others on the task.',
    solution: {
      'site.yml': `---
- name: Prepare the servers
  hosts: all
  become: true
  gather_facts: false
  vars:
    tools: [git, tree, htop, jq, curl]
  tasks:
    - name: Install the tools
      ansible.builtin.package:
        name: "{{ tools }}"
        state: present

    - name: Rebuild the search index
      ansible.builtin.command: /opt/reindex.sh
      args:
        creates: /var/lib/index
      async: 900
      poll: 0
`,
    },
    checks: [
      {name: 'All tools are still installed', hint: 'Pass the whole list as name.', test: (t) => ['git', 'tree', 'htop', 'jq'].every((p) => t.host('srv3').packages[p])},
      {name: 'One package call per server', hint: 'Remove the loop.', test: (t) => t.run1.events.filter((e) => ['package', 'apt'].includes(e.module)).length === 3},
      {name: 'No facts are gathered', hint: 'Set gather_facts: false on the play.', test: (t) => !/Gathering Facts/.test(text(t.run1))},
      {name: 'The reindex runs in the background', hint: 'Use async: 600 or more, with poll: 0.', test: (t) => Number(t.text.match(/async:\s*(\d+)/)?.[1]) >= 600 && /poll:\s*0\b/.test(t.text) && t.run1.events.some((e) => /reindex/.test(JSON.stringify(e.args || {})) && e.changed)},
    ],
  },

  'final-project': {
    title: 'Final project: a small site from nothing',
    prompt: `Build the whole site with one \`site.yml\`. You have a load balancer, two web servers on different Linux families and a database server.

- All servers: install \`chrony\`.
- \`db\`: install \`postgresql\` and keep the service \`postgresql\` running and enabled. The package is \`postgresql\` on this Ubuntu host.
- \`web\`: install \`nginx\` and install \`templates/site.conf.j2\` as \`/etc/nginx/conf.d/site.conf\`. Keep nginx running and enabled, and restart it only when the file changes.
- \`lb\`: install \`haproxy\` and install \`templates/haproxy.cfg.j2\` as \`/etc/haproxy/haproxy.cfg\`. Finish that template: one \`server\` line per host in \`web\`, with its address and \`http_port\`. Restart \`haproxy\` when it changes.

The template must keep working when the web group grows.`,
    edit: ['site.yml', 'templates/haproxy.cfg.j2'],
    height: '420px',
    files: {
      'site.yml': `---
- name: Every server
  hosts: all
  become: true
  tasks:
    - name: Install the time service
      ansible.builtin.package:
        name: chrony
        state: present
`,
      'templates/haproxy.cfg.j2': `frontend site
    bind *:80
    default_backend web

backend web
    balance roundrobin
    # one line for each web server, like this:
    # server web1 10.0.0.1:8080 check
`,
      'templates/site.conf.j2': `server {
    listen {{ http_port }};
    server_name {{ inventory_hostname }};
}
`,
      'group_vars/all.yml': 'http_port: 8080\n',
      'inventory.ini': `[lb]
lb1

[web]
web1
web2

[db]
db1
`,
    },
    world: {hosts: {web1: {ip: '10.0.0.21'}, web2: {os: 'Rocky', ip: '10.0.0.22'}}},
    hint: "In the template: {% for host in groups['web'] %} … hostvars[host]['ansible_facts']['default_ipv4']['address'] … {% endfor %}. The addresses are known because the first play gathers facts on all servers. nginx on Rocky does not start by itself.",
    solution: {
      'site.yml': `---
- name: Every server
  hosts: all
  become: true
  tasks:
    - name: Install the time service
      ansible.builtin.package:
        name: chrony
        state: present

- name: Database
  hosts: db
  become: true
  tasks:
    - name: Install PostgreSQL
      ansible.builtin.package:
        name: postgresql
        state: present

    - name: Keep PostgreSQL running
      ansible.builtin.service:
        name: postgresql
        state: started
        enabled: true

- name: Web servers
  hosts: web
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Install the site configuration
      ansible.builtin.template:
        src: site.conf.j2
        dest: /etc/nginx/conf.d/site.conf
        mode: "0644"
      notify: Restart nginx

    - name: Keep nginx running
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true

  handlers:
    - name: Restart nginx
      ansible.builtin.service:
        name: nginx
        state: restarted

- name: Load balancer
  hosts: lb
  become: true
  tasks:
    - name: Install HAProxy
      ansible.builtin.package:
        name: haproxy
        state: present

    - name: Install the load balancer configuration
      ansible.builtin.template:
        src: haproxy.cfg.j2
        dest: /etc/haproxy/haproxy.cfg
        mode: "0644"
      notify: Restart haproxy

    - name: Keep HAProxy running
      ansible.builtin.service:
        name: haproxy
        state: started
        enabled: true

  handlers:
    - name: Restart haproxy
      ansible.builtin.service:
        name: haproxy
        state: restarted
`,
      'templates/haproxy.cfg.j2': `frontend site
    bind *:80
    default_backend web

backend web
    balance roundrobin
{% for host in groups['web'] %}
    server {{ host }} {{ hostvars[host]['ansible_facts']['default_ipv4']['address'] }}:{{ http_port }} check
{% endfor %}
`,
    },
    checks: [
      {name: 'chrony is on every server', hint: 'Keep the first play.', test: (t) => ['lb1', 'web1', 'web2', 'db1'].every((h) => t.host(h).packages.chrony)},
      {name: 'PostgreSQL runs on db1 only', hint: 'Use a play for the group db.', test: (t) => running(t.host('db1'), 'postgresql') && !t.host('web1').services.postgresql},
      {name: 'nginx runs on both Linux families with the site file', hint: 'Start and enable it yourself: Rocky does not.', test: (t) => ['web1', 'web2'].every((h) => running(t.host(h), 'nginx') && new RegExp(`server_name ${h}`).test(read(t.host(h), '/etc/nginx/conf.d/site.conf')))},
      {name: 'HAProxy lists both web servers', hint: 'One line per host: server web1 10.0.0.21:8080 check', test: (t) => { const c = read(t.host('lb1'), '/etc/haproxy/haproxy.cfg'); return /^\s+server web1 10\.0\.0\.21:8080 check$/m.test(c) && /^\s+server web2 10\.0\.0\.22:8080 check$/m.test(c); }},
      {name: 'The template loops over the group and uses http_port', hint: "Use {% for host in groups['web'] %} and {{ http_port }}.", test: (t) => /groups(\.web|\[['"]web['"]\])/.test(t.files['templates/haproxy.cfg.j2']) && /:9000 check/.test(read(t.run('ansible-playbook site.yml -e http_port=9000').host('lb1'), '/etc/haproxy/haproxy.cfg'))},
      {name: 'Services run their newest configuration', hint: 'Notify a handler from each template task.', test: (t) => [['web1', 'nginx'], ['web2', 'nginx'], ['lb1', 'haproxy']].every(([h, s]) => t.host(h).services[s].restarts >= 1 && t.run1.events.some((e) => e.handler && e.host === h))},
    ],
  },
};
