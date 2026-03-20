import { Job, User } from './api';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    description: `We're looking for an experienced React Developer to join our team.

Responsibilities:
- Build and maintain React components
- Collaborate with designers and backend developers
- Optimize application performance
- Mentor junior developers

Requirements:
- 5+ years of React experience
- Strong TypeScript knowledge
- Experience with state management (Redux, Zustand)
- Excellent communication skills

Benefits:
- Competitive salary ($120k-$160k)
- Remote-first work environment
- Health insurance and 401k
- Professional development budget`,
    salary: '$120k - $160k',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Full Stack Developer',
    company: 'StartupXYZ',
    location: 'New York, NY',
    description: `Join our growing startup and help us build the future.

We're seeking a versatile Full Stack Developer who can work across our entire tech stack.

Responsibilities:
- Design and implement REST APIs
- Build responsive frontend interfaces
- Database design and optimization
- DevOps and deployment

Requirements:
- 3+ years of full-stack experience
- Node.js and React proficiency
- PostgreSQL or MongoDB experience
- Git and CI/CD knowledge

Benefits:
- Competitive equity package
- Flexible working hours
- Unlimited PTO
- Modern tech stack`,
    salary: '$100k - $140k',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'Los Angeles, CA',
    description: `We're looking for a talented UI/UX Designer to create beautiful user experiences.

Responsibilities:
- Design user interfaces and experiences
- Conduct user research and testing
- Create wireframes and prototypes
- Collaborate with developers

Requirements:
- 4+ years of UI/UX design experience
- Proficiency in Figma or similar tools
- Understanding of web and mobile design principles
- Portfolio with case studies

Benefits:
- Creative freedom and autonomy
- Collaborative team environment
- Learning opportunities
- Competitive salary ($90k-$130k)`,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    title: 'DevOps Engineer',
    company: 'CloudInfra',
    location: 'Remote',
    description: `Help us scale our infrastructure and improve our deployment processes.

Responsibilities:
- Manage cloud infrastructure (AWS/GCP)
- Implement CI/CD pipelines
- Monitor system performance
- Security and compliance

Requirements:
- 3+ years of DevOps experience
- Kubernetes and Docker expertise
- Experience with cloud platforms
- Infrastructure as Code knowledge

Benefits:
- Fully remote position
- Flexible schedule
- Professional development budget
- Competitive compensation`,
    salary: '$110k - $150k',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    title: 'Product Manager',
    company: 'TechVentures',
    location: 'Boston, MA',
    description: `Lead product strategy and shape the future of our platform.

Responsibilities:
- Define product roadmap and strategy
- Conduct market research
- Work with engineering and design teams
- Analyze metrics and user feedback

Requirements:
- 5+ years of product management experience
- Data-driven decision making
- Communication and leadership skills
- Technical understanding

Benefits:
- Competitive salary and bonus
- Stock options
- Health and wellness benefits
- Career growth opportunities`,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    title: 'Backend Engineer (Python)',
    company: 'DataSystems',
    location: 'Seattle, WA',
    description: `Build robust backend systems for our data processing platform.

Responsibilities:
- Develop Python backend services
- Design scalable architectures
- Optimize database queries
- API design and development

Requirements:
- 4+ years of Python experience
- Strong SQL and database knowledge
- Understanding of microservices
- Problem-solving skills

Benefits:
- Competitive package
- Remote work options
- Learning opportunities
- Collaborative environment`,
    salary: '$105k - $145k',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockUser: User = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'employer',
};

export const mockToken = 'mock-jwt-token-12345';
