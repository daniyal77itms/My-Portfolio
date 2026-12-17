export const profileData = {
  brand: {
    monogram: 'DA',
    name: 'Daniyal Ahmed',
    title: 'Full Stack Developer',
    tagline: 'Building Modern Web Experiences.',
    copyrightYear: new Date().getFullYear(),
  },
  seo: {
    title: 'Daniyal Ahmed | Full Stack Developer Portfolio',
    description:
      "Portfolio of Daniyal Ahmed, a Full Stack Developer and BSCS student building modern, responsive, and scalable web applications across frontend, backend, and database architectures.",
    ogImage: '/images/og-preview.svg',
  },
  navLinks: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Achievements', href: '#achievements', id: 'achievements' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],
  hero: {
    greeting: "Hi, I'm Daniyal Ahmed",
    role: 'Full Stack Developer',
    animatedPhrases: [
      'Building Modern Web Experiences.',
      'Turning Ideas Into Digital Products.',
      'Creating Scalable Web Applications.',
    ],
    description:
      "I'm a Full Stack Developer passionate about building modern, responsive, and scalable web applications. I transform ideas into functional digital experiences using modern technologies and creative problem-solving.",
    primaryCta: {
      label: 'View My Work',
      href: '#projects',
    },
    secondaryCta: {
      label: "Let's Talk",
      href: '#contact',
    },
  },
  about: {
    heading: 'About Me',
    eyebrow: 'Engineering & Craft',
    paragraphs: [
      "I'm Daniyal Ahmed, a passionate Full Stack Developer with 3 years of experience in web development. I enjoy developing complete web applications, from designing intuitive user interfaces to building powerful backend systems.",
      'My focus is writing clean code, creating responsive interfaces, developing secure APIs, and delivering efficient solutions that solve real-world problems.',
      'Alongside development, I have experience in graphic design and teaching, which helps me combine technical knowledge with creativity and communication.',
    ],
    stats: [
      {
        value: '3+',
        label: 'Years of Development Experience',
        accent: 'electric',
      },
      {
        value: '2+',
        label: 'Years of Graphic Design Experience',
        accent: 'cyan',
      },
      {
        value: '1+',
        label: 'Year of Sales Experience',
        accent: 'violet',
      },
      {
        value: '4+',
        label: 'Years of Teaching Experience',
        accent: 'electric',
      },
    ],
  },
  education: {
    heading: 'Education',
    eyebrow: 'Academic Foundation',
    items: [
      {
        institution: 'Muhammad Ali Jinnah University (MAJU)',
        degree: 'Bachelor of Science in Computer Science (BSCS)',
        timeline: '5th Semester • 3rd Year (In Progress)',
        highlights: [
          'Core coursework in Operating Systems, Data Structures & Algorithms, Database Management Systems, and Software Engineering.',
          'Applying academic foundations directly to full stack web architecture, REST APIs, and Linux/Docker containerization.',
        ],
      },
    ],
  },
  achievements: {
    heading: 'Achievements & Certifications',
    eyebrow: 'Milestones & Credentials',
    subtitle:
      'Key technical milestones, hands-on engineering competencies, and academic-to-industry accomplishments.',
    items: [
      {
        id: 'fullstack-architecture',
        title: 'Full Stack Web Application Development',
        issuer: '3+ Years Hands-On Engineering Practice',
        badge: 'Full Stack',
        icon: 'Code2',
        description:
          'Designed and delivered end-to-end web applications combining modern React/Next.js interfaces with Node.js, Express.js, ASP.NET Core, and SQL/NoSQL databases.',
        credentialNote: 'Frontend, REST APIs & Database Systems',
      },
      {
        id: 'linux-docker-devops',
        title: 'Containerized Web Deployment & Linux Operations',
        issuer: 'Operating Systems Lab • Ubuntu Linux',
        badge: 'DevOps & OS',
        icon: 'Container',
        description:
          'Built multi-stage Docker + Nginx production images on Ubuntu Linux, managed container networking and resource monitoring, and automated static deployment with GitHub Actions.',
        credentialNote: 'Docker, Nginx, Ubuntu CLI & GitHub Pages',
      },
      {
        id: 'technical-mentorship',
        title: 'Technical Instruction & Student Mentorship',
        issuer: '4+ Years Teaching Experience',
        badge: 'Mentorship',
        icon: 'GraduationCap',
        description:
          'Mentored learners in programming fundamentals, logical problem-solving, and structured web development through clear explanations and practical coding exercises.',
        credentialNote: 'Programming Logic & Curriculum Guidance',
      },
      {
        id: 'visual-design-craft',
        title: 'Brand Identity & Digital UI Design',
        issuer: '2+ Years Graphic Design Practice',
        badge: 'Design Craft',
        icon: 'Palette',
        description:
          'Created cohesive visual branding systems, logos, and responsive interface layouts uniting visual hierarchy with modern web accessibility.',
        credentialNote: 'Logo Design, Typography & UI Systems',
      },
    ],
  },
  contact: {
    heading: "Let's Build Something Together",
    eyebrow: 'Get In Touch',
    description:
      "Have an idea or project in mind? Let's connect and create something amazing together.",
    recipientEmail: 'daniyal10a10@gmail.com',
    formEndpoint: null,
    locationLabel: 'Available for Remote & On-Site Opportunities',
  },
  socials: [],
};
