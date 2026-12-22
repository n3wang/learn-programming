import {ran, read, running} from './basics';

const users = `---
- name: Create the team accounts
  hosts: all
  become: true
  vars:
    team:
      - {name: ana, groups: "sudo", active: true}
      - {name: ben, groups: "", active: true}
      - {name: cho, groups: "sudo", active: false}
  tasks:
`;

export default {
  'deploy-app': {
    title: 'Deploy an application',
    prompt: `Complete the deployment of the \`notes\` app on the \`app\` server. Some tasks are done. Add these, in this order, before the task that starts the service:

- Clone \`{{ repo }}\` at version \`{{ release }}\` into \`/opt/notes\`.
- Install \`templates/settings.py.j2\` as \`/opt/notes/settings.py\`, readable by its owner only (mode \`0600\`).
- Run \`/opt/notes/manage.py migrate\`. It prints \`Applied 3 migrations\` when it did something and \`No migrations to apply\` when it did not, and the task should report \`changed\` accordingly.
- Finally, add a handler that restarts the service \`notes\` when the code or the settings change.`,
    files: {
      'site.yml': `---
- name: Deploy the notes app
  hosts: app
  become: true
  vars:
    repo: https://git.example.com/notes.git
    release: v1.2
    db_host: "{{ groups['db'][0] }}"
  tasks:
    - name: Install git
      ansible.builtin.package:
        name: git
        state: present

    - name: Install the service definition
      ansible.builtin.copy:
        content: |
          [Service]
          ExecStart=/opt/notes/manage.py serve
        dest: /etc/systemd/system/notes.service
        mode: "0644"

    # Add your tasks here

    - name: Start the service at boot
      ansible.builtin.service:
        name: notes
        state: started
        enabled: true
`,
      'templates/settings.py.j2': `DATABASE_HOST = "{{ db_host }}"
DATABASE_PASSWORD = "{{ db_password }}"
`,
      'group_vars/app.yml': 'db_password: s3cret\n',
      'inventory.ini': '[app]\napp1\n\n[db]\ndb1\n',
    },
    world: {commands: [{match: 'manage\\.py migrate', stdout: 'Applied 3 migrations', then: {stdout: 'No migrations to apply'}}]},
    hint: "Register the migration result, then use changed_when: \"'Applied' in migration.stdout\". Both the git task and the template task notify the same handler.",
    height: '380px',
    solution: {
      'site.yml': `---
- name: Deploy the notes app
  hosts: app
  become: true
  vars:
    repo: https://git.example.com/notes.git
    release: v1.2
    db_host: "{{ groups['db'][0] }}"
  tasks:
    - name: Install git
      ansible.builtin.package:
        name: git
        state: present

    - name: Install the service definition
      ansible.builtin.copy:
        content: |
          [Service]
          ExecStart=/opt/notes/manage.py serve
        dest: /etc/systemd/system/notes.service
        mode: "0644"

    - name: Check out the release
      ansible.builtin.git:
        repo: "{{ repo }}"
        dest: /opt/notes
        version: "{{ release }}"
      notify: Restart notes

    - name: Install the settings
      ansible.builtin.template:
        src: settings.py.j2
        dest: /opt/notes/settings.py
        mode: "0600"
      notify: Restart notes

    - name: Migrate the database
      ansible.builtin.command: /opt/notes/manage.py migrate
      register: migration
      changed_when: "'Applied' in migration.stdout"

    - name: Start the service at boot
      ansible.builtin.service:
        name: notes
        state: started
        enabled: true

  handlers:
    - name: Restart notes
      ansible.builtin.service:
        name: notes
        state: restarted
`,
    },
    checks: [
      {name: 'Release v1.2 is checked out', hint: 'The git module takes repo, dest and version.', test: (t) => t.host('app1').fs['/opt/notes']?.git === 'v1.2'},
      {name: 'Settings are rendered and private', hint: 'Mode must be "0600".', test: (t) => { const f = t.host('app1').fs['/opt/notes/settings.py']; return f?.mode === '0600' && /DATABASE_HOST = "db1"/.test(f.content) && /s3cret/.test(f.content); }},
      {name: 'The migration reports changed only when it applied something', hint: 'Register the result and test its stdout in changed_when.', test: (t) => { const f = (r) => r.events.find((e) => /migrate/.test(JSON.stringify(e.args || {}))); return f(t.run1).changed && !f(t.run2).changed; }},
      {name: 'The migration runs after the settings exist', hint: 'Order matters: code, settings, then migrate.', test: (t) => { const e = t.run1.events; return e.findIndex((x) => /migrate/.test(JSON.stringify(x.args || {}))) > e.findIndex((x) => x.module === 'template'); }},
      {name: 'The service restarted exactly once', hint: 'Two tasks may notify one handler. It still runs once.', test: (t) => t.host('app1').services.notes?.restarts === 1},
      {name: 'A new release restarts the service', hint: 'The git task must notify the handler too.', test: (t) => t.run(['ansible-playbook site.yml', 'ansible-playbook site.yml -e release=v1.3']).host('app1').services.notes.restarts === 2},
    ],
  },

  'safe-runs': {
    title: 'Look before you leap',
    terminal: true,
    prompt: `The playbook is finished, but you do not trust it yet. Using only the command line:

- List its tasks without running anything.
- Do a dry run that also shows the file differences.
- Run it for real on \`web1\` only.
- Then run only the tasks tagged \`config\` on all web servers, with \`http_port\` set to \`8081\`.`,
    files: {
      'site.yml': `---
- name: Web servers
  hosts: web
  become: true
  vars:
    http_port: 80
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present
      tags: packages

    - name: Create the configuration directory
      ansible.builtin.file:
        path: /etc/nginx/conf.d
        state: directory
        mode: "0755"
      tags: config

    - name: Set the port
      ansible.builtin.copy:
        content: "listen {{ http_port }};\\n"
        dest: /etc/nginx/conf.d/port.conf
        mode: "0644"
      tags: config
`,
      'inventory.ini': '[web]\nweb1\nweb2\n',
    },
    hint: 'The options are --list-tasks, --check --diff, --limit web1, and --tags config with -e http_port=8081.',
    solution: ['ansible-playbook site.yml --list-tasks', 'ansible-playbook site.yml --check --diff --limit web1', 'ansible-playbook site.yml --limit web1', 'ansible-playbook site.yml --tags config -e http_port=8081'],
    checks: [
      {name: 'Tasks were listed', hint: 'Use --list-tasks.', test: (t) => ran(t, /--list-tasks/)},
      {name: 'A dry run showed differences', hint: 'Combine --check and --diff.', test: (t) => t.history.some((r) => /(--check|-C)\b/.test(r.cmd) && /(--diff|-D)\b/.test(r.cmd))},
      {name: 'web1 was done first, alone', hint: 'Use --limit web1 without --check.', test: (t) => t.history.some((r) => r.ok && /(-l|--limit)[ =]?web1\b/.test(r.cmd) && !/--check|-C\b|--list/.test(r.cmd) && r.events.some((e) => e.changed))},
      {name: 'Port 8081 is configured on both servers', hint: 'Use --tags config and -e http_port=8081 together.', test: (t) => ['web1', 'web2'].every((h) => /8081/.test(read(t.live.hosts[h], '/etc/nginx/conf.d/port.conf')))},
      {name: 'The last step did not install packages', hint: 'With --tags config, web2 should not get nginx.', test: (t) => !t.live.hosts.web2.packages.nginx},
    ],
  },

  'fail-early': {
    title: 'Fail early, with a clear message',
    prompt: `Someone keeps running this playbook with bad settings. Stop them before anything changes.

- As the first task, assert that \`http_port\` is between 1024 and 65535. When it is not, the message must contain the bad value.
- As the last task, wait until \`http://localhost/health\` answers with status 200. The app needs a moment to start, so retry up to 5 times with a delay of 2 seconds.`,
    files: {
      'site.yml': `---
- name: Start the service
  hosts: web
  become: true
  vars:
    http_port: 8080
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Set the port
      ansible.builtin.copy:
        content: "listen {{ http_port }};\\n"
        dest: /etc/nginx/conf.d/port.conf
        mode: "0644"
`,
      'inventory.ini': '[web]\nweb1\n',
    },
    world: {urls: {'http://localhost/health': {readyAfter: 2, content: 'ok'}}},
    hint: 'Values from -e key=value are strings, so compare http_port | int. For the last task use the uri module with register, until, retries and delay.',
    solution: {
      'site.yml': `---
- name: Start the service
  hosts: web
  become: true
  vars:
    http_port: 8080
  tasks:
    - name: Check the settings
      ansible.builtin.assert:
        that:
          - http_port | int >= 1024
          - http_port | int <= 65535
        fail_msg: "http_port must be 1024 to 65535, got {{ http_port }}"

    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Set the port
      ansible.builtin.copy:
        content: "listen {{ http_port }};\\n"
        dest: /etc/nginx/conf.d/port.conf
        mode: "0644"

    - name: Wait until the service is healthy
      ansible.builtin.uri:
        url: http://localhost/health
      register: health
      until: health.status == 200
      retries: 5
      delay: 2
`,
    },
    checks: [
      {name: 'Port 80 is refused before anything changes', hint: 'The assert must be the first task. Convert with | int.', test: (t) => { const r = t.run('ansible-playbook site.yml -e http_port=80'); return !r.ok && !r.host('web1').packages.nginx; }},
      {name: 'Port 70000 is refused too', hint: 'Check the upper limit as well.', test: (t) => !t.run('ansible-playbook site.yml -e http_port=70000').ok},
      {name: 'The message names the bad value', hint: 'Use {{ http_port }} in fail_msg.', test: (t) => t.run('ansible-playbook site.yml -e http_port=81').lines.some((l) => /"msg": "[^"]*81/.test(l.text))},
      {name: 'Valid ports still work', hint: 'Port 9090 should pass.', test: (t) => t.run('ansible-playbook site.yml -e http_port=9090').ok},
      {name: 'The play waits for the health check', hint: 'Use uri with until and retries: 5.', test: (t) => t.run1.events.some((e) => e.module === 'uri' && e.attempts === 3) && /retries:\s*5/.test(t.text)},
    ],
  },

  'make-role': {
    title: 'Turn tasks into a role',
    prompt: `Move everything about nginx out of the playbook and into a role called \`webserver\`.

- \`site.yml\` should only name the hosts and the role.
- The tasks go in \`roles/webserver/tasks/main.yml\` and the handler in \`roles/webserver/handlers/main.yml\`.
- \`http_port\` becomes a default of \`80\` in \`roles/webserver/defaults/main.yml\`, so that \`group_vars/web.yml\` can override it.

The role's template is already in place, so \`src: site.conf.j2\` is enough.`,
    edit: ['site.yml', 'roles/webserver/tasks/main.yml', 'roles/webserver/handlers/main.yml', 'roles/webserver/defaults/main.yml'],
    files: {
      'site.yml': `---
- name: Web servers
  hosts: web
  become: true
  vars:
    http_port: 80
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Install the site configuration
      ansible.builtin.template:
        src: roles/webserver/templates/site.conf.j2
        dest: /etc/nginx/conf.d/site.conf
        mode: "0644"
      notify: Restart nginx

  handlers:
    - name: Restart nginx
      ansible.builtin.service:
        name: nginx
        state: restarted
`,
      'roles/webserver/tasks/main.yml': '---\n',
      'roles/webserver/handlers/main.yml': '---\n',
      'roles/webserver/defaults/main.yml': '---\n',
      'roles/webserver/templates/site.conf.j2': 'server {\n    listen {{ http_port }};\n}\n',
      'group_vars/web.yml': 'http_port: 8080\n',
      'inventory.ini': '[web]\nweb1\nweb2\n',
    },
    hint: 'Files inside a role are plain lists: tasks/main.yml starts directly with "- name:", without a tasks: key. Play vars beat group_vars, so http_port must leave site.yml.',
    solution: {
      'site.yml': `---
- name: Web servers
  hosts: web
  become: true
  roles:
    - webserver
`,
      'roles/webserver/tasks/main.yml': `---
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
`,
      'roles/webserver/handlers/main.yml': `---
- name: Restart nginx
  ansible.builtin.service:
    name: nginx
    state: restarted
`,
      'roles/webserver/defaults/main.yml': `---
http_port: 80
`,
    },
    checks: [
      {name: 'The tasks run from the role', hint: 'List webserver under roles: and move the tasks.', test: (t) => ['package', 'template'].every((m) => t.run1.events.some((e) => e.role === 'webserver' && (e.module === m || (m === 'package' && e.module === 'apt'))))},
      {name: 'site.yml has no tasks, handlers or variables left', hint: 'Keep name, hosts, become and roles.', test: (t) => !/^\s+(tasks|handlers|vars):/m.test(t.text)},
      {name: 'group_vars overrides the default', hint: 'The page should listen on 8080, from group_vars/web.yml.', test: (t) => /listen 8080;/.test(read(t.host('web1'), '/etc/nginx/conf.d/site.conf'))},
      {name: 'Without group_vars the default is 80', hint: 'Set http_port in defaults/main.yml.', test: (t) => /http_port:\s*80\b/.test(t.files['roles/webserver/defaults/main.yml'])},
      {name: 'The handler works from the role', hint: 'Move it to handlers/main.yml.', test: (t) => t.host('web1').services.nginx.restarts === 1 && t.run1.events.some((e) => e.handler && e.role === 'webserver')},
    ],
  },

  'loop-users': {
    title: 'Loop over people',
    prompt: `Create accounts from the \`team\` list with a single user task.

- Every active member gets an account with their \`groups\`.
- Members who are not active must not have an account. \`cho\` already has one on \`srv1\`: remove it.
- Write \`/etc/team\` with the names of the active members on one line, separated by commas and sorted.

Adding a person to the list later must need no other edit.`,
    files: {'site.yml': `${users}    - name: Create the first account
      ansible.builtin.user:
        name: ana
        state: present
`, 'inventory.ini': 'srv1\n'},
    world: {hosts: {srv1: {users: {cho: {groups: ['sudo']}}}}},
    hint: "state can be an expression: \"{{ 'present' if item.active else 'absent' }}\". For the file, chain filters: selectattr('active'), map(attribute='name'), sort, join(',').",
    solution: {'site.yml': `${users}    - name: Manage the accounts
      ansible.builtin.user:
        name: "{{ item.name }}"
        groups: "{{ item.groups }}"
        state: "{{ 'present' if item.active else 'absent' }}"
      loop: "{{ team }}"
      loop_control:
        label: "{{ item.name }}"

    - name: List the active members
      ansible.builtin.copy:
        content: "{{ team | selectattr('active') | map(attribute='name') | sort | join(',') }}\\n"
        dest: /etc/team
        mode: "0644"
`},
    checks: [
      {name: 'ana is in sudo and ben is not', hint: 'Pass item.groups to the user module.', test: (t) => t.host('srv1').users.ana?.groups.includes('sudo') && t.host('srv1').users.ben && !t.host('srv1').users.ben.groups.includes('sudo')},
      {name: 'cho has no account', hint: 'state: absent for members who are not active.', test: (t) => !t.host('srv1').users.cho},
      {name: 'One task creates all accounts', hint: 'Use loop.', test: (t) => new Set(t.run1.events.filter((e) => e.module === 'user').map((e) => e.task)).size === 1},
      {name: '/etc/team lists ana,ben', hint: "Combine selectattr, map, sort and join(',').", test: (t) => read(t.host('srv1'), '/etc/team').trim() === 'ana,ben'},
      {name: 'A different list works without other edits', hint: 'Do not write names into the tasks.', test: (t) => { const r = t.run(`ansible-playbook site.yml -e '{"team": [{"name": "zoe", "groups": "", "active": true}, {"name": "ali", "groups": "sudo", "active": true}]}'`); return r.ok && r.host('srv1').users.ali && read(r.host('srv1'), '/etc/team').trim() === 'ali,zoe'; }},
    ],
  },

  'block-rescue': {
    title: 'Upgrade with a way back',
    prompt: `The upgrade script \`/opt/upgrade.sh\` fails on some servers. Make the play survive that.

- Stop the service \`shop\`, then run the script.
- If either step fails, run \`/opt/rollback.sh\` on that server.
- Whatever happened, \`shop\` must be running at the end.
- Write \`/etc/shop-status\` with \`upgraded\` or \`rolled back\`.

One server fails, but the whole play should still end without failed hosts.`,
    files: {
      'site.yml': `---
- name: Upgrade the shop
  hosts: shop
  become: true
  tasks:
    - name: Stop the shop
      ansible.builtin.service:
        name: shop
        state: stopped

    - name: Run the upgrade
      ansible.builtin.command: /opt/upgrade.sh
`,
      'inventory.ini': '[shop]\nshop1\nshop2\n',
    },
    idempotent: false,
    world: {
      hosts: {shop1: {services: {shop: {}}}, shop2: {services: {shop: {}}}},
      commands: [{match: '^/opt/upgrade.sh', hosts: ['shop2'], rc: 1, stderr: 'disk full'}, {match: '^/opt/upgrade.sh', stdout: 'done'}, {match: '^/opt/rollback.sh', stdout: 'restored'}],
    },
    hint: 'Put the two steps under block:, the rollback under rescue:, and the start under always:. All three belong to one task entry.',
    solution: {
      'site.yml': `---
- name: Upgrade the shop
  hosts: shop
  become: true
  tasks:
    - name: Upgrade, or go back
      block:
        - name: Stop the shop
          ansible.builtin.service:
            name: shop
            state: stopped

        - name: Run the upgrade
          ansible.builtin.command: /opt/upgrade.sh

        - name: Record the success
          ansible.builtin.copy:
            content: "upgraded\\n"
            dest: /etc/shop-status
            mode: "0644"
      rescue:
        - name: Roll back
          ansible.builtin.command: /opt/rollback.sh

        - name: Record the rollback
          ansible.builtin.copy:
            content: "rolled back\\n"
            dest: /etc/shop-status
            mode: "0644"
      always:
        - name: Start the shop
          ansible.builtin.service:
            name: shop
            state: started
`,
    },
    checks: [
      {name: 'shop1 is upgraded', hint: 'Write the status at the end of the block.', test: (t) => read(t.host('shop1'), '/etc/shop-status').trim() === 'upgraded'},
      {name: 'shop2 is rolled back', hint: 'Write a different status in the rescue section.', test: (t) => read(t.host('shop2'), '/etc/shop-status').trim() === 'rolled back'},
      {name: 'The rollback ran only where it was needed', hint: 'It belongs in rescue, not in always.', test: (t) => { const r = t.run1.events.filter((e) => /rollback/.test(JSON.stringify(e.args || {}))); return r.length === 1 && r[0].host === 'shop2'; }},
      {name: 'The shop was stopped, and runs again everywhere', hint: 'Start it in always.', test: (t) => ['shop1', 'shop2'].every((h) => t.host(h).services.shop.running) && t.run1.events.filter((e) => e.args?.state === 'stopped').length === 2},
      {name: 'The failure was really rescued', hint: 'Do not hide it with ignore_errors.', test: (t) => t.run1.stats.shop2.rescued === 1 && t.run1.stats.shop2.ignored === 0},
    ],
  },
};
