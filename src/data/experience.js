/**
 * Professional experience. Bullets are the résumé's verified facts rewritten as
 * ownership statements — no throughput, uptime, team-size or percentage claims
 * are added, because the source material does not establish them.
 */

export const experience = [
  {
    company: 'HR Vista Soft Solutions Private Limited',
    shortName: 'HR Vista',
    role: 'Backend Developer',
    location: 'Bhopal, Madhya Pradesh',
    period: 'May 2026 — Present',
    current: true,
    url: 'https://hrvista.co.in/',
    summary:
      'Production backend for a Human Resource Management System — the APIs, the ' +
      'authorization model, and the path they take to production.',
    points: [
      'Own production REST APIs across 5+ HRMS modules, built on Node.js, Express and PostgreSQL with Sequelize ORM.',
      'Architected and built 5 core modules from scratch: authentication, RBAC, employee management, attendance management and administrative operations.',
      'Containerised the backend services with Docker so environments stay identical from local to production.',
      'Manage production deployments across three layers — AWS, Nginx as reverse proxy, and automated CI/CD pipelines.',
    ],
    stack: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Sequelize',
      'JWT',
      'RBAC',
      'Docker',
      'Nginx',
      'AWS',
      'CI/CD',
    ],
    diagram: 'deploy',
  },
  {
    company: 'Compunic Pvt. Ltd.',
    shortName: 'Compunic',
    role: 'Node.js Backend Intern',
    location: 'Indore, Madhya Pradesh',
    period: 'Jun 2025 — Mar 2026',
    current: false,
    url: 'https://compunic.co.in',
    summary:
      'The read path: schema and index design across two database paradigms, and a ' +
      'Redis layer in front of the work that did not need to hit disk twice.',
    points: [
      'Optimised schemas across two database systems — MongoDB and PostgreSQL — using indexing, pagination and query optimisation.',
      'Implemented Redis caching across three use cases: session management, token blacklisting for logout, and high-frequency data access.',
      'Moved repeated reads and session state out of the database and into Redis, reducing database load.',
    ],
    stack: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Indexing',
      'Pagination',
      'Query optimisation',
      'Node.js',
    ],
    diagram: 'dataAccess',
  },
]

/** Nodes for the HR Vista deployment path diagram. */
export const deployPath = [
  { label: 'Code', meta: 'Node.js · Express' },
  { label: 'CI/CD pipeline', meta: 'automated' },
  { label: 'Docker', meta: 'image' },
  { label: 'Nginx', meta: 'reverse proxy' },
  { label: 'AWS', meta: 'production' },
]

/** Content for the Compunic data-access diagram. */
export const dataAccess = {
  cache: {
    label: 'Redis',
    uses: ['Session management', 'Token blacklisting', 'High-frequency reads'],
  },
  query: {
    label: 'Query path',
    uses: ['Indexing', 'Pagination', 'Query optimisation'],
  },
  stores: ['PostgreSQL', 'MongoDB'],
}
