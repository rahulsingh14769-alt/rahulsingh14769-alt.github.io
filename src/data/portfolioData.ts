// Personal Information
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
};

export const navItems = [
  { id: 'home', label: 'home', href: '#home' },
  { id: 'expertise', label: 'expertise', href: '#expertise' },
  { id: 'work', label: 'work', href: '#work' },
  { id: 'experience', label: 'experience', href: '#experience' },
  { id: 'contact', label: 'contact', href: '#contact' },
];

export const aboutSection = {
  professionalSummary:
    'Senior Java Developer with 5+ years of professional experience specializing in Spring Boot, Kafka, Hibernate, SQL, REST, Docker, and Kubernetes. Proven track record maintaining and evolving complex systems for banking, telecommunications, and insurance — leading technical delivery, designing architectures for new solutions, and improving application performance. Adept at bridging robust backend logic with interactive React interfaces, with a strong emphasis on clean code, unit testing, and agile delivery.',
};

export interface ExpertiseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export const expertiseItems: ExpertiseItem[] = [
  {
    id: 'backend',
    title: 'Software Development',
    subtitle: 'Java, Spring, Kafka',
    description:
      'Experienced in OOP and distributed systems: Java 17, Spring Boot, Spring Cloud, Hibernate, Apache Kafka, and PostgreSQL for high-accuracy enterprise platforms.',
  },
  {
    id: 'fullstack',
    title: 'Fullstack Dev',
    subtitle: 'React, APIs, UX',
    description:
      'Bridge backend contracts with interactive React SPAs — TypeScript, Vite, Tailwind, SSE dashboards, and secure REST APIs with OAuth 2.0 / JWT.',
  },
  {
    id: 'architecture',
    title: 'System Architecture',
    subtitle: 'Microservices, DDD',
    description:
      'Specialize in legacy modernization using microservices, Domain-Driven Design, Hexagonal Architecture, Saga orchestration, and zero-downtime migration patterns.',
  },
];

export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages & Runtime',
    skills: ['Java 17', 'TypeScript', 'JavaScript', 'SQL', 'PL/pgSQL'],
  },
  {
    name: 'Backend',
    skills: [
      'Spring Boot',
      'Spring Cloud Gateway',
      'Spring WebFlux',
      'Hibernate / JPA',
      'Apache Kafka',
      'Resilience4j',
      'REST / OpenAPI',
      'OAuth 2.0 / JWT',
    ],
  },
  {
    name: 'Frontend',
    skills: ['React', 'Vite', 'Tailwind CSS', 'Server-Sent Events'],
  },
  {
    name: 'Data & Messaging',
    skills: ['PostgreSQL', 'MySQL', 'Redis', 'MQTT', 'QueryDSL'],
  },
  {
    name: 'Architecture',
    skills: [
      'Microservices',
      'Domain-Driven Design',
      'Hexagonal Architecture',
      'Saga Pattern',
      'Transactional Outbox / CDC',
      'NETCONF / RESTCONF / YANG',
    ],
  },
  {
    name: 'DevOps & Quality',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'Maven', 'Git', 'JUnit', 'Mockito', 'Testcontainers'],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills);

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
  techStack: string[];
  link?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'the-patient-file',
    title: 'The Patient File',
    subtitle: 'Clinic Management System',
    description:
      'Enterprise-grade healthcare platform built as 11 Spring Boot microservices with a React SPA — covering admin, clinical, billing, inventory, and reporting workflows with JWT RBAC, Kafka events, and database-per-service isolation.',
    type: 'Personal',
    highlights: [
      'Eleven bounded services behind an API Gateway.',
      'JWT-based RBAC across clinical and administrative personas.',
      'Event-driven Kafka communication with PostgreSQL + Redis.',
      'Interactive React + TypeScript clinical dashboard.',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Spring Boot',
      'Kafka',
      'PostgreSQL',
      'Redis',
      'Docker',
    ],
    link: 'https://github.com/rahulsingh14769-alt/thepatientfile',
    featured: true,
  },
  {
    id: 'enterprise-api-proxy',
    title: 'Enterprise API Proxy',
    subtitle: 'Protocol-translating gateway',
    description:
      'Production-style Spring Cloud Gateway that validates, rate-limits, circuit-breaks, and translates modern REST/JSON into legacy SOAP/XML, EDI X12, and fixed-width mainframe formats.',
    type: 'Personal',
    highlights: [
      'Per-tenant Resilience4j circuit breakers and rate limiting.',
      'JSON Schema validation before downstream calls.',
      'On-the-fly translation to SOAP, EDI X12, and fixed-width records.',
      'React control plane for tenants, routes, schemas, and metrics.',
    ],
    techStack: ['Java 17', 'Spring Cloud Gateway', 'Resilience4j', 'Redis', 'React'],
    link: 'https://github.com/rahulsingh14769-alt/enterprise-api-proxy',
    featured: true,
  },
  {
    id: 'iot-telematics',
    title: 'IoT Telematics Gateway',
    subtitle: 'Multi-protocol ingestion & rules',
    description:
      'Reactive ingestion for fleet and insurance telematics — REST, WebSocket, and MQTT in; SpEL normalization; hot-reloadable rules; webhook dispatch with a live SSE dashboard.',
    type: 'Personal',
    highlights: [
      'Unified REST + WebSocket + MQTT ingest on Spring WebFlux.',
      'Per-vendor SpEL normalization into a canonical event schema.',
      'Hot-reloadable rules with webhook fan-out on match.',
      'React admin UI streaming live events over SSE.',
    ],
    techStack: ['Spring WebFlux', 'MQTT', 'SpEL', 'PostgreSQL', 'React', 'SSE'],
    link: 'https://github.com/rahulsingh14769-alt/iot-telematics',
    featured: true,
  },
  {
    id: 'zero-downtime-sync',
    title: 'Zero-Downtime Sync Engine',
    subtitle: 'Enterprise migration with rollback',
    description:
      'CDC-driven replication from legacy to target PostgreSQL using transactional outbox, Redis idempotency, reconciliation, and one-click reverse-replication rollback.',
    type: 'Personal',
    highlights: [
      'PL/pgSQL triggers capture changes into a transactional outbox.',
      'Kafka-ready event bus with Redis idempotency on apply.',
      'Reconciliation worker detects source/target drift.',
      'Dashboard-driven rollback orchestrator for safe reverse migration.',
    ],
    techStack: ['Spring Boot', 'PostgreSQL', 'CDC', 'Redis', 'React'],
    link: 'https://github.com/rahulsingh14769-alt/zero-downtime-sync',
  },
  {
    id: 'bnc-modernization',
    title: 'Business Network Controller',
    subtitle: 'Verizon network services modernization',
    description:
      'Led modernization of BNC — a critical legacy controller for Verizon network services — migrating an OpenDaylight monolith toward Spring Boot microservices.',
    type: 'Work',
    company: 'Infosys Limited',
    duration: '05/2024',
    highlights: [
      'Modeled network configuration with YANG schemas.',
      'Automated Maven generation of services and beans from YANG.',
      'Implemented service-layer logic for core network functions.',
      'Owned northbound APIs and southbound NetConf/RestConf control.',
    ],
    techStack: ['Spring Boot', 'Spring Cloud', 'Kafka', 'YANG', 'NETCONF', 'OpenDaylight'],
  },
  {
    id: 'legacy-modernization',
    title: 'Insurance Legacy Modernization',
    subtitle: 'IoT-enabled microservices ecosystem',
    description:
      'Architected a microservices ecosystem for an insurance client — integrating third-party IoT devices with policy, claims, and risk domains using DDD and event-driven messaging.',
    type: 'Work',
    company: 'Tata Consultancy Services',
    duration: '10/2020 – 05/2024',
    highlights: [
      'Applied tactical DDD across bounded contexts.',
      'Contract-first REST APIs for telematics and sensor integrations.',
      'Event-driven messaging across Policy, Claims, IoT, and Risk.',
      'React dashboards for adjusters and underwriters.',
    ],
    techStack: ['Spring Boot', 'Hibernate', 'PostgreSQL', 'DDD', 'React', 'IoT'],
  },
];

export const quote = {
  text: 'Sometimes the best way to solve a problem is to help others.',
  attribution: 'Uncle Iroh, Avatar: The Last Airbender',
};
