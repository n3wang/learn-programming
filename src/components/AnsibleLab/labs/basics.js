const running = (h, s) => h.services[s]?.running && h.services[s]?.enabled;
const read = (h, p) => h.fs[p]?.content || '';
const ran = (t, re, ok = true) => t.history.some((r) => re.test(r.cmd) && (!ok || r.ok));

const TWO_WEB = `[web]
web1
web2

[db]
db1
`;

export default {
  'first-run': {
    title: 'Run it twice',
    prompt: `The playbook below is complete. Press Run, then press Run again.

- The first run changes the bare servers. Those lines are yellow.
- The second run finds everything already in place. Those lines are green.

Then edit the page text and run a third time. Only the task that has work to do reports \`changed\`.`,
    files: {
      'site.yml': `---
- name: Set up the web servers
  hosts: web
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Publish the home page
      ansible.builtin.copy:
        content: "Hello from Ansible\\n"
        dest: /usr/share/nginx/html/index.html

    - name: Keep nginx running
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true
`,
      'inventory.ini': TWO_WEB,
    },
  },

  'adhoc-tour': {
    title: 'Ad hoc commands',
    terminal: true,
    prompt: `Use the \`ansible\` command to do these jobs without a playbook:

- Ping every server.
- Read the \`uptime\` of the \`web\` group.
- Install the package \`git\` on the \`web\` group. This one needs root.
- Show only the facts whose names match \`ansible_distribution*\` for \`db1\`.`,
    files: {'inventory.ini': TWO_WEB},
    hint: 'The shape is: ansible PATTERN -m MODULE -a "ARGUMENTS". Add -b to become root. The setup module takes filter=...',
    solution: ['ansible all -m ping', 'ansible web -a uptime', 'ansible web -b -m package -a "name=git state=present"', 'ansible db1 -m setup -a "filter=ansible_distribution*"'],
    checks: [
      {name: 'Every server was pinged', hint: 'Use the ping module on the pattern all.', test: (t) => t.history.some((r) => r.ok && new Set(r.events.filter((e) => e.module === 'ping').map((e) => e.host)).size === 3)},
      {name: 'Uptime was read on the web group', hint: 'command is the default module, so -a uptime is enough.', test: (t) => t.history.some((r) => r.ok && r.events.length === 2 && r.events.every((e) => /uptime/.test(JSON.stringify(e.args)) && e.host.startsWith('web')))},
      {name: 'git is installed on web1 and web2, not on db1', hint: 'Installing a package without -b fails with a lock error.', test: (t) => t.live.hosts.web1.packages.git && t.live.hosts.web2.packages.git && !t.live.hosts.db1.packages.git},
      {name: 'Distribution facts of db1 were filtered', hint: 'Pass filter=ansible_distribution* to the setup module.', test: (t) => t.history.some((r) => r.ok && r.events.some((e) => e.module === 'setup' && e.host === 'db1' && /distribution/.test(e.args?.filter || '')))},
    ],
  },

  'fix-playbook': {
    title: 'Repair a broken playbook',
    prompt: `This playbook has four mistakes. Run it, read the error, fix one thing, and run again. Real Ansible reports them one at a time in the same way.

When it works, both web servers have nginx running and a home page that greets the team.`,
    files: {
      'site.yml': `---
- name: Set up the web servers
  hosts: web
  vars:
    team: Platform
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
      state: present

    - name: Publish the home page
      ansible.builtin.copy:
        content: {{ team }} says hello
        dest: /usr/share/nginx/html/index.html

    - name: Keep nginx running
      ansible.builtin.servce:
        name: nginx
        state: started
        enabled: true
`,
      'inventory.ini': TWO_WEB,
    },
    hint: 'Look for a value that starts with {{ and has no quotes, a module argument at the wrong indentation, a misspelled module, and a play that never becomes root.',
    solution: {
      'site.yml': `---
- name: Set up the web servers
  hosts: web
  become: true
  vars:
    team: Platform
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Publish the home page
      ansible.builtin.copy:
        content: "{{ team }} says hello"
        dest: /usr/share/nginx/html/index.html

    - name: Keep nginx running
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true
`,
    },
    checks: [
      {name: 'nginx is running and enabled on both web servers', hint: 'Keep all three tasks.', test: (t) => ['web1', 'web2'].every((h) => running(t.host(h), 'nginx'))},
      {name: 'The page greets the team', hint: 'The page should read: Platform says hello', test: (t) => /Platform says hello/.test(read(t.host('web1'), '/usr/share/nginx/html/index.html'))},
      {name: 'The page still uses the variable', hint: 'Do not write the team name into the task.', test: (t) => /Ops says hello/.test(read(t.run('ansible-playbook site.yml -e team=Ops').host('web1'), '/usr/share/nginx/html/index.html'))},
    ],
  },

  'first-play': {
    title: 'Write your first play',
    prompt: `Write the tasks for the \`web\` group:

- Install \`nginx\`.
- Copy the local file \`files/index.html\` to \`/usr/share/nginx/html/index.html\` with mode \`0644\`.
- Make sure the \`nginx\` service is running now and starts at boot.

Leave the database server alone.`,
    files: {
      'site.yml': `---
- name: Set up the web servers
  hosts: web
  tasks:
    - name: Say hello
      ansible.builtin.debug:
        msg: Replace this task
`,
      'files/index.html': '<h1>It works</h1>\n',
      'inventory.ini': TWO_WEB,
    },
    hint: 'Three tasks: package, copy (with src and dest), service (with state and enabled). Installing software needs become: true on the play.',
    solution: {
      'site.yml': `---
- name: Set up the web servers
  hosts: web
  become: true
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Copy the home page
      ansible.builtin.copy:
        src: files/index.html
        dest: /usr/share/nginx/html/index.html
        mode: "0644"

    - name: Start nginx now and at boot
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true
`,
    },
    checks: [
      {name: 'nginx is installed on web1 and web2', hint: 'Use the package or apt module.', test: (t) => t.host('web1').packages.nginx && t.host('web2').packages.nginx},
      {name: 'The home page comes from files/index.html', hint: 'copy looks in files/ on your machine. Give it src and dest.', test: (t) => read(t.host('web2'), '/usr/share/nginx/html/index.html') === t.files['files/index.html'] && t.host('web2').fs['/usr/share/nginx/html/index.html'].mode === '0644'},
      {name: 'A stopped nginx is started and enabled', hint: 'Debian starts nginx on install, Red Hat does not. State it yourself with state: started and enabled: true.', test: (t) => running(t.run(undefined, 1, {all: {os: 'Rocky'}}).host('web1'), 'nginx')},
      {name: 'db1 is untouched', hint: 'The play should target web only.', test: (t) => !t.host('db1').packages.nginx},
    ],
  },

  'template-handler': {
    title: 'Template, notify, restart once',
    prompt: `nginx should listen on \`http_port\` and answer for each server's own name.

- Finish \`templates/site.conf.j2\`: use the variable \`http_port\`, and use \`inventory_hostname\` as the \`server_name\`.
- Install the template as \`/etc/nginx/conf.d/site.conf\`.
- Restart nginx only when that file changes. Use a handler named \`Restart nginx\`.`,
    edit: ['site.yml', 'templates/site.conf.j2'],
    files: {
      'site.yml': `---
- name: Configure nginx
  hosts: web
  become: true
  vars:
    http_port: 8080
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    # Install the template here

  handlers:
    - name: Restart nginx
      ansible.builtin.service:
        name: nginx
        state: restarted
`,
      'templates/site.conf.j2': `server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
}
`,
      'inventory.ini': TWO_WEB,
    },
    hint: 'A template task has src and dest. notify goes at the same level as name, not inside the module, and must repeat the handler name exactly.',
    solution: {
      'site.yml': `---
- name: Configure nginx
  hosts: web
  become: true
  vars:
    http_port: 8080
  tasks:
    - name: Install nginx
      ansible.builtin.package:
        name: nginx
        state: present

    - name: Install the site configuration
      ansible.builtin.template:
        src: templates/site.conf.j2
        dest: /etc/nginx/conf.d/site.conf
        mode: "0644"
      notify: Restart nginx

  handlers:
    - name: Restart nginx
      ansible.builtin.service:
        name: nginx
        state: restarted
`,
      'templates/site.conf.j2': `server {
    listen {{ http_port }};
    server_name {{ inventory_hostname }};
    root /usr/share/nginx/html;
}
`,
    },
    checks: [
      {name: 'Each server gets its own server_name', hint: 'Use {{ inventory_hostname }} in the template.', test: (t) => ['web1', 'web2'].every((h) => new RegExp(`server_name ${h};`).test(read(t.host(h), '/etc/nginx/conf.d/site.conf')))},
      {name: 'The port follows http_port', hint: 'Use {{ http_port }} in the template, not a number.', test: (t) => /listen 9999;/.test(read(t.run('ansible-playbook site.yml -e http_port=9999').host('web1'), '/etc/nginx/conf.d/site.conf'))},
      {name: 'nginx restarted once on the first run', hint: 'The template task must notify the handler.', test: (t) => t.host('web1').services.nginx.restarts === 1},
      {name: 'nothing restarts on the second run', hint: 'Restart from a handler, not from a normal task.', test: (t) => t.run2.events.every((e) => e.args?.state !== 'restarted')},
    ],
  },

  'write-inventory': {
    title: 'Describe a fleet',
    prompt: `Rewrite \`inventory.ini\` so that it describes these servers:

- Group \`web\`: \`web1\` to \`web4\`. Write them as one range.
- Group \`db\`: \`db1\` and \`db2\`. Only \`db1\` has the variable \`db_role=primary\`; \`db2\` has \`db_role=replica\`.
- Group \`production\` contains the groups \`web\` and \`db\`.
- Every host in \`production\` has the variable \`ntp_server=time.example.com\`.

Run the command to see your groups as a tree.`,
    edit: ['inventory.ini'],
    command: 'ansible-inventory --graph',
    mayFail: true,
    files: {'inventory.ini': `web1
web2
db1
`},
    hint: 'A range looks like web[1:4]. A group of groups is [production:children]. Variables for a group go under [production:vars].',
    solution: {'inventory.ini': `[web]
web[1:4]

[db]
db1 db_role=primary
db2 db_role=replica

[production:children]
web
db

[production:vars]
ntp_server=time.example.com
`},
    checks: [
      {name: 'web holds web1 to web4, written as a range', hint: 'Use one line: web[1:4]', test: (t) => ['web1', 'web2', 'web3', 'web4'].every((h) => new RegExp(`\\b${h}\\b`).test(t.run('ansible web --list-hosts').lines.map((l) => l.text).join('\n'))) && /web\[0?1:0?4\]/.test(t.files['inventory.ini'])},
      {name: 'db1 is the primary and db2 the replica', hint: 'Put db_role=… after the host name.', test: (t) => ['db1 primary', 'db2 replica'].every((x) => { const [h, r] = x.split(' '); return t.run(`ansible-inventory --host ${h}`).lines.some((l) => l.text.includes(`"db_role": "${r}"`)); })},
      {name: 'production contains exactly the six servers', hint: 'Use [production:children] with web and db below it.', test: (t) => /hosts \(6\)/.test(t.run('ansible production --list-hosts').lines[0].text)},
      {name: 'Every production host knows ntp_server', hint: 'Use a [production:vars] section.', test: (t) => ['web3', 'db2'].every((h) => t.run(`ansible-inventory --host ${h}`).lines.some((l) => l.text.includes('time.example.com')))},
    ],
  },

  'cross-distro': {
    title: 'One play, two Linux families',
    prompt: `\`web1\` runs Ubuntu and \`web2\` runs Rocky Linux. The Apache package and service are called \`apache2\` on Debian-family systems and \`httpd\` on Red Hat-family systems.

- Install and start Apache on both with one play.
- Write \`/etc/motd\` on each server with its distribution and address, for example: \`Ubuntu at 10.0.0.11\`

Use facts. Do not mention \`web1\` or \`web2\` in the play.`,
    files: {
      'site.yml': `---
- name: Install Apache everywhere
  hosts: web
  become: true
  tasks:
    - name: Install Apache
      ansible.builtin.package:
        name: apache2
        state: present
`,
      'inventory.ini': '[web]\nweb1\nweb2\n',
    },
    world: {hosts: {web1: {os: 'Ubuntu', ip: '10.0.0.11'}, web2: {os: 'Rocky', ip: '10.0.0.12'}}},
    hint: "Set a play variable from a fact: apache: \"{{ 'httpd' if ansible_facts['os_family'] == 'RedHat' else 'apache2' }}\". The address is ansible_facts['default_ipv4']['address'].",
    solution: {
      'site.yml': `---
- name: Install Apache everywhere
  hosts: web
  become: true
  vars:
    apache: "{{ 'httpd' if ansible_facts['os_family'] == 'RedHat' else 'apache2' }}"
  tasks:
    - name: Install Apache
      ansible.builtin.package:
        name: "{{ apache }}"
        state: present

    - name: Start Apache
      ansible.builtin.service:
        name: "{{ apache }}"
        state: started
        enabled: true

    - name: Describe the server at login
      ansible.builtin.copy:
        content: "{{ ansible_facts['distribution'] }} at {{ ansible_facts['default_ipv4']['address'] }}\\n"
        dest: /etc/motd
        mode: "0644"
`,
    },
    checks: [
      {name: 'Apache runs on Ubuntu', hint: 'Service apache2 must be started and enabled.', test: (t) => running(t.host('web1'), 'apache2')},
      {name: 'Apache runs on Rocky Linux', hint: 'Red Hat packages do not start the service for you.', test: (t) => running(t.host('web2'), 'httpd')},
      {name: '/etc/motd describes each server', hint: "Use ansible_facts['distribution'] and ansible_facts['default_ipv4']['address'].", test: (t) => read(t.host('web1'), '/etc/motd').trim() === 'Ubuntu at 10.0.0.11' && read(t.host('web2'), '/etc/motd').trim() === 'Rocky at 10.0.0.12'},
      {name: 'The play works from facts, not host names', hint: 'Swapping the two operating systems must still work.', test: (t) => { const r = t.run(undefined, 1, {hosts: {web1: {os: 'Rocky'}, web2: {os: 'Debian'}}}); return r.ok && running(r.host('web1'), 'httpd') && running(r.host('web2'), 'apache2'); }},
    ],
  },

  'register-result': {
    title: 'Use the result of a task',
    prompt: `Each server has a file \`/opt/app/VERSION\`. Read it and act on it.

- Read the file with \`cat\` and register the result.
- Write \`/etc/app-report\` containing \`version=<what the file says>\`.
- Only on servers whose version is not \`{{ wanted }}\`, create the empty file \`/tmp/needs-upgrade\`.`,
    files: {
      'site.yml': `---
- name: Report application versions
  hosts: app
  become: true
  vars:
    wanted: "2.0"
  tasks:
    - name: Read the installed version
      ansible.builtin.command: cat /opt/app/VERSION
`,
      'inventory.ini': '[app]\napp1\napp2\n',
    },
    world: {hosts: {app1: {files: {'/opt/app/VERSION': '2.0\n'}}, app2: {files: {'/opt/app/VERSION': '1.4\n'}}}},
    hint: 'register: app_version gives you app_version.stdout. Reading never changes anything, so say changed_when: false. For the marker, copy with content: "" is idempotent, while state: touch is not.',
    solution: {
      'site.yml': `---
- name: Report application versions
  hosts: app
  become: true
  vars:
    wanted: "2.0"
  tasks:
    - name: Read the installed version
      ansible.builtin.command: cat /opt/app/VERSION
      register: app_version
      changed_when: false

    - name: Write the report
      ansible.builtin.copy:
        content: "version={{ app_version.stdout }}\\n"
        dest: /etc/app-report
        mode: "0644"

    - name: Mark servers that need an upgrade
      ansible.builtin.copy:
        content: ""
        dest: /tmp/needs-upgrade
        mode: "0644"
      when: app_version.stdout != wanted
`,
    },
    checks: [
      {name: 'Each report shows the version found on that server', hint: 'Use the stdout of the registered result.', test: (t) => read(t.host('app1'), '/etc/app-report').trim() === 'version=2.0' && read(t.host('app2'), '/etc/app-report').trim() === 'version=1.4'},
      {name: 'Only the outdated server is marked', hint: 'Compare the registered version with wanted in a when.', test: (t) => !t.host('app1').fs['/tmp/needs-upgrade'] && Boolean(t.host('app2').fs['/tmp/needs-upgrade'])},
      {name: 'The mark follows the variable wanted', hint: 'Do not write 2.0 into the condition.', test: (t) => { const r = t.run('ansible-playbook site.yml -e wanted=1.4'); return Boolean(r.host('app1').fs['/tmp/needs-upgrade']) && !r.host('app2').fs['/tmp/needs-upgrade']; }},
    ],
  },
};
export {read, running, ran};
