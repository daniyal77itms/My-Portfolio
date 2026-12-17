export const projectsSectionMeta = {
  heading: "Projects I've Built",
  eyebrow: 'Selected Showcase',
  subtitle:
    'Selected showcase architectures across full stack platforms, business websites, e-commerce storefronts, and management portals.',
};

export const projectCategories = [
  'All',
  'Full Stack Applications',
  'Business Websites',
  'E-commerce Platforms',
  'Management Systems',
  'Personal Projects',
];

export const projectsData = [
  {
    id: 'nexus-workspace-suite',
    title: 'Collaborative Workspace Platform',
    category: 'Full Stack Applications',
    thumbnail: '/images/projects/fullstack-app.svg',
    description:
      'A modular full stack project workspace featuring role-based access, RESTful endpoints, real-time status boards, and structured database persistence.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    architectureHighlights: [
      'JWT-ready authentication flow and protected API routes',
      'Modular REST API controllers with structured validation',
      'Responsive dashboard UI with optimistic state updates',
    ],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'enterprise-management-portal',
    title: 'Operations & Inventory Management System',
    category: 'Management Systems',
    thumbnail: '/images/projects/management-system.svg',
    description:
      'An enterprise-style resource and record management portal designed for clean tabular workflows, relational reporting, and secure CRUD operations.',
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'Angular', 'Bootstrap'],
    architectureHighlights: [
      'Normalized relational schema in SQL Server',
      'Layered service architecture with ASP.NET Core Web API',
      'Searchable, filterable data views and audit-friendly forms',
    ],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'modern-commerce-storefront',
    title: 'Modern Commerce Storefront & Admin',
    category: 'E-commerce Platforms',
    thumbnail: '/images/projects/ecommerce-platform.svg',
    description:
      'A sleek digital storefront template featuring dynamic product filtering, persistent shopping cart state, and a clean order management workflow.',
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'MySQL', 'Docker'],
    architectureHighlights: [
      'Catalog filtering by category, price, and availability',
      'Transactional order records backed by MySQL',
      'Containerized local development setup via Docker',
    ],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'corporate-brand-presence',
    title: 'Modern Business & Agency Showcase',
    category: 'Business Websites',
    thumbnail: '/images/projects/business-website.svg',
    description:
      'A high-conversion corporate website blueprint engineered for fast first paint, clear service storytelling, semantic SEO, and mobile responsiveness.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'PHP'],
    architectureHighlights: [
      'Lightweight responsive layout built for accessibility',
      'Validated inquiry form workflow with clean UX states',
      'Custom brand visuals and structured landing sections',
    ],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'developer-workflow-toolkit',
    title: 'Developer Portfolio & Static Lab Architecture',
    category: 'Personal Projects',
    thumbnail: '/images/projects/personal-project.svg',
    description:
      'A containerized static web architecture built for portable deployment across GitHub Pages and Ubuntu Linux Docker Nginx environments.',
    stack: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Docker', 'Nginx'],
    architectureHighlights: [
      'Static export compatible with subpath hosting',
      'Multi-stage Dockerfile serving optimized assets with Nginx',
      'Motion-accessible animations honoring prefers-reduced-motion',
    ],
    liveUrl: null,
    githubUrl: null,
  },
];
