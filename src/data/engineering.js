/**
 * The engineering section: how the stack is reasoned about, not just what is in it.
 * Layers, reliability patterns and security posture all trace to the knowledge
 * base — every item names something actually built in one of the projects or roles.
 */

/** Vertical slice of a request, used by the RequestPath diagram. */
export const requestPath = [
  { label: 'Client', meta: 'HTTPS' },
  { label: 'Nginx', meta: 'TLS · reverse proxy' },
  { label: 'Express', meta: 'JWT · RBAC · validation' },
  { label: 'Service layer', meta: 'transaction boundary' },
  { label: 'PostgreSQL', meta: 'locks · constraints' },
]

/** Branches hanging off the request path. */
export const requestBranches = [
  { at: 3, label: 'Redis', meta: 'sessions · blacklist · hot reads' },
  { at: 4, label: 'Outbox', meta: 'events, delivered after commit' },
]

/**
 * The seven layers, as an accessible expand/collapse explorer.
 * `summary` is always visible; `points` appear when the layer is opened.
 */
export const layers = [
  {
    id: 'api',
    num: '01',
    name: 'API layer',
    summary: 'The public surface: REST endpoints, and the guarantees they make before any logic runs.',
    points: [
      'REST APIs on Express, organised by domain module rather than by file type.',
      'Request validation at the boundary, so invalid data never reaches the service layer.',
      'JWT authentication and RBAC checks attached to routes, not scattered through handlers.',
      'Consistent error and status semantics, because a client integrates against behaviour, not intentions.',
    ],
  },
  {
    id: 'application',
    num: '02',
    name: 'Application layer',
    summary: 'Where the business rules live and where a transaction begins and ends.',
    points: [
      'Service modules own workflows; controllers stay thin.',
      'Transaction boundaries are chosen explicitly — the unit of work is a decision, not an accident.',
      'Side effects are deferred to an outbox instead of being fired mid-request.',
      'Idempotency handled as an application concern for anything a client or provider can retry.',
    ],
  },
  {
    id: 'data',
    num: '03',
    name: 'Data layer',
    summary: 'PostgreSQL and MongoDB — schema, indexes, constraints, locks and query shape.',
    points: [
      'Schema design across both relational and document paradigms, chosen per access pattern.',
      'Indexes derived from real queries; pagination on every list that can grow.',
      'Constraints encode invariants so invalid state cannot be written, even by a bug.',
      'Row-level locking where concurrent writers contend for the same row.',
      'Query optimisation as an ongoing activity, not a one-off cleanup.',
    ],
  },
  {
    id: 'caching',
    num: '04',
    name: 'Caching layer',
    summary: 'Redis, applied to the three things that genuinely do not belong in a table read.',
    points: [
      'Session management, so authenticated state is not re-fetched from disk on every request.',
      'Token blacklisting, which gives logout real teeth against a stateless JWT.',
      'High-frequency reads pulled out of PostgreSQL to reduce database load.',
    ],
  },
  {
    id: 'events',
    num: '05',
    name: 'Event reliability',
    summary: 'The gap between "the database committed" and "the rest of the world found out".',
    points: [
      'Transactional Outbox Pattern: the event is part of the same commit as the state change.',
      'A separate worker delivers events, so slow third parties cannot block or fail a write.',
      'Webhooks treated as untrusted, verifiable, repeatable state transitions.',
      'Audit logging for important activity, because production questions are historical questions.',
    ],
  },
  {
    id: 'realtime',
    num: '06',
    name: 'Real-time layer',
    summary: 'Socket.IO for state that changes faster than a user would think to refresh.',
    points: [
      'Bi-directional events for order creation, cancellation and live status.',
      'Server pushes state instead of clients polling for it.',
      'The database stays the source of truth; the socket is a delivery mechanism, not a store.',
    ],
  },
  {
    id: 'infrastructure',
    num: '07',
    name: 'Infrastructure',
    summary: 'Docker, Nginx, AWS and CI/CD — the part that decides whether any of the above is real.',
    points: [
      'Dockerised services so local, staging and production behave identically.',
      'Nginx as reverse proxy with SSL/TLS termination.',
      'AWS for hosting, S3 for object storage, SES for transactional email.',
      'CI/CD pipelines for repeatable deployments instead of manual releases.',
    ],
  },
]

/**
 * Failure modes and the pattern used against each. Phrased as
 * "what goes wrong" → "what stops it", because that is the useful direction.
 */
export const reliability = [
  {
    failure: 'A write half-succeeds',
    pattern: 'Transactions',
    detail:
      'Multi-table workflows commit as one unit. An order and the inventory it consumes cannot disagree.',
  },
  {
    failure: 'Two requests hit the same row',
    pattern: 'Row-level locking',
    detail:
      'The database serialises contention where the state lives, so the winner is deterministic rather than whichever request arrived first.',
  },
  {
    failure: 'A request is retried',
    pattern: 'Idempotency keys',
    detail:
      'A repeated submission resolves to the original result instead of creating a second order.',
  },
  {
    failure: 'The process dies after commit',
    pattern: 'Transactional outbox',
    detail:
      'The event was written inside the same transaction, so a worker still delivers it after restart.',
  },
  {
    failure: 'A provider sends the same webhook twice',
    pattern: 'Verification + idempotent handlers',
    detail:
      'Webhooks are verified and applied as state transitions that are safe to receive more than once.',
  },
  {
    failure: 'A bug writes impossible data',
    pattern: 'Constraints',
    detail:
      'Invariants live in the schema, so the last line of defence does not depend on application code being correct.',
  },
]

/**
 * Security as concentric layers a request has to pass through, outermost first.
 * Rendered by DefenseLayers — nothing here is aspirational; each layer names a
 * mechanism used in the work above.
 */
export const defenseLayers = [
  {
    id: 'transport',
    name: 'Transport',
    mechanism: 'SSL/TLS at Nginx',
    detail: 'Public traffic terminates on TLS before it reaches an application process.',
  },
  {
    id: 'identity',
    name: 'Authentication',
    mechanism: 'JWT',
    detail: 'Every protected route establishes who is calling before anything else happens.',
  },
  {
    id: 'authorization',
    name: 'Authorization',
    mechanism: 'RBAC',
    detail:
      'Roles decide what a caller may do. Permission is a property of the route, checked centrally.',
  },
  {
    id: 'session',
    name: 'Session invalidation',
    mechanism: 'Redis token blacklist',
    detail:
      'Logout actually revokes access, which a stateless token cannot do on its own.',
  },
  {
    id: 'input',
    name: 'Input & integrity',
    mechanism: 'Validation + DB constraints',
    detail:
      'Requests are validated at the edge and invariants are enforced in the schema — two independent checks, not one.',
  },
  {
    id: 'audit',
    name: 'Auditability',
    mechanism: 'Audit logging',
    detail:
      'Important activity is recorded so an incident can be reconstructed instead of guessed at.',
  },
]


