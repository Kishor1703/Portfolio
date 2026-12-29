import profileImg from "../assets/kishorkumar.jpeg";
import cert1 from "../assets/cert/10.jpeg";
import cert2 from "../assets/cert/6.jpeg";
import cert3 from "../assets/cert/8.jpeg";
import cert4 from "../assets/cert/5.jpeg";
import cert5 from "../assets/cert/1.jpeg";
import cert7 from "../assets/cert/3.jpeg";
import cert8 from "../assets/cert/4.jpeg";
import cert9 from "../assets/cert/7.jpeg";
import cert11 from "../assets/cert/11.jpeg";
import cert12 from "../assets/cert/12.jpg";
import cert1Thumb from "../assets/cert/thumbs/10.webp";
import cert2Thumb from "../assets/cert/thumbs/6.webp";
import cert3Thumb from "../assets/cert/thumbs/8.webp";
import cert4Thumb from "../assets/cert/thumbs/5.webp";
import cert5Thumb from "../assets/cert/thumbs/1.webp";
import cert7Thumb from "../assets/cert/thumbs/3.webp";
import cert8Thumb from "../assets/cert/thumbs/4.webp";
import cert9Thumb from "../assets/cert/thumbs/7.webp";
import cert11Thumb from "../assets/cert/thumbs/11.webp";
import cert12Thumb from "../assets/cert/thumbs/12.webp";
import resumePdf from "../assets/Kishor_Kumar_Resume.pdf";

export const PROFILE_IMAGE = profileImg;
export const RESUME_PDF = resumePdf;

export const NAV = ["Home", "About", "Projects", "Resume", "Certificates", "Contact"];

export const SKILLS = [
  "Analytical Problem Solving",
  "Requirement Analysis",
  "Client Communication",
  "Technical Documentation",
  "Project Coordination",
  "Dashboards & Reporting",
  "Team Collaboration",
  "Attention to Detail",
  "Adaptability",
];

export const EXPERTISE = [
  { icon: "code", title: "Languages", tech: ["Java", "JavaScript"] },
  { icon: "globe", title: "Frontend", tech: ["React.js", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"] },
  { icon: "settings", title: "Backend", tech: ["Spring Boot", "Node.js", "Express.js", "REST API Design", "Python Flask"] },
  { icon: "mobile", title: "Mobile", tech: ["Flutter"] },
  { icon: "database", title: "Databases", tech: ["PostgreSQL", "MySQL", "MongoDB"] },
  { icon: "cloud", title: "DevOps & Cloud", tech: ["Docker", "Jenkins", "Git", "GitHub", "Vercel", "Render"] },
  { icon: "sparkles", title: "AI-Assisted Development", tech: ["Cursor", "Claude Code", "Codex", "GitHub Copilot"] },
];

export const PROJECTS = [
  {
    icon: "briefcase",
    title: "Task Manager Web Application",
    desc: "Built RBAC-based task manager using Spring Boot and PostgreSQL. Manager assigns tasks; employees update progress via Kanban board. Implemented REST APIs, authentication, and drag-and-drop UI",
    tech: ["React.js", "SpringBoot", "PostgreSQL"],
    liveUrl: "https://task-manager-17.vercel.app/",
    githubUrl: "",
  },
  {
    icon: "users",
    title: "TalentSphere",
    desc: "A full-stack job recruitment platform connecting Job Seekers, Recruiters, and Admins. Features role-based authentication, job posting & application management, resume upload, and interactive dashboards for platform monitoring.",
    tech: ["React.js", "Node.js", "Express.js", "MySQL"],
    liveUrl: "https://talent-sphere-qqrm.vercel.app/",
    githubUrl: "",
  },
  {
    icon: "file",
    title: "Feedback System",
    desc: "A web-based student feedback system to collect and analyze faculty performance. Features interactive dashboards with real-time data visualization using Chart.js.",
    tech: ["React.js", "Node.js", "MySQL", "Express.js"],
    liveUrl: "https://feedback.ssmiet.ac.in/",
    githubUrl: "",
  },
  {
    icon: "building",
    title: "College Website",
    desc: "Designed and deployed the official website for SSM Institute of Engineering and Technology. Fully responsive and production-ready.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://ssmiet.ac.in/",
    githubUrl: "",
  },
  {
    icon: "wallet",
    title: "Wallet Wise",
    desc: "Full-stack web app to manage lent and returned money efficiently. Features user authentication, responsive UI, and clear financial insights for better money management.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
    liveUrl: "https://wallet-wise-one.vercel.app/",
    githubUrl: "https://github.com/Kishor1703/WalletWise",
  },
  {
    icon: "sparkles",
    title: "Face Recognition System",
    desc: "Developed a real-time gesture recognition system using OpenCV.",
    tech: ["Python", "OpenCV"],
    liveUrl: "",
    githubUrl: "https://github.com/Kishor1703/Face-Recognition",
  },
  {
    icon: "mobile",
    title: "Calculator App",
    desc: "Developed a full-featured calculator app using Flutter and Dart.",
    tech: ["Flutter", "Dart"],
    liveUrl: "",
    githubUrl: "https://github.com/Kishor1703/Calculator",
  },
  {
    icon: "file",
    title: "To-Do List App",
    desc: "Developed a full-featured to-do list app using Flutter and Dart.",
    tech: ["Flutter", "Dart"],
    liveUrl: "",
    githubUrl: "https://github.com/Kishor1703/todo_list",
  },
];

export const EXPERIENCE = [
  {
    role: "Full Stack Developer (Freelance)",
    company: "Txtilpros",
    period: "Mar 2026 - Present",
    points: [
      "Developed and maintained business web and Flutter mobile applications, including LoomTrack and the Txtilpros Employee Management Portal.",
      "Built responsive interfaces using React.js and cross-platform apps using Flutter.",
      "Developed and integrated REST APIs using Node.js, Express.js, and MongoDB.",
      "Worked directly with clients on requirements, feature development, testing, troubleshooting, and deployment.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "MailerJobs, Bangalore",
    period: "Jan 2025 - Mar 2025",
    points: [
      "Built and enhanced the MailerJobs recruitment portal used by active job seekers and employers.",
      "Developed React.js components and Flask REST APIs, improving data retrieval speed and UI responsiveness.",
      "Optimised slow SQL queries, reducing average response time and improving portal performance.",
      "Managed deployment on Hostinger and handled WordPress integrations for content features.",
    ],
  },
  {
    role: "Intern",
    company: "Maxelerator Foundation, Madurai",
    period: "July 2023",
    points: [
      "Gained hands-on experience in AI systems using computer vision.",
      "Designed applications for face recognition and image processing.",
      "Built a virtual mouse with hand gesture recognition.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "BE in Computer Science",
    school: "SSM Institute of Engineering and Technology",
    period: "2021 - May 2025",
    detail: "GPA: 8.01 / 10",
  },
  {
    degree: "HSC & SSLC",
    school: "MSP Solainadar Memorial Hr Sec School",
    period: "2017 - May 2021",
    detail: "HSC: 86.8% | SSLC: 85.8%",
  },
];

export const CERTS = [
  { title: "Full Stack Developer Intern", org: "MailerJobs, Bangalore", type: "Internship", icon: "briefcase", image: cert1, thumb: cert1Thumb },
  { title: "AI & Computer Vision Intern", org: "Maxelerator Foundation", type: "Internship", icon: "sparkles", image: cert2, thumb: cert2Thumb },
  { title: "College Website", org: "SSM IET", type: "Project", icon: "graduation", image: cert3, thumb: cert3Thumb },
  { title: "Feedback System", org: "SSM IET", type: "Project", icon: "file", image: cert4, thumb: cert4Thumb },
  { title: "Designing Course", org: "Qaroo Learnings India PVT", type: "Course", icon: "file", image: cert7, thumb: cert7Thumb },
  { title: "Python", org: "CADD TECHNOLOGIES", type: "Course", icon: "file", image: cert8, thumb: cert8Thumb },
  { title: "Web Technologies", org: "SILICON software services", type: "Course", icon: "file", image: cert9, thumb: cert9Thumb },
  { title: "Internal SIH", org: "SSM IET", type: "Project", icon: "file", image: cert11, thumb: cert11Thumb },
  { title: "Award", org: "SSM IET", type: "Project", icon: "graduation", image: cert5, thumb: cert5Thumb },
  { title: "College Website", org: "SSM IET", type: "Project", icon: "graduation", image: cert12, thumb: cert12Thumb },
];

export const STATS = [
  { icon: "clock", val: 300, suffix: "+", label: "Hours Worked" },
  { icon: "code", val: 3, suffix: "+", label: "Projects Shipped" },
  { icon: "building", val: 2, suffix: "", label: "Internships" },
  { icon: "graduation", val: 8, suffix: ".01", label: "GPA" },
];

export const CERT_TABS = ["All", "Internship", "Course", "Project"];

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kishor-kumar-s-6806a125b" },
  { label: "GitHub", href: "https://github.com/Kishor1703" },
  { label: "Email", href: "mailto:pskishor196@gmail.com" },
];

export const ABOUT_TAGS = ["Full Stack", "DevOps", "Cloud"];

export const TECHNICAL_SKILLS = EXPERTISE.flatMap(({ tech }) => tech);

export const CONTACT_INFO = [
  { icon: "mail", label: "Email", val: "pskishor196@gmail.com", color: "#00e5ff" },
  { icon: "mobile", label: "Phone", val: "+91 9659844778", color: "#ff6b35" },
  { icon: "pin", label: "Location", val: "Dindigul, Tamil Nadu", color: "#a855f7" },
];

export const HERO_ROLES = ["Full Stack Developer", "Flutter App Developer", "DevOps & Cloud Enthusiast"];

export const CONTACT_EMAIL = "pskishor196@gmail.com";
