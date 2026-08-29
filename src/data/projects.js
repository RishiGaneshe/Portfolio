/**
 * Engineering case studies. Each project's claims come from the résumé and
 * data/ notes; the prose frames those facts as problems and decisions.
 * `links` is only populated where a URL is verified in the source material —
 * no repository URLs are invented.
 */

export const projects = [
  {
    num: '01',
    name: 'Business-Agnostic E-Commerce Backend',
    shortName: 'E-Commerce Backend',
    focus: 'Transactional correctness & reliable events',
    diagram: 'outbox',
    links: [],
    problem:
      'Commerce backends fail in expensive ways. An order commits but the inventory ' +
      'it consumed does not. A payment webhook arrives twice and two parcels ship. ' +
      'A confirmation email never leaves because the process died immediately after ' +
      'the database commit. This is a modular, business-agnostic e-commerce REST API ' +
      'built so those outcomes are structurally difficult rather than merely unlikely.',
    challenge:
      'Keep the write path atomic while still emitting the events the rest of the ' +
      'system depends on — and make every externally triggered operation safe to repeat.',
    stack: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Sequelize',
      'Redis',
      'JWT',
      'RBAC',
      'Razorpay',
      'AWS S3',
      'AWS SES',
      'Docker',
    ],
    tabs: [
      {
        id: 'architecture',
        label: 'Architecture',
        items: [
          {
            term: 'API layer',
            detail:
              'REST API on Node.js and Express, with PostgreSQL and Sequelize ORM as the data layer.',
          },
          {
            term: 'Domain modules',
            detail:
              'Product catalog, inventory, cart and order management, each with its own transaction boundaries.',
          },
          {
            term: 'Cache',
            detail: 'Redis in front of read-heavy paths and repeated lookups.',
          },
          {
            term: 'External services',
            detail:
              'Razorpay for payments, AWS S3 for object and file storage, AWS SES for transactional email.',
          },
        ],
      },
      {
        id: 'decisions',
        label: 'Engineering decisions',
        items: [
          {
            term: 'Transaction boundaries',
            detail:
              'PostgreSQL transactions wrap every workflow where more than one table has to move together — an order and the inventory it consumes commit or fail as one unit.',
          },
          {
            term: 'Indexing',
            detail:
              'Indexes designed around the access patterns the API actually issues, in the catalog, cart and order paths.',
          },
          {
            term: 'Idempotency keys',
            detail:
              'Operations a client or payment provider may retry carry an idempotency key, so a repeated request resolves to the same result instead of a second order.',
          },
          {
            term: 'Outbox over in-request side effects',
            detail:
              'Instead of firing email and downstream work inside the request handler, the event is written in the same transaction as the state change and delivered separately.',
          },
        ],
      },
      {
        id: 'reliability',
        label: 'Reliability & security',
        items: [
          {
            term: 'Transactional Outbox Pattern',
            detail:
              'An event and the state change that caused it share one transaction, so the system cannot commit one without the other.',
          },
          {
            term: 'Idempotency',
            detail:
              'Duplicate submissions and provider retries are absorbed rather than executed twice.',
          },
          {
            term: 'JWT + RBAC',
            detail:
              'Authentication with role-based access control across the API surface, so authorization is a property of the route, not of the caller.',
          },
          {
            term: 'Webhook handling',
            detail:
              'Razorpay webhooks are treated as asynchronous payment state transitions to be verified, not as trusted client callbacks.',
          },
          {
            term: 'Audit logging',
            detail:
              'Important system activity is recorded, because when a number is wrong in production the history is what you debug from.',
          },
        ],
      },
      {
        id: 'infrastructure',
        label: 'Infrastructure',
        items: [
          {
            term: 'Containers',
            detail:
              'Dockerised services so local and deployed environments behave the same way.',
          },
          {
            term: 'AWS',
            detail: 'AWS for hosting, S3 for secure object storage, SES for transactional mail.',
          },
        ],
      },
    ],
  },
  {
    num: '02',
    name: 'MealEx — Real-Time Food Ordering Platform',
    shortName: 'MealEx',
    focus: 'Concurrency & real-time state',
    diagram: 'lock',
    links: [{ label: 'mealex.in', href: 'https://mealex.in', kind: 'live' }],
    problem:
      'Food ordering is a concurrency problem wearing a user interface. Several ' +
      'customers reach for the same item in the same second. An order is cancelled ' +
      'while the kitchen is accepting it. Every screen on the floor expects the ' +
      'current state without being asked twice. MealEx is the real-time ordering and ' +
      'token-management backend behind a live platform.',
    challenge:
      'Concurrent requests mutating shared order state, with clients that need the ' +
      'result pushed to them rather than polled for.',
    stack: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Sequelize',
      'Redis',
      'Socket.IO',
      'Razorpay',
      'AWS EC2',
      'AWS S3',
      'AWS SES',
      'Docker',
      'Nginx',
      'CI/CD',
    ],
    tabs: [
      {
        id: 'architecture',
        label: 'Architecture',
        items: [
          {
            term: 'API and data layer',
            detail:
              'Node.js and Express API over PostgreSQL with Sequelize ORM, and Redis alongside it for cached and short-lived state.',
          },
          {
            term: 'Real-time channel',
            detail:
              'Socket.IO carries bi-directional traffic — order creation, cancellation and live status updates — to every connected client.',
          },
          {
            term: 'Order and token management',
            detail:
              'Order lifecycle and token generation live in the backend, so the source of truth is the database rather than any single client.',
          },
          {
            term: 'Payments',
            detail: 'Razorpay handles checkout; no card data is processed in the system.',
          },
        ],
      },
      {
        id: 'decisions',
        label: 'Engineering decisions',
        items: [
          {
            term: 'Serialise at the row, not in the app',
            detail:
              'Concurrent order processing is resolved with PostgreSQL transactions and row-level locking, so the contention point sits where the state actually lives.',
          },
          {
            term: 'Constraints carry the rules',
            detail:
              'Database constraints encode what must never be true, so correctness does not depend on every code path remembering to check.',
          },
          {
            term: 'Indexing for the lifecycle',
            detail:
              'Indexes follow the queries the order lifecycle really runs, not a generic guess at access patterns.',
          },
          {
            term: 'Push, do not poll',
            detail:
              'State that changes in seconds is pushed over WebSockets instead of being polled, which keeps clients consistent without hammering the database.',
          },
        ],
      },
      {
        id: 'reliability',
        label: 'Reliability & security',
        items: [
          {
            term: 'Transactions + row-level locking',
            detail:
              'Two requests cannot both win the same row; one waits, and the outcome is deterministic instead of racy.',
          },
          {
            term: 'Constraint-backed integrity',
            detail:
              'The last line of defence against invalid state is the schema itself.',
          },
          {
            term: 'Transport security',
            detail: 'SSL/TLS terminated at Nginx across the public surface.',
          },
          {
            term: 'Delegated payments',
            detail:
              'Payment handling is delegated to Razorpay, which keeps sensitive instrument data out of the application entirely.',
          },
        ],
      },
      {
        id: 'infrastructure',
        label: 'Infrastructure',
        items: [
          {
            term: 'Deployment',
            detail:
              'Runs on AWS EC2 in Docker containers, with Nginx as reverse proxy and SSL termination.',
          },
          {
            term: 'Delivery',
            detail: 'CI/CD pipelines handle releases rather than manual deploys.',
          },
          {
            term: 'AWS services',
            detail: 'S3 for object storage and SES for transactional email.',
          },
        ],
      },
    ],
  },
  {
    num: '03',
    name: 'DocMind — RAG Document Intelligence',
    shortName: 'DocMind',
    focus: 'Retrieval-augmented generation',
    diagram: 'rag',
    links: [
      {
        label: 'rag.docmind.codewithrishi.fun',
        href: 'https://rag.docmind.codewithrishi.fun/',
        kind: 'live',
      },
    ],
    problem:
      'A document you cannot query is just storage. DocMind is a Retrieval-Augmented ' +
      'Generation backend that turns an uploaded PDF into something answerable — ' +
      'parsed, chunked, embedded, and retrievable by meaning rather than by keyword.',
    challenge:
      'Treat retrieval as a data pipeline: chunk text without severing the meaning ' +
      'that straddles a boundary, generate embeddings locally, and query a vector ' +
      'store by similarity instead of by string match.',
    stack: [
      'Node.js',
      'Express.js',
      'Ollama',
      'nomic-embed-text',
      'Pinecone',
      'Vector search',
      'PDF parsing',
    ],
    tabs: [
      {
        id: 'architecture',
        label: 'Architecture',
        items: [
          {
            term: 'Pipeline owner',
            detail:
              'A Node.js and Express service owns every stage: parse, chunk, embed, store, retrieve.',
          },
          {
            term: 'Embedding model',
            detail:
              'Ollama runs nomic-embed-text locally, so vectorisation happens inside the system rather than at a third-party endpoint.',
          },
          {
            term: 'Vector store',
            detail:
              'Pinecone holds the 768-dimensional vectors and serves the similarity queries.',
          },
        ],
      },
      {
        id: 'decisions',
        label: 'Engineering decisions',
        items: [
          {
            term: 'Overlapping chunking',
            detail:
              'Chunks overlap deliberately, so a sentence whose meaning spans a boundary is still retrievable from at least one of them.',
          },
          {
            term: '768-dimensional embeddings',
            detail:
              'nomic-embed-text produces the vectors; dimensionality is a property of the model, and the index is built to match it.',
          },
          {
            term: 'Cosine similarity search',
            detail:
              'Retrieval ranks by cosine similarity and passes the top matches forward as context.',
          },
          {
            term: 'Parsing is the quality lever',
            detail:
              'PDF extraction and normalisation happen before anything is embedded, because retrieval can only be as good as the text it indexed.',
          },
        ],
      },
      {
        id: 'retrieval',
        label: 'Retrieval quality',
        items: [
          {
            term: 'Semantic over lexical',
            detail:
              'Questions are matched by meaning, so a query does not have to reuse the document’s vocabulary to find the right passage.',
          },
          {
            term: 'Grounded answers',
            detail:
              'The model answers from retrieved context rather than from memory, which keeps responses anchored to the source document.',
          },
        ],
      },
    ],
  },
]

/**
 * Diagram content, kept beside the case studies it belongs to.
 * Each shape matches exactly one component in components/diagrams/.
 */

/** E-Commerce: one transaction writes state and event; a worker delivers it. */
export const outboxDiagram = {
  edge: { label: 'POST /orders', meta: 'idempotency key' },
  txn: {
    label: 'One PostgreSQL transaction',
    rows: [
      { label: 'orders', meta: 'insert' },
      { label: 'inventory', meta: 'decrement' },
      { label: 'outbox', meta: 'event row' },
    ],
  },
  drain: { label: 'Outbox worker', meta: 'reads committed events' },
  effects: [
    { label: 'AWS SES', meta: 'transactional mail' },
    { label: 'Razorpay', meta: 'payment state' },
    { label: 'AWS S3', meta: 'files' },
  ],
  note:
    'The event cannot exist without the state change, and the state change cannot ' +
    'commit without the event. Delivery is allowed to be slow; it is not allowed to be lost.',
}

/** MealEx: concurrent writers serialised by a row lock, then broadcast. */
export const lockDiagram = {
  requests: [
    { label: 'Request A', meta: 'same item' },
    { label: 'Request B', meta: 'same item' },
    { label: 'Request C', meta: 'same item' },
  ],
  gate: { label: 'Row-level lock', meta: 'inside a transaction' },
  serial: [
    { label: 'A commits', meta: 'holds the row' },
    { label: 'B commits', meta: 'sees A' },
    { label: 'C commits', meta: 'sees A + B' },
  ],
  result: { label: 'One consistent order state', meta: 'constraints hold' },
  broadcast: { label: 'Socket.IO', meta: 'pushed to every client' },
  note:
    'Three requests, one winner per row, zero oversold items — decided by the ' +
    'database rather than by request arrival order.',
}

/** DocMind: ingestion and retrieval as a single linear pipeline. */
export const ragPipeline = [
  { label: 'PDF upload', meta: 'source document' },
  { label: 'Text extraction', meta: 'parse + normalise' },
  { label: 'Overlapping chunks', meta: 'context preserved' },
  { label: 'nomic-embed-text', meta: 'via Ollama' },
  { label: 'Pinecone', meta: '768-d vectors' },
  { label: 'Cosine top-k', meta: 'semantic match' },
  { label: 'Grounded answer', meta: 'retrieved context' },
]
