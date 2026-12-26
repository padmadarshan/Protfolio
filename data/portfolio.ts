export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  location: string;
  degree: string;
  field: string;
  status: string;
  expectedGraduation: string;
  commitHash: string;
  branch: string;
  coursework: string[];
  notes?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  platform?: string;
  issuedDate: string;
  achievement?: string;
  score?: string;
  duration?: string;
  domain?: string;
  credentialId?: string;
  type?: string;
  verifyUrl?: string;
  image: string;
  alt: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  featured: boolean;
  category: string;
  description: string;
  problem: string;
  solution: string;
  stack: string[];
  features: string[];
  architecture: {
    label: string;
    detail: string;
  }[];
  liveUrl?: string;
  repoUrl?: string;
  screenshot?: string;
  screenshots?: { src: string; alt: string; title: string }[];
  study?: { heading: string; text: string }[];
  disclaimer?: string;
  themeAccent: string;
  visualType: "busmind" | "inventory" | "banking" | "markbook";
}

export interface SkillNode {
  name: string;
  iconKey: string;
  relatedProjects: string[];
  relatedCategories: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  color: string;
  skills: SkillNode[];
}

export const SITE_CONFIG = {
  fullName: "PADMA DARSHAN V",
  firstName: "PADMA",
  highlightName: "DARSHAN",
  initial: "V",
  preferredName: "Darshan",
  title: "Software Developer",
  taglinePrefix: "From algorithms to ",
  taglineAccent: "applications",
  taglineSuffix: ".",
  heroDescription:
    "I'm a Computer Science student at REVA University, Bengaluru, interested in building practical software, solving algorithmic problems and designing intuitive digital experiences.",
  location: "Bengaluru, Karnataka, India",
  locationShort: "Bengaluru, India",
  email: "padmadarshanv46@gmail.com",
  github: "https://github.com/padmadarshan",
  linkedin: "https://www.linkedin.com/in/padma-darshan-v-a4594733a",
  leetcode: "https://leetcode.com/u/padmadarshan/",
  leetcodeUsername: "padmadarshan",
  leetcodeSolved: "100+",
  expectedGraduation: "2028",
  resumePath: "/resume.pdf",
  portraitPath: "/images/profile/darshan.jpg",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", index: "01" },
  { id: "education", label: "Education", index: "02" },
  { id: "certificates", label: "Certificates", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "skills", label: "Skills", index: "05" },
  { id: "hobbies", label: "Hobbies", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
];

export const ABOUT_HIGHLIGHTS = [
  {
    value: 100,
    suffix: "+",
    label: "LeetCode Problems Solved",
    detail: "Algorithmic practice",
  },
  {
    value: 2028,
    suffix: "",
    label: "Expected Graduation",
    detail: "B.Tech CSE · REVA University",
  },
  {
    value: 4,
    suffix: "",
    label: "Featured Projects",
    detail: "Full-stack & systems",
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: "reva-btech",
    institution: "REVA University",
    location: "Bengaluru, Karnataka",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    status: "Current",
    expectedGraduation: "Expected Graduation: 2028",
    commitHash: "HEAD → main",
    branch: "btech/cse-2028",
    coursework: [
      "Data Structures and Algorithms",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
      "Machine Learning",
      "Theory of Computation",
      "Object-Oriented Programming",
    ],
    notes:
      "Focusing on core computer science foundations, structured problem solving, database systems, and full-stack software architecture.",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "nptel-ml",
    title: "Introduction to Machine Learning",
    issuer: "NPTEL — IIT Kharagpur",
    platform: "SWAYAM · Funded by MoE, Govt. of India",
    issuedDate: "July–September 2026",
    achievement: "Elite",
    score: "79% (Assignments 25/25 · Exam 54/75)",
    duration: "8 weeks",
    credentialId: "NPTEL26CS119S172800284",
    image: "/images/certificates/nptel-machine-learning.jpg",
    alt: "NPTEL IIT Kharagpur Elite certificate for Introduction to Machine Learning awarded to Padma Darshan V with 79% consolidated score",
    highlights: [
      "Elite certification tier",
      "Consolidated score: 79%",
      "8-week course · 3 recommended credits",
      "8,541 candidates certified",
    ],
  },
  {
    id: "copado-ai",
    title: "Copado Certified — Copado AI",
    issuer: "Copado",
    platform: "Salesforce DevOps & AI",
    issuedDate: "20 August 2026",
    domain: "Salesforce DevOps and AI",
    credentialId: "079149",
    image: "/images/certificates/copado-ai.jpg",
    alt: "Copado Certified Copado AI certificate awarded to Padma Darshan V for achieving Copado Salesforce DevOps certification",
    highlights: [
      "Copado Salesforce DevOps certification",
      "Certification ID: 079149",
      "AI-assisted DevOps workflows",
    ],
  },
  {
    id: "rice-epm",
    title: "Engineering Project Management",
    issuer: "Rice University",
    platform: "Coursera Specialization",
    issuedDate: "24 August 2026",
    type: "Three-course specialization",
    verifyUrl: "https://coursera.org/verify/specialization/0EHZV2QHXF72",
    image: "/images/certificates/rice-project-management.jpg",
    alt: "Rice University Coursera Specialization certificate for Engineering Project Management awarded to Padma Darshan V",
    highlights: [
      "Initiating and Planning",
      "Scope, Time and Cost Management",
      "Risk, Quality, Teams, and Procurement",
    ],
  },
  {
    id: "google-networking",
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Google",
    platform: "Coursera",
    issuedDate: "28 October 2026",
    verifyUrl: "https://coursera.org/verify/KDDNEV5UG8Y8",
    image: "/images/certificates/google-networking.jpg",
    alt: "Google Coursera certificate for The Bits and Bytes of Computer Networking awarded to Padma Darshan V",
    highlights: [
      "Five-layer network model & protocols",
      "TCP/IP, DNS, DHCP, and troubleshooting",
      "Authorized by Google via Coursera",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "busmind",
    number: "01",
    title: "BusMind",
    subtitle: "Public Transport Demand Predictor",
    featured: true,
    category: "Full-Stack Web Application",
    description:
      "A public transport planning application that explores passenger demand, route availability and potential service gaps using Bengaluru bus network data.",
    problem:
      "Urban commuters and transit planners often struggle to inspect bus route coverage, stop connectivity, and demand pressure points in a single accessible interface.",
    solution:
      "BusMind pairs a passenger-facing route explorer with an operator planning dashboard backed by structured BMTC GTFS data in PostgreSQL via Supabase.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Vercel",
    ],
    features: [
      "Passenger-facing route and stop exploration interface",
      "Government / operator planning dashboard view",
      "BMTC GTFS data integration and processing pipeline",
      "Estimated demand and crowd-level indicators",
      "Structured PostgreSQL database hosted on Supabase",
      "Responsive interface deployed on Vercel",
    ],
    architecture: [
      {
        label: "BMTC GTFS Data",
        detail: "Structured routes, stops, trips, and schedule tables",
      },
      {
        label: "Data Processing",
        detail: "Normalization and mapping of route-stop relationships",
      },
      {
        label: "Supabase Database",
        detail: "PostgreSQL storage and relational query layer",
      },
      {
        label: "Application Logic",
        detail: "Route filtering and demo demand estimation logic",
      },
      {
        label: "Passenger & Operator Dashboards",
        detail: "Dual-role interfaces for commuters and planners",
      },
    ],
    liveUrl: "https://busmind.vercel.app",
    repoUrl: "https://github.com/padmadarshan/busmind",
    screenshots: [],
    study: [
      { heading: "My contribution", text: "Developed the passenger and operator portals, integrated curated BMTC GTFS route and stop data with Supabase, and deployed the prototype on Vercel." },
      { heading: "Data workflow", text: "Import GTFS routes, stops, trips and schedules into PostgreSQL. Curated corridors connect ordered stops to route queries. Both portals load the shared network baseline from Supabase." },
      { heading: "Technical challenges", text: "Route and stop relationships need consistent identifiers. The interface also needs to distinguish the network directory from simulated operational data and actual passenger submissions." },
      { heading: "Lessons learned", text: "A shared reference dataset makes the two portals consistent. Explicit simulation labels help users interpret estimates and scenario changes." },
      { heading: "Current limitations", text: "Fleet positions, occupancy, wait times, disruptions and recovery suggestions are simulated. Simulation changes remain in the operator's browser session. This prototype is not an official BMTC deployment." },
      { heading: "Future opportunities", text: "Explore authorized live transit feeds, validated demand models and persisted scenario history. These are potential extensions." },
    ],
    disclaimer:
      "Demand and crowd indicators are illustrative demo estimates derived from structured transit data — not live real-time passenger counts or an official BMTC deployment.",
    themeAccent: "#515ADA",
    visualType: "busmind",
  },
  {
    id: "inventory",
    number: "02",
    title: "Inventory & Stock Management",
    subtitle: "Product Records & Stock Organizer",
    featured: false,
    category: "Frontend Web Application",
    description:
      "A web application designed to organize product records, monitor inventory and simplify stock management.",
    problem:
      "Tracking product entries and stock status across spreadsheets becomes error-prone as catalog items grow.",
    solution:
      "A clean browser-based interface structured around searchable product records, stock quantity updates, and clear visual status indicators.",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    features: [
      "Structured product record listing and organization",
      "Stock quantity tracking and quick updates",
      "Clean, responsive React interface",
      "Tailwind CSS utility-driven layout system",
    ],
    architecture: [
      { label: "UI Layer", detail: "React components & Tailwind layout" },
      { label: "State Logic", detail: "Client-side stock record operations" },
      { label: "Product Records", detail: "Categorized item entries & status" },
    ],
    themeAccent: "#8B5CF6",
    repoUrl: "https://github.com/padmadarshan/stock-management-",
    screenshots: [],
    study: [
      { heading: "Implementation approach", text: "The inventory interface organizes product records and stock status using reusable React components and Tailwind CSS." },
      { heading: "Challenges and learning", text: "Keeping stock updates and product views consistent illustrates the importance of a clear state model. The repository also documents a connected API and database extension." },
    ],
    visualType: "inventory",
  },
  {
    id: "banking",
    number: "03",
    title: "Banking Transaction System",
    subtitle: "Account Management & Transaction Flow",
    featured: false,
    category: "Core Programming Application",
    description:
      "A Python-based banking application exploring account management and transaction processing.",
    problem:
      "Modeling reliable account state transitions, balance validation, and transaction recording requires careful procedural and object-oriented logic.",
    solution:
      "A modular Python application that encapsulates account creation, deposits, withdrawals, transfers, and structured transaction validation.",
    stack: ["Python"],
    features: [
      "Account record creation and lookup",
      "Deposit, withdrawal, and transfer processing",
      "Balance validation checks prior to transactions",
      "Clean modular Python logic",
    ],
    architecture: [
      { label: "Account Module", detail: "Account state & holder records" },
      { label: "Transaction Engine", detail: "Credit, debit & transfer checks" },
      { label: "History Log", detail: "Sequential record of operations" },
    ],
    themeAccent: "#3730A3",
    screenshots: [],
    study: [
      { heading: "Implementation approach", text: "The Python application organizes account records and transaction operations into separate responsibilities." },
      { heading: "Challenges and learning", text: "Validating balances before changing account state helps prevent invalid withdrawals and transfers." },
    ],
    visualType: "banking",
  },
  {
    id: "markbook",
    number: "04",
    title: "Student Markbook",
    subtitle: "Academic Record Management",
    featured: false,
    category: "Systems & Database Application",
    description:
      "A student academic record management application for organizing marks and academic information.",
    problem:
      "Managing student subjects, marks, and structured academic summaries manually introduces inconsistency and lookup friction.",
    solution:
      "Combines C++ application logic with SQL relational tables to store, query, and organize student academic records cleanly.",
    stack: ["C++", "SQL"],
    features: [
      "Structured student record storage with SQL",
      "Marks entry and subject-level organization",
      "C++ logic for record operations and retrieval",
      "Tabular academic record formatting",
    ],
    architecture: [
      { label: "C++ Interface", detail: "Input validation & record operations" },
      { label: "Query Layer", detail: "Structured SQL CRUD statements" },
      { label: "Relational Store", detail: "Normalized student & marks tables" },
    ],
    themeAccent: "#6366F1",
    screenshots: [],
    study: [
      { heading: "Implementation approach", text: "C++ handles record operations while relational SQL concepts organize students, subjects and marks." },
      { heading: "Challenges and learning", text: "Consistent record identifiers and structured queries make marks easier to retrieve and maintain." },
    ],
    visualType: "markbook",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    code: "LANG",
    description: "Core languages used for algorithms, systems, and web apps.",
    color: "#3730A3",
    skills: [
      {
        name: "C++",
        iconKey: "code",
        relatedProjects: ["Student Markbook"],
        relatedCategories: ["core-cs"],
      },
      {
        name: "Java",
        iconKey: "coffee",
        relatedProjects: [],
        relatedCategories: ["core-cs"],
      },
      {
        name: "Python",
        iconKey: "terminal",
        relatedProjects: ["Banking Transaction System"],
        relatedCategories: ["core-cs"],
      },
      {
        name: "JavaScript",
        iconKey: "braces",
        relatedProjects: ["Inventory & Stock Management", "BusMind"],
        relatedCategories: ["frontend"],
      },
      {
        name: "TypeScript",
        iconKey: "file-code",
        relatedProjects: ["BusMind"],
        relatedCategories: ["frontend", "tools"],
      },
      {
        name: "SQL",
        iconKey: "database",
        relatedProjects: ["Student Markbook", "BusMind"],
        relatedCategories: ["databases", "core-cs"],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    code: "UI",
    description: "Building responsive, accessible, motion-refined interfaces.",
    color: "#515ADA",
    skills: [
      {
        name: "HTML",
        iconKey: "layout",
        relatedProjects: ["BusMind", "Inventory & Stock Management"],
        relatedCategories: ["programming"],
      },
      {
        name: "CSS",
        iconKey: "palette",
        relatedProjects: ["BusMind", "Inventory & Stock Management"],
        relatedCategories: ["programming"],
      },
      {
        name: "React",
        iconKey: "atom",
        relatedProjects: ["BusMind", "Inventory & Stock Management"],
        relatedCategories: ["programming", "tools"],
      },
      {
        name: "Next.js",
        iconKey: "globe",
        relatedProjects: ["BusMind"],
        relatedCategories: ["tools", "databases"],
      },
      {
        name: "Tailwind CSS",
        iconKey: "sparkles",
        relatedProjects: ["BusMind", "Inventory & Stock Management"],
        relatedCategories: ["tools"],
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    code: "DATA",
    description: "Relational schemas, structured queries, and data modeling.",
    color: "#6366F1",
    skills: [
      {
        name: "MySQL",
        iconKey: "server",
        relatedProjects: ["Student Markbook"],
        relatedCategories: ["programming", "core-cs"],
      },
      {
        name: "PostgreSQL",
        iconKey: "layers",
        relatedProjects: ["BusMind"],
        relatedCategories: ["frontend", "tools"],
      },
    ],
  },
  {
    id: "core-cs",
    title: "Core CS",
    code: "FOUNDATION",
    description: "Foundational theory powering reliable software engineering.",
    color: "#8B5CF6",
    skills: [
      {
        name: "Data Structures & Algorithms",
        iconKey: "network",
        relatedProjects: ["BusMind", "Banking Transaction System"],
        relatedCategories: ["programming"],
      },
      {
        name: "Object-Oriented Programming",
        iconKey: "boxes",
        relatedProjects: ["Banking Transaction System", "Student Markbook"],
        relatedCategories: ["programming"],
      },
      {
        name: "Operating Systems",
        iconKey: "cpu",
        relatedProjects: [],
        relatedCategories: ["programming"],
      },
      {
        name: "Computer Networks",
        iconKey: "wifi",
        relatedProjects: ["BusMind"],
        relatedCategories: ["tools"],
      },
      {
        name: "DBMS",
        iconKey: "hard-drive",
        relatedProjects: ["BusMind", "Student Markbook"],
        relatedCategories: ["databases"],
      },
    ],
  },
  {
    id: "tools",
    title: "Dev Tools",
    code: "WORKFLOW",
    description: "Everyday tools for version control, deployment, and design.",
    color: "#4338CA",
    skills: [
      {
        name: "Git",
        iconKey: "git-branch",
        relatedProjects: ["BusMind"],
        relatedCategories: ["programming", "frontend"],
      },
      {
        name: "GitHub",
        iconKey: "github",
        relatedProjects: ["BusMind"],
        relatedCategories: ["frontend"],
      },
      {
        name: "VS Code",
        iconKey: "square-terminal",
        relatedProjects: [
          "BusMind",
          "Inventory & Stock Management",
          "Banking Transaction System",
          "Student Markbook",
        ],
        relatedCategories: ["programming", "frontend"],
      },
      {
        name: "Vercel",
        iconKey: "triangle",
        relatedProjects: ["BusMind"],
        relatedCategories: ["frontend"],
      },
      {
        name: "Figma",
        iconKey: "pen-tool",
        relatedProjects: ["BusMind"],
        relatedCategories: ["frontend"],
      },
    ],
  },
];

export const LEETCODE_TOPICS = [
  "Arrays and Strings",
  "Sliding Window",
  "Binary Search",
  "Linked Lists",
  "Trees",
  "Dynamic Programming",
  "Greedy Algorithms",
  "Stacks and Queues",
];

export const HOBBIES = {
  edits: [] as { src: string; title: string; description?: string; poster?: string }[],
  sketches: [] as { src: string; title: string; description?: string; width: number; height: number }[],
  videoEditing: {
    title: "Video Editor",
    tool: "Alight Motion",
    description:
      "I enjoy turning individual clips into visual stories through timing, transitions and motion design.",
    tracks: [
      { label: "V2 · Motion Graphics", start: 18, width: 52, color: "#8B5CF6" },
      { label: "V1 · Main Sequence", start: 4, width: 88, color: "#515ADA" },
      { label: "FX · Keyframe Curve", start: 26, width: 46, color: "#3730A3" },
      { label: "A1 · Beat Sync Track", start: 4, width: 92, color: "#6366F1" },
    ],
  },
  sketching: {
    title: "Sketch Artist",
    description:
      "Sketching helps me slow down, observe details and explore ideas through lines, shadows and composition.",
  },
};
