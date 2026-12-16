/**
 * Rental-company schema for java/junior-lessons Ch. 14 (Databases). Our own data.
 *
 *   tenants(tenant_id, name)
 *   buildings(building_id, name, city)
 *   units(unit_id, building_id → buildings, rent)
 *   leases(tenant_id → tenants, unit_id → units)        -- many-to-many join table
 *   repairs(repair_id, unit_id → units, issue, status)    -- status: 'open' | 'closed'
 */

export const RENTAL_TABLES = [
  {
    name: 'tenants',
    columns: ['tenant_id', 'name'],
    rows: [
      [1, 'Ana'],
      [2, 'Ben'],
      [3, 'Chen'],
      [4, 'Dara'],
      [5, 'Eli'],
      [6, 'Fay'],
    ],
  },
  {
    name: 'buildings',
    columns: ['building_id', 'name', 'city'],
    rows: [
      [1, 'Elm Tower', 'Austin'],
      [2, 'Oak Court', 'Austin'],
      [3, 'Pine Lofts', 'Denver'],
    ],
  },
  {
    name: 'units',
    columns: ['unit_id', 'building_id', 'rent'],
    rows: [
      [101, 1, 1200],
      [102, 1, 1350],
      [103, 1, 990],
      [201, 2, 1100],
      [202, 2, 1500],
      [203, 2, 1050],
      [301, 3, 1700],
      [302, 3, 1250],
    ],
  },
  {
    name: 'leases',
    columns: ['tenant_id', 'unit_id'],
    rows: [
      [1, 101],
      [1, 202],
      [2, 102],
      [3, 103],
      [3, 301],
      [3, 302],
      [4, 201],
      [5, 201],
    ],
  },
  {
    name: 'repairs',
    columns: ['repair_id', 'unit_id', 'issue', 'status'],
    rows: [
      [1, 101, 'leaky tap', 'closed'],
      [2, 102, 'broken heater', 'open'],
      [3, 102, 'door lock', 'open'],
      [4, 201, 'window', 'closed'],
      [5, 301, 'mold', 'open'],
      [6, 302, 'noise', 'open'],
      [7, 103, 'light', 'closed'],
    ],
  },
];

const SCHEMA = `
CREATE TABLE tenants (tenant_id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE buildings (building_id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL);
CREATE TABLE units (unit_id INTEGER PRIMARY KEY, building_id INTEGER NOT NULL REFERENCES buildings(building_id), rent INTEGER NOT NULL);
CREATE TABLE leases (tenant_id INTEGER NOT NULL REFERENCES tenants(tenant_id), unit_id INTEGER NOT NULL REFERENCES units(unit_id), PRIMARY KEY (tenant_id, unit_id));
CREATE TABLE repairs (repair_id INTEGER PRIMARY KEY, unit_id INTEGER NOT NULL REFERENCES units(unit_id), issue TEXT NOT NULL, status TEXT NOT NULL);
`;

const lit = (v) => (typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);

export const RENTAL_SEED = [
  SCHEMA,
  ...RENTAL_TABLES.map(
    (t) => `INSERT INTO ${t.name} (${t.columns.join(', ')}) VALUES\n${t.rows.map((r) => `  (${r.map(lit).join(', ')})`).join(',\n')};`,
  ),
].join('\n');
