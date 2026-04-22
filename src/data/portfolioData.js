export const NAV = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'];

export const ROLES = [
  'Full Stack Developer',
  '.NET Specialist',
  'Angular & React Dev',
  'Software Engineer',
];

export const STATS = [
  ['8+', 'Years Exp.'],
  ['10+', 'Projects'],
  ['4', 'Companies'],
];

export const ABOUT_DETAILS = [
  ['Location', 'Kirtipur-09, Kathmandu, Nepal'],
  ['Email', 'mhranimesh@gmail.com'],
  ['Phone', '+977 9843434260'],
  ['Education', 'BCA — Kantipur City College'],
  ['LinkedIn', 'animesh-maharjan-793ab4159'],
  ['Status', 'Currently @ Devfinity Nepal'],
];

export const EXPERIENCES = [
  {
    period: '2021 – Present',
    role: 'Full Stack .NET Developer',
    company: 'Devfinity Nepal',
    color: '#00ffcc',
    projects: [
      {
        name: 'Qkly',
        desc: 'Online job posting & searching platform. Employers list positions, job seekers browse and apply — streamlining the hiring process for both parties.',
        tech: ['.NET Core', 'CQRS', 'MsSQL', 'Angular', 'EF Core'],
      },
      {
        name: 'AirLeads',
        desc: 'Platform for management and commercialization of employee data, enabling seamless HR analytics and reporting.',
        tech: ['.NET Core', 'CQRS', 'MsSQL', 'Angular', 'EF Core'],
      },
    ],
  },
  {
    period: 'Apr 2021 – Sep 2021',
    role: 'Mid Level .NET Developer',
    company: 'Amnil Technology',
    color: '#7c3aed',
    projects: [
      {
        name: 'NGAGE',
        desc: 'Employee Management System for managing employees, assigning tasks and hiring — built on ABP framework.',
        tech: ['.NET Core', 'ABP', 'MySQL', 'ReactJS', 'EF Core'],
      },
      {
        name: 'VMS',
        desc: 'Vehicle Management System with real-time features using SignalR, background jobs via Hangfire and async messaging via RabbitMQ.',
        tech: ['.NET Core', 'MySQL', 'ReactJS', 'SignalR', 'RabbitMQ', 'Hangfire'],
      },
    ],
  },
  {
    period: 'Dec 2018 – Nov 2020',
    role: 'Mid Level .NET Developer',
    company: 'Inficare Pvt Ltd',
    color: '#f59e0b',
    projects: [
      {
        name: 'JRF Japan / STAR Remit / JRF Korea',
        desc: 'Remittance application for top Korea & Japan remittance companies. Integrated payment gateways and built mobile APIs.',
        tech: ['ASP.NET MVC', 'Web API', 'SQL Server'],
      },
    ],
  },
  {
    period: 'Oct 2016 – Jul 2018',
    role: 'Junior .NET Developer',
    company: 'Bench Code Solutions',
    color: '#60a5fa',
    projects: [
      {
        name: 'Seamless Property Management',
        desc: 'Web-based property leasing and rental management application.',
        tech: ['ASP.NET Zero', 'AngularJS', 'SQL Server'],
      },
      {
        name: 'Toolaku',
        desc: 'Online shopping platform connecting wholesalers to retailers globally.',
        tech: ['ASP.NET Core', 'ASP.NET Zero', 'AngularJS', 'SQL Server'],
      },
    ],
  },
];

export const SKILLS = [
  { name: 'C# / .NET Core', level: 95, cat: 'Backend' },
  { name: 'ASP.NET / MVC', level: 92, cat: 'Backend' },
  { name: 'Web API / REST', level: 90, cat: 'Backend' },
  { name: 'SQL / MsSQL', level: 88, cat: 'Database' },
  { name: 'Entity Framework', level: 85, cat: 'Backend' },
  { name: 'Angular', level: 82, cat: 'Frontend' },
  { name: 'React', level: 78, cat: 'Frontend' },
  { name: 'JavaScript / jQuery', level: 80, cat: 'Frontend' },
  { name: 'HTML / CSS / Bootstrap', level: 85, cat: 'Frontend' },
  { name: 'CQRS / ABP Pattern', level: 80, cat: 'Architecture' },
  { name: 'SignalR / RabbitMQ', level: 72, cat: 'Backend' },
  { name: 'Hangfire', level: 70, cat: 'Backend' },
];

export const SKILL_CATS = ['All', 'Backend', 'Frontend', 'Database', 'Architecture'];

export const CAT_COLORS = {
  Backend: '#00ffcc',
  Frontend: '#7c3aed',
  Database: '#f59e0b',
  Architecture: '#f87171',
};
