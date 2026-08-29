/**
 * Identity, contact and narrative copy.
 * Every value here traces to data/portfolio_data.md, the knowledge base, or
 * the résumé PDF. Nothing is inferred or embellished.
 */

export const profile = {
  name: 'Abhishek Ganeshe',
  firstName: 'Abhishek',
  lastName: 'Ganeshe',
  role: 'Backend Engineer',
  positioning: 'Node.js · PostgreSQL · Redis · AWS',
  location: 'Indore, India',
  currentRole: 'Backend Developer',
  currentCompany: 'HR Vista Soft Solutions',

  email: 'abhishekganeshe33@gmail.com',
  phone: '+91 9302082006',
  phoneHref: 'tel:+919302082006',
  linkedin: 'https://www.linkedin.com/in/abhishek-ganeshe/',
  github: 'https://github.com/RishiGaneshe',
  githubHandle: 'RishiGaneshe',
  resume: '/abhishek-ganeshe-resume.pdf',

  statement: 'I build backend systems that stay correct when things go wrong.',
  lead:
    'Backend engineer working in Node.js, PostgreSQL, Redis and AWS — REST APIs, ' +
    'real-time systems, transactional workflows, and the infrastructure that runs them.',

  metaDescription:
    'Abhishek Ganeshe is a backend engineer in Indore, India, building secure and ' +
    'scalable REST APIs with Node.js, Express, PostgreSQL, Redis and AWS — with a focus ' +
    'on transactional correctness, concurrency, reliability and application security.',
}

/** About-section narrative. Three paragraphs, no filler. */
export const about = [
  'I’m a backend engineer in Indore, India. At HR Vista Soft Solutions I build and ' +
    'maintain the production REST APIs behind an HRMS — including five core modules I ' +
    'architected from scratch, covering authentication, role-based access control, ' +
    'employee management, attendance and administrative operations.',
  'Most of what I find interesting sits below the endpoint. Where does this transaction ' +
    'begin and end? What happens when two requests reach the same row at the same moment? ' +
    'Which index does this query actually use? Does a retried request create a second ' +
    'order? What does the system do when a payment provider delivers the same webhook ' +
    'twice? Those questions are why I reach for transactions, row-level locking, ' +
    'constraints, idempotency keys and an outbox table before I reach for anything clever.',
  'Earlier, at Compunic, I worked on the data-access side of that problem: schema and ' +
    'index design across PostgreSQL and MongoDB, pagination, query optimisation, and Redis ' +
    'for sessions, token blacklisting and high-frequency reads. I’m now going further into ' +
    'system design and application security. I use AI coding agents the way I’d use any ' +
    'other tool — as an accelerator, while architecture, correctness and security stay ' +
    'mine to own.',
]

/** Facts strip beside the profile portrait. */
export const profileFacts = [
  { label: 'Currently', value: 'Backend Developer, HR Vista Soft Solutions' },
  { label: 'Based in', value: 'Indore, Madhya Pradesh, India' },
  { label: 'Education', value: 'B.Tech — IPS Academy, Indore (2021–2025)' },
  { label: 'Focus', value: 'APIs · Databases · Reliability · Security' },
]

/** Operating principles — the engineering philosophy, stated plainly. */
export const principles = [
  {
    title: 'Correctness first',
    body:
      'A fast system that writes the wrong state is a broken system. Get the data right, ' +
      'then make it quick.',
  },
  {
    title: 'Security is architecture',
    body:
      'Authentication, authorization and token invalidation are design decisions, not ' +
      'middleware bolted on at the end.',
  },
  {
    title: 'Failure is the normal case',
    body:
      'Retries, duplicate requests, partial writes and third-party outages are expected ' +
      'traffic. They get designed for, not patched later.',
  },
  {
    title: 'The database is part of the application',
    body:
      'Transactions, constraints, indexes and locks carry business rules. Correctness ' +
      'lives there too, not only in the service layer.',
  },
  {
    title: 'Simple beats clever',
    body:
      'An architecture the next engineer can reason about outlives one that only looks ' +
      'impressive on a whiteboard.',
  },
  {
    title: 'Production is the real test',
    body:
      'Working locally is the starting line. What counts is what survives deployment, ' +
      'concurrency, real traffic and maintenance.',
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology',
    institution: 'Institute of Engineering and Science, IPS Academy',
    location: 'Indore, Madhya Pradesh',
    period: '08/2021 – 05/2025',
    result: 'CGPA 7.6 / 10',
  },
  {
    degree: 'Class 12 (CBSE)',
    institution: 'Jawahar Navodaya Vidyalaya, Prabhat Pattan',
    location: 'Betul, Madhya Pradesh',
    period: '04/2019 – 05/2020',
    result: '87.2%',
  },
]

/** Anchors used by the nav, the trace spine and the active-section observer. */
export const sections = [
  { id: 'profile', num: '01', label: 'Profile' },
  { id: 'work', num: '02', label: 'Work' },
  { id: 'case-studies', num: '03', label: 'Case studies' },
  { id: 'engineering', num: '04', label: 'Engineering' },
  { id: 'capabilities', num: '05', label: 'Capabilities' },
  { id: 'contact', num: '06', label: 'Contact' },
]
