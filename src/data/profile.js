/**
 * Centralized personal profile, contact details, social links, and portfolio data.
 * Update values here to reflect changes across the entire website.
 */
const EMAIL_ADDRESS = 'dineshreddychadaofficial@gmail.com';
const EMAIL_SUBJECT = 'Data Analyst Opportunity — Dinesh Reddy Chada';

export const profile = {
  personal: {
    fullName: 'Dinesh Reddy Chada',
    shortName: 'Dinesh Reddy',
    monogram: 'DR',
    primaryRole: 'Data Analyst',
    qualification: 'B.Tech CSE Data Science',
    college: 'CMR Technical Campus',
    graduation: '2026',
    cgpa: '7.85',
    location: 'Hyderabad, India',
    email: EMAIL_ADDRESS,
    emailSubject: EMAIL_SUBJECT,
    mailtoHref: `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`,
    gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      EMAIL_ADDRESS
    )}&su=${encodeURIComponent(EMAIL_SUBJECT)}`,
  },

  navigation: {
    brandLabel: 'DR',
    resumeLabel: 'Resume',
    items: [
      { id: 'home', label: 'Home', href: '#home', implemented: true },
      { id: 'about', label: 'About', href: '#about', implemented: true },
      { id: 'skills', label: 'Skills', href: '#skills', implemented: true },
      { id: 'projects', label: 'Projects', href: '#projects', implemented: true },
      { id: 'education', label: 'Education', href: '#education', implemented: true },
      { id: 'contact', label: 'Contact', href: '#contact', implemented: true },
    ],
  },

  hero: {
    greeting: 'Data Analyst · B.Tech CSE Data Science',
    heading: "Hi, I'm Dinesh Reddy",
    rolePrefix: 'I am a',
    animatedRoles: [
      'Data Analyst',
      'Data Science Graduate',
      'Business Intelligence Enthusiast',
    ],
    description:
      'I turn raw data into meaningful business insights using Python, SQL, Excel and Power BI.',
    primaryCta: {
      label: 'View Projects',
      targetId: 'projects',
    },
    secondaryCta: {
      label: 'Download Resume',
    },
    avatar: {
      // Optional: place your photo at public/images/profile.jpg and set url: '/images/profile.jpg'
      url: '',
      alt: 'Dinesh Reddy Chada',
    },
    featuredSkills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'SQL', iconKey: 'sql' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'Power BI', iconKey: 'powerbi' },
      { name: 'Tableau', iconKey: 'tableau' },
      { name: 'Microsoft Excel', iconKey: 'excel' },
      { name: 'Data Analysis', iconKey: 'data-analysis' },
      { name: 'Data Preprocessing', iconKey: 'preprocessing' },
      { name: 'Random Forest', iconKey: 'random-forest' },
      { name: 'RNN', iconKey: 'rnn' },
      { name: 'LSTM', iconKey: 'lstm' },
    ],
  },

  about: {
    label: '01 / ABOUT ME',
    heading: 'A little about me',
    paragraphs: [
      "I'm Dinesh Reddy Chada, a recent B.Tech graduate in Computer Science and Engineering with a specialization in Data Science.",
      "I'm passionate about data analytics, business intelligence and solving real-world problems through data-driven insights.",
      "I work with Python, SQL, Excel and Power BI to clean, analyse and visualize data. I'm currently strengthening my analytical skills through hands-on projects.",
      'I am a quick learner, adaptable and responsible, with an interest in building a career as a Data Analyst.',
    ],
    details: [
      { label: 'Name', value: 'Dinesh Reddy Chada' },
      { label: 'Degree', value: 'B.Tech' },
      { label: 'Specialization', value: 'CSE Data Science' },
      { label: 'College', value: 'CMR Technical Campus' },
      { label: 'Graduation', value: '2026' },
      { label: 'CGPA', value: '7.85', highlight: true },
      { label: 'Target Role', value: 'Data Analyst' },
    ],
  },

  skills: {
    label: '02 / SKILLS',
    heading: 'Technical Toolkit',
    description:
      'Tools and technologies I use to analyse data, build visualizations and discover insights.',
    categories: [
      {
        id: 'data-analysis',
        title: 'Data Analysis',
        items: [
          { name: 'Data Analysis', iconKey: 'data-analysis' },
          { name: 'Data Preprocessing', iconKey: 'preprocessing' },
          { name: 'Predictive Analytics', iconKey: 'predictive' },
        ],
      },
      {
        id: 'programming-database',
        title: 'Programming & Database',
        items: [
          { name: 'Python', iconKey: 'python' },
          { name: 'SQL', iconKey: 'sql' },
          { name: 'MySQL', iconKey: 'mysql' },
        ],
      },
      {
        id: 'business-intelligence',
        title: 'Business Intelligence',
        items: [
          { name: 'Power BI', iconKey: 'powerbi' },
          { name: 'Tableau', iconKey: 'tableau' },
          { name: 'Microsoft Excel', iconKey: 'excel' },
        ],
      },
      {
        id: 'machine-learning',
        title: 'Machine Learning',
        items: [
          { name: 'Random Forest', iconKey: 'random-forest' },
          { name: 'RNN', iconKey: 'rnn' },
          { name: 'LSTM', iconKey: 'lstm' },
        ],
      },
      {
        id: 'professional-skills',
        title: 'Professional Skills',
        items: [
          { name: 'Communication', iconKey: 'communication' },
          { name: 'Teamwork', iconKey: 'teamwork' },
          { name: 'Presentation Skills', iconKey: 'presentation' },
        ],
      },
    ],
  },

  education: {
    label: '04 / EDUCATION',
    heading: 'Education & Certifications',
    academic: [
      {
        id: 'btech',
        degree: 'B.Tech in Computer Science and Engineering',
        specialization: 'Data Science',
        college: 'CMR Technical Campus',
        graduation: '2026',
        cgpa: '7.85',
      },
    ],
    certifications: [
      {
        id: 'salesforce',
        issuer: 'Salesforce',
        // Supply your verification URL when available to show the verification button
        verificationUrl: '',
      },
      {
        id: 'cisco',
        issuer: 'Cisco Networking Academy',
        verificationUrl: '',
      },
      {
        id: 'tata-forage',
        issuer: 'Tata Forage',
        verificationUrl: '',
      },
      {
        id: 'hexart',
        issuer: 'Hexart AI Foundation',
        verificationUrl: '',
      },
    ],
  },

  contact: {
    label: '05 / CONTACT',
    heading: "Let's Connect",
    description:
      "I'm open to entry-level Data Analyst opportunities, collaborations and conversations about data analytics, business intelligence and machine learning.",
    primaryCtaLabel: 'Send Me an Email',
    secondaryCtaLabel: 'Download Resume',
    viewResumeLabel: 'View Resume',
  },

  resume: {
    // Upload your actual resume PDF to: public/resume/Dinesh_Reddy_Chada_Resume.pdf
    // Set `available: true` once uploaded (or click Resume to auto-verify)
    available: false,
    url: '/resume/Dinesh_Reddy_Chada_Resume.pdf',
    fileName: 'Dinesh_Reddy_Chada_Resume.pdf',
    missingNotice:
      'Resume PDF not found yet — upload your file to public/resume/Dinesh_Reddy_Chada_Resume.pdf to enable download.',
  },

  socials: {
    github: 'https://github.com/chadadineshreddy-bit',
    linkedin: 'https://www.linkedin.com/in/dineshreddy04/',
    email: `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`,
  },
};
