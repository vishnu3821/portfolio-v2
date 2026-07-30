import { links } from "@/config";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Certifications", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
] as const;

export const gridItems = [
  {
    id: 1,
    title: "I build responsive websites, explore AI, and solve real-world problems.",
    description: "I am Pedasanaganti Vishnu Prabhakar, a passionate learner with a strong academic foundation. I am currently pursuing a B.Tech in Computer Science at KL University, Vijayawada. I am enthusiastic about exploring new technologies, enhancing my problem-solving skills, and contributing to innovative projects.",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full md:w-[50%] h-[60%] md:h-full object-cover object-top absolute top-0 right-0 [mask-image:linear-gradient(to_bottom,white_60%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,white_20%)] opacity-90",
    titleClassName: "justify-end lg:w-[55%] z-20 pt-[60%] md:pt-0",
    img: "/profile.jpg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Passionate learner with a strong academic foundation.",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
] as const;

export const projects = [
  {
    id: 1,
    title: "RISE Placement Prep Platform",
    des: "A comprehensive Placement Preparation Platform bridging the gap between students and corporate expectations.",
    img: "/projects/rise.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg"],
    link: "https://rise-jet-two.vercel.app/",
    sourceCode: "https://github.com/vishnu3821",
  },
  {
    id: 2,
    title: "CodeWise – Smart Learning",
    des: "An intelligent, AI-powered coding practice and training platform to help students master programming.",
    img: "/projects/codewise.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
    link: "https://drive.google.com/file/d/1lX5QWyQAJBMdXqAPfWzPAS-HPKGPzS9p/view?usp=share_link",
    sourceCode: "https://github.com/vishnu3821",
  },
  {
    id: 3,
    title: "Expense Monitor",
    des: "A personal finance command center designed for daily use on mobile devices.",
    img: "/projects/expense-monitor.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/fm.svg"],
    link: "https://expensemonitor.tech",
    sourceCode: "https://github.com/vishnu3821",
  },
  {
    id: 4,
    title: "Disaster Management System",
    des: "A comprehensive web application for disaster preparedness and response coordination.",
    img: "/projects/disaster-management.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg"],
    link: "https://steady-malabi-8ac3bb.netlify.app/",
    sourceCode: "https://github.com/vishnu3821",
  },
  {
    id: 5,
    title: "Panzer Tanker",
    des: "An academic project showcasing advanced game development concepts with 3D graphics, physics simulation, and multiplayer capabilities.",
    img: "/projects/panzer-tanker.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg"],
    link: "https://github.com/vishnu3821",
    sourceCode: "https://github.com/vishnu3821",
  },
] as const;

export const testimonials = [
  {
    quote: "Comprehensive virtual internship program focusing on Java full-stack development.",
    name: "Java Full Stack Developer",
    title: "EduSkills - 2024",
    link: "/certificates/JAVA EDUSKILLS.jpg"
  },
  {
    quote: "10-week intensive program on AI & ML with hands-on projects under Google for Developers ecosystem.",
    name: "AI-ML Virtual Internship",
    title: "EduSkills | AICTE | Google - 2025",
    link: "/certificates/eduskills_ai_ml_internship.pdf"
  },
  {
    quote: "Certification in language proficiency and communication skills.",
    name: "Lingua Skills Certification",
    title: "Lingua Skills - 2023",
    link: "/certificates/Lingua_skill_certificate.jpg"
  },
  {
    quote: "Advanced concepts and practical applications in automation technologies.",
    name: "Advanced Automation Certification",
    title: "Professional Certification - 2024",
    link: "/certificates/advanced_automation_certification.pdf"
  },
  {
    quote: "Expertise in Large Language Models (LLMs) and Generative AI services on Oracle Cloud Infrastructure.",
    name: "Oracle Generative AI Certified Professional",
    title: "Oracle - 2024",
    link: "/certificates/oracle_generative_ai.pdf"
  },
  {
    quote: "Hands-on experience in software development, coding, and team collaboration.",
    name: "Software Engineer Internship",
    title: "Professional Certification - 2023",
    link: "/certificates/software_engineer_intern certificate.pdf"
  },
  {
    quote: "Certification in multi-cloud networking, architecture, and security across AWS, Azure, Google Cloud, and OCI.",
    name: "Aviatrix Certified Engineer (ACE)",
    title: "Aviatrix - 2024",
    link: "/certificates/aviatrix_ace.pdf"
  },
  {
    quote: "Certification in investment banking fundamentals, financial analysis, and market strategies.",
    name: "JPMorgan Investment Banking",
    title: "JPMorgan Chase & Co. - 2024",
    link: "/certificates/JPMORGAN INVESTEMENT CERTIFIVATE.pdf"
  },
  {
    quote: "Comprehensive training in data analysis, visualization, and interpretation techniques.",
    name: "Data Analytics Certificate",
    title: "Professional Certification - 2024",
    link: "/certificates/dataAnalyticscertificate.pdf"
  },
  {
    quote: "Professional certification in resume building and interview preparation techniques.",
    name: "Resume Writing & Job Interviewing",
    title: "HP Certification - 2023",
    link: "/certificates/(HP CERTIFICATE)Resume Writing and Job Interviewing.pdf"
  },
] as const;

export const companies = [] as const;

export const workExperience = [
  {
    id: 1,
    title: "Member - Zero One Code Club",
    desc: "Active member participating in coding competitions, hackathons, and technical workshops.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Member - VYHUA Club",
    desc: "Active member participating in various cultural and technical events organized by the club.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Software Engineer Intern",
    desc: "Hands-on experience in software development, coding, and team collaboration.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "AI-ML Virtual Intern",
    desc: "10-week intensive program on Artificial Intelligence & Machine Learning with hands-on projects.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
] as const;

export const socialMedia = [
  {
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/vishnu3821",
  },
  {
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/vishnu-prabhakar-/",
  },
  {
    name: "CodeChef",
    img: "/twit.svg",
    link: "https://www.codechef.com/users/vishnu_33040",
  },
] as const;

export const techStack = {
  stack1: ["Java", "Python", "C++"],
  stack2: ["React", "SQL", "HTML/CSS"],
} as const;
