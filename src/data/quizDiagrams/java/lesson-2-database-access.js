import {t, box, arrow} from '../kit.js';

export default {
  'jpa-spec': {
    hook: 'JPA is the recipe, Hibernate the cook.',
    draw: (p) => p.rows([['JPA', 'the specification', 'good'], ['Hibernate', 'one implementation', 'info']], {z: 23}),
  },
  'paging-sorting': {
    hook: 'Pages and sorting? The name says it.',
    draw: ({q}) => [box(40, 20, 260, 55, 'Repository', 'gray', {m: 1, z: 20}), box(40, 95, 260, 55, 'CrudRepository', 'info', {m: 1, z: 20}), q(40, 170, 260, 55, box(40, 170, 260, 55, 'PagingAndSorting…', 'good', {m: 1, z: 20})), arrow(170, 93, 170, 78), arrow(170, 168, 170, 153), t(330, 54, 'just a marker', {a: 'start', z: 19}), t(330, 129, 'save, find, delete', {a: 'start', z: 19}), t(330, 204, '+ pages and sorting', {a: 'start', b: 1, z: 19})],
  },
  'hikaricp': {
    hook: 'Hikari = light: the fast pool Boot takes by itself.',
    draw: ({q, chain}) => [chain([['your app', 'info', 0, {z: 21}], ['HikariCP\n(pool)', 'good', 1, {z: 21}], ['database', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'ddl-auto-none': {
    hook: 'One cook in the kitchen: your script, or Hibernate.',
    draw: (p) => p.rows([['schema.sql', 'makes the tables', 'info'], ['ddl-auto=create-drop', 'Hibernate makes them again', 'bad'], ['ddl-auto=none', 'only your script', 'good', 'b']], {z: 20}),
  },
  'derived-query': {
    hook: 'The method name is the query.',
    draw: (p) => p.rows([['find all', 'SELECT', 'info'], ['ByCategory', 'WHERE category = ?', 'info'], ['OrderByName', 'ORDER BY name', 'good']], {heads: ['findAllByCategoryOrderByName', 'Spring Data writes'], z: 20, rm: 1}),
  },
  'query-on-repository': {
    hook: 'Keep the question next to the one who asks.',
    draw: (p) => p.rows([['@NamedQuery', 'on the entity class', 'warn', ''], ['@Query', 'on the repository method', 'good']], {z: 22}),
  },
  'querydsl': {
    hook: 'Querydsl: write queries like a sentence, checked by the compiler.',
    draw: (p) => p.rows([['Criteria API', 'long and hard to read', 'warn'], ['Querydsl', 'course.name.eq("Java")', 'good']], {m: 0, z: 20}),
  },
};
