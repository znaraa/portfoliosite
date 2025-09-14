import { Mail, Phone, MapPin, Clock, Coffee } from "lucide-react";

// PERSONAL INFORMATION CONFIGURATION
export const personalInfo = {

  name: "Zagdragchaa Narmandakh",
  nickname: "Nara",
  nameJapanese: "ザグダラグチャ　ナルマンダフ", 
  title: " Full-Stack Developer", 
  
 
  email: "narmandakh.zagdragchaa@gmail.com",
  phone: "080-6135-6519",
  location: "Tokyo, Japan",
  address: "Tokyo, Japan",
  
  
  nationality: "Mongolia",
  dateOfBirth: "1997年06月22日",
  age: 28,
  gender: "Female",
  
  
  bio: "Junior full-stack developer currently studying Information Technology at a Japanese senmon gakkou. Fluent in Mongolian, advanced in English, and JLPT N2 level in Japanese. Holds a Bachelor's degree in Business Management and has 4 years of experience as a Product Developer at a leading Mongolian ICT company.",

longBio: "I am a junior full-stack developer with a strong foundation in business and technology. My background includes a Bachelor's degree in Business Management and 4 years of professional experience as a Product Developer at one of Mongolia’s largest ICT companies, where I contributed to designing and delivering digital solutions. Currently, I am studying Information Technology at a senmon gakkou in Japan to further enhance my technical expertise in full-stack development. With advanced English skills, JLPT N2 Japanese proficiency, and fluency in Mongolian, I bring a multicultural and multilingual perspective to projects. My goal is to combine my product development experience, technical training, and business insight to grow into a well-rounded full-stack developer capable of building impactful, user-focused applications.",

description: "Junior full-stack developer with a background in business management, product development, and multilingual communication."
,
  // Зураг / Images
  avatar: "/portfolio.jpeg", 
  resumeUrl: "/rireksho-blank.pdf", 
  
  // Статистик / Statistics
  yearsOfExperience: 1,
  projectsCompleted: 5,
  technologiesMastered: 10,
  githubContributions: 15,
  
  // Ажлын статус / Work Status
  availability: "Open to fulltime work and freelance projects",
  
  // Хэлний мэдлэг / Language Skills
  languages: [
    { name: "Japanese", level: "N2", proficiency: 80 },
    { name: "English", level: "TOEIC 780", proficiency: 80 },
    { name: "Mongolian", level: "Native", proficiency: 100 }
  ],
  
  // Сонирхол / Interests
  interests: [
  "Mountain Hiking - Love exploring nature and challenging myself; currently working on climbing Japan’s 100 Famous Mountains (日本百名山), with 6 completed including Mount Fuji.",
  "Yoga & Meditation - Enjoy practicing regularly to stay mindful, relaxed, and balanced in daily life.",
  "Astrology - Curious about astrological systems and how they relate to personality and culture.",
  "Technology & Innovation - Always excited to learn about new tech, web development trends, and creative ways to apply technology in everyday life."
],
  
  // Боловсрол / Education
  education:[
  {
    id: 1,
    degree: "Bachelor of Business Management",
    institution: "モンゴル国立大学",
    institutionEn: "National University of Mongolia",
    period: "2014年9月 - 2018年6月",
    type: "Bachelor's Degree",
    description: "Focused on business administration, finance, and strategic management. Gained solid foundation in organizational leadership and business development."
  },
  {
    id: 2,
    degree: "Certificate in Advanced Japanese Language",
    institution: "日東国際学院",
    institutionEn: "Nitto International Academy, Japan",
    period: "2022年4月 - 2023年3月",
    type: "Language School",
    description: "Intensive Japanese language program with focus on communication, academic Japanese, and cultural understanding. Achieved JLPT N2 proficiency level."
  },
  {
    id: 3,
    degree: "Diploma in Information Technology (in progress)",
    institution: "岩城学芸専門学校",
    institutionEn: "Iwaki Gakugei Senmon Gakkou, Japan",
    period: "2024年4月 - 2026年3月 (予定)",
    type: "Specialized Training College",
    description: "Studying fundamental theories of computer science, IT systems, and software engineering. Program emphasizes theoretical foundation over practical application."
  },
  {
    id: 4,
    degree: "Full-stack Web Development (in progress)",
    institution: "HelloBrainCode.com",
    institutionEn: "Hello Brain Code, Online",
    period: "2025年4月 - present",
    type: "Online Bootcamp",
    description: "Hands-on training in modern full-stack development including HTML, CSS, JavaScript, React, Node.js, Next.js, and database management. Focused on building real-world applications and practical coding skills."
  }
],
  
  // Миний тухай / About Me sections
 aboutSections: {
  mainDescription: "I'm a junior full-stack developer passionate about creating efficient, user-friendly web applications. I enjoy combining practical coding skills with creative problem-solving to deliver innovative solutions.",
  detailedDescription: "Based in Tokyo, Japan, I am a junior full-stack developer currently studying Information Technology at a Japanese specialized training college and gaining hands-on experience through online full-stack projects. With a background in business management and 4 years of product development experience in Mongolia, I bring a unique blend of technical knowledge, project experience, and cross-cultural insight to software development.",
  professionalSummary: "Junior full-stack developer skilled in React, Node.js, PHP, JavaScript, and modern web technologies. Focused on building user-centric applications with clean, maintainable, and scalable code.",
  personalMotto: "Combining practical experience and theoretical knowledge to build meaningful and impactful software solutions."
}
};


// SOCIAL MEDIA & EXTERNAL LINKS CONFIGURATION
export const socialLinks = {
  github: "https://github.com/znaraa",
  instagram: "https://www.instagram.com/nara_nmd/",
  facebook: "https://www.facebook.com/narmandakh.zagdragchaa/",
  email: "narmandakh.zagdragchaa@gmail.com",
  // Дэмжлэгийн холбоосууд / Support links
  buyMeCoffee: "https://buymeacoffee.com/znaraa", // "Buy me a coffee" холбоос / "Buy me a coffee" link
  paypal: "", 
  patreon: "", 
};


// SKILLS CONFIGURATION
export const skills = [
  {
    category: "Frontend Development",
    icon: "Layout",
    items: [
      { name: "React", level: 70, color: "#61DAFB" },
      { name: "Next.js", level: 70, color: "#000000" },
      { name: "TypeScript", level: 50, color: "#3178C6" },
      { name: "JavaScript", level: 70, color: "#F7DF1E" },
      { name: "HTML/CSS", level: 92, color: "#E34F26" },
    ]
  },
  {
    category: "Backend Development",
    icon: "Server",
    items: [
      { name: "MySQL", level: 50, color: "#4479A1" },
      { name: "Node.js", level: 50, color: "#339933" },
      { name: "Python", level: 30, color: "#3776AB" },
      { name: "PostgreSQL", level: 30, color: "#336791" },
      { name: "MongoDB", level: 70, color: "#47A248" }
    ]
  },
  
  {
    category: "Languages",
    icon: "Globe",
    items: [
      { name: "Japanese (N2)", level: 80, color: "#FF6B6B" },
      { name: "English (TOEIC 780)", level: 80, color: "#4ECDC4" },
      { name: "Mongolian (Native)", level: 100, color: "#45B7D1" }
    ]
  }
];


// STATISTICS CONFIGURATION

export const stats = [
  {
    label: "Years Experience",
    value: "1+",
    icon: "Calendar"
  },
  {
    label: "Projects Completed",
    value: "5+",
    icon: "CheckCircle"
  },
  {
    label: "Technologies",
    value: "10+",
    icon: "Code"
  },
  {
    label: "Languages",
    value: "3",
    icon: "Globe"
  }
];

// =============================================================================
// PROJECTS CONFIGURATION

export const projects = [
  {
    id: 1,
    title: "E-commerce Website",
    description: "Modern e-commerce platform with user authentication, product management",
    longDescription: "A full-featured e-commerce web application built with React.js. Features include user authentication, product catalog, shopping cart and order management. Designed with a mobile-first approach and optimized for performance.",
    image: "/E-commerce.png",
    technologies: ["CSS3", "HTML5","React", "Local Storage", "Vercel"],
    githubUrl: "https://github.com/znaraa/E-commerce-web",
    demoUrl: "https://e-commerce-web-six-sand.vercel.app",
    category: "frontend",
    features: [
      "Display a list of products for browsing",
      "View detailed information about each product",
      "Add or remove items from the shopping cart",
      "Calculate total price in the cart dynamically",
      "Responsive design for mobile and desktop devices",
      "User authentication and profile management",
      "Submit product ratings and reviews"
    ],
    createdAt: "2025-06-01"
  },
  {
     id: 2,
  title: "Numerology App",
  description: "User-friendly numerology platform providing life path and name-based insights",
  longDescription: "Numerology App calculates Life Path numbers and Name Destiny numbers based on the user's birth date and name length. Designed for easy use and readability, the app offers a simple and intuitive interface for users to explore their numerological insights and understand personal tendencies and potential.",
  image: "/NumerologyApp.png",
  technologies: ["CSS3", "HTML5","Script.js", "Vercel"],
  githubUrl: "https://github.com/znaraa/numerologyapp",
  demoUrl: "https://numerologyapp-ashen.vercel.app",
  category: "frontend",
  features: [
    "Calculates Life Path numbers from birth date",
    "Generates Name Destiny numbers based on name length",
    "User-friendly and intuitive interface",
    "Cognitive assessment tools",
    "Personalized numerology insights"
  ],
    createdAt: "2025-05-15 "
  },
  {
    id: 3,
  title: "Bookstore App",
  description: "A simple full-stack Book Store application with full CRUD functionality",
  longDescription: "A full-stack web application allowing users to create, read, update, and delete book records. The app includes user-friendly interfaces, real-time updates, and local storage integration to maintain persistent data. Designed with responsive layouts, the Bookstore App ensures smooth performance on both desktop and mobile devices.",
  image: "/bookstore.png",
  technologies: ["HTML5", "React", "Axios", "Node", "Express", "MongoDB", "Vercel"],
  githubUrl: "https://github.com/znaraa/Book-store",
  demoUrl: "https://book-store-t3ai.vercel.app",
  category: "fullstack",
    features: [
  "Add new books with title, author, and year",
  "Edit and update existing books",
  "Delete books",
  "List all books with details",
  "Basic validation and error handling",
  "Ready for cloud deployment"
],
    createdAt: "2025-08-01"
  }
];

  

  


// WORK EXPERIENCE CONFIGURATION

export const experiences = [
  {
    id: 1,
    title: "Product Development Specialist",
    company: "Unitel Co., Ltd.",
    period: "2018年07月 - 2022年04月",
    location: "Ulaanbaatar, Mongolia",
    type: "Full-time",
    description: "Planned and developed products targeting rural markets, conducting market research, competitive analysis, and collaborating with internal teams to optimize sales strategies.",
  responsibilities: [
    "Conducted market research and competitive analysis for rural market products",
    "Planned and implemented sales and marketing strategies",
    "Coordinated with internal departments including IT, Marketing, and Sales",
    "Utilized data analysis to improve sales strategies and operational efficiency"
  ],
  achievements: [
    "Successfully managed the 'Rural Spring Campaign', acquiring 50,000–70,000 new customers annually",
    "Developed a sales channel leveraging rural post office staff, generating 3,000 new customers monthly"
  ],
  technologies: ["Market Research", "Sales Strategy", "Data Analysis", "Project Management", "Cross-functional Collaboration"]
}
];
  



// TESTIMONIALS CONFIGURATION

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    initials: "SJ",
    role: "CTO at TechStart",
    company: "TechStart Inc.",
    content: "Nara is a highly skilled developer with a keen eye for detail. Her ability to translate complex requirements into functional code is impressive.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b1e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Michael Chen",
    initials: "MC",
    role: "Product Manager",
    company: "Innovation Labs",
    content: "Nara's dedication and problem-solving skills were instrumental in the success of our recent project. She consistently delivered high-quality work on time.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  
];



// CONTACT INFORMATION CONFIGURATION

export const contactInfo = [
  {
    label: "Email",
    title: "Email",
    value: personalInfo.email,
    icon: Mail,
    href: `mailto:${personalInfo.email}`,
    link: `mailto:${personalInfo.email}`
  },
  {
    label: "Phone",
    title: "Phone",
    value: personalInfo.phone,
    icon: Phone,
    href: `tel:${personalInfo.phone}`,
    link: `tel:${personalInfo.phone}`
  },
  {
    label: "Location",
    title: "Location",
    value: personalInfo.location,
    icon: MapPin,
    href: "#",
    link: "#"
  },
  {
    label: "Address",
    title: "Address",
    value: personalInfo.address,
    icon: MapPin,
    href: "#",
    link: "#"
  },
  {
    label: "Availability",
    title: "Availability",
    value: personalInfo.availability,
    icon: Clock,
    href: "#",
    link: "#"
  },
  {
    label: "Response Time",
    title: "Response Time",
    value: "Within 24 hours",
    icon: Clock,
    href: "#",
    link: "#"
  }
];

// SUPPORT LINKS CONFIGURATION

export const supportLinks = {
  buyMeCoffee: {
    url: socialLinks.buyMeCoffee,
    text: "Buy me a coffee",
    icon: Coffee,
    enabled: true // false болговол харагдахгүй / Set to false to hide
  },
  paypal: {
    url: socialLinks.paypal,
    text: "Support via PayPal",
    icon: Mail,
    enabled: false // PayPal ашиглахгүй бол false / Set to false if not using PayPal
  }
};

// SEO AND META INFORMATION CONFIGURATION

export const seoData = {
  title: `${personalInfo.name} - ${personalInfo.title}`,
  description: personalInfo.description,
  keywords: [
    " Full-Stack Developer",,
    "React Developer",
    "JavaScript Developer",
    "Japan Developer",
    "N2 Japanese",
    "Business Management",
    "Web Development",
    personalInfo.name
  ],
  author: personalInfo.name,
  ogImage: personalInfo.avatar
};

// =============================================================================
// THEME AND STYLING CONFIGURATION
// =============================================================================
// Загварын тохиргоо / Theme configuration
export const themeConfig = {
  // Үндсэн өнгө / Primary colors
  primaryColor: "#06B6D4", // Cyan
  secondaryColor: "#8B5CF6", // Purple
  accentColor: "#EC4899", // Pink
  
  // Градиент / Gradients
  primaryGradient: "from-cyan-400 via-purple-400 to-cyan-400",
  secondaryGradient: "from-purple-500 to-pink-500",


  // Анимацийн хугацаа / Animation durations
  animationDuration: {
    fast: "0.2s",
    normal: "0.3s",
    slow: "0.5s"
  }
};


// NAVIGATION CONFIGURATION

export const navigationConfig = {
  // Цэсний элементүүд / Menu items
  menuItems: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "contact", label: "Contact", href: "#contact" }
  ],
  
  // Лого тохиргоо / Logo configuration
  logo: {
    text: personalInfo.nickname,
    domain: ".online"
  }
};

// ADMIN CONFIGURATION

export const adminConfig = {
  // Админ нууц үг (production дээр илүү аюулгүй байх ёстой) / Admin password (should be more secure in production)
  password: "admin123",
  
  // Админ панелын тохиргоо / Admin panel settings
  settings: {
    maxImageSize: 5 * 1024 * 1024, // 5MB
    allowedImageTypes: ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"],
    maxProjectsPerPage: 12
  }
};





