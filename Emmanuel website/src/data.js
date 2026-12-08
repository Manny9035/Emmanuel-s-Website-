// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Emmanuel Mukanku',
  role: 'Frontend Developer',
  location: 'Johannesburg, South Africa',
  tagline:
    'Software development student at the University of Johannesburg building responsive web and mobile interfaces.',
  email: 'emmamalenga4@gmail.com',
  github: 'https://github.com/Manny9035',
  linkedin: 'https://linkedin.com/in/emmanuel-mukanku-169383327',
  resume: '/resume.pdf',
  photo: '/images/emmanuel.jpg',
}

export const techStack = [
  'JavaScript',
  'React',
  'React Native',
  'HTML',
  'CSS',
  'Python',
  'SQL',
  'C#',
  'PHP',
  'Git',
  'GitHub',
  'Microsoft Excel',
]

export const awards = [
  {
    event: 'NEMISA Digital Innovation Discothon 2026',
    result: '1st place',
    detail: 'Ubusela Secure',
  },
  {
    event: 'SATNAC Hackathon 2026',
    result: 'Winning team',
    detail: 'Data science contributor',
  },
  {
    event: 'TCS Sustainathon 2025',
    result: 'Top 10 qualifier',
    detail: 'Agri-Market Platform',
  },
]

// image: path under /public, e.g. '/images/ubusela-secure.png'. Leave null for the gradient placeholder.
// demo / github: leave null to hide the link.
// tags: leave empty to hide the tag row.
export const projects = [
  {
    title: 'Ubusela Secure',
    context: 'NEMISA Discothon 2026 · 1st place',
    category: 'AI Security',
    description:
      'An AI scam and phishing checker, delivered as a web app and an Android app, with a Python FastAPI backend.',
    tags: ['React', 'React Native', 'Expo', 'Python', 'FastAPI', 'AI'],
    role: 'Full stack developer',
    image: '/images/ubusela-secure.jpg',
    demo: null, // TODO: [demo link]
    github: "https://github.com/O-twist/ScamShield-AI.git",
    gradient: 'from-emerald-500/40 via-teal-600/30 to-cyan-700/40',
  },
  {
    title: 'Agri-Market Platform',
    context: 'TCS Sustainathon 2025',
    category: 'Web Marketplace',
    description:
      'A mobile-friendly web marketplace that connects rural farmers with urban buyers to improve market access, support fair pricing and reduce waste.',
    tags: [], // TODO: [confirm stack]
    image: '/images/agri-market.jpg',
    demo: null, // TODO: [demo link]
    github: "https://github.com/Spartans-01/AgriMarket.git", // TODO: [GitHub link]
    gradient: 'from-lime-500/40 via-green-600/30 to-emerald-800/40',
  },
  {
    title: 'Smile Connector',
    context: 'Teledentistry Web Application',
    category: 'Healthcare Web App',
    description:
      'A web application that improves dental outreach and communication between patients and dentists.',
    tags: [], // TODO: [confirm stack]
    image: null,
    demo: null, // TODO: [demo link]
    github: null, // TODO: [GitHub link]
    gradient: 'from-sky-500/40 via-blue-600/30 to-indigo-800/40',
  },
  {
    title: 'Crop Mate',
    context: 'University Farming Application',
    category: 'IoT / Agritech',
    description:
      'An IoT-focused farming app that helps users monitor crops and make data-informed yield-management decisions.',
    tags: [], // TODO: [confirm stack]
    image: '/images/crop-mate.jpg',
    demo: null, // TODO: [demo link]
    github: "https://github.com/CropMateSmart/CropMate.git", // TODO: [GitHub link]
    gradient: 'from-amber-500/40 via-orange-600/30 to-rose-800/40',
  },
]

export const experience = [
  {
    title: 'Frontend Developer',
    org: 'Ithaeca Solutions (AIS Stakeholder Project)',
    date: '2026',
    bullets: [
      'Built the landing page and EMS provider dashboard for an event medical planning and procurement platform.',
      'Implemented provider messaging to support communication within the platform.',
      'Worked with the development team and stakeholders to turn business requirements into usable frontend interfaces.',
    ],
    tags: ['React', 'Frontend', 'Stakeholder collaboration'],
  },
  {
    title: 'Data Science Contributor',
    org: 'SATNAC Hackathon (winning team)',
    date: '2026',
    bullets: [
      'Applied data science concepts in a collaborative hackathon project that won SATNAC 2026.',
    ],
    tags: ['Data science', 'Hackathon'],
  },
]

export const education = [
  {
    school: 'University of Johannesburg',
    qualification: 'Business Information Technology',
    date: '2024 – present',
  },
  {
    school: 'Athlone Boys High School',
    qualification: "National Senior Certificate (Bachelor's Pass)",
    date: '2023',
  },
]
