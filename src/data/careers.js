// All supported career domains and career paths
export const CAREER_DOMAINS = {
  "tech-engineering": {
    name: "Tech & Engineering",
    icon: "💻",
    careers: [
      { id: "frontend", name: "Frontend Developer", skills: ["HTML", "CSS", "JavaScript", "React", "Vue", "Responsive Design"] },
      { id: "backend", name: "Backend Developer", skills: ["Node.js", "Python", "Java", "Databases", "APIs", "Server Architecture"] },
      { id: "full-stack", name: "Full-Stack Developer", skills: ["Frontend Tech", "Backend Tech", "Database Design", "DevOps Basics"] },
      { id: "mobile", name: "Mobile App Developer", skills: ["React Native", "Flutter", "Swift", "Kotlin", "Mobile UI/UX"] },
      { id: "ml", name: "AI/ML Engineer", skills: ["Python", "TensorFlow", "PyTorch", "Data Processing", "Neural Networks"] },
      { id: "data-scientist", name: "Data Scientist", skills: ["Python", "Statistics", "Machine Learning", "Data Visualization", "SQL"] },
      { id: "data-analyst", name: "Data Analyst", skills: ["SQL", "Excel", "Python", "Tableau", "Statistics"] },
      { id: "cybersecurity", name: "Cybersecurity Specialist", skills: ["Network Security", "Encryption", "Ethical Hacking", "Penetration Testing"] },
      { id: "cloud", name: "Cloud Architect", skills: ["AWS", "Azure", "GCP", "Infrastructure", "Deployment"] },
      { id: "devops", name: "DevOps Engineer", skills: ["Docker", "Kubernetes", "CI/CD", "Linux", "Cloud Platforms"] },
      { id: "blockchain", name: "Blockchain Developer", skills: ["Solidity", "Smart Contracts", "Cryptography", "Web3"] },
      { id: "gamedev", name: "Game Developer", skills: ["Unity", "Unreal Engine", "C#", "Game Design", "3D Graphics"] },
      { id: "uiux", name: "UI/UX Designer", skills: ["Figma", "User Research", "Wireframing", "Prototyping", "Design Systems"] },
      { id: "qa", name: "QA Engineer", skills: ["Testing Frameworks", "Automation", "Bug Reporting", "Test Planning"] }
    ]
  },
  "business-management": {
    name: "Business & Management",
    icon: "📊",
    careers: [
      { id: "business-analyst", name: "Business Analyst", skills: ["Requirements Analysis", "Process Mapping", "Documentation", "Stakeholder Management"] },
      { id: "product-manager", name: "Product Manager", skills: ["Product Strategy", "User Research", "Roadmapping", "Analytics"] },
      { id: "project-manager", name: "Project Manager", skills: ["JIRA", "Agile/Scrum", "Risk Management", "Team Leadership"] },
      { id: "digital-marketing", name: "Digital Marketing", skills: ["SEO", "SEM", "Content Marketing", "Analytics", "Social Media"] },
      { id: "seo", name: "SEO Specialist", skills: ["Keyword Research", "On-page SEO", "Link Building", "Analytics", "Technical SEO"] },
      { id: "growth-marketing", name: "Growth Marketing", skills: ["A/B Testing", "Data Analytics", "User Acquisition", "Conversion Optimization"] },
      { id: "sales", name: "Sales Manager", skills: ["Sales Strategy", "Negotiation", "CRM Tools", "Team Management", "Pipeline Management"] },
      { id: "crm", name: "CRM Specialist", skills: ["Salesforce", "Data Management", "Customer Analytics", "Process Automation"] },
      { id: "entrepreneurship", name: "Entrepreneur", skills: ["Business Planning", "Fundraising", "Strategy", "Leadership", "Innovation"] }
    ]
  },
  "creative-media": {
    name: "Creative & Media",
    icon: "🎨",
    careers: [
      { id: "graphic-design", name: "Graphic Designer", skills: ["Adobe Creative Suite", "Typography", "Visual Design", "Branding", "UI Design"] },
      { id: "motion-design", name: "Motion Designer", skills: ["After Effects", "Animation", "Cinematography", "Sound Design"] },
      { id: "video-editing", name: "Video Editor", skills: ["Premiere Pro", "DaVinci Resolve", "Color Grading", "Audio Mixing"] },
      { id: "content-creation", name: "Content Creator", skills: ["Video Production", "Photography", "Storytelling", "Social Media", "Editing"] },
      { id: "copywriting", name: "Copywriter", skills: ["Persuasive Writing", "SEO Copywriting", "Content Strategy", "Brand Voice"] },
      { id: "social-media", name: "Social Media Manager", skills: ["Content Calendars", "Community Management", "Analytics", "Trend Awareness"] },
      { id: "animation", name: "3D/2D Animator", skills: ["Blender", "Maya", "Animation Principles", "Storyboarding", "Rendering"] }
    ]
  },
  "professional-fields": {
    name: "Core Professional Fields",
    icon: "🏢",
    careers: [
      { id: "mechanical", name: "Mechanical Engineer", skills: ["CAD", "Thermodynamics", "Machine Design", "Materials Science"] },
      { id: "electrical", name: "Electrical Engineer", skills: ["Circuit Design", "Electronics", "Power Systems", "AutoCAD", "MATLAB"] },
      { id: "civil", name: "Civil Engineer", skills: ["Structural Design", "AutoCAD", "Project Management", "Materials", "BIM"] },
      { id: "architect", name: "Architect", skills: ["Autocad", "SketchUp", "Building Design", "Urban Planning", "BIM"] },
      { id: "finance", name: "Financial Analyst", skills: ["Excel", "Financial Modeling", "Data Analysis", "Accounting", "Valuation"] },
      { id: "accounting", name: "Accountant", skills: ["GAAP", "Tax Law", "Accounting Software", "Audit", "Financial Reporting"] },
      { id: "banking", name: "Banking Professional", skills: ["Financial Products", "Risk Management", "Compliance", "Customer Service"] },
      { id: "investment", name: "Investment Manager", skills: ["Portfolio Management", "Market Analysis", "Risk Assessment", "Trading"] },
      { id: "trading", name: "Trader", skills: ["Technical Analysis", "Market Research", "Risk Management", "Trading Platforms"] },
      { id: "hr", name: "HR Professional", skills: ["Recruitment", "Employee Relations", "Compensation", "HR Systems", "Training"] }
    ]
  },
  "students-exams": {
    name: "Students & Exams",
    icon: "🎓",
    careers: [
      { id: "10th", name: "10th Grade Preparation", skills: ["Math", "Science", "English", "Social Studies", "Core Subjects"] },
      { id: "12th", name: "12th Grade Preparation", skills: ["Math/Commerce", "Science", "English", "Specialization Subjects"] },
      { id: "cse-college", name: "CSE College Student", skills: ["Data Structures", "Algorithms", "Programming", "Databases", "Web Dev"] },
      { id: "it-college", name: "IT College Student", skills: ["Programming", "Networking", "System Design", "IT Infrastructure"] },
      { id: "ece-college", name: "ECE College Student", skills: ["Digital Electronics", "Signal Processing", "Microprocessors", "Circuits"] },
      { id: "mech-college", name: "Mechanical College Student", skills: ["Thermodynamics", "Machine Design", "Mechanics", "Manufacturing"] },
      { id: "civil-college", name: "Civil College Student", skills: ["Structural Analysis", "Building Design", "Surveying", "Materials"] },
      { id: "gate", name: "GATE Exam Preparation", skills: ["Engineering Fundamentals", "Problem Solving", "Time Management"] },
      { id: "upsc", name: "UPSC Exam Preparation", skills: ["Indian Polity", "History", "Geography", "Economics", "Optional Subject"] },
      { id: "cat", name: "CAT Exam Preparation", skills: ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability"] },
      { id: "gre", name: "GRE Exam Preparation", skills: ["Quant", "Verbal Reasoning", "Analytical Writing", "Test Strategy"] },
      { id: "ielts", name: "IELTS Exam Preparation", skills: ["Reading", "Writing", "Listening", "Speaking", "English Fluency"] }
    ]
  }
};

export const LEARNING_STYLES = [
  { id: "reading", name: "Reading & Documentation", icon: "📖" },
  { id: "video", name: "Video Learning", icon: "🎥" },
  { id: "practice", name: "Hands-on Practice", icon: "💪" },
  { id: "mixed", name: "Mixed Learning", icon: "🔄" }
];

export const EXPERIENCE_LEVELS = [
  { id: "beginner", name: "Beginner", description: "No prior knowledge" },
  { id: "intermediate", name: "Intermediate", description: "Some experience" },
  { id: "advanced", name: "Advanced", description: "Experienced professional" }
];

export const TIME_OPTIONS = [
  { id: "10m", name: "10 minutes" },
  { id: "20m", name: "20 minutes" },
  { id: "30m", name: "30 minutes" },
  { id: "1h", name: "1 hour" },
  { id: "custom", name: "Custom" }
];

export const DURATION_OPTIONS = [
  { id: "30days", name: "30 days", days: 30 },
  { id: "3months", name: "3 months", days: 90 },
  { id: "6months", name: "6 months", days: 180 },
  { id: "1year", name: "1 year", days: 365 }
];

export const MOTIVATIONAL_QUOTES = [
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "Your learning journey is unique. Embrace the process, not just the destination.",
  "Every expert was once a beginner who refused to give up.",
  "Progress over perfection. Small consistent steps lead to big transformations.",
  "The best time to start was yesterday. The second best time is now.",
  "Believe in yourself and all that you are. You've got this! 🚀",
  "Consistency is the bridge between goals and accomplishment.",
  "Your growth mindset is your superpower. Keep pushing forward!"
];

export const SAMPLE_PROJECTS = {
  "frontend": [
    "Build a responsive portfolio website",
    "Create a todo app with local storage",
    "Build a weather app with API integration",
    "Create a task management dashboard"
  ],
  "backend": [
    "Build a REST API for a blog platform",
    "Create a user authentication system",
    "Build a real-time chat server",
    "Create a payment processing system"
  ],
  "ml": [
    "Build an image classification model",
    "Create a sentiment analysis system",
    "Build a recommendation engine",
    "Create a predictive sales model"
  ]
};

export const CERTIFICATIONS = {
  "frontend": [
    "Google UX Design Certificate",
    "Frontend Masters Certification",
    "React Native Certification"
  ],
  "backend": [
    "AWS Solutions Architect Associate",
    "Microsoft Azure Developer",
    "Docker & Kubernetes Certified"
  ],
  "ml": [
    "Google TensorFlow Professional Certificate",
    "Andrew Ng Machine Learning Specialization",
    "DeepLearning.AI Specialization"
  ]
};
