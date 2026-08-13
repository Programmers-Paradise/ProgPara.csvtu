"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  ChevronRight,
  ChevronLeft,
  X,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Zap,
  Flame,
  Terminal,
  Activity,
  Layers,
  Check,
  Mail,
  ExternalLink,
  Copy,
  Send,
  FolderTree,
  Cpu,
  ArrowRight,
  Maximize2,
  Play,
  Code,
  Compass,
  GitBranch,
  Radio,
  ShieldCheck,
  Brain,
  Bot,
  Binary,
} from "lucide-react";
import { LinkedinIcon, InstagramIcon, GithubIcon } from "@/components/Icons";
import {
  AIRobotMascot,
  RoboticArmIllustration,
  CyberShieldLock,
  AlgoGraphChess,
  GitTreeOpenSource,
  DoodleTape,
  DoodleArrow,
  DoodleSparkle,
} from "@/components/DoodleIllustrations";

export interface ClubMember {
  name: string;
  role: string;
  year: string;
  image: string;
  email?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  badge?: string;
  batchYear?: "2024" | "2025" | "2026" | "2027";
  isPast?: boolean;
  imagePosition?: string; // Developer manual image position control e.g. "center top", "center 20%", "50% 30%", "left center"
  imageScale?: number; // Developer zoom scale control e.g. 1.0, 1.1, 1.2
}

export interface ClubOfficerInfo {
  name: string;
  role: string;
  image: string;
  email?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  imagePosition?: string; // Developer manual image position control e.g. "center top", "center 20%", "50% 30%", "left center"
  imageScale?: number; // Developer zoom scale control e.g. 1.0, 1.1, 1.2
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
  lead: ClubOfficerInfo;
  coLead?: ClubOfficerInfo;
  coLead2?: ClubOfficerInfo;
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

export const dedicatedClubsData: DedicatedClub[] = [
  {
    id: "gnosvia",
    sectionId: "club-gnosvia",
    name: "GNOSVIA",
    shortCode: "GNOSVIA // AI-ML",
    tagline: "Pioneering Machine Intelligence, Deep Learning & LLM Systems",
    categoryLabel: "Artificial Intelligence & Machine Learning",
    logo: "/club-logo/gnosvia.png",
    accentColor: "#06B6D4",
    borderColor: "#0891B2",
    badge: "AI & ML LAB",
    summary:
      "GNOSVIA is the dedicated Artificial Intelligence and Machine Learning wing of ProgPara Technical Society — building deep learning models, neural invigilation systems, and CSVTU assistant chatbots.",
    detailedDescription:
      "GNOSVIA is the AI and Machine Learning club of ProgPara Technical Society. Members explore deep learning, natural language processing, computer vision, data pipelines (MLOps), neural networks, and fine-tuning open-source foundation models like LLaMA and Mistral for campus and real-world applications.",
    features: [
      "Deep Learning & Neural Network Architecture",
      "Computer Vision & Image Processing",
      "LLM Fine-Tuning & Autonomous AI Agents",
      "MLOps & Automated Model Deployment",
    ],
    techStack: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "OpenCV",
      "FastAPI",
      "LangChain",
      "HuggingFace",
      "NumPy",
    ],
    meetingSchedule: "Every Sunday @ 3:00 PM (AI Research Lab)",
    stats: {
      membersCount: 45,
      activeProjects: 7,
      workshops: 16,
      rankOrMetric: "99.4% Accuracy",
    },
    lead: {
      name: "VANSH GUPTA",
      role: "GNOSVIA CLUB PRESIDENT",
      image: "/members/vansh_gupta.jpeg",
      linkedin: "",
      github: "",
      instagram: "",
      email: "vanshgupta7776@gmail.com",
      imagePosition: "center 30%",
      imageScale: 1, // Slight zoom to focus on the face
    },
    coLead: {
      name: "SRI SAI SOUMYAJIT",
      role: "VICE PRESIDENT (GNOSVIA)",
      image: "/members/SRI_SAI_SOUMYAJIT.png",
      linkedin: "https://www.linkedin.com/in/sri-sai-soumyajit-534394382/",
      github: "https://github.com/srisaisoumyajit-lgtm",
      instagram: "https://www.instagram.com/ro.ny2359/",
      email: "srisaisoumyajit@gmail.com",
      imagePosition: "center 30%",
    },
    members: [],
    upcomingEvents: [
      {
        title: "Building Autonomous LLM Agents with LangChain",
        date: "Aug 20, 2026",
        type: "Workshop",
      },
      {
        title: "AI Automated Code Judge System Launch",
        date: "Sep 10, 2026",
        type: "Product Launch",
      },
    ],
    activeProjectsList: [
      {
        title: "AI Automated Code Judge",
        desc: "Automated test-case evaluation engine for contests",
        status: "STAGING",
      },
      {
        title: "CSVTU Smart Query Agent",
        desc: "Retrieval Augmented Generation (RAG) university assistant",
        status: "PRODUCTION",
      },
      {
        title: "Facial Invigilation System",
        desc: "Edge AI computer vision for exam authentication",
        status: "DEVELOPMENT",
      },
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
    name: "NEXTRONIX",
    shortCode: "NEXTRONIX // ROBOTICS-IOT",
    tagline:
      "Innovating Embedded Systems, Autonomous Robotics & Smart IoT Networks",
    categoryLabel: "Robotics & Internet of Things (IoT)",
    logo: "/club-logo/nextronix.png",
    accentColor: "#10B981",
    borderColor: "#059669",
    badge: "ROBOTICS & IOT WING",
    summary:
      "NEXTRONIX is the Robotics and IoT club of ProgPara Technical Society — designing autonomous robotics, microcontroller firmware, custom PCB schematics, and smart IoT sensor networks.",
    detailedDescription:
      "NEXTRONIX is the dedicated Robotics and Internet of Things (IoT) wing of ProgPara Technical Society. Members build autonomous robotics systems, write low-level firmware for microcontrollers (ESP32, STM32, Arduino, Raspberry Pi), design PCB schematics in KiCad, and deploy smart hardware telemetry networks for campus automation.",
    features: [
      "Autonomous Robotics & Motor Control",
      "Microcontroller Firmware (ESP32 / STM32 / Arduino)",
      "Smart IoT Sensor Networks & Telemetry",
      "KiCad Schematic & PCB Layout Engineering",
    ],
    techStack: [
      "C/C++",
      "ESP32",
      "STM32",
      "Arduino",
      "Raspberry Pi",
      "ROS",
      "KiCad",
      "MQTT",
      "Python",
    ],
    meetingSchedule: "Every Saturday @ 4:00 PM (Robotics & IoT Workshop)",
    stats: {
      membersCount: 38,
      activeProjects: 6,
      workshops: 14,
      rankOrMetric: "100+ Hardware Builds",
    },
    lead: {
      name: "MANOJ KUMAR SINHA",
      role: "PRESIDENT - NEXTRONIX",
      image: "/members/monkey.jpg",
      linkedin: "",
      github: "",
      instagram: "",
      email: "",
    },
    coLead: {
      name: "SHIVAM TANDON",
      role: "VICE PRESIDENT (PR) - NEXTRONIX",
      image: "/members/shivam_tandon.jpg",
      linkedin: "https://www.linkedin.com/in/tshivam25",
      github: "https://github.com/tShivam25",
      instagram: "",
      email: "shivamtandonn@gmail.com",
    },
    coLead2: {
      name: "AMAN SONWANI",
      role: "VICE PRESIDENT (TECHNICAL) - NEXTRONIX",
      image: "/members/monkey.jpg",
      linkedin: "",
      github: "",
      instagram: "",
      email: "",
    },
    members: [],
    upcomingEvents: [
      {
        title: "ESP32 IoT Home Automation Sprint",
        date: "Aug 26, 2026",
        type: "Hardware Sprint",
      },
      {
        title: "KiCad PCB Design & Soldering Workshop",
        date: "Sep 15, 2026",
        type: "Workshop",
      },
    ],
    activeProjectsList: [
      {
        title: "Smart Campus Energy Monitor",
        desc: "ESP32 MQTT current sensor array for labs",
        status: "PRODUCTION",
      },
      {
        title: "Autonomous Line Follower Rover",
        desc: "PID controlled dual-motor robot platform",
        status: "STAGING",
      },
      {
        title: "Campus Laundry IoT Monitor",
        desc: "Hardware sensor nodes for machine cycle monitoring",
        status: "LIVE",
      },
    ],
    terminalSnippet: {
      header: "NEXTRONIX FIRMWARE TELEMETRY",
      lines: [
        "$ esptool.py --chip esp32 --port /dev/ttyUSB0 write_flash 0x10000 firmware.bin",
        ">> WRITING AT 0x00010000... (100%)",
        ">> HASH OF DATA VERIFIED. MICROCONTROLLER BOOTING...",
        ">> WI-FI CONNECTED. MQTT TELEMETRY STREAMING AT 115200 BAUD.",
        "[STATUS] ALL ROBOTIC SENSORS OPERATING AT 99.9% HEALTH INDEX",
      ],
    },
  },
  {
    id: "aegis",
    sectionId: "club-aegis",
    name: "AEGIS",
    shortCode: "AEGIS // CHAIN-SEC",
    tagline:
      "Securing Digital Infrastructure, Smart Contracts & Ethical Hacking",
    categoryLabel: "Blockchain & Cybersecurity",
    logo: "/club-logo/aegis.png",
    accentColor: "#8B5CF6",
    borderColor: "#7C3AED",
    badge: "BLOCKCHAIN & CYBERSEC",
    summary:
      "AEGIS (AGIS) is the Blockchain and Cybersecurity club of ProgPara Technical Society — auditing smart contracts, securing decentralized protocols, conducting penetration tests, and competing in CTFs.",
    detailedDescription:
      "AEGIS (AGIS) is the dedicated Blockchain and Cybersecurity wing of ProgPara Technical Society. Members master Web3 architecture, Solidity smart contract auditing, network security, penetration testing (OWASP Top 10), zero-knowledge cryptography, binary exploitation, and Capture The Flag (CTF) defense strategies.",
    features: [
      "Smart Contract Security & Web3 Auditing",
      "Web & Network Penetration Testing",
      "Zero-Trust Architecture & Cryptography",
      "Intra-College CTF Hacking Competitions",
    ],
    techStack: [
      "Solidity",
      "Ethereum",
      "Web3.js",
      "Wireshark",
      "Burp Suite",
      "Cryptography",
      "Python",
      "Rust",
      "Kali Linux",
    ],
    meetingSchedule: "Every Wednesday @ 5:30 PM (Cyber & Web3 Lab)",
    stats: {
      membersCount: 32,
      activeProjects: 5,
      workshops: 15,
      rankOrMetric: "Top 10 CTF Teams",
    },
    lead: {
      name: "SHUBHANKIT RANJAN",
      role: "PRESIDENT - AEGIS",
      image: "/members/monkey.jpg",
      linkedin: "",
      github: "",
      instagram: "",
      email: "",
    },
    coLead: {
      name: "ASHLESHA MUKESH RAMTEKE",
      role: "VICE-PRESIDENT - AEGIS",
      image: "/members/ashlesha_mukesh_ramteke.jpg",
      linkedin: "https://www.linkedin.com/in/ashlesha-ramteke23062007",
      github: "https://github.com/ashlesha2306",
      instagram: "https://www.instagram.com/simply__ashhh",
      email: "ashlesharamteke02@gmail.com",
    },
    members: [],
    upcomingEvents: [
      {
        title: "CSVTU AEGIS Intra-College CTF 2026",
        date: "Aug 28, 2026",
        type: "CTF Competition",
      },
      {
        title: "Smart Contract Vulnerability & Audit Masterclass",
        date: "Sep 18, 2026",
        type: "Workshop",
      },
    ],
    activeProjectsList: [
      {
        title: "Campus Web Vulnerability Scanner",
        desc: "Automated security audit bot for CSVTU subdomains",
        status: "ACTIVE",
      },
      {
        title: "AEGIS CTF Platform",
        desc: "Internal Capture The Flag challenge portal",
        status: "PRODUCTION",
      },
      {
        title: "DeFi Smart Contract Auditor",
        desc: "Automated static analysis for Solidity bytecode",
        status: "STAGING",
      },
    ],
    terminalSnippet: {
      header: "AEGIS SECURITY AUDIT STREAM",
      lines: [
        "$ nmap -sV -sC --script=vuln portal.csvtu.ac.in",
        ">> INITIATING PORT SCAN & TLS CERTIFICATE VALIDATION...",
        ">> CHECKING SOLIDITY SMART CONTRACT BYTECODE...",
        ">> ZERO CRITICAL VULNERABILITIES DETECTED ON PUBLIC SURFACE",
        "[AUDIT PASSED] AEGIS CIPHER DEFENSE ACTIVE",
      ],
    },
  },
  {
    id: "ace",
    sectionId: "club-ace",
    name: "ACE",
    shortCode: "ACE // CODE-CP",
    tagline:
      "Mastering Algorithmic Thinking, Data Structures & ICPC Contest Strategy",
    categoryLabel: "Competitive Programming & Algorithms",
    logo: "/club-logo/Ace.png",
    accentColor: "#F59E0B",
    borderColor: "#D97706",
    badge: "PARENT CLUB OF MATRIX",
    summary:
      "ACE (Association of Coding Engineers) is the flagship Competitive Programming club of ProgPara Technical Society and parent club of Matrix — training students for ICPC, Codeforces, and algorithmic mastery.",
    detailedDescription:
      "ACE is the Competitive Programming club of ProgPara Technical Society and the parent club of Matrix (Open Source Club). Members practice dynamic programming, graph theory, advanced data structures, segment trees, and mathematical algorithms, representing CSVTU in ICPC regionals, Codeforces, CodeChef, and national hackathons.",
    features: [
      "Weekly ProgPara Code Clash Contests",
      "ICPC & Codeforces Division Mentorship",
      "Advanced Graph & Dynamic Programming Labs",
      "Parent Club Guidance & Algorithmic Foundations",
    ],
    techStack: [
      "C++20",
      "Java",
      "Python",
      "Data Structures",
      "Graph Theory",
      "Dynamic Programming",
      "Segment Trees",
    ],
    meetingSchedule: "Every Sunday @ 10:00 AM (Algorithm Arena)",
    stats: {
      membersCount: 40,
      activeProjects: 3,
      workshops: 18,
      rankOrMetric: "ICPC Regionalists",
    },
    lead: {
      name: "ANSH TAYAL",
      role: "PRESIDENT - ACE",
      image: "/members/ansh_tayal.png",
      linkedin: "https://www.linkedin.com/in/ansh-tayal-439b1b31a",
      github: "https://github.com/wide-shunks-67",
      instagram: "",
      email: "President_programming_ppts@csvtu.ac.in",
      imagePosition: "center 30%",
    },
    coLead: {
      name: "HARSHIT KUMAR",
      role: "VICE PRESIDENT - ACE CLUB",
      image: "/members/harshit_kumar.jpg",
      linkedin: "https://www.linkedin.com/in/harshit-kumar-connect",
      github: "https://github.com/Harshitttech",
      instagram: "",
      email: "Harshitkumar810271@gmail.com",
    },
    members: [],
    upcomingEvents: [
      {
        title: "Weekly ProgPara ACE Code Clash #42",
        date: "Aug 17, 2026",
        type: "Contest",
      },
      {
        title: "ICPC Regional Prep Bootcamp",
        date: "Sep 05, 2026",
        type: "Bootcamp",
      },
    ],
    activeProjectsList: [
      {
        title: "ACE Problem Set Archive",
        desc: "Curated 500+ CSVTU algorithmic problem repository",
        status: "LIVE",
      },
      {
        title: "Algo Visualizer Engine",
        desc: "Interactive graph & tree algorithm visualizer for students",
        status: "PRODUCTION",
      },
      {
        title: "ICPC Team Arena Portal",
        desc: "Real-time team contest environment simulation",
        status: "ACTIVE",
      },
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
    id: "matrix",
    sectionId: "club-matrix",
    name: "MATRIX",
    shortCode: "MATRIX // OPEN-SOURCE",
    tagline:
      "Driving Open Source Contributions, Developer Tooling & Git Workflows",
    categoryLabel: "Open Source & Collaborative Software",
    logo: "/club-logo/Matrix.png",
    accentColor: "#EC4899",
    borderColor: "#DB2777",
    badge: "CHILD CLUB OF ACE",
    summary:
      "MATRIX is the Open Source club of ProgPara Technical Society and an official child club of ACE — empowering members to contribute to global open-source software, maintain community tools, and participate in GSoC.",
    detailedDescription:
      "MATRIX is the dedicated Open Source club of ProgPara Technical Society, operating as an official child club under ACE (Competitive Programming Club). MATRIX bridges algorithmic problem solving with real-world software collaboration — guiding members in Git/GitHub workflows, open-source repository maintenance, GSoC & Hacktoberfest participation, and building open community infrastructure.",
    features: [
      "Child Club Integration with ACE Algo Squad",
      "Global Open Source & GSoC Mentorship",
      "Git Version Control & CI/CD Workflows",
      "Community Package & Developer Tooling Maintenance",
    ],
    techStack: [
      "Git",
      "GitHub",
      "TypeScript",
      "Next.js",
      "Python",
      "Linux",
      "Docker",
      "Node.js",
    ],
    meetingSchedule: "Every Thursday @ 4:30 PM (Open Source Studio)",
    stats: {
      membersCount: 35,
      activeProjects: 8,
      workshops: 15,
      rankOrMetric: "500+ Open Source PRs",
    },
    lead: {
      name: "JAI KESHAV SHARMA",
      role: "PRESIDENT, MATRIX",
      image:
        "https://lh3.googleusercontent.com/d/1k3dAWkbW9YBPKkke9Ts8GUSDa-E6R4w9",
      linkedin: "https://www.linkedin.com/in/jai-keshav-sharma",
      github: "https://github.com/Jai-Keshav-Sharma",
    },
    coLead: {
      name: "ROHIT RANA",
      role: "EX-DESIGN HEAD",
      image:
        "https://lh3.googleusercontent.com/d/1OzJk8psV8qMzo8vPm304c3GmeESdp8PC",
      linkedin: "https://www.linkedin.com/in/rohitrana22",
    },
    members: [
      {
        name: "Simran Singh",
        role: "Open Source & Web Head",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        badge: "OPEN SOURCE HEAD",
      },
      {
        name: "Ritika Gautam",
        role: "Community Mentor",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Riya Soni",
        role: "Repository Maintainer",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Varun Kaushik",
        role: "CLI Tool Developer",
        year: "2nd Year / SE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
      },
    ],
    upcomingEvents: [
      {
        title: "Git & GitHub Open Source Bootcamp",
        date: "Aug 22, 2026",
        type: "Workshop",
      },
      {
        title: "Hacktoberfest & GSoC Prep Sprint",
        date: "Sep 12, 2026",
        type: "Sprint",
      },
    ],
    activeProjectsList: [
      {
        title: "PPTS Community Repositories",
        desc: "Unified open-source library and developer packages",
        status: "PRODUCTION",
      },
      {
        title: "Open Source Contributor Dashboard",
        desc: "Automated GitHub PR tracker for student contributions",
        status: "DEVELOPMENT",
      },
      {
        title: "CSVTU Open SDK",
        desc: "Developer SDK for university APIs and campus tools",
        status: "LIVE",
      },
    ],
    terminalSnippet: {
      header: "MATRIX OPEN SOURCE BUILD STREAM",
      lines: [
        "$ git push origin main --tags",
        ">> INITIATING GITHUB ACTIONS CI/CD PIPELINE...",
        ">> RUNNING UNIT TESTS & TYPE CHECKING...",
        ">> PUBLISHING PACKAGE TO NPM REGISTRY (v2.4.0)",
        "[SUCCESS] OPEN SOURCE BUILD DEPLOYED TO GLOBAL CDN",
      ],
    },
  },
];

/**
 * Interactive Live Terminal Simulator
 */
function InteractiveTerminal({
  snippet,
}: {
  snippet: DedicatedClub["terminalSnippet"];
}) {
  const [lines, setLines] = useState<string[]>(snippet.lines);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setLines(snippet.lines));
    return () => cancelAnimationFrame(frame);
  }, [snippet]);

  const handleReRun = () => {
    setIsRunning(true);
    setLines(["$ re-initializing pipeline execution..."]);
    setTimeout(() => {
      setLines(snippet.lines);
      setIsRunning(false);
    }, 600);
  };

  return (
    <div className="bg-[#0A0912] border-2 border-[#7C3AED]/40 rounded-2xl p-5 shadow-2xl font-mono text-left space-y-3 relative">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#F5F3FF]">
          <Terminal className="w-4 h-4 text-[#A78BFA]" />
          <span>{snippet.header}</span>
        </div>
        <button
          onClick={handleReRun}
          disabled={isRunning}
          className="flex items-center gap-1.5 px-3 py-1 bg-[#1A1729] hover:bg-[#7C3AED]/30 text-[#C4B5FD] text-[11px] font-bold rounded-lg border border-white/10 transition-colors cursor-pointer"
        >
          <Play className={`w-3 h-3 ${isRunning ? "animate-spin" : ""}`} />
          <span>{isRunning ? "RUNNING..." : "RE-EXECUTE"}</span>
        </button>
      </div>

      <div className="space-y-2 text-xs leading-relaxed min-h-[140px] font-mono">
        {lines.map((line, idx) => (
          <p
            key={idx}
            className={
              line.startsWith("$")
                ? "text-[#C4B5FD] font-bold"
                : line.startsWith("[")
                  ? "text-[#10B981] font-bold"
                  : line.startsWith(">>")
                    ? "text-[#F5F3FF]"
                    : "text-[#9C94B8]"
            }
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

/**
 * Social & Contact Action Links for Club Officers & Members
 */
function OfficerSocialLinks({
  officer,
}: {
  officer: {
    email?: string;
    linkedin?: string;
    github?: string;
    instagram?: string;
  };
}) {
  return (
    <div className="flex items-center justify-center gap-1.5 pt-2.5 mt-2.5 border-t border-white/10 w-full">
      {/* Email Icon */}
      {officer.email ? (
        <a
          href={`mailto:${officer.email}`}
          className="p-1.5 bg-[#1A1729] rounded-lg border border-white/10 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
          aria-label={`Email ${officer.email}`}
          title={`Email: ${officer.email}`}
        >
          <Mail className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span
          className="p-1.5 bg-[#1A1729]/40 rounded-lg border border-white/5 text-white/20 cursor-not-allowed"
          title="Email not available"
        >
          <Mail className="w-3.5 h-3.5" />
        </span>
      )}

      {/* GitHub Icon */}
      {officer.github ? (
        <a
          href={officer.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 bg-[#1A1729] rounded-lg border border-white/10 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
          aria-label="GitHub Profile"
          title="GitHub Profile"
        >
          <GithubIcon className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span
          className="p-1.5 bg-[#1A1729]/40 rounded-lg border border-white/5 text-white/20 cursor-not-allowed"
          title="GitHub not available"
        >
          <GithubIcon className="w-3.5 h-3.5" />
        </span>
      )}

      {/* Instagram Icon */}
      {officer.instagram ? (
        <a
          href={officer.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 bg-[#1A1729] rounded-lg border border-white/10 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
          aria-label="Instagram Profile"
          title="Instagram Profile"
        >
          <InstagramIcon className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span
          className="p-1.5 bg-[#1A1729]/40 rounded-lg border border-white/5 text-white/20 cursor-not-allowed"
          title="Instagram not available"
        >
          <InstagramIcon className="w-3.5 h-3.5" />
        </span>
      )}

      {/* LinkedIn Icon */}
      {officer.linkedin ? (
        <a
          href={officer.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 bg-[#1A1729] rounded-lg border border-white/10 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
          aria-label="LinkedIn Profile"
          title="LinkedIn Profile"
        >
          <LinkedinIcon className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span
          className="p-1.5 bg-[#1A1729]/40 rounded-lg border border-white/5 text-white/20 cursor-not-allowed"
          title="LinkedIn not available"
        >
          <LinkedinIcon className="w-3.5 h-3.5" />
        </span>
      )}
    </div>
  );
}

/**
 * Animated Visual Universe — Clubs Section Component
 */
export function ClubsSection() {
  const TARGET_EMAIL = "programmers.paradise.utd@csvtu.ac.in";

  const [activeClubId, setActiveClubId] = useState<string>("gnosvia");
  const [exploredClub, setExploredClub] = useState<DedicatedClub | null>(null);
  const [applyClub, setApplyClub] = useState<DedicatedClub | null>(null);
  const [modalTab, setModalTab] = useState<
    "overview" | "tech" | "projects" | "squad" | "terminal"
  >("overview");

  // Mouse Parallax Position State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  // Application Modal state
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantYear, setApplicantYear] = useState("1st Year");
  const [applicantReason, setApplicantReason] = useState("");
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [copiedDetails, setCopiedDetails] = useState(false);

  const activeIndex = dedicatedClubsData.findIndex(
    (c) => c.id === activeClubId,
  );
  const activeClub = dedicatedClubsData[activeIndex] || dedicatedClubsData[0];

  // Mouse move handler for Parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Keyboard Chapter Switcher (Arrow Keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (exploredClub || applyClub) {
        if (e.key === "Escape") {
          setExploredClub(null);
          setApplyClub(null);
        }
        return;
      }

      if (e.key === "ArrowRight") {
        const nextIdx = (activeIndex + 1) % dedicatedClubsData.length;
        setActiveClubId(dedicatedClubsData[nextIdx].id);
      } else if (e.key === "ArrowLeft") {
        const prevIdx =
          (activeIndex - 1 + dedicatedClubsData.length) %
          dedicatedClubsData.length;
        setActiveClubId(dedicatedClubsData[prevIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, exploredClub, applyClub]);

  const renderMascot = (id: string, size = 200) => {
    switch (id) {
      case "gnosvia":
        return <AIRobotMascot size={size} />;
      case "nextronix":
        return <RoboticArmIllustration size={size} />;
      case "aegis":
        return <CyberShieldLock size={size} />;
      case "ace":
        return <AlgoGraphChess size={size} />;
      case "matrix":
        return <GitTreeOpenSource size={size} />;
      default:
        return null;
    }
  };

  const renderIcon = (id: string) => {
    switch (id) {
      case "gnosvia":
        return <Brain className="w-5 h-5 text-[#06B6D4]" />;
      case "nextronix":
        return <Bot className="w-5 h-5 text-[#10B981]" />;
      case "aegis":
        return <ShieldCheck className="w-5 h-5 text-[#8B5CF6]" />;
      case "ace":
        return <Code className="w-5 h-5 text-[#F59E0B]" />;
      case "matrix":
        return <GitBranch className="w-5 h-5 text-[#EC4899]" />;
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  const getEmailContent = () => {
    if (!applyClub)
      return { subject: "", body: "", mailtoUrl: "", gmailUrl: "" };

    const subject = `[CLUB APPLICATION] ${applyClub.name} (${applyClub.shortCode}) - ${applicantName}`;
    const body = `CLUB APPLICATION DETAILS
----------------------------------------
Target Club: ${applyClub.name} (${applyClub.shortCode})
Club Lead: ${applyClub.lead.name} (${applyClub.lead.role})

APPLICANT INFORMATION:
- Full Name: ${applicantName}
- Email / Roll No: ${applicantEmail}
- Academic Year: ${applicantYear}

REASON / RELEVANT EXPERIENCE:
${applicantReason || "Not specified."}

Submitted via ProgPara Technical Society Portal
----------------------------------------`;

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);

    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${TARGET_EMAIL}&su=${encodedSubject}&body=${encodedBody}`;

    return { subject, body, mailtoUrl, gmailUrl };
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (applicantName && applicantEmail && applyClub) {
      const { mailtoUrl } = getEmailContent();
      window.location.href = mailtoUrl;
      setApplicationSubmitted(true);
    }
  };

  const handleCopyDetails = () => {
    const { body } = getEmailContent();
    navigator.clipboard.writeText(body);
    setCopiedDetails(true);
    setTimeout(() => setCopiedDetails(false), 3000);
  };

  const handleResetModal = () => {
    setApplicationSubmitted(false);
    setApplyClub(null);
    setApplicantName("");
    setApplicantEmail("");
    setApplicantReason("");
    setCopiedDetails(false);
  };

  return (
    <div
      id="clubs"
      className="w-full flex flex-col items-center overflow-x-clip relative py-6 sm:py-12"
    >
      {/* Background Atmosphere Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1200px] h-[500px] bg-gradient-to-r from-[#7C3AED]/15 via-[#8B5CF6]/10 to-[#06B6D4]/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* 1. SECTION INTRO & HERO */}
      <motion.section
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 text-center space-y-3 sm:space-y-4 mb-6 sm:mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#1A1729] border-2 border-[#7C3AED] shadow-[4px_4px_0px_#7C3AED]">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA] animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs font-black uppercase text-[#C4B5FD] tracking-wider">
            ANIMATED TECHNICAL UNIVERSE // PPTS CHAPTERS
          </span>
        </div>

        <h2 className="text-2.5xl sm:text-7xl font-black uppercase tracking-tight text-[#F5F3FF] leading-none">
          ONE SOCIETY. FIVE DIRECTIONS. <br />
          <span className="text-purple-gradient">INFINITE BUILDS.</span>
        </h2>

        <p className="text-xs sm:text-base text-[#9C94B8] font-medium max-w-2xl mx-auto leading-relaxed">
          Step inside the animated ecosystem of Programmers&apos; Paradise
          Technical Society. Explore each chapter as a specialized domain of
          engineering.
        </p>
      </motion.section>

      {/* 2. CONSTELLATION NODE NETWORK MAP */}
      <section className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 mb-6 sm:mb-12">
        <div className="bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-2xl sm:rounded-3xl p-3.5 sm:p-8 shadow-[4px_4px_0px_#7C3AED] sm:shadow-[6px_6px_0px_#7C3AED] relative overflow-hidden">
          <DoodleTape className="absolute -top-3 left-10 hidden sm:block" />
          <DoodleSparkle className="absolute top-4 right-8 hidden sm:block" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6 mb-4 sm:mb-8">
            <div className="flex items-center gap-2.5 sm:gap-3 text-left">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F] animate-ping" />
              <div>
                <h3 className="font-mono text-[11px] sm:text-xs font-black uppercase text-[#F5F3FF]">
                  INTERACTIVE CHAPTER CONSTELLATION MAP
                </h3>
                <p className="text-[10px] sm:text-[11px] font-mono text-[#9C94B8]">
                  Click a node or use keyboard ← → keys to switch active chapter
                  focus
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] text-[#A78BFA] font-bold bg-[#1A1729] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-xl border border-white/10">
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA]" />
              <span>ACTIVE: {activeClub.shortCode}</span>
            </div>
          </div>

          {/* Node Map Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-4 relative">
            {dedicatedClubsData.map((club) => {
              const isActive = activeClubId === club.id;
              const isAce = club.id === "ace";
              const isMatrix = club.id === "matrix";

              return (
                <div key={club.id} className="relative group">
                  {/* Parent-Child Connector Tether */}
                  {isMatrix && (
                    <div className="hidden sm:flex absolute -left-6 top-1/2 -translate-y-1/2 items-center gap-1 text-[10px] font-mono text-[#EC4899] font-bold pointer-events-none z-10">
                      <span className="w-4 h-0.5 bg-[#EC4899] animate-pulse" />
                      <span className="bg-[#12111A] px-1 rounded border border-[#EC4899]/40">
                        CHILD
                      </span>
                    </div>
                  )}

                  <button
                    onClick={() => setActiveClubId(club.id)}
                    className={`w-full p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all flex flex-col items-center gap-1.5 sm:gap-3 cursor-pointer text-center relative ${
                      isActive
                        ? "scale-105"
                        : "hover:scale-102 opacity-80 hover:opacity-100"
                    }`}
                    style={{
                      backgroundColor: isActive
                        ? `${club.accentColor}20`
                        : "#1A1729",
                      borderColor: isActive
                        ? club.accentColor
                        : "rgba(124, 58, 237, 0.4)",
                      boxShadow: isActive
                        ? `0 0 25px ${club.accentColor}40, 3px 3px 0px ${club.accentColor}`
                        : "none",
                    }}
                  >
                    {/* Node Logo Container */}
                    <div
                      className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#12111A] border-2 p-1.5 sm:p-2 flex items-center justify-center relative"
                      style={{ borderColor: club.accentColor }}
                    >
                      <img
                        src={club.logo}
                        alt={club.name}
                        className="w-full h-full object-contain filter drop-shadow"
                      />
                      {isActive && (
                        <span
                          className="absolute -top-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center text-[8px] sm:text-[9px] text-black font-black"
                          style={{ backgroundColor: club.accentColor }}
                        >
                          ✓
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-[10px] sm:text-xs font-black uppercase text-[#F5F3FF]">
                          {club.name}
                        </span>
                        {isAce && (
                          <span className="text-[7px] sm:text-[8px] font-mono font-bold bg-[#F59E0B] text-black px-1 rounded">
                            PARENT
                          </span>
                        )}
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-mono text-[#9C94B8] block truncate max-w-[90px] sm:max-w-[120px]">
                        {club.badge}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MAIN CINEMATIC CHAPTER STAGE */}
      <section className="w-full max-w-[1400px] mx-auto px-3 sm:px-8">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="cartoon-box p-4 sm:p-12 text-left relative overflow-hidden transition-colors duration-500"
          style={{
            borderColor: activeClub.accentColor,
            boxShadow: `6px 6px 0px ${activeClub.accentColor}`,
          }}
        >
          {/* Top Stage Controls */}
          <div className="flex items-center justify-between border-b-2 border-white/10 pb-4 sm:pb-6 mb-6 sm:mb-8 relative z-20">
            <div className="flex items-center gap-3">
              {renderIcon(activeClub.id)}
              <span className="font-mono text-xs font-black uppercase tracking-wider text-[#F5F3FF]">
                CHAPTER STAGE SHOWCASE // 0{activeIndex + 1} OF 05
              </span>
            </div>

            {/* Quick Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const prevIdx =
                    (activeIndex - 1 + dedicatedClubsData.length) %
                    dedicatedClubsData.length;
                  setActiveClubId(dedicatedClubsData[prevIdx].id);
                }}
                className="p-2.5 rounded-xl bg-[#1A1729] border border-white/10 text-[#F5F3FF] hover:border-white/30 cursor-pointer transition-transform active:scale-95"
                aria-label="Previous Chapter"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  const nextIdx = (activeIndex + 1) % dedicatedClubsData.length;
                  setActiveClubId(dedicatedClubsData[nextIdx].id);
                }}
                className="p-2.5 rounded-xl bg-[#1A1729] border border-white/10 text-[#F5F3FF] hover:border-white/30 cursor-pointer transition-transform active:scale-95"
                aria-label="Next Chapter"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeClub.id}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-20"
            >
              {/* Left Column: Essential Pitch & Punchy Content */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <span
                    className="inline-block font-mono text-xs font-black uppercase px-3 py-1 rounded-full border"
                    style={{
                      color: activeClub.accentColor,
                      borderColor: activeClub.accentColor,
                      backgroundColor: `${activeClub.accentColor}18`,
                    }}
                  >
                    {activeClub.categoryLabel}
                  </span>

                  {/* ACE & MATRIX Relationship Highlights */}
                  {activeClub.id === "ace" && (
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F59E0B]">
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-ping" />
                      <span>FLAGSHIP PARENT CLUB (PARENT OF MATRIX)</span>
                    </div>
                  )}
                  {activeClub.id === "matrix" && (
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#EC4899]">
                      <GitBranch className="w-4 h-4 text-[#EC4899]" />
                      <span>EMERGENT CHILD WING OPERATING UNDER ACE</span>
                    </div>
                  )}

                  <h3 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#F5F3FF] leading-tight">
                    {activeClub.name}
                  </h3>

                  <p className="text-lg sm:text-xl font-bold text-[#C4B5FD] leading-snug">
                    {activeClub.tagline}
                  </p>
                </div>

                <p className="text-sm text-[#9C94B8] font-medium leading-relaxed max-w-xl">
                  {activeClub.summary}
                </p>

                {/* Key Sticker Features */}
                <div className="flex flex-wrap gap-2">
                  {activeClub.features.slice(0, 3).map((feat, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1A1729] border border-white/10 font-mono text-xs font-bold text-[#F5F3FF]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#27C93F]" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button
                    onClick={() => {
                      setExploredClub(activeClub);
                      setModalTab("overview");
                    }}
                    className="btn-glow px-8 py-4 rounded-2xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-3 cursor-pointer text-white shadow-xl group"
                    style={{ backgroundColor: activeClub.accentColor }}
                  >
                    <Maximize2 className="w-4 h-4 group-hover:scale-125 transition-transform" />
                    <span>EXPLORE {activeClub.name} WORLD ✦</span>
                  </button>

                  <button
                    onClick={() => setApplyClub(activeClub)}
                    className="px-6 py-4 rounded-2xl bg-[#1A1729] hover:bg-white/10 border-2 border-white/20 text-[#F5F3FF] font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all"
                  >
                    <Send className="w-4 h-4 text-[#A78BFA]" />
                    <span>APPLY NOW</span>
                  </button>
                </div>
              </div>

              {/* Right Column: 4-Layer Interactive Mouse Parallax Visual Showcase */}
              <div className="lg:col-span-6 flex items-center justify-center relative min-h-[380px] sm:min-h-[440px]">
                {/* Parallax Layer 1: Ambient Backdrop Blob */}
                <div
                  className="absolute w-72 h-72 rounded-full blur-[70px] opacity-60 transition-transform duration-200 ease-out"
                  style={{
                    backgroundColor: activeClub.accentColor,
                    transform: `translate3d(${mousePos.x * -20}px, ${mousePos.y * -20}px, 0)`,
                  }}
                />

                {/* Parallax Layer 2: Decorative Technical Ring */}
                <div
                  className="absolute w-80 h-80 border-2 border-dashed rounded-full opacity-30 transition-transform duration-300 ease-out"
                  style={{
                    borderColor: activeClub.accentColor,
                    transform: `translate3d(${mousePos.x * 15}px, ${mousePos.y * 15}px, 0) rotate(${mousePos.x * 30}deg)`,
                  }}
                />

                {/* Parallax Layer 3: Main Animated SVG Mascot */}
                <div
                  className="relative z-10 transition-transform duration-150 ease-out cursor-pointer group"
                  onClick={() => {
                    setExploredClub(activeClub);
                    setModalTab("overview");
                  }}
                  style={{
                    transform: `translate3d(${mousePos.x * 35}px, ${mousePos.y * 35}px, 0)`,
                  }}
                >
                  {renderMascot(activeClub.id, 240)}
                </div>

                {/* Parallax Layer 4: Foreground Floating Stickers */}
                <div
                  className="absolute bottom-4 left-4 z-20 bg-[#1A1729] border-2 p-3 rounded-2xl shadow-xl font-mono text-xs font-black uppercase text-[#F5F3FF] flex items-center gap-2 transition-transform duration-100 ease-out"
                  style={{
                    borderColor: activeClub.accentColor,
                    transform: `translate3d(${mousePos.x * 55}px, ${mousePos.y * 55}px, 0)`,
                  }}
                >
                  <Users className="w-4 h-4 text-[#A78BFA]" />
                  <span>{activeClub.stats.membersCount} ACTIVE MINDS</span>
                </div>

                <div
                  className="absolute top-4 right-4 z-20 bg-[#1A1729] border-2 p-3 rounded-2xl shadow-xl font-mono text-xs font-black uppercase text-[#F5F3FF] flex items-center gap-2 transition-transform duration-100 ease-out"
                  style={{
                    borderColor: activeClub.accentColor,
                    transform: `translate3d(${mousePos.x * 65}px, ${mousePos.y * 65}px, 0)`,
                  }}
                >
                  <Activity className="w-4 h-4 text-[#27C93F]" />
                  <span>{activeClub.stats.rankOrMetric}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SEPARATE DEDICATED CARTOON CARD FOR CLUB MEMBERS & LEADERSHIP (Matrix squad currently commented out) */}
        {activeClub.id !== "matrix" && (
          <AnimatePresence mode="wait">
            <motion.div
              key={`roster-${activeClub.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="cartoon-box p-6 sm:p-10 text-left mt-8 relative overflow-hidden transition-all duration-500 shadow-[8px_8px_0px_#7C3AED]"
              style={{
                borderColor: activeClub.accentColor,
                boxShadow: `8px 8px 0px ${activeClub.accentColor}`,
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-white/10 pb-6 mb-6">
                <div>
                  <div className="sticker-tag mb-2 inline-flex">
                    <Users className="w-3.5 h-3.5 text-[#C4B5FD]" />
                    <span>CHAPTER SQUAD ROSTER // {activeClub.shortCode}</span>
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight">
                    {activeClub.name}{" "}
                    <span style={{ color: activeClub.accentColor }}>
                      LEADERSHIP & SQUAD
                    </span>
                  </h4>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-black text-emerald-400 bg-emerald-400/15 px-3.5 py-1.5 rounded-full border border-emerald-400/40">
                    {activeClub.members.length +
                      1 +
                      (activeClub.coLead ? 1 : 0) +
                      (activeClub.coLead2 ? 1 : 0)}{" "}
                    TOTAL MEMBERS
                  </span>
                  <button
                    onClick={() => {
                      setExploredClub(activeClub);
                      setModalTab("squad");
                    }}
                    className="px-4 py-2 rounded-xl font-mono text-xs font-black uppercase text-white bg-[#1A1729] border border-white/20 hover:bg-white/10 transition-all cursor-pointer shadow-sm"
                  >
                    VIEW FULL ROSTER ✦
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Club Lead / President */}
                <div
                  className="bg-[#1A1729] border-2 rounded-2xl p-5 flex flex-col items-center text-center relative group shadow-[4px_4px_0px_#7C3AED] transition-all hover:scale-102"
                  style={{ borderColor: activeClub.accentColor }}
                >
                  <div
                    className="w-24 h-24 rounded-2xl overflow-hidden border-2 mb-3.5 shadow-md shrink-0"
                    style={{ borderColor: activeClub.accentColor }}
                  >
                    <img
                      src={activeClub.lead.image}
                      alt={activeClub.lead.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      style={{
                        objectPosition:
                          activeClub.lead.imagePosition || "center center",
                        transform: activeClub.lead.imageScale
                          ? `scale(${activeClub.lead.imageScale})`
                          : undefined,
                      }}
                    />
                  </div>
                  <div className="w-full">
                    <h5 className="font-black text-base text-[#F5F3FF] uppercase tracking-tight leading-snug">
                      {activeClub.lead.name}
                    </h5>
                    <span
                      className="inline-block text-xs font-mono font-black uppercase px-3 py-1 rounded-lg mt-2 border"
                      style={{
                        color: activeClub.accentColor,
                        borderColor: activeClub.accentColor,
                        backgroundColor: `${activeClub.accentColor}20`,
                      }}
                    >
                      {activeClub.lead.role}
                    </span>
                    {activeClub.lead.email ? (
                      <a
                        href={`mailto:${activeClub.lead.email}`}
                        className="text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1.5 block truncate max-w-full transition-colors"
                        title={activeClub.lead.email}
                      >
                        {activeClub.lead.email}
                      </a>
                    ) : null}
                    <OfficerSocialLinks officer={activeClub.lead} />
                  </div>
                </div>

                {/* Club Co-Lead / Vice President */}
                {activeClub.coLead && (
                  <div className="bg-[#1A1729] border-2 border-white/20 rounded-2xl p-5 flex flex-col items-center text-center relative group shadow-[4px_4px_0px_rgba(255,255,255,0.1)] transition-all hover:scale-102">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-[#C4B5FD] mb-3.5 shadow-md shrink-0">
                      <img
                        src={activeClub.coLead.image}
                        alt={activeClub.coLead.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        style={{
                          objectPosition:
                            activeClub.coLead.imagePosition || "center center",
                          transform: activeClub.coLead.imageScale
                            ? `scale(${activeClub.coLead.imageScale})`
                            : undefined,
                        }}
                      />
                    </div>
                    <div className="w-full">
                      <h5 className="font-black text-base text-[#F5F3FF] uppercase tracking-tight leading-snug">
                        {activeClub.coLead.name}
                      </h5>
                      <span className="inline-block text-xs font-mono font-black uppercase text-[#C4B5FD] bg-[#7C3AED]/30 border border-[#7C3AED] px-3 py-1 rounded-lg mt-2">
                        {activeClub.coLead.role}
                      </span>
                      {activeClub.coLead.email ? (
                        <a
                          href={`mailto:${activeClub.coLead.email}`}
                          className="text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1.5 block truncate max-w-full transition-colors"
                          title={activeClub.coLead.email}
                        >
                          {activeClub.coLead.email}
                        </a>
                      ) : null}
                      <OfficerSocialLinks officer={activeClub.coLead} />
                    </div>
                  </div>
                )}

                {/* Club Co-Lead 2 / Second Vice President */}
                {activeClub.coLead2 && (
                  <div className="bg-[#1A1729] border-2 border-white/20 rounded-2xl p-5 flex flex-col items-center text-center relative group shadow-[4px_4px_0px_rgba(255,255,255,0.1)] transition-all hover:scale-102">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-[#A78BFA] mb-3.5 shadow-md shrink-0">
                      <img
                        src={activeClub.coLead2.image}
                        alt={activeClub.coLead2.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        style={{
                          objectPosition:
                            activeClub.coLead2.imagePosition || "center center",
                          transform: activeClub.coLead2.imageScale
                            ? `scale(${activeClub.coLead2.imageScale})`
                            : undefined,
                        }}
                      />
                    </div>
                    <div className="w-full">
                      <h5 className="font-black text-base text-[#F5F3FF] uppercase tracking-tight leading-snug">
                        {activeClub.coLead2.name}
                      </h5>
                      <span className="inline-block text-xs font-mono font-black uppercase text-[#A78BFA] bg-[#7C3AED]/30 border border-[#7C3AED] px-3 py-1 rounded-lg mt-2">
                        {activeClub.coLead2.role}
                      </span>
                      {activeClub.coLead2.email ? (
                        <a
                          href={`mailto:${activeClub.coLead2.email}`}
                          className="text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1.5 block truncate max-w-full transition-colors"
                          title={activeClub.coLead2.email}
                        >
                          {activeClub.coLead2.email}
                        </a>
                      ) : null}
                      <OfficerSocialLinks officer={activeClub.coLead2} />
                    </div>
                  </div>
                )}

                {/* Squad Members Preview */}
                {activeClub.members.map((mem, idx) => (
                  <div
                    key={`${mem.name}-${idx}`}
                    className="bg-[#1A1729]/80 border-2 border-white/10 rounded-2xl p-5 flex flex-col items-center text-center group shadow-sm transition-all hover:scale-102"
                  >
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/20 mb-3.5 shrink-0 shadow">
                      <img
                        src={mem.image}
                        alt={mem.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        style={{
                          objectPosition: mem.imagePosition || "center center",
                          transform: mem.imageScale
                            ? `scale(${mem.imageScale})`
                            : undefined,
                        }}
                      />
                    </div>
                    <div className="w-full">
                      <h5 className="font-black text-base text-[#F5F3FF] uppercase tracking-tight leading-snug">
                        {mem.name}
                      </h5>
                      <p className="text-xs font-mono font-extrabold text-[#9C94B8] mt-1.5">
                        {mem.role}
                      </p>
                      {mem.email ? (
                        <a
                          href={`mailto:${mem.email}`}
                          className="text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1.5 block truncate max-w-full transition-colors"
                          title={mem.email}
                        >
                          {mem.email}
                        </a>
                      ) : null}
                      <OfficerSocialLinks officer={mem} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* 4. EXPANDED IMMERSIVE CLUB WORLD MODAL */}
      <AnimatePresence>
        {exploredClub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[#12111A] border-2 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative text-left my-auto"
              style={{ borderColor: exploredClub.accentColor }}
            >
              {/* Modal Top Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-white/10 pb-6 mb-6">
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl bg-[#1A1729] border-2 p-2 flex items-center justify-center shrink-0 shadow"
                    style={{ borderColor: exploredClub.accentColor }}
                  >
                    <img
                      src={exploredClub.logo}
                      alt={exploredClub.name}
                      className="w-full h-full object-contain filter drop-shadow"
                    />
                  </div>

                  <div>
                    <span
                      className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border"
                      style={{
                        color: exploredClub.accentColor,
                        borderColor: exploredClub.accentColor,
                      }}
                    >
                      {exploredClub.categoryLabel}
                    </span>
                    <h3 className="text-3xl font-black uppercase text-[#F5F3FF] tracking-tight">
                      {exploredClub.name} WORLD
                    </h3>
                    <p className="text-xs text-[#9C94B8] font-mono">
                      {exploredClub.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setApplyClub(exploredClub)}
                    className="btn-glow px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase cursor-pointer"
                    style={{ backgroundColor: exploredClub.accentColor }}
                  >
                    JOIN {exploredClub.name}
                  </button>

                  <button
                    onClick={() => setExploredClub(null)}
                    className="p-2.5 rounded-xl bg-[#1A1729] text-[#9C94B8] hover:text-white border border-white/10 cursor-pointer"
                    aria-label="Close Modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Tab Navigation */}
              <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4 mb-6 font-mono text-xs">
                {(
                  ["overview", "tech", "projects", "squad", "terminal"] as const
                ).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setModalTab(tab)}
                    className={`px-4 py-2 rounded-xl font-bold uppercase transition-all cursor-pointer ${
                      modalTab === tab
                        ? "bg-white text-black shadow"
                        : "bg-[#1A1729] text-[#9C94B8] hover:text-white border border-white/10"
                    }`}
                  >
                    {tab === "overview" && "01 // OVERVIEW"}
                    {tab === "tech" && "02 // TECH STACK"}
                    {tab === "projects" && "03 // ACTIVE BUILDS"}
                    {tab === "squad" && "04 // SQUAD & TEAM"}
                    {tab === "terminal" && "05 // TERMINAL REPL"}
                  </button>
                ))}
              </div>

              {/* Tab 1: Overview */}
              {modalTab === "overview" && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                      CHAPTER CHARTER & DESCRIPTION
                    </h4>
                    <p className="text-sm text-[#F5F3FF] leading-relaxed font-medium">
                      {exploredClub.detailedDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {exploredClub.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-[#1A1729] border border-white/10 text-xs font-mono text-[#F5F3FF]"
                      >
                        <Check className="w-4 h-4 text-[#27C93F] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#1A1729] border border-white/10 rounded-2xl p-4 flex items-center justify-between font-mono text-xs">
                    <span className="text-[#9C94B8]">MEETING SCHEDULE:</span>
                    <span className="font-bold text-[#F5F3FF]">
                      {exploredClub.meetingSchedule}
                    </span>
                  </div>
                </div>
              )}

              {/* Tab 2: Tech Stack */}
              {modalTab === "tech" && (
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                    TECHNOLOGIES & FRAMEWORKS UTILIZED
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {exploredClub.techStack.map((tech) => (
                      <div
                        key={tech}
                        className="bg-[#1A1729] border-2 p-3.5 rounded-2xl font-mono text-xs font-black text-[#F5F3FF] shadow"
                        style={{ borderColor: exploredClub.accentColor }}
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Active Builds */}
              {modalTab === "projects" && (
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                    ACTIVE LAB PROJECTS
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {exploredClub.activeProjectsList.map((proj, idx) => (
                      <div
                        key={idx}
                        className="bg-[#1A1729] border border-white/10 p-4 rounded-2xl space-y-2 text-left"
                      >
                        <div className="flex items-center justify-between">
                          <h5 className="font-bold text-xs text-[#F5F3FF] uppercase">
                            {proj.title}
                          </h5>
                          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-white/10 text-white">
                            {proj.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#9C94B8] font-mono leading-relaxed">
                          {proj.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Squad & Mentors */}
              {modalTab === "squad" && (
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                    MEMBERS & MENTORS SQUAD (
                    {exploredClub.id === "matrix"
                      ? 0
                      : exploredClub.members.length}
                    )
                  </h4>

                  {exploredClub.id === "matrix" ? (
                    <div className="bg-[#1A1729] border-2 border-dashed border-[#EC4899]/50 p-8 rounded-2xl text-center space-y-2">
                      <p className="font-mono text-sm font-bold text-[#EC4899]">
                        /* MATRIX SQUAD & MEMBER ROSTER CURRENTLY UNDER UPDATE
                        */
                      </p>
                      <p className="text-xs text-[#9C94B8] font-mono">
                        Open source contributor roster updates will be published
                        soon.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {exploredClub.members.map((mem, idx) => (
                        <div
                          key={idx}
                          className="bg-[#1A1729] border border-white/10 p-3 rounded-2xl space-y-2"
                        >
                          <img
                            src={mem.image}
                            alt={mem.name}
                            className="w-full aspect-square rounded-xl object-cover mb-2"
                            style={{
                              objectPosition:
                                mem.imagePosition || "center center",
                              transform: mem.imageScale
                                ? `scale(${mem.imageScale})`
                                : undefined,
                            }}
                          />
                          <h5 className="text-xs font-bold text-[#F5F3FF] truncate">
                            {mem.name}
                          </h5>
                          <p className="text-[10px] font-mono text-[#A78BFA] truncate">
                            {mem.role}
                          </p>
                          {mem.email ? (
                            <a
                              href={`mailto:${mem.email}`}
                              className="text-[10px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1 block truncate max-w-full transition-colors"
                              title={mem.email}
                            >
                              {mem.email}
                            </a>
                          ) : null}
                          <OfficerSocialLinks officer={mem} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 5: Terminal REPL */}
              {modalTab === "terminal" && (
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                    INTERACTIVE TERMINAL REPL SIMULATOR
                  </h4>
                  <InteractiveTerminal snippet={exploredClub.terminalSnippet} />
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. JOIN APPLICATION MODAL */}
      {applyClub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="bg-[#12111A] border-2 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left"
            style={{ borderColor: applyClub.accentColor }}
          >
            <div className="flex items-center justify-between mb-5 border-b pb-4 border-white/10">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl bg-[#1A1729] p-1.5 border flex items-center justify-center shrink-0 shadow"
                  style={{ borderColor: `${applyClub.accentColor}60` }}
                >
                  <img
                    src={applyClub.logo}
                    alt={applyClub.name}
                    className="w-full h-full object-contain filter drop-shadow"
                  />
                </div>
                <h3 className="font-mono text-sm font-black text-[#F5F3FF] uppercase tracking-wider">
                  APPLY TO JOIN {applyClub.shortCode}
                </h3>
              </div>
              <button
                onClick={handleResetModal}
                className="text-[#9C94B8] hover:text-white bg-[#1A1729] p-1.5 rounded-lg border border-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {applicationSubmitted ? (
              <div className="py-2 space-y-4 text-left">
                <div className="text-center space-y-2">
                  <CheckCircle2 className="w-12 h-12 text-[#27C93F] mx-auto animate-bounce" />
                  <h4 className="text-xl font-black uppercase text-[#F5F3FF]">
                    APPLICATION DISPATCHED!
                  </h4>
                  <p className="text-xs text-[#9C94B8] max-w-sm mx-auto font-mono">
                    Your application to join{" "}
                    <strong style={{ color: applyClub.accentColor }}>
                      {applyClub.name}
                    </strong>{" "}
                    was formatted for dispatch to{" "}
                    <span className="text-white font-semibold">
                      {TARGET_EMAIL}
                    </span>
                    .
                  </p>
                </div>

                <div className="bg-[#1A1729] border border-white/10 rounded-2xl p-4 space-y-2">
                  <div
                    className="flex items-center justify-between text-[11px] font-mono font-bold"
                    style={{ color: applyClub.accentColor }}
                  >
                    <span>RECIPIENT ADMIN</span>
                    <span className="text-white">{TARGET_EMAIL}</span>
                  </div>
                  <div className="text-xs text-[#C4B5FD] font-mono border-t border-white/10 pt-2 space-y-1">
                    <p>
                      <strong>Applicant:</strong> {applicantName} (
                      {applicantEmail})
                    </p>
                    <p>
                      <strong>Batch / Year:</strong> {applicantYear}
                    </p>
                    <p>
                      <strong>Target Wing:</strong> {applyClub.name}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getEmailContent().gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 p-3 rounded-xl text-white font-mono text-xs font-black uppercase shadow-md transition-all text-center cursor-pointer"
                      style={{ backgroundColor: applyClub.accentColor }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Send in Gmail</span>
                    </a>

                    <a
                      href={getEmailContent().mailtoUrl}
                      className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#1A1729] border border-white/20 hover:bg-white/10 text-[#C4B5FD] font-mono text-xs font-bold uppercase transition-all text-center cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Mail Client</span>
                    </a>
                  </div>

                  <button
                    onClick={handleCopyDetails}
                    type="button"
                    className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#12111A] border border-white/10 hover:border-white/30 text-xs font-mono text-[#9C94B8] hover:text-white transition-all cursor-pointer"
                  >
                    {copiedDetails ? (
                      <Check className="w-3.5 h-3.5 text-[#27C93F]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedDetails
                        ? "Copied Application Text to Clipboard!"
                        : "Copy Application Text"}
                    </span>
                  </button>
                </div>

                <div className="pt-2 border-t border-white/10 flex justify-end">
                  <button
                    onClick={handleResetModal}
                    className="px-5 py-2 rounded-xl bg-[#1A1729] text-xs font-mono font-bold text-white border border-white/10 hover:bg-white/10 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleApplySubmit}
                className="space-y-4 text-left"
              >
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8] mb-1">
                    FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full bg-[#1A1729] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none font-medium"
                    style={{ borderColor: `${applyClub.accentColor}50` }}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8] mb-1">
                    COLLEGE EMAIL / ROLL NO. *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul.cs23@csvtu.ac.in"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="w-full bg-[#1A1729] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none font-medium"
                    style={{ borderColor: `${applyClub.accentColor}50` }}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8] mb-1">
                    ACADEMIC YEAR *
                  </label>
                  <select
                    value={applicantYear}
                    onChange={(e) => setApplicantYear(e.target.value)}
                    className="w-full bg-[#1A1729] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-[#F5F3FF] focus:outline-none font-medium"
                    style={{ borderColor: `${applyClub.accentColor}50` }}
                  >
                    <option value="1st Year">1st Year (FE)</option>
                    <option value="2nd Year">2nd Year (SE)</option>
                    <option value="3rd Year">3rd Year (TE)</option>
                    <option value="4th Year">4th Year (BE)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8] mb-1">
                    WHY DO YOU WANT TO JOIN THIS CLUB? (OPTIONAL)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly state your interest or existing tech experience..."
                    value={applicantReason}
                    onChange={(e) => setApplicantReason(e.target.value)}
                    className="w-full bg-[#1A1729] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none font-medium resize-none"
                    style={{ borderColor: `${applyClub.accentColor}50` }}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full text-white font-mono text-xs font-black uppercase py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    style={{ backgroundColor: applyClub.accentColor }}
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

export default ClubsSection;
