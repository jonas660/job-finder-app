export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  category: string;
  description: string;
  longDescription: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  postedDate: string;
  logo: string;
};

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'TechCorp Global',
    location: 'United States',
    salary: '$120,000 - $160,000',
    type: 'Full-time',
    category: 'Technology',
    description: 'Join our innovative team to build cutting-edge web applications using modern technologies.',
    longDescription: 'We are seeking a talented Senior Software Engineer to join our growing team. You will work on challenging projects that impact millions of users worldwide, collaborating with cross-functional teams to deliver high-quality software solutions.',
    responsibilities: [
      'Design and develop scalable web applications',
      'Collaborate with product managers and designers',
      'Mentor junior developers and conduct code reviews',
      'Participate in architectural decisions and technical planning',
      'Ensure code quality and best practices'
    ],
    requirements: [
      '5+ years of software development experience',
      'Strong proficiency in JavaScript/TypeScript and React',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Excellent problem-solving and communication skills',
      'Bachelor\'s degree in Computer Science or related field'
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'Docker', 'GraphQL'],
    postedDate: '2 days ago',
    logo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=200&h=200&fit=crop'
  },
  {
    id: '2',
    title: 'Registered Nurse',
    company: 'Global Health Services',
    location: 'Canada',
    salary: '$65,000 - $85,000',
    type: 'Full-time',
    category: 'Healthcare',
    description: 'Provide compassionate care to patients in a modern healthcare facility with state-of-the-art equipment.',
    longDescription: 'We are looking for dedicated Registered Nurses to join our healthcare team. You will provide high-quality patient care in a supportive and collaborative environment with opportunities for professional growth.',
    responsibilities: [
      'Assess patient health problems and needs',
      'Administer nursing care to ill, injured, or disabled patients',
      'Maintain accurate patient records',
      'Collaborate with physicians and healthcare team',
      'Educate patients and families about health conditions'
    ],
    requirements: [
      'Valid RN license in Canada',
      '2+ years of nursing experience',
      'BScN or equivalent nursing degree',
      'Strong clinical and assessment skills',
      'Excellent communication and interpersonal abilities'
    ],
    skills: ['Patient Care', 'Clinical Assessment', 'Emergency Response', 'Medical Records', 'Team Collaboration'],
    postedDate: '1 week ago',
    logo: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=200&h=200&fit=crop'
  },
  {
    id: '3',
    title: 'Financial Analyst',
    company: 'Global Finance Corp',
    location: 'United Kingdom',
    salary: '£50,000 - £70,000',
    type: 'Full-time',
    category: 'Finance',
    description: 'Analyze financial data and provide strategic recommendations to drive business growth.',
    longDescription: 'Join our finance team to analyze complex financial data, create forecasts, and provide insights that drive strategic business decisions. This role offers excellent career progression opportunities.',
    responsibilities: [
      'Prepare financial reports and forecasts',
      'Analyze financial data and market trends',
      'Develop financial models and projections',
      'Present findings to senior management',
      'Monitor and analyze budget variances'
    ],
    requirements: [
      '3+ years of financial analysis experience',
      'Bachelor\'s degree in Finance, Accounting, or related field',
      'Strong proficiency in Excel and financial software',
      'CFA or similar certification preferred',
      'Excellent analytical and presentation skills'
    ],
    skills: ['Financial Modeling', 'Excel', 'Data Analysis', 'Forecasting', 'PowerBI', 'SQL'],
    postedDate: '3 days ago',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop'
  },
  {
    id: '4',
    title: 'Marketing Manager',
    company: 'Creative Media Inc',
    location: 'Remote',
    salary: '$80,000 - $110,000',
    type: 'Full-time',
    category: 'Marketing',
    description: 'Lead marketing strategies and campaigns for a dynamic digital media company.',
    longDescription: 'We are seeking an experienced Marketing Manager to develop and execute comprehensive marketing strategies that drive brand awareness and customer engagement across multiple channels.',
    responsibilities: [
      'Develop and implement marketing strategies',
      'Manage digital marketing campaigns',
      'Analyze market trends and competitor activities',
      'Lead and mentor marketing team members',
      'Manage marketing budget and ROI analysis'
    ],
    requirements: [
      '5+ years of marketing experience',
      'Proven track record in digital marketing',
      'Strong leadership and team management skills',
      'Experience with marketing automation tools',
      'Bachelor\'s degree in Marketing or related field'
    ],
    skills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Google Analytics', 'Social Media', 'Campaign Management'],
    postedDate: '5 days ago',
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop'
  },
  {
    id: '5',
    title: 'Data Scientist',
    company: 'AI Innovations Ltd',
    location: 'Germany',
    salary: '€70,000 - €95,000',
    type: 'Full-time',
    category: 'Technology',
    description: 'Apply machine learning and data analysis to solve complex business problems.',
    longDescription: 'Join our data science team to work on cutting-edge AI and machine learning projects. You will analyze large datasets, build predictive models, and deliver insights that drive business value.',
    responsibilities: [
      'Develop machine learning models and algorithms',
      'Analyze large datasets to extract insights',
      'Collaborate with engineering teams on implementation',
      'Present findings to stakeholders',
      'Stay current with latest data science trends'
    ],
    requirements: [
      'Master\'s or PhD in Data Science, Statistics, or related field',
      '3+ years of experience in data science',
      'Strong programming skills in Python and R',
      'Experience with ML frameworks (TensorFlow, PyTorch)',
      'Excellent problem-solving abilities'
    ],
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Statistics', 'SQL', 'Data Visualization'],
    postedDate: '1 day ago',
    logo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=200&fit=crop'
  },
  {
    id: '6',
    title: 'Mechanical Engineer',
    company: 'Engineering Solutions International',
    location: 'Australia',
    salary: 'AUD $90,000 - $120,000',
    type: 'Full-time',
    category: 'Engineering',
    description: 'Design and develop innovative mechanical systems for industrial applications.',
    longDescription: 'We are looking for a skilled Mechanical Engineer to design, develop, and test mechanical systems. You will work on exciting projects in manufacturing, automation, and product development.',
    responsibilities: [
      'Design mechanical systems and components',
      'Conduct simulations and testing',
      'Create technical drawings and specifications',
      'Collaborate with cross-functional teams',
      'Ensure compliance with safety standards'
    ],
    requirements: [
      'Bachelor\'s degree in Mechanical Engineering',
      '4+ years of engineering experience',
      'Proficiency in CAD software (SolidWorks, AutoCAD)',
      'Strong analytical and problem-solving skills',
      'Professional Engineer license preferred'
    ],
    skills: ['CAD Design', 'SolidWorks', 'FEA Analysis', 'Project Management', 'Manufacturing', 'Quality Control'],
    postedDate: '4 days ago',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=200&fit=crop'
  },
  {
    id: '7',
    title: 'English Teacher',
    company: 'International Education Academy',
    location: 'Singapore',
    salary: 'SGD $45,000 - $60,000',
    type: 'Full-time',
    category: 'Education',
    description: 'Teach English to international students in a vibrant multicultural environment.',
    longDescription: 'Join our international school to teach English language and literature to students from diverse backgrounds. We offer professional development opportunities and a supportive teaching environment.',
    responsibilities: [
      'Plan and deliver engaging English lessons',
      'Assess student progress and provide feedback',
      'Develop curriculum materials',
      'Participate in school activities and events',
      'Communicate with parents and guardians'
    ],
    requirements: [
      'Bachelor\'s degree in English, Education, or related field',
      'Teaching certification (TEFL, TESOL, or equivalent)',
      '2+ years of teaching experience',
      'Excellent communication and classroom management skills',
      'Passion for education and student development'
    ],
    skills: ['Teaching', 'Curriculum Development', 'Classroom Management', 'Assessment', 'Communication', 'Cultural Awareness'],
    postedDate: '1 week ago',
    logo: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=200&h=200&fit=crop'
  },
  {
    id: '8',
    title: 'UX/UI Designer',
    company: 'Design Studio Pro',
    location: 'Remote',
    salary: '$70,000 - $100,000',
    type: 'Full-time',
    category: 'Technology',
    description: 'Create beautiful and intuitive user experiences for web and mobile applications.',
    longDescription: 'We are seeking a talented UX/UI Designer to create exceptional user experiences. You will work closely with product and engineering teams to design interfaces that delight users.',
    responsibilities: [
      'Design user interfaces for web and mobile apps',
      'Conduct user research and usability testing',
      'Create wireframes, prototypes, and mockups',
      'Collaborate with developers on implementation',
      'Maintain design systems and guidelines'
    ],
    requirements: [
      '3+ years of UX/UI design experience',
      'Strong portfolio demonstrating design skills',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Understanding of user-centered design principles',
      'Excellent communication and collaboration skills'
    ],
    skills: ['Figma', 'User Research', 'Prototyping', 'Visual Design', 'Interaction Design', 'Design Systems'],
    postedDate: '2 days ago',
    logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&h=200&fit=crop'
  },
  {
    id: '9',
    title: 'Project Manager',
    company: 'Global Consulting Group',
    location: 'United States',
    salary: '$95,000 - $130,000',
    type: 'Full-time',
    category: 'Technology',
    description: 'Lead complex projects from inception to delivery, ensuring on-time and on-budget execution.',
    longDescription: 'We are looking for an experienced Project Manager to lead strategic initiatives. You will manage cross-functional teams, coordinate resources, and ensure successful project delivery.',
    responsibilities: [
      'Plan and execute project strategies',
      'Manage project timelines and budgets',
      'Coordinate with stakeholders and team members',
      'Identify and mitigate project risks',
      'Report on project status and metrics'
    ],
    requirements: [
      '5+ years of project management experience',
      'PMP or similar certification preferred',
      'Experience with Agile and Waterfall methodologies',
      'Strong leadership and organizational skills',
      'Bachelor\'s degree in relevant field'
    ],
    skills: ['Project Management', 'Agile', 'Scrum', 'Risk Management', 'Stakeholder Management', 'JIRA'],
    postedDate: '3 days ago',
    logo: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=200&h=200&fit=crop'
  },
  {
    id: '10',
    title: 'Cybersecurity Analyst',
    company: 'SecureNet Technologies',
    location: 'United Kingdom',
    salary: '£55,000 - £80,000',
    type: 'Full-time',
    category: 'Technology',
    description: 'Protect organizational assets by identifying and mitigating security threats.',
    longDescription: 'Join our security team to protect critical systems and data from cyber threats. You will monitor security events, respond to incidents, and implement security best practices.',
    responsibilities: [
      'Monitor security events and alerts',
      'Conduct vulnerability assessments',
      'Respond to security incidents',
      'Implement security policies and procedures',
      'Provide security awareness training'
    ],
    requirements: [
      '3+ years of cybersecurity experience',
      'Relevant certifications (CISSP, CEH, Security+)',
      'Knowledge of security tools and technologies',
      'Understanding of network protocols and security',
      'Strong analytical and problem-solving skills'
    ],
    skills: ['Network Security', 'Penetration Testing', 'SIEM', 'Incident Response', 'Risk Assessment', 'Compliance'],
    postedDate: '6 days ago',
    logo: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&h=200&fit=crop'
  }
];
