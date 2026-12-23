export type ProjectCategory = "Full-Stack" | "AI / ML" | "Academic" | "Tools";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  role: string;
  image: string; // Replace with your own screenshot in /public/images/projects/
  tech: string[];
  featured: boolean;
  status: "Live" | "Completed" | "In Progress";
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  location: string;
  type: "Education" | "Experience" | "Leadership" | "Hackathon";
  summary: string;
  details: string[];
  tags?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  kind: "Certification" | "Award" | "Hackathon" | "Honor";
  verifyUrl?: string;
}

export interface NotePost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string[];
}

export const SITE = {
  // Replace these with your personal details
  name: "Matthew Maruya",
  initials: "MM",
  role: "Information Technology Student & Full-Stack Builder",
  heroHeadline: "Building software while learning out loud.",
  bio: "I'm a 4th-year Information Technology student focused on web and backend development, 2D game prototyping, and IT fundamentals. I enjoy building reliable, centralized web systems using PHP, MySQL, and JavaScript, backed by hands-on experience in hardware troubleshooting, networking, and security basics.",
  location: "San Pablo City, Philippines",
  university: "Dalubhasaan ng Lungsod ng San Pablo",
  degree: "B.S. Information Technology · Class of 2027",
  availability: "Open to Internships & Collaborations",
  email: "matthewtulipanmaruya@gmail.com",
  resumeUrl: "public/RESUME.pdf",
  avatar: "/images/avatar.jpg",
  socials: {
    github: "https://github.com/itsmematteyo",
    linkedin: "https://www.linkedin.com/in/maruya-matthew-t-487153369/",
    facebook: "https://web.facebook.com/itsmatteyoo",
  },
  snapshot: [
    { label: "Education", value: "BSIT · Class of 2027" },
    { label: "Certification", value: "TESDA NCII (CSS)" },
    { label: "Projects Built", value: "10+ Personal & Academic" },
    { label: "Primary Focus", value: "Backend, Networking & Security" },
  ],
  now: [
    {
      label: "Building",
      title: "Discover the Tourist Spot (PinPoint)",
      detail:
        "A web-based interactive tourism information system showcasing heritage and tourist sites across the 3rd District of Laguna.",
    },
    {
      label: "Learning",
      title: "Networking & Cybersecurity Fundamentals",
      detail:
        "Deepening my foundation in network defense, cloud security, and system safeguards through Cisco NetAcad and AWS workshops.",
    },
    {
      label: "Goal",
      title: "IT / Developer Internship",
      detail:
        "Looking for a hands-on team where I can contribute to real systems, support IT infrastructure, and learn from experienced engineers.",
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    slug: "studypulse",
    title: "StudyPulse",
    tagline: "Smart course planner & spaced-repetition study companion.",
    description:
      "A student-first web app that combines syllabus deadlines, Pomodoro sessions, and lightweight flashcard reviews in one distraction-free dashboard.",
    category: "Full-Stack",
    year: "2026",
    role: "Solo Developer",
    image: "/images/projects/project-studypulse.svg",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    featured: true,
    status: "In Progress",
    githubUrl: "https://github.com/yourusername/studypulse",
    liveUrl: "https://example.com",
    highlights: [
      "Built drag-and-drop weekly task scheduling with local-first optimistic updates.",
      "Added automated exam countdowns parsed from pasted syllabus tables.",
      "Designed keyboard shortcuts for fast flashcard review sessions.",
    ],
  },
  {
    slug: "campus-notes-ai",
    title: "NoteDigest AI",
    tagline: "Turn messy lecture PDFs into structured study guides.",
    description:
      "An academic helper that summarizes uploaded lecture slides, extracts key definitions, and generates quick practice quizzes with source page citations.",
    category: "AI / ML",
    year: "2026",
    role: "Lead Developer (Team of 3)",
    image: "/images/projects/project-notedigest.svg",
    tech: ["Python", "FastAPI", "React", "LangChain", "Supabase"],
    featured: true,
    status: "Live",
    githubUrl: "https://github.com/yourusername/notedigest-ai",
    liveUrl: "https://example.com",
    highlights: [
      "Won Best Practical Project at a university-wide innovation showcase.",
      "Implemented chunked PDF indexing so answers link back to exact slide numbers.",
      "Reduced study review prep time by generating exportable Markdown summaries.",
    ],
  },
  {
    slug: "algo-visualizer",
    title: "PathLab",
    tagline: "Interactive graph & sorting algorithm visualizer for CS students.",
    description:
      "Built while taking Data Structures & Algorithms to visually compare BFS, DFS, Dijkstra, and A* on custom grids with adjustable speeds and step controls.",
    category: "Academic",
    year: "2025",
    role: "Solo Developer",
    image: "/images/projects/project-pathlab.svg",
    tech: ["TypeScript", "React", "HTML Canvas", "Tailwind CSS"],
    featured: true,
    status: "Live",
    githubUrl: "https://github.com/yourusername/pathlab",
    liveUrl: "https://example.com",
    highlights: [
      "Supports real-time wall drawing, weighted terrain, and side-by-side comparisons.",
      "Shared with classmates as a study aid before the DSA midterm exam.",
    ],
  },
  {
    slug: "budget-buddy",
    title: "BaonTrack",
    tagline: "Minimal allowance & expense tracker designed for students.",
    description:
      "A mobile-first PWA for tracking daily allowance, food, commute, and school printing expenses with weekly spending snapshots.",
    category: "Tools",
    year: "2025",
    role: "Solo Developer",
    image: "/images/projects/project-baontrack.svg",
    tech: ["Next.js", "PWA", "IndexedDB", "Recharts"],
    featured: true,
    status: "Completed",
    githubUrl: "https://github.com/yourusername/baontrack",
    highlights: [
      "Works completely offline using IndexedDB with JSON export/import.",
      "Takes under 5 seconds to log an expense with quick-amount chips.",
    ],
  },
  {
    slug: "org-attendance",
    title: "QRPass",
    tagline: "Fast QR check-in portal for campus events & student orgs.",
    description:
      "Replaced paper sign-in sheets for university seminars with unique ticket QR codes, live headcount stats, and CSV attendance exports.",
    category: "Full-Stack",
    year: "2025",
    role: "Frontend & API Developer",
    image: "/images/projects/project-qrpass.svg",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    featured: false,
    status: "Completed",
    githubUrl: "https://github.com/yourusername/qrpass",
    highlights: [
      "Handled check-ins for 180+ attendees across three student org workshops.",
      "Exported clean attendance sheets ready for university event documentation.",
    ],
  },
  {
    slug: "markdown-resume",
    title: "CVDraft",
    tagline: "Clean ATS-friendly resume previewer with live Markdown editing.",
    description:
      "A simple browser tool for students to write their resume in Markdown and print directly to a well-proportioned single-page PDF.",
    category: "Tools",
    year: "2024",
    role: "Solo Developer",
    image: "/images/projects/project-cvdraft.svg",
    tech: ["TypeScript", "Next.js", "Tailwind CSS"],
    featured: false,
    status: "Live",
    githubUrl: "https://github.com/yourusername/cvdraft",
    liveUrl: "https://example.com",
    highlights: [
      "Zero sign-up required — drafts auto-save locally in the browser.",
      "Tuned print stylesheets for crisp single-page PDF output.",
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: "2023 — Present",
    title: "B.S. in Information Technology",
    organization: "Dalubhasaan ng Lungsod ng San Pablo",
    location: "Laguna, PH",
    type: "Education",
    summary:
      "Focused on software engineering, web systems, and artificial intelligence. Consistent Dean's Lister placeholder.",
    details: [
      "Expected graduation: June 2027",
      "Maintaining strong coursework in algorithms, databases, and human-computer interaction.",
    ],
    tags: [
      "Data Structures & Algorithms",
      "Database Systems",
      "Software Engineering",
      "Operating Systems",
      "Artificial Intelligence",
      "Web Development",
    ],
  },
  {
    period: "2026",
    title: "Lead Programmer — Discover the Tourist Spot (PinPoint)",
    organization: "Team Innobyte (Capstone Project)",
    location: "3rd District of Laguna, PH",
    type: "Leadership",
    summary:
      "Led full-stack development of a web-based interactive tourism information system showcasing heritage and tourism sites across selected municipalities in Laguna.",
    details: [
      "Architected a custom MVC web application in vanilla PHP, MySQL, HTML, CSS, and JavaScript, deployed on Hostinger.",
      "Integrated free, open-source mapping and routing using Leaflet.js, OpenStreetMap, Turf.js, and OSRM to avoid recurring API costs.",
    ],
    tags: ["PHP", "MySQL", "JavaScript", "Leaflet.js", "OpenStreetMap", "Git"],
  },
  {
    period: "2025 — 2026",
    title: "Cybersecurity, Cloud & Tech Seminars",
    organization: "PLSP & AWS Learning Club – Polar",
    location: "San Pablo City / Online",
    type: "Experience",
    summary:
      "Actively strengthened foundational cybersecurity, cloud security, and systems-thinking skills through campus seminars and hands-on webinars.",
    details: [
      "Completed 'Securing the Cloud: Cybersecurity Fundamentals' (AWS Learning Club – Polar, July 2026).",
      "Participated in 'ICT Week 2026: Innovate, Compete, and Elevate' (College of Computing Sciences and Engineering, PLSP, May 2026).",
      "Attended 'Ethical Hacking and Data Security' seminar (Information Systems Club, PLSP, April 2025).",
    ],
    tags: ["Cybersecurity", "Cloud Security", "AWS", "Networking Fundamentals"],
  },
  {
    period: "2023",
    title: "IT Support Trainee (Work Immersion)",
    organization: "Redquinix",
    location: "San Pablo City, Laguna",
    type: "Experience",
    summary:
      "Assisted lead technicians with hardware and software diagnostics, system repairs, and networking setups while earning NCII CSS certification.",
    details: [
      "Diagnosed, troubleshot, and repaired PC and laptop hardware/software issues in a fast-paced tech shop.",
      "Installed operating systems, essential applications, and basic network configurations following TESDA NCII CSS standards.",
      "Performed component assembly, routine maintenance, and system testing prior to customer turnover.",
    ],
    tags: ["NCII CSS", "Hardware Troubleshooting", "OS Installation", "Networking"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "Java", "C++ / C#", "SQL", "HTML / CSS"],
  },
  {
    category: "Web & Frameworks",
    items: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express", "FastAPI"],
  },
  {
    category: "Data & Tools",
    items: ["PostgreSQL", "Supabase", "XAMPP", "Git & GitHub", "MySQL WORKBENCH", "Figma"],
  },
  {
    category: "Core CS",
    items: [
      "Data Structures",
      "Algorithms",
      "OOP Design",
      "REST APIs",
      "Responsive UI",
      "Problem Solving",
    ],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "Sep 2026",
    kind: "Certification",
    verifyUrl:
      "https://www.netacad.com/certificates/?issuanceId=99f18d2c-6641-40f6-9937-c11250c8edf7",
  },
  {
    title: "Prompt Like an Engineer",
    issuer: "Cisco Networking Academy",
    date: "Sep 2026",
    kind: "Certification",
    verifyUrl:
      "https://www.netacad.com/certificates/?issuanceId=de94be52-b802-4fe5-9173-03808d89066f",
  },
  {
    title: "Computer Hardware Basics",
    issuer: "Cisco Networking Academy",
    date: "Aug 2026",
    kind: "Certification",
    verifyUrl:
      "https://www.netacad.com/certificates/?issuanceId=6ae3e371-735a-492f-8896-b9aa60c279d3",
  },
  {
    title: "Securing the Cloud: Cybersecurity Fundamentals",
    issuer: "AWS Learning Club - Polar",
    date: "Jul 2026",
    kind: "Certification",
  },
  {
    title: "Ethical Hacking and Data Security Seminar",
    issuer: "Information Systems Club, Pamantasan ng Lungsod ng San Pablo",
    date: "Apr 2025",
    kind: "Certification",
  },
  {
    title: "Computer Systems Servicing (CSS) — National Certificate II (NCII)",
    issuer: "TESDA",
    date: "2023",
    kind: "Certification",
  },
];

export const NOTES: NotePost[] = [
  {
    slug: "why-i-build-with-vanilla-php-and-mvc",
    title: "Why I chose vanilla PHP and custom MVC for my capstone",
    excerpt:
      "Trading heavy frameworks for speed, control, and a codebase I actually understand from end to end.",
    date: "Nov 2026",
    readTime: "4 min read",
    tags: ["Web Dev", "Projects"],
    content: [
      "When we started building Discover the Tourist Spot (PinPoint), the obvious temptation was to jump straight into a heavy framework because everyone online talks about them.",
      "Instead, I stuck with vanilla PHP, MySQL, HTML, CSS, and JavaScript inside a clean custom MVC structure. Knowing exactly how every request, route, and database query works made debugging way faster when deadlines got tight.",
      "I also kept CSS and JavaScript cleanly separated, added caching to avoid redundant server queries, and relied on free open-source mapping tools like Leaflet.js, OpenStreetMap, and OSRM instead of paid APIs.",
      "My biggest takeaway as a student developer: the best stack is the one you can reliably ship, maintain, and defend—not just the one with the most buzzwords.",
    ],
  },
  {
    slug: "bridging-it-support-and-backend-development",
    title: "What IT support and NCII CSS taught me as a developer",
    excerpt:
      "How hands-on hardware troubleshooting and networking basics make me a better web and backend builder.",
    date: "Sep 2026",
    readTime: "3 min read",
    tags: ["Networking", "Learning"],
    content: [
      "It's easy to think of software development and IT support as two completely separate worlds, but my work immersion at Redquinix and preparing for TESDA NCII CSS proved otherwise.",
      "Diagnosing hardware issues, setting up operating systems, and configuring basic networks taught me a methodical way of troubleshooting: isolate the layer, test assumptions, and verify before moving on.",
      "Pairing that foundation with cybersecurity and cloud fundamentals from Cisco Networking Academy and AWS Learning Club workshops helped me think about reliability and security right from the start of a project—not as an afterthought.",
    ],
  },
  {
    slug: "preparing-for-my-first-it-internship",
    title: "How I'm preparing for my first IT internship",
    excerpt:
      "Focusing on honest fundamentals, working projects, and continuous learning instead of trying to know everything.",
    date: "Dec 2026",
    readTime: "3 min read",
    tags: ["Career", "Student Life"],
    content: [
      "As a 4th-year BSIT student getting ready for my first internship, I realized you don't need to pretend to be a specialist in everything to stand out—being honest about your current level and showing what you've actually built matters more.",
      "First, I keep sharpening the fundamentals I use most: backend logic in PHP and MySQL, frontend structure, Git workflows, and basic networking and security concepts.",
      "Second, I make sure my projects actually work and are deployed—whether it's our PinPoint capstone system, small utility tools, or 2D prototypes in Unity and C#.",
      "Third, I stay open to learning on the job. Every workshop, webinar, and interview is a chance to fill in gaps and get one step closer to building real-world systems with an experienced team.",
    ],
  },
];
