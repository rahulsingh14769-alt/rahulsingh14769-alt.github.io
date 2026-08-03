export const personalInfo = {
  name: 'Rahul Singh',
  logoName: 'RahulSingh',
  title: 'Senior Java Fullstack Developer',
  headline: 'I design resilient microservices that modernize legacy systems.',
  tagline:
    'Senior Software Engineer with 5+ years building scalable Java fullstack platforms across banking, telecom, and insurance.',
  location: 'Hyderabad, Telangana, India',
  email: 'rahulsingh14769@gmail.com',
  phone: '+91-8084165567',
  linkedInUrl: 'https://www.linkedin.com/in/rahulsinghmorningstar/',
  linkedInLabel: 'LinkedIn',
  githubUrl: 'https://github.com/rahulsingh14769-alt',
  resumePath: '/resume.pdf',
  available: true,
  availabilityLabel: 'Available for new opportunities',
};

export const heroRotations = [
  'Full-Stack Developer',
  'Java & Spring Boot Specialist',
  'Microservices Architect',
  'Legacy Modernization Lead',
];

export const floatingBadges = [
  { id: 'spring', label: 'Spring Boot', x: '8%', y: '22%' },
  { id: 'java', label: 'Java 17', x: '78%', y: '18%' },
  { id: 'react', label: 'React', x: '14%', y: '68%' },
  { id: 'docker', label: 'Docker', x: '82%', y: '62%' },
  { id: 'postgres', label: 'PostgreSQL', x: '48%', y: '78%' },
  { id: 'kafka', label: 'Kafka', x: '70%', y: '40%' },
];

export const navItems = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'terminal', label: 'Terminal', href: '#terminal' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const metrics = [
  { id: 'years', value: 5, suffix: '+', label: 'Years Experience' },
  { id: 'projects', value: 6, suffix: '', label: 'Enterprise Projects' },
  { id: 'services', value: 20, suffix: '+', label: 'Microservices Architected' },
];

export type SkillFilter = 'All' | 'Backend' | 'Frontend' | 'DevOps';

export interface BentoSkill {
  id: string;
  name: string;
  category: Exclude<SkillFilter, 'All'>;
  level: number;
  highlight: string;
  span?: 'sm' | 'md' | 'lg';
}

export const bentoSkills: BentoSkill[] = [
  {
    id: 'java',
    name: 'Java 17',
    category: 'Backend',
    level: 95,
    highlight: '5+ years shipping production JVM services',
    span: 'lg',
  },
  {
    id: 'spring',
    name: 'Spring Boot',
    category: 'Backend',
    level: 94,
    highlight: 'Cloud, WebFlux, Data JPA, Security',
    span: 'md',
  },
  {
    id: 'microservices',
    name: 'Microservices',
    category: 'Backend',
    level: 92,
    highlight: 'Saga, DDD, Hexagonal, API Gateway',
    span: 'md',
  },
  {
    id: 'rest',
    name: 'REST / OpenAPI',
    category: 'Backend',
    level: 90,
    highlight: 'Contract-first APIs & secure integrations',
  },
  {
    id: 'kafka',
    name: 'Apache Kafka',
    category: 'Backend',
    level: 88,
    highlight: 'Event streaming & async workflows',
  },
  {
    id: 'react',
    name: 'React + TypeScript',
    category: 'Frontend',
    level: 86,
    highlight: 'SPAs, dashboards, SSE live views',
    span: 'lg',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 84,
    highlight: 'Rapid, consistent UI systems',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'Frontend',
    level: 82,
    highlight: 'Modern frontend tooling',
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    category: 'DevOps',
    level: 90,
    highlight: 'Query tuning, CDC, outbox patterns',
    span: 'md',
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'DevOps',
    level: 85,
    highlight: 'Caching, idempotency, rate limits',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'DevOps',
    level: 88,
    highlight: 'Containerized local & CI demos',
    span: 'md',
  },
  {
    id: 'cicd',
    name: 'CI/CD',
    category: 'DevOps',
    level: 86,
    highlight: 'Jenkins, Maven, Git pipelines',
  },
  {
    id: 'k8s',
    name: 'Kubernetes',
    category: 'DevOps',
    level: 78,
    highlight: 'Deployable, resilient service ops',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'DevOps',
    level: 84,
    highlight: 'Enterprise relational workloads',
  },
];

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  details?: string;
}

export const education: Education[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Aryabhatta Knowledge University',
    location: 'Patna',
    duration: '08/2017 – 09/2020',
    details: 'Graduated with a CGPA of 7.29.',
  },
];

export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  duration: string;
  location?: string;
  summary: string;
  achievements: string[];
  tech: string[];
}

export const workExperiences: WorkExperience[] = [
  {
    id: 'accenture',
    title: 'Senior Software Engineer',
    company: 'Accenture',
    duration: '03/2026 – Present',
    location: 'Hyderabad',
    summary:
      'Modernizing banking platforms into resilient Spring Boot microservices with Saga orchestration and Kafka-driven event flows.',
    achievements: [
      'Decoupled legacy monoliths into independent Spring Boot microservices, improving resilience and deployment velocity.',
      'Applied the Saga pattern for distributed transactions with reliable rollback across decentralized databases.',
      'Integrated Apache Kafka for real-time messaging between modernized banking modules.',
      'Built secure RESTful APIs with optimized payloads, pagination, and strict access controls.',
    ],
    tech: ['Java', 'Spring Boot', 'Kafka', 'Saga', 'REST', 'Microservices'],
  },
  {
    id: 'infosys',
    title: 'Senior Associate Consultant',
    company: 'Infosys Limited',
    duration: '05/2024 – 02/2026',
    location: 'Hyderabad',
    summary:
      'Led network orchestration and payroll microservices delivery, including Business Network Controller modernization for Verizon services.',
    achievements: [
      'Designed network orchestration microservices with Spring Cloud and Kafka for NETCONF/RESTCONF and YANG modeling.',
      'Cut payroll query response time by 35% using Hibernate second-level caching and QueryDSL.',
      'Led BNC modernization from OpenDaylight monoliths toward Spring Boot microservices.',
      'Integrated React components with RESTful backends through containerized delivery.',
    ],
    tech: ['Spring Boot', 'Spring Cloud', 'Kafka', 'YANG', 'NETCONF', 'React'],
  },
  {
    id: 'tcs',
    title: 'System Engineer',
    company: 'Tata Consultancy Services Limited',
    duration: '10/2020 – 05/2024',
    summary:
      'Built domain-centric insurance microservices and IoT integrations with DDD, Hexagonal Architecture, and React operational dashboards.',
    achievements: [
      'Reduced coupling and improved testability by ~30% with DDD and Hexagonal Architecture.',
      'Designed contract-first REST APIs integrating telematics and sensor data into insurance workflows.',
      'Delivered React dashboards for claims and underwriting telemetry visualization.',
      'Improved release speed ~20% via Git, Jenkins, and Maven CI/CD with 90%+ test coverage.',
    ],
    tech: ['Spring Boot', 'Hibernate', 'PostgreSQL', 'DDD', 'React', 'Jenkins'],
  },
];

export type ProjectType = 'Work' | 'Personal';
export type ProjectFilter = 'All' | ProjectType;

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  type: ProjectType;
  company?: string;
  duration?: string;
  highlights: string[];
  architecture: string[];
  techStack: string[];
  link?: string;
  demo?: string;
  featured?: boolean;
  accent: string;
}

export const projects: Project[] = [
  {
    id: 'the-patient-file',
    title: 'The Patient File',
    subtitle: 'Clinic Management System',
    description:
      'Enterprise-grade healthcare platform built as 11 Spring Boot microservices with a React SPA — covering admin, clinical, billing, inventory, and reporting workflows.',
    type: 'Personal',
    highlights: [
      'Eleven bounded services behind an API Gateway.',
      'JWT-based RBAC across clinical personas.',
      'Event-driven Kafka with PostgreSQL + Redis.',
      'React + TypeScript clinical dashboard.',
    ],
    architecture: [
      'API Gateway → domain microservices (Admin, Patient, Doctor, Appointment, Billing, Inventory…).',
      'Database-per-service with Redis caching for hot paths.',
      'Kafka topics for notifications and cross-service workflows.',
      'SPA shell with role-aware navigation and JWT session handling.',
    ],
    techStack: ['Java 17', 'Spring Boot', 'Kafka', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    link: 'https://github.com/rahulsingh14769-alt/thepatientfile',
    featured: true,
    accent: 'from-cyan-400/30 to-blue-600/10',
  },
  {
    id: 'enterprise-api-proxy',
    title: 'Enterprise API Proxy',
    subtitle: 'Protocol-translating gateway',
    description:
      'Spring Cloud Gateway that validates, rate-limits, circuit-breaks, and translates REST/JSON into SOAP, EDI X12, and fixed-width mainframe formats.',
    type: 'Personal',
    highlights: [
      'Per-tenant Resilience4j breakers & rate limits.',
      'JSON Schema validation before downstream calls.',
      'Live translation to SOAP / EDI / fixed-width.',
      'React control plane for tenants and metrics.',
    ],
    architecture: [
      'Ingress → schema validation → tenant policy → Resilience4j.',
      'Protocol translators: SOAP XML, EDI X12, 80-col fixed-width.',
      'Redis-backed distributed limiter / circuit state.',
      'Control-plane UI for routes, schemas, and health.',
    ],
    techStack: ['Java 17', 'Spring Cloud', 'Resilience4j', 'Redis', 'React'],
    link: 'https://github.com/rahulsingh14769-alt/enterprise-api-proxy',
    featured: true,
    accent: 'from-violet-400/30 to-fuchsia-600/10',
  },
  {
    id: 'iot-telematics',
    title: 'IoT Telematics Gateway',
    subtitle: 'Multi-protocol ingestion & rules',
    description:
      'Reactive ingestion for fleet and insurance telematics — REST, WebSocket, and MQTT with SpEL rules and an SSE dashboard.',
    type: 'Personal',
    highlights: [
      'Unified REST + WebSocket + MQTT ingest.',
      'Per-vendor SpEL normalization.',
      'Hot-reloadable rules with webhook fan-out.',
      'React admin UI over Server-Sent Events.',
    ],
    architecture: [
      'Protocol adapters normalize into TelematicsEvent.',
      'Bounded sinks apply backpressure under burst load.',
      'Rule engine evaluates SpEL expressions every ~5s reload.',
      'SSE stream powers live ops dashboard.',
    ],
    techStack: ['Spring WebFlux', 'MQTT', 'SpEL', 'PostgreSQL', 'React', 'SSE'],
    link: 'https://github.com/rahulsingh14769-alt/iot-telematics',
    featured: true,
    accent: 'from-emerald-400/30 to-teal-600/10',
  },
  {
    id: 'zero-downtime-sync',
    title: 'Zero-Downtime Sync Engine',
    subtitle: 'Enterprise migration with rollback',
    description:
      'CDC-driven replication using transactional outbox, Redis idempotency, reconciliation, and reverse-replication rollback.',
    type: 'Personal',
    highlights: [
      'PL/pgSQL triggers → transactional outbox.',
      'Redis SET NX idempotency on apply.',
      'Reconciliation detects source/target drift.',
      'Dashboard-driven rollback orchestrator.',
    ],
    architecture: [
      'Source DB triggers append outbox in same TX.',
      'Poller → Kafka-ready bus → applier on target.',
      'Reconciliation worker raises anomalies on drift.',
      'Rollback state machine reverses migration safely.',
    ],
    techStack: ['Spring Boot', 'PostgreSQL', 'CDC', 'Redis', 'React'],
    link: 'https://github.com/rahulsingh14769-alt/zero-downtime-sync',
    accent: 'from-amber-400/30 to-orange-600/10',
  },
  {
    id: 'bnc-modernization',
    title: 'Business Network Controller',
    subtitle: 'Verizon network services modernization',
    description:
      'Led modernization of BNC — migrating an OpenDaylight monolith toward Spring Boot microservices for Verizon network services.',
    type: 'Work',
    company: 'Infosys Limited',
    duration: '05/2024',
    highlights: [
      'YANG schemas for network configuration.',
      'Maven codegen from YANG models.',
      'Northbound / southbound API separation.',
      'NetConf / RestConf device control.',
    ],
    architecture: [
      'Legacy ODL monolith split toward Spring Boot services.',
      'YANG → generated service/driver/POJO layers.',
      'Northbound client APIs decoupled from southbound protocols.',
      'Kafka used for real-time configuration events.',
    ],
    techStack: ['Spring Boot', 'Spring Cloud', 'Kafka', 'YANG', 'NETCONF'],
    accent: 'from-sky-400/30 to-indigo-600/10',
  },
  {
    id: 'legacy-modernization',
    title: 'Insurance Legacy Modernization',
    subtitle: 'IoT-enabled microservices ecosystem',
    description:
      'Microservices ecosystem integrating IoT devices with policy, claims, and risk domains using DDD and event-driven messaging.',
    type: 'Work',
    company: 'Tata Consultancy Services',
    duration: '10/2020 – 05/2024',
    highlights: [
      'Tactical DDD across bounded contexts.',
      'Contract-first IoT REST integrations.',
      'Event-driven Policy / Claims / Risk flows.',
      'React dashboards for adjusters.',
    ],
    architecture: [
      'Bounded contexts: Policy, Claims, IoT Ingestion, Risk.',
      'Message brokers for loose coupling.',
      'Hexagonal ports/adapters around domain cores.',
      'Internal React ops dashboards for telemetry.',
    ],
    techStack: ['Spring Boot', 'Hibernate', 'PostgreSQL', 'DDD', 'React'],
    accent: 'from-rose-400/30 to-pink-600/10',
  },
];
