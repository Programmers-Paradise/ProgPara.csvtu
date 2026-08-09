"use client";

import React, { useState } from "react";
import {
  Search,
  Users,
  BrainCircuit,
  Code2,
  ShieldCheck,
  Cpu,
  Palette,
  ChevronRight,
  X,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Server,
  Zap,
  Calendar,
  Send,
  Flame,
  Terminal,
  Activity,
  Award,
  Layers,
  Lock,
  Compass,
  Check,
} from "lucide-react";
import { LinkedinIcon, InstagramIcon, GithubIcon } from "@/components/Icons";

export interface ClubMember {
  name: string;
  role: string;
  year: string;
  image: string;
  linkedin?: string;
  github?: string;
  badge?: string;
}

export interface DedicatedClub {
  id: string;
  sectionId: string;
  name: string;
  shortCode: string;
  tagline: string;
  categoryLabel: string;
  logo: string;
  accentColor: string;
  borderColor: string;
  badge: string;
  summary: string;
  detailedDescription: string;
  features: string[];
  techStack: string[];
  meetingSchedule: string;
  stats: {
    membersCount: number;
    activeProjects: number;
    workshops: number;
    rankOrMetric: string;
  };
  lead: {
    name: string;
    role: string;
    image: string;
    linkedin: string;
    github: string;
  };
  coLead?: {
    name: string;
    role: string;
    image: string;
    linkedin?: string;
  };
  members: ClubMember[];
  upcomingEvents: {
    title: string;
    date: string;
    type: string;
  }[];
  activeProjectsList: {
    title: string;
    desc: string;
    status: string;
  }[];
  terminalSnippet: {
    header: string;
    lines: string[];
  };
}

const dedicatedClubsData: DedicatedClub[] = [
  {
    id: "gnosvia",
    sectionId: "club-gnosvia",
    name: "GNOSVIA - AI & DATA INTELLIGENCE LAB",
    shortCode: "GNOSVIA // AI-LAB",
    tagline: "Pioneering Machine Intelligence, LLM Agents & Computer Vision Systems",
    categoryLabel: "Artificial Intelligence & Neural Networks",
    logo: "/club-logo/gnosvia.png",
    accentColor: "#06B6D4",
    borderColor: "#0891B2",
    badge: "HIGH PRIORITY LAB",
    summary:
      "GNOSVIA bridges theoretical machine learning with production campus solutions — building automated code judges, neural invigilation systems, and custom CSVTU assistant chatbots.",
    detailedDescription:
      "GNOSVIA is the dedicated Artificial Intelligence and Machine Learning wing of ProgPara Technical Society. Members explore deep learning, natural language processing, computer vision, data pipelines (MLOps), and fine-tuning open-source foundation models like LLaMA and Mistral for academic utility.",
    features: [
      "Automated Programming Evaluation Engines",
      "Computer Vision Attendance & Invigilation",
      "LLM Campus Assistant Chatbots",
      "MLOps & Neural Model Deployment",
    ],
    techStack: ["Python", "PyTorch", "TensorFlow", "OpenCV", "FastAPI", "LangChain", "HuggingFace", "NumPy"],
    meetingSchedule: "Every Sunday @ 3:00 PM (AI Research Lab)",
    stats: {
      membersCount: 45,
      activeProjects: 7,
      workshops: 16,
      rankOrMetric: "99.4% Accuracy",
    },
    lead: {
      name: "ABHAY SINGH",
      role: "AI/ML LEAD & SECRETARY",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/abhaysingh22/",
      github: "https://github.com/",
    },
    coLead: {
      name: "RITIKA GAUTAM",
      role: "NLP & AI MENTOR",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/ritika-gautam-361867325/",
    },
    members: [
      {
        name: "Abhay Singh",
        role: "AI/ML Lead & Secretary",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
        badge: "SECRETARY",
        linkedin: "https://www.linkedin.com/in/abhaysingh22/",
      },
      {
        name: "Ritika Gautam",
        role: "NLP & AI Mentor",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
        badge: "MENTOR",
      },
      {
        name: "Priyanshu Sahu",
        role: "Computer Vision Specialist",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Tanmay Mishra",
        role: "MLOps Pipeline Engineer",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Divya Gupta",
        role: "Data Science Analyst",
        year: "2nd Year / SE",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Harsh Vardhan",
        role: "Neural Network Dev",
        year: "2nd Year / SE",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      },
    ],
    upcomingEvents: [
      { title: "Building Autonomous LLM Agents with LangChain", date: "Aug 20, 2026", type: "Workshop" },
      { title: "AI Automated Code Judge System Launch", date: "Sep 10, 2026", type: "Product Launch" },
    ],
    activeProjectsList: [
      { title: "AI Automated Code Judge", desc: "Automated test-case evaluation engine for contests", status: "STAGING" },
      { title: "CSVTU Smart Query Agent", desc: "Retrieval Augmented Generation (RAG) university assistant", status: "PRODUCTION" },
      { title: "Facial Invigilation System", desc: "Edge AI computer vision for exam authentication", status: "DEVELOPMENT" },
    ],
    terminalSnippet: {
      header: "GNOSVIA NEURAL PIPELINE EXECUTION",
      lines: [
        "$ python -m gnosvia.neural_judge --eval-submission #8941",
        ">> LOADED MODEL: LLaMA-3.1-8B-Instruct (Quantized 4-bit)",
        ">> PARSING CODE AST & EXECUTING ISOLATED SANDBOX...",
        ">> TEST CASES PASSED: 42/42 | MEMORY: 14.2MB | TIME: 8ms",
        "[SUCCESS] SUBMISSION VERIFIED WITH ZERO ANOMALIES",
      ],
    },
  },
  {
    id: "nextronix",
    sectionId: "club-nextronix",
    name: "NEXTRONIX - CLOUD, DEVOPS & HARDWARE WING",
    shortCode: "NEXTRONIX // DEV-SYS",
    tagline: "Architecting High-Availability Infrastructure, Docker Kubernetes Clusters & IoT Hardware",
    categoryLabel: "Cloud Architecture & Hardware Engineering",
    logo: "/club-logo/nextronix.png",
    accentColor: "#10B981",
    borderColor: "#059669",
    badge: "INFRASTRUCTURE CORE",
    summary:
      "NEXTRONIX handles Linux server hosting, container orchestration, microservices, zero-downtime CI/CD automation, and IoT hardware integration for CSVTU.",
    detailedDescription:
      "NEXTRONIX is the system engineering backbone of PPTS. Members manage physical servers, Docker containers, Kubernetes clusters, Nginx load balancers, SSL infrastructure, microcontrollers, and automated deployment pipelines for all CSVTU digital services.",
    features: [
      "Zero-Downtime CI/CD Automated Pipelines",
      "Docker & Kubernetes Container Orchestration",
      "Embedded Hardware & IoT Sensor Networks",
      "High-Availability Nginx & Reverse Proxies",
    ],
    techStack: ["Docker", "Kubernetes", "Linux", "GitHub Actions", "Nginx", "Terraform", "Arduino", "AWS"],
    meetingSchedule: "Every Saturday @ 4:00 PM (Server & Hardware Lab)",
    stats: {
      membersCount: 38,
      activeProjects: 5,
      workshops: 12,
      rankOrMetric: "99.9% Uptime",
    },
    lead: {
      name: "OMENDRA NAHARWAL",
      role: "DEVOPS & SECURITY HEAD",
      image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/omendra-naharwal/",
      github: "https://github.com/",
    },
    coLead: {
      name: "PRADEEP KUMAR",
      role: "CLOUD ARCHITECT",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    },
    members: [
      {
        name: "Omendra Naharwal",
        role: "DevOps & Security Head",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        badge: "CLUB LEAD",
        linkedin: "https://www.linkedin.com/in/omendra-naharwal/",
      },
      {
        name: "Pradeep Kumar",
        role: "Cloud Architect",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        badge: "CO-LEAD",
      },
      {
        name: "Yash Sharma",
        role: "Linux SysAdmin",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Ananya Verma",
        role: "CI/CD Pipeline Specialist",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Devendra Patel",
        role: "Server Security Specialist",
        year: "2nd Year / SE",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Sneha Roy",
        role: "Kubernetes Engineer",
        year: "2nd Year / SE",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      },
    ],
    upcomingEvents: [
      { title: "Hands-on Docker & Microservices Bootcamp", date: "Aug 16, 2026", type: "Bootcamp" },
      { title: "Zero-Downtime Server Deployment Sprint", date: "Sep 02, 2026", type: "Hackathon" },
    ],
    activeProjectsList: [
      { title: "CSVTU Gateway Proxy", desc: "High-concurrency Nginx load balancer with SSL auto-renewal", status: "PRODUCTION" },
      { title: "Campus Laundry IoT Monitor", desc: "Hardware sensor nodes for machine cycle monitoring", status: "STAGING" },
      { title: "Automated Hostel Allocation Nodes", desc: "Distributed database indexing for fast hostel booking", status: "PRODUCTION" },
    ],
    terminalSnippet: {
      header: "NEXTRONIX KUBERNETES TELEMETRY",
      lines: [
        "$ kubectl get pods -n ppts-production -o wide",
        ">> ppts-api-node-7d9a8f  RUNNING  3/3  UPTIME: 142 days",
        ">> ppts-db-cluster-0    RUNNING  1/1  CPU: 4%  MEM: 2.1Gi",
        ">> nginx-ingress-controller  HEALTHY  CONNECTIONS: 4,892/s",
        "[STATUS] ALL NODES OPERATING AT 99.99% HEALTH INDEX",
      ],
    },
  },
  {
    id: "ace",
    sectionId: "club-ace",
    name: "ACE - COMPETITIVE PROGRAMMING & ALGO SQUAD",
    shortCode: "ACE // CODE-X",
    tagline: "Mastering Data Structures, Dynamic Programming & ICPC Contest Strategy",
    categoryLabel: "Competitive Programming & Problem Solving",
    logo: "/club-logo/Ace.png",
    accentColor: "#F59E0B",
    borderColor: "#D97706",
    badge: "CONTEST READY",
    summary:
      "ACE (Association of Coding Engineers) fosters algorithmic mastery, hosting weekly contests, training ICPC teams, and solving complex algorithmic challenges.",
    detailedDescription:
      "ACE is dedicated to sharpening logic, graph theory, dynamic programming, segment trees, and mathematical computation. Members represent CSVTU in ICPC regionals, Codeforces divisions, CodeChef competitions, and national hackathons.",
    features: [
      "Weekly ProgPara Code Clash Contests",
      "ICPC & Codeforces Division Mentorship",
      "Advanced Graph & Dynamic Programming Labs",
      "Speed Coding & Optimization Masterclasses",
    ],
    techStack: ["C++20", "Java", "Python", "Data Structures", "Graph Theory", "Dynamic Programming", "Segment Trees"],
    meetingSchedule: "Every Sunday @ 10:00 AM (Algorithm Arena)",
    stats: {
      membersCount: 40,
      activeProjects: 3,
      workshops: 18,
      rankOrMetric: "ICPC Regionalists",
    },
    lead: {
      name: "RISHAB BHAMBOO",
      role: "CODING SPECIALIST & MENTOR",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/rishabh-singh-bhambhoo-99b389321/",
      github: "https://github.com/",
    },
    coLead: {
      name: "ABHAY SINGH",
      role: "ALGO STRATEGIST",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    },
    members: [
      {
        name: "Rishab Bhamboo",
        role: "Coding Specialist & Mentor",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "CLUB LEAD",
        linkedin: "https://www.linkedin.com/in/rishabh-singh-bhambhoo-99b389321/",
      },
      {
        name: "Abhay Singh",
        role: "Algo Strategist",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Utkarsh Pandey",
        role: "Graph Theory Lead",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Shruti Agrawal",
        role: "Math & Combinatorics Specialist",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Aman Tiwari",
        role: "Dynamic Programming Head",
        year: "2nd Year / SE",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      },
    ],
    upcomingEvents: [
      { title: "Weekly ProgPara ACE Code Clash #42", date: "Aug 17, 2026", type: "Contest" },
      { title: "ICPC Regional Prep Bootcamp", date: "Sep 05, 2026", type: "Bootcamp" },
    ],
    activeProjectsList: [
      { title: "ACE Problem Set Archive", desc: "Curated 500+ CSVTU algorithmic problem repository", status: "LIVE" },
      { title: "Algo Visualizer Engine", desc: "Interactive graph & tree algorithm visualizer for students", status: "PRODUCTION" },
      { title: "ICPC Team Arena Portal", desc: "Real-time team contest environment simulation", status: "ACTIVE" },
    ],
    terminalSnippet: {
      header: "ACE CONTEST JUDGE FEED",
      lines: [
        "$ g++ -O3 solution.cpp -o main && ./main < input.txt",
        ">> EXECUTING DIJKSTRA SHORTED PATH WITH BINARY HEAP...",
        ">> COMPLEXITY: O((V + E) log V) | RUNTIME: 4ms | RAM: 1.2MB",
        ">> VERIFYING AGAINST 100 HIDDEN TESTCASES...",
        "[ACCEPTED] VERDICT: ACCEPTED (100/100 PTS)",
      ],
    },
  },
  {
    id: "aegis",
    sectionId: "club-aegis",
    name: "AEGIS - CYBERSEC & ETHICAL HACKING GUILD",
    shortCode: "AEGIS // CIPHER-SEC",
    tagline: "Conducting Vulnerability Assessments, Zero-Trust Audits & CTF Competitions",
    categoryLabel: "Information Security & Penetration Testing",
    logo: "/club-logo/aegis.png",
    accentColor: "#8B5CF6",
    borderColor: "#7C3AED",
    badge: "DEFENSE LAB",
    summary:
      "AEGIS protects digital infrastructure, audits campus applications, conducts web application penetration tests, and competes in national Capture The Flag (CTF) events.",
    detailedDescription:
      "AEGIS is the cybersecurity and defensive engineering guild of ProgPara Technical Society. Members master network protocol analysis, reverse engineering, web security (OWASP Top 10), cryptography, binary exploitation, and zero-trust architecture.",
    features: [
      "Web Application Penetration Testing",
      "Network Audits & Wireshark Traffic Inspection",
      "Intra-College CTF Hacking Competitions",
      "Zero-Trust Security & API Audit RFCs",
    ],
    techStack: ["Wireshark", "Burp Suite", "Python", "Metasploit", "Cryptography", "Linux Security", "Kali Linux"],
    meetingSchedule: "Every Wednesday @ 5:30 PM (Cyber Security Lab)",
    stats: {
      membersCount: 30,
      activeProjects: 4,
      workshops: 14,
      rankOrMetric: "Top 10 CTF Teams",
    },
    lead: {
      name: "OMENDRA NAHARWAL",
      role: "SECURITY HEAD",
      image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/omendra-naharwal/",
      github: "https://github.com/",
    },
    coLead: {
      name: "RISHAB BHAMBOO",
      role: "PENETRATION TESTER",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    },
    members: [
      {
        name: "Omendra Naharwal",
        role: "Security Head",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        badge: "SECURITY HEAD",
      },
      {
        name: "Rishab Bhamboo",
        role: "Penetration Tester",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "MENTOR",
      },
      {
        name: "Vikramaditya",
        role: "CTF Team Captain",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Neha Thakur",
        role: "Web Security Analyst",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Aditya Sahu",
        role: "Network Auditor",
        year: "2nd Year / SE",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
      },
    ],
    upcomingEvents: [
      { title: "CSVTU AEGIS Intra-College CTF 2026", date: "Aug 28, 2026", type: "CTF Competition" },
      { title: "Ethical Hacking & Web Audit Masterclass", date: "Sep 18, 2026", type: "Workshop" },
    ],
    activeProjectsList: [
      { title: "Campus Web Vulnerability Scanner", desc: "Automated security audit bot for CSVTU subdomains", status: "ACTIVE" },
      { title: "AEGIS CTF Platform", desc: "Internal Capture The Flag challenge portal", status: "PRODUCTION" },
      { title: "Zero-Trust API Gateway", desc: "Encrypted token authentication for student microservices", status: "STAGING" },
    ],
    terminalSnippet: {
      header: "AEGIS SECURITY AUDIT STREAM",
      lines: [
        "$ nmap -sV -sC --script=vuln portal.csvtu.ac.in",
        ">> INITIATING PORT SCAN & TLS CERTIFICATE VALIDATION...",
        ">> HTTP HEADERS CHECKED: HSTS ENABLED, CSP SECURE",
        ">> ZERO CRITICAL VULNERABILITIES DETECTED ON PUBLIC SURFACE",
        "[AUDIT PASSED] AEGIS CIPHER DEFENSE ACTIVE",
      ],
    },
  },
  {
    id: "matrix",
    sectionId: "club-matrix",
    name: "MATRIX - UI/UX & CREATIVE TECH STUDIO",
    shortCode: "MATRIX // DESIGN-GUILD",
    tagline: "Crafting High-Fidelity UI Wireframes, Design Systems & 3D Interactive Web Experiences",
    categoryLabel: "Creative Design & Frontend Engineering",
    logo: "/club-logo/Matrix.png",
    accentColor: "#EC4899",
    borderColor: "#DB2777",
    badge: "CREATIVE HUB",
    summary:
      "MATRIX defines the visual interface and interactive experiences of PPTS applications. Members craft responsive UI design systems, 3D graphics, micro-animations, and modern web platforms.",
    detailedDescription:
      "MATRIX bridges art and code. Members create unified design systems in Figma, build interactive 3D web scenes using Three.js and Spline, architect responsive Tailwind CSS component libraries, and craft engaging user experiences for CSVTU digital applications.",
    features: [
      "Figma Enterprise Design Systems & Tokens",
      "Interactive 3D Web Graphics & Three.js",
      "Framer Motion Micro-Animations",
      "Full-Stack Web Interface Development",
    ],
    techStack: ["Figma", "Framer", "Next.js 16", "Three.js", "Tailwind CSS", "Spline 3D", "TypeScript"],
    meetingSchedule: "Every Thursday @ 4:30 PM (Design Studio)",
    stats: {
      membersCount: 35,
      activeProjects: 8,
      workshops: 15,
      rankOrMetric: "Best UI Award",
    },
    lead: {
      name: "SIMRAN SINGH",
      role: "DESIGN & WEB HEAD",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/simran-singh-921a83295/",
      github: "https://github.com/",
    },
    coLead: {
      name: "RITIKA GAUTAM",
      role: "CREATIVE DIRECTOR",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    },
    members: [
      {
        name: "Simran Singh",
        role: "Design & Web Head",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        badge: "DESIGN HEAD",
      },
      {
        name: "Ritika Gautam",
        role: "Creative Director",
        year: "4th Year / BE",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Riya Soni",
        role: "UI Systems Designer",
        year: "3rd Year / TE",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Varun Kaushik",
        role: "3D Motion Designer",
        year: "2nd Year / SE",
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
      },
    ],
    upcomingEvents: [
      { title: "Figma Design Systems & Variables Workshop", date: "Aug 22, 2026", type: "Workshop" },
      { title: "Web UI Design Showcase & Critique", date: "Sep 12, 2026", type: "Showcase" },
    ],
    activeProjectsList: [
      { title: "PPTS Design System v2", desc: "Unified Tailwind & Figma design token library", status: "PRODUCTION" },
      { title: "CSVTU 3D Campus Experience", desc: "Interactive WebGL 3D campus map exploration", status: "DEVELOPMENT" },
      { title: "Events Portal UI Redesign", desc: "Glassmorphic motion interface for university events", status: "LIVE" },
    ],
    terminalSnippet: {
      header: "MATRIX COMPONENT TOKENS INSPECTOR",
      lines: [
        "$ npx matrix-ds inspect --theme dark",
        ">> TOKEN: --color-accent-purple: #7C3AED",
        ">> TOKEN: --surface-card: rgba(18, 17, 26, 0.95)",
        ">> BACKDROP BLUR: 24px | BORDER: 2px solid #7C3AED60",
        "[BUILD] RENDERED 64 RESPONSIVE COMPONENT VARIATIONS",
      ],
    },
  },
];

export function ClubsSection() {
  const [applyClub, setApplyClub] = useState<DedicatedClub | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantYear, setApplicantYear] = useState("1st Year");
  const [applicantReason, setApplicantReason] = useState("");
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;
    setApplicationSubmitted(true);
    setTimeout(() => {
      setApplicationSubmitted(false);
      setApplyClub(null);
      setApplicantName("");
      setApplicantEmail("");
      setApplicantReason("");
    }, 2500);
  };

  return (
    <div id="clubs" className="w-full flex flex-col items-center">
      {/* Top Main Section Header */}
      <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 pt-16 pb-10 border-t border-[#7C3AED]/20">
        <div className="w-20 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-6 rounded-full shadow-sm" />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#7C3AED]/15 border border-[#7C3AED]/30 rounded-lg text-[#C4B5FD] font-mono text-xs font-bold uppercase mb-3">
              <Zap className="w-3.5 h-3.5 text-[#A78BFA]" />
              <span>SOCIETY CHAPTERS & DEDICATED WINGS</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[0.9] text-[#F5F3FF]">
              OFFICIAL <span className="text-[#A78BFA]">SOCIETY CLUBS</span>
            </h2>
          </div>
          <p className="text-[#9C94B8] text-sm sm:text-base max-w-xl font-medium leading-relaxed text-left">
            ProgPara Technical Society houses 5 dedicated technical wings. Each club has its own charter, domain leads, specialized tech stack, active member roster, live projects, and hands-on sessions.
          </p>
        </div>

        {/* Floating Jump Navigation Strip for the 5 Clubs */}
        <div className="mt-10 bg-[#12111A] border-2 border-[#7C3AED]/40 p-4 rounded-2xl shadow-2xl flex flex-wrap items-center justify-center gap-3">
          <span className="font-mono text-xs text-[#A78BFA] font-bold uppercase tracking-wider mr-2">
            JUMP TO CLUB SECTION:
          </span>
          {dedicatedClubsData.map((club) => (
            <a
              key={club.id}
              href={`#${club.sectionId}`}
              className="flex items-center gap-2 bg-[#1A1729] hover:bg-[#7C3AED] text-[#F5F3FF] hover:text-white px-4 py-2 rounded-xl border border-[#7C3AED]/40 font-mono text-xs font-black uppercase transition-all shadow-md hover:scale-105"
            >
              <img src={club.logo} alt={club.name} className="w-5 h-5 object-contain" />
              <span>{club.id}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Render Each Club's Dedicated Full-Width Section */}
      <div className="w-full flex flex-col gap-20 py-8">
        {dedicatedClubsData.map((club, index) => {
          return (
            <section
              key={club.id}
              id={club.sectionId}
              className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-16 scroll-mt-24 border-t-2 border-dashed border-[#7C3AED]/25"
            >
              {/* Club Header Banner with macOS Window Chrome */}
              <div className="bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden text-left mb-12">
                {/* Accent Top Border Bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: club.accentColor }}
                />

                {/* Window Chrome Control Bar */}
                <div className="flex items-center justify-between gap-4 mb-8 border-b border-[#7C3AED]/20 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                    <span className="ml-3 font-mono text-xs font-black text-[#A78BFA] uppercase tracking-widest">
                      {club.shortCode} // OFFICIAL CHAPTER SECTION 0{index + 1}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase px-3 py-1 rounded bg-[#A33B3C] text-white border border-white/20">
                    {club.badge}
                  </span>
                </div>

                {/* Main Hero Header inside Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A1729] rounded-lg border border-[#7C3AED]/40 text-[#C4B5FD] font-mono text-xs font-bold uppercase">
                      <span>{club.categoryLabel}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-2xl bg-[#1A1729] border-2 border-[#7C3AED]/60 p-3 flex items-center justify-center shrink-0 shadow-[0_0_25px_rgba(124,58,237,0.3)]">
                        <img
                          src={club.logo}
                          alt={`${club.name} logo`}
                          className="w-full h-full object-contain filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
                        />
                      </div>
                      <h3 className="text-3xl sm:text-5xl font-black uppercase text-[#F5F3FF] tracking-tight leading-none">
                        {club.name}
                      </h3>
                    </div>

                    <p className="text-base sm:text-xl font-bold text-[#A78BFA] leading-snug">
                      &quot;{club.tagline}&quot;
                    </p>

                    <p className="text-sm text-[#9C94B8] font-medium leading-relaxed max-w-3xl">
                      {club.detailedDescription}
                    </p>

                    {/* Features Bullet List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {club.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs font-mono text-[#F5F3FF]">
                          <Check className="w-4 h-4 text-[#27C93F] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Side Stats & Quick Apply Box */}
                  <div className="lg:col-span-4 bg-[#1A1729] border border-[#7C3AED]/40 p-6 rounded-2xl space-y-6 text-center">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#12111A] p-3 rounded-xl border border-[#7C3AED]/30">
                        <p className="text-2xl font-black font-mono text-[#F5F3FF]">
                          {club.stats.membersCount}
                        </p>
                        <p className="text-[10px] font-mono text-[#A78BFA] uppercase font-bold">
                          ACTIVE MEMBERS
                        </p>
                      </div>
                      <div className="bg-[#12111A] p-3 rounded-xl border border-[#7C3AED]/30">
                        <p className="text-2xl font-black font-mono text-[#F5F3FF]">
                          {club.stats.activeProjects}
                        </p>
                        <p className="text-[10px] font-mono text-[#A78BFA] uppercase font-bold">
                          LIVE PROJECTS
                        </p>
                      </div>
                      <div className="bg-[#12111A] p-3 rounded-xl border border-[#7C3AED]/30">
                        <p className="text-2xl font-black font-mono text-[#F5F3FF]">
                          {club.stats.workshops}+
                        </p>
                        <p className="text-[10px] font-mono text-[#A78BFA] uppercase font-bold">
                          WORKSHOPS
                        </p>
                      </div>
                      <div className="bg-[#12111A] p-3 rounded-xl border border-[#7C3AED]/30">
                        <p className="text-xs font-black font-mono text-[#27C93F] uppercase mt-1">
                          {club.stats.rankOrMetric}
                        </p>
                        <p className="text-[10px] font-mono text-[#A78BFA] uppercase font-bold mt-1">
                          BENCHMARK
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 space-y-2">
                      <button
                        onClick={() => setApplyClub(club)}
                        className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-mono text-xs font-black uppercase py-3 rounded-xl border border-[#A78BFA] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>APPLY TO JOIN {club.id.toUpperCase()}</span>
                      </button>
                      <p className="text-[10px] font-mono text-[#9C94B8]">
                        📅 {club.meetingSchedule}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid Section: Terminal Output + Active Projects + Tech Stack */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 text-left">
                {/* Left: Terminal Output Box */}
                <div className="lg:col-span-7 bg-[#0A0A0F] border-2 border-[#7C3AED]/40 rounded-2xl p-6 shadow-xl space-y-3 font-mono">
                  <div className="flex items-center justify-between border-b border-[#7C3AED]/30 pb-3 mb-2">
                    <div className="flex items-center gap-2 text-xs text-[#A78BFA] font-bold">
                      <Terminal className="w-4 h-4 text-[#7C3AED]" />
                      <span>{club.terminalSnippet.header}</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-[#27C93F] animate-ping" />
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {club.terminalSnippet.lines.map((line, lIdx) => (
                      <p
                        key={lIdx}
                        className={
                          lIdx === 0
                            ? "text-[#C4B5FD] font-bold"
                            : line.startsWith("[")
                            ? "text-[#27C93F] font-bold"
                            : "text-[#9C94B8]"
                        }
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Right: Live Projects & Tech Stack */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Live Projects Box */}
                  <div className="bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-2xl p-5 shadow-xl">
                    <h4 className="font-mono text-xs font-black uppercase text-[#A78BFA] mb-4 flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      <span>ACTIVE CHAPTER PROJECTS</span>
                    </h4>
                    <div className="space-y-3">
                      {club.activeProjectsList.map((proj, pIdx) => (
                        <div
                          key={pIdx}
                          className="bg-[#1A1729] border border-[#7C3AED]/30 p-3 rounded-xl flex items-center justify-between"
                        >
                          <div>
                            <p className="text-xs font-bold text-[#F5F3FF] uppercase">
                              {proj.title}
                            </p>
                            <p className="text-[10px] text-[#9C94B8] font-mono">{proj.desc}</p>
                          </div>
                          <span className="text-[9px] font-mono font-extrabold px-2 py-0.5 rounded bg-[#7C3AED]/20 text-[#C4B5FD] border border-[#7C3AED]/40 shrink-0">
                            {proj.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-2xl p-5 shadow-xl">
                    <h4 className="font-mono text-xs font-black uppercase text-[#A78BFA] mb-3 flex items-center gap-2">
                      <Layers className="w-4 h-4" />
                      <span>TECHNOLOGY STACK & TOOLS</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {club.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="bg-[#1A1729] text-[#F5F3FF] text-xs font-mono font-bold px-3 py-1.5 rounded-lg border border-[#7C3AED]/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Members Roster Section inside Dedicated Club Block */}
              <div className="bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-3xl p-6 sm:p-8 text-left shadow-2xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 border-b border-[#7C3AED]/20 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#A78BFA]" />
                      <h4 className="text-xl font-black uppercase text-[#F5F3FF] tracking-tight">
                        {club.name} — MEMBER ROSTER ({club.members.length})
                      </h4>
                    </div>
                    <p className="text-xs text-[#9C94B8] font-mono mt-1">
                      Active student leaders, domain specialists, and mentors shaping this wing.
                    </p>
                  </div>
                  <button
                    onClick={() => setApplyClub(club)}
                    className="bg-[#1A1729] hover:bg-[#7C3AED] text-[#C4B5FD] hover:text-white px-4 py-2 rounded-xl border border-[#7C3AED]/40 font-mono text-xs font-bold uppercase transition-all flex items-center gap-2 cursor-pointer shrink-0"
                  >
                    <span>JOIN THIS ROSTER</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Grid of Members Cards with macOS Window Aesthetic */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {club.members.map((mem, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-[#1A1729] border border-[#7C3AED]/40 rounded-xl p-3 flex flex-col justify-between hover:border-[#A78BFA] transition-all group"
                    >
                      <div>
                        {/* Member Image Box */}
                        <div className="w-full aspect-square rounded-lg overflow-hidden mb-3 border border-[#7C3AED]/30 bg-[#0A0A0F] relative">
                          <img
                            src={mem.image}
                            alt={mem.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {mem.badge && (
                            <span className="absolute top-1 right-1 bg-[#7C3AED] text-white text-[8px] font-mono font-black px-1.5 py-0.5 rounded shadow">
                              {mem.badge}
                            </span>
                          )}
                        </div>

                        {/* Name & Role */}
                        <h5 className="text-xs font-extrabold text-[#F5F3FF] uppercase leading-tight truncate">
                          {mem.name}
                        </h5>
                        <p className="text-[10px] font-mono text-[#A78BFA] font-bold uppercase truncate mt-0.5">
                          {mem.role}
                        </p>
                        <p className="text-[9px] font-mono text-[#9C94B8] uppercase mt-0.5">
                          {mem.year}
                        </p>
                      </div>

                      {mem.linkedin && mem.linkedin !== "#" && (
                        <div className="pt-2 mt-2 border-t border-[#7C3AED]/20">
                          <a
                            href={mem.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex text-[#0A66C2] bg-[#12111A] p-1 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                          >
                            <LinkedinIcon className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Propose Charter Banner */}
      <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-12">
        <div className="bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#7C3AED]/20 text-[#A78BFA] rounded-md font-mono text-[11px] font-bold uppercase mb-3 border border-[#7C3AED]/40">
              <Flame className="w-3.5 h-3.5 text-[#FF5F56]" />
              <span>INTER-DISCIPLINARY COLLABORATION</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight mb-3">
              WANT TO PROPOSE A NEW TECHNICAL CHAPTER?
            </h3>
            <p className="text-sm text-[#9C94B8] font-medium leading-relaxed">
              ProgPara Technical Society supports new student initiatives. If you want to start a specialized chapter for Quantum Computing, Blockchain, Robotics, or Game Dev, submit your proposal to our board.
            </p>
          </div>

          <a
            href="#footer"
            className="inline-flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-mono text-xs font-black uppercase px-6 py-3.5 rounded-xl border border-[#A78BFA] shadow-[4px_4px_0px_0px_#1A1729] transition-all hover:translate-y-[-2px] shrink-0"
          >
            <span>SUBMIT CHAPTER PROPOSAL</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* APPLICATION MODAL */}
      {applyClub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#12111A] border-2 border-[#7C3AED] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <div className="flex items-center justify-between mb-5 border-b border-[#7C3AED]/20 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={applyClub.logo}
                  alt={applyClub.name}
                  className="w-8 h-8 object-contain rounded-lg bg-[#1A1729] p-1 border border-[#7C3AED]/40"
                />
                <h3 className="font-mono text-sm font-black text-[#F5F3FF] uppercase tracking-wider">
                  APPLY TO JOIN {applyClub.shortCode}
                </h3>
              </div>
              <button
                onClick={() => setApplyClub(null)}
                className="text-[#9C94B8] hover:text-white bg-[#1A1729] p-1.5 rounded-lg border border-[#7C3AED]/30 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {applicationSubmitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#27C93F] mx-auto animate-bounce" />
                <h4 className="text-xl font-black uppercase text-[#F5F3FF]">
                  APPLICATION SUBMITTED!
                </h4>
                <p className="text-xs text-[#9C94B8] max-w-xs mx-auto font-mono">
                  Your interest to join <strong className="text-[#A78BFA]">{applyClub.name}</strong> has been logged. The Club Lead ({applyClub.lead.name}) will reach out via email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <p className="text-xs text-[#9C94B8]">
                  Fill out this application to join <strong className="text-[#F5F3FF]">{applyClub.name}</strong>. Members get access to internal repositories, workshops, and production projects.
                </p>

                <div>
                  <label className="block font-mono text-[10px] font-bold text-[#A78BFA] uppercase mb-1">
                    FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full bg-[#1A1729] border border-[#7C3AED]/40 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none focus:border-[#A78BFA] font-medium"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold text-[#A78BFA] uppercase mb-1">
                    COLLEGE EMAIL / ROLL NO. *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul.cs23@csvtu.ac.in"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="w-full bg-[#1A1729] border border-[#7C3AED]/40 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none focus:border-[#A78BFA] font-medium"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold text-[#A78BFA] uppercase mb-1">
                    ACADEMIC YEAR *
                  </label>
                  <select
                    value={applicantYear}
                    onChange={(e) => setApplicantYear(e.target.value)}
                    className="w-full bg-[#1A1729] border border-[#7C3AED]/40 rounded-xl px-3 py-2.5 text-xs text-[#F5F3FF] focus:outline-none focus:border-[#A78BFA] font-medium"
                  >
                    <option value="1st Year">1st Year (FE)</option>
                    <option value="2nd Year">2nd Year (SE)</option>
                    <option value="3rd Year">3rd Year (TE)</option>
                    <option value="4th Year">4th Year (BE)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold text-[#A78BFA] uppercase mb-1">
                    WHY DO YOU WANT TO JOIN THIS CLUB? (OPTIONAL)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly state your interest or existing tech experience..."
                    value={applicantReason}
                    onChange={(e) => setApplicantReason(e.target.value)}
                    className="w-full bg-[#1A1729] border border-[#7C3AED]/40 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none focus:border-[#A78BFA] font-medium resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-mono text-xs font-black uppercase py-3 rounded-xl border border-[#A78BFA] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>SUBMIT CHAPTER APPLICATION</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
