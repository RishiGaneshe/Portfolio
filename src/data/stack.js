/**
 * Capabilities, grouped by what they are for rather than dumped as a wall of logos.
 * Every cluster carries a `where` line naming the work it comes from, so a reader
 * can check the claim instead of taking it on faith. No proficiency percentages —
 * they measure nothing.
 */

export const clusters = [
  {
    id: 'runtime',
    name: 'Runtime & APIs',
    items: ['Node.js', 'Express.js', 'REST API design', 'JavaScript'],
    where: 'Production HRMS APIs at HR Vista; every project listed above.',
  },
  {
    id: 'databases',
    name: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Sequelize ORM', 'Schema design'],
    where: 'Relational work at HR Vista and in all four case studies; both paradigms at Compunic.',
  },
  {
    id: 'dataaccess',
    name: 'Query & data access',
    items: ['Indexing', 'Pagination', 'Query optimisation', 'Transactions'],
    where: 'Schema and index optimisation across MongoDB and PostgreSQL at Compunic.',
  },
  {
    id: 'caching',
    name: 'Caching',
    items: ['Redis', 'Session management', 'Token blacklisting', 'Hot-path reads'],
    where: 'Three Redis use cases at Compunic; read caching in the e-commerce backend.',
  },
  {
    id: 'correctness',
    name: 'Correctness & concurrency',
    items: [
      'Row-level locking',
      'Idempotency keys',
      'Transactional outbox',
      'DB constraints',
      'Audit logging',
    ],
    where: 'Concurrent order processing in MealEx; outbox and idempotency in the e-commerce backend.',
  },
  {
    id: 'security',
    name: 'Application security',
    items: ['JWT', 'RBAC', 'Input validation', 'SSL/TLS', 'Webhook verification'],
    where: 'Authentication and RBAC modules built from scratch at HR Vista; RBAC across project APIs.',
  },
  {
    id: 'realtime',
    name: 'Real-time',
    items: ['Socket.IO', 'WebSockets', 'Event-driven updates'],
    where: 'Live order and status updates in MealEx.',
  },
  {
    id: 'infra',
    name: 'Infrastructure & delivery',
    items: ['Docker', 'Nginx', 'AWS EC2', 'AWS S3', 'AWS SES', 'CI/CD'],
    where: 'Production deployments at HR Vista; MealEx runs on this stack.',
  },
  {
    id: 'ai',
    name: 'AI & retrieval',
    items: ['RAG pipelines', 'Ollama', 'nomic-embed-text', 'Pinecone', 'Vector search'],
    where: 'DocMind — parsing, chunking, embedding and cosine-similarity retrieval.',
  },
]

/** Integrations kept separate: third parties, not skills. */
export const integrations = ['Razorpay', 'AWS SES', 'AWS S3', 'Pinecone', 'Ollama']

/** What is being deliberately deepened right now. Stated as direction, not expertise. */
export const focusNow = {
  label: 'Currently going deeper into',
  items: ['System design', 'Application security'],
}
