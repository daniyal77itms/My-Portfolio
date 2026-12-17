export const skillsSectionMeta = {
  heading: 'My Technical Arsenal',
  eyebrow: 'Capabilities & Stack',
  subtitle:
    'A versatile toolkit spanning interactive user interfaces, resilient backend services, relational & NoSQL databases, and modern engineering workflows.',
};

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'from-electric-500/20 to-cyanGlow-500/10',
    borderAccent: 'hover:border-electric-400/50',
    description: 'Crafting responsive, accessible, and fluid user interfaces.',
    items: [
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'React.js', iconKey: 'react' },
      { name: 'Angular', iconKey: 'angular' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'from-cyanGlow-500/20 to-violetGlow-500/10',
    borderAccent: 'hover:border-cyanGlow-400/50',
    description: 'Designing secure REST APIs, business logic, and server architectures.',
    items: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'ASP.NET Core', iconKey: 'dotnet' },
      { name: 'C#', iconKey: 'csharp' },
      { name: 'PHP', iconKey: 'php' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'from-violetGlow-500/20 to-electric-500/10',
    borderAccent: 'hover:border-violetGlow-400/50',
    description: 'Structuring reliable data models, queries, and storage engines.',
    items: [
      { name: 'SQL Server', iconKey: 'sqlserver' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'MongoDB', iconKey: 'mongodb' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    accent: 'from-electric-500/20 to-violetGlow-500/15',
    borderAccent: 'hover:border-electric-400/50',
    description: 'Strong algorithmic foundations across typed and dynamic languages.',
    items: [
      { name: 'C++', iconKey: 'cpp' },
      { name: 'Java', iconKey: 'java' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Python', iconKey: 'python' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'from-cyanGlow-500/20 to-electric-500/10',
    borderAccent: 'hover:border-cyanGlow-400/50',
    description: 'Version control, debugging, API testing, and containerized deployments.',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Visual Studio', iconKey: 'visualstudio' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'Docker', iconKey: 'docker' },
    ],
  },
];
