"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Users,
  ChevronRight,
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
  Building2,
  Calendar,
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
  linkedin?: string;
  github?: string;
  badge?: string;
  batchYear?: "2024" | "2025" | "2026" | "2027";
  isPast?: boolean;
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
      name: "ABHAY SINGH",
      role: "AI/ML LEAD & SECRETARY",
      image:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/abhaysingh22/",
      github: "https://github.com/",
    },
    coLead: {
      name: "RITIKA GAUTAM",
      role: "NLP & AI MENTOR",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/ritika-gautam-361867325/",
    },
    members: [
      {
        name: "Abhay Singh",
        role: "AI/ML Lead & Secretary",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
        badge: "SECRETARY",
        linkedin: "https://www.linkedin.com/in/abhaysingh22/",
      },
      {
        name: "Ritika Gautam",
        role: "NLP & AI Mentor",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
        badge: "MENTOR",
      },
      {
        name: "Priyanshu Sahu",
        role: "Computer Vision Specialist",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Tanmay Mishra",
        role: "MLOps Pipeline Engineer",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Divya Gupta",
        role: "Data Science Analyst",
        year: "2nd Year / SE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Harsh Vardhan",
        role: "Neural Network Dev",
        year: "2nd Year / SE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Devang Mehta",
        role: "AI Lead '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Rashmi Verma",
        role: "Vision Engineer '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Yash Soni",
        role: "NLP Specialist '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Ankit Patel",
        role: "Data Pipelines '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
    ],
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
      name: "OMENDRA NAHARWAL",
      role: "ROBOTICS & DEVOPS HEAD",
      image:
        "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/omendra-naharwal/",
      github: "https://github.com/",
    },
    coLead: {
      name: "PRADEEP KUMAR",
      role: "EMBEDDED SYSTEMS ARCHITECT",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    },
    members: [
      {
        name: "Omendra Naharwal",
        role: "Robotics & DevOps Head",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        badge: "CLUB LEAD",
        linkedin: "https://www.linkedin.com/in/omendra-naharwal/",
      },
      {
        name: "Pradeep Kumar",
        role: "Embedded Systems Architect",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        badge: "CO-LEAD",
      },
      {
        name: "Yash Sharma",
        role: "Firmware Engineer",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Ananya Verma",
        role: "IoT Systems Specialist",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Devendra Patel",
        role: "PCB & Circuit Specialist",
        year: "2nd Year / SE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Sneha Roy",
        role: "Robotics Motion Control Dev",
        year: "2nd Year / SE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      },
    ],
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
      name: "OMENDRA NAHARWAL",
      role: "SECURITY HEAD",
      image:
        "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/omendra-naharwal/",
      github: "https://github.com/",
    },
    coLead: {
      name: "RISHAB BHAMBOO",
      role: "BLOCKCHAIN & PENETRATION TESTER",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    },
    members: [
      {
        name: "Omendra Naharwal",
        role: "Security Head",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        badge: "SECURITY HEAD",
      },
      {
        name: "Rishab Bhamboo",
        role: "Blockchain Tester",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "MENTOR",
      },
      {
        name: "Vikramaditya",
        role: "CTF Team Captain",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Neha Thakur",
        role: "Smart Contract Auditor",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Aditya Sahu",
        role: "Web3 Network Auditor",
        year: "2nd Year / SE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
      },
    ],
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
      name: "RISHAB BHAMBOO",
      role: "CODING SPECIALIST & MENTOR",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/rishabh-singh-bhambhoo-99b389321/",
      github: "https://github.com/",
    },
    coLead: {
      name: "ABHAY SINGH",
      role: "ALGO STRATEGIST",
      image:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    },
    members: [
      {
        name: "Rishab Bhamboo",
        role: "Coding Specialist & Mentor",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "CLUB LEAD",
        linkedin:
          "https://www.linkedin.com/in/rishabh-singh-bhambhoo-99b389321/",
      },
      {
        name: "Abhay Singh",
        role: "Algo Strategist",
        year: "4th Year / BE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Utkarsh Pandey",
        role: "Graph Theory Lead",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Shruti Agrawal",
        role: "Math & Combinatorics Specialist",
        year: "3rd Year / TE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Aman Tiwari",
        role: "Dynamic Programming Head",
        year: "2nd Year / SE",
        batchYear: "2027",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      },
    ],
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
      name: "SIMRAN SINGH",
      role: "OPEN SOURCE & WEB HEAD",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/in/simran-singh-921a83295/",
      github: "https://github.com/",
    },
    coLead: {
      name: "RITIKA GAUTAM",
      role: "OPEN SOURCE COMMUNITY MENTOR",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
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
 * Clean Animated Count-Up Number Component
 */
function StatCountUp({ value, duration = 1.4 }: { value: string | number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState<string>("");

  useEffect(() => {
    if (!isInView) return;
    const strVal = String(value);
    const match = strVal.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplayValue(strVal);
      return;
    }
    const prefix = match[1];
    const numericVal = parseFloat(match[2]);
    const suffix = match[3];
    const isFloat = match[2].includes(".");
    const decimals = isFloat ? (match[2].split(".")[1] || "").length : 0;

    let startTime: number | null = null;
    let animationFrameId: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      const current = numericVal * easeOutProgress;

      const formattedNumber = isFloat
        ? current.toFixed(decimals)
        : Math.floor(current).toString();

      setDisplayValue(`${prefix}${formattedNumber}${suffix}`);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setDisplayValue(strVal);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, value, duration]);

  return <span ref={ref}>{displayValue || String(value)}</span>;
}

/**
 * Authentic Typing Terminal Component
 */
function TerminalBox({ header, lines }: { header: string; lines: string[] }) {
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    setTypedLines([]);
    setLineIdx(0);
    setCharIdx(0);
  }, [lines]);

  useEffect(() => {
    if (lineIdx >= lines.length) return;
    const currentLine = lines[lineIdx];

    const timer = setTimeout(() => {
      if (charIdx < currentLine.length) {
        setTypedLines((prev) => {
          const next = [...prev];
          next[lineIdx] = currentLine.slice(0, charIdx + 1);
          return next;
        });
        setCharIdx((c) => c + 1);
      } else {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }
    }, currentLine.startsWith("$") ? 18 : 10);

    return () => clearTimeout(timer);
  }, [lineIdx, charIdx, lines]);

  return (
    <div className="bg-[#08080C] border border-white/10 rounded-2xl p-5 shadow-xl font-mono text-left space-y-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#F5F3FF]">
          <Terminal className="w-4 h-4 text-[#A78BFA]" />
          <span>{header}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#27C93F] animate-ping" />
          <span className="text-[10px] text-[#9C94B8] uppercase">LIVE</span>
        </div>
      </div>

      <div className="space-y-1.5 text-xs text-[#9C94B8] min-h-[120px] leading-relaxed">
        {typedLines.map((line, idx) => (
          <p
            key={idx}
            className={
              line.startsWith("$")
                ? "text-[#C4B5FD] font-bold"
                : line.startsWith("[")
                ? "text-[#27C93F] font-bold"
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
 * Master Chapter Showcase Panel (Right Side in Directory)
 */
function ChapterShowcase({
  club,
  onApply,
}: {
  club: DedicatedClub;
  onApply: (club: DedicatedClub) => void;
}) {
  const renderMascot = () => {
    switch (club.id) {
      case "gnosvia":
        return <AIRobotMascot size={80} />;
      case "nextronix":
        return <RoboticArmIllustration size={80} />;
      case "aegis":
        return <CyberShieldLock size={80} />;
      case "ace":
        return <AlgoGraphChess size={80} />;
      case "matrix":
        return <GitTreeOpenSource size={80} />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      key={club.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="cartoon-box p-6 sm:p-10 text-left space-y-10 relative overflow-hidden"
    >
      <DoodleTape className="absolute -top-3 right-10" />

      {/* Chapter Branding Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b-2 border-[#7C3AED]/30 pb-8">
        <div className="flex items-center gap-5">
          {/* Cartoon Mascot Box */}
          <div
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#1A1729] border-2 p-2 flex items-center justify-center shrink-0 shadow-[3px_3px_0px_#7C3AED] relative group"
            style={{ borderColor: club.accentColor }}
          >
            {renderMascot()}
          </div>

          <div className="space-y-1">
            <span
              className="inline-block text-[11px] font-mono font-black uppercase tracking-wider px-3 py-1 rounded-full border-2"
              style={{
                color: club.accentColor,
                backgroundColor: `${club.accentColor}18`,
                borderColor: `${club.accentColor}60`,
              }}
            >
              {club.categoryLabel}
            </span>

            {/* Parent/Child Badge */}
            {club.id === "ace" && (
              <span className="ml-2 inline-block text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#F59E0B] text-black shadow">
                ★ PARENT CLUB OF MATRIX
              </span>
            )}
            {club.id === "matrix" && (
              <span className="ml-2 inline-block text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#EC4899] text-white shadow">
                🔗 CHILD CLUB UNDER ACE
              </span>
            )}

            <h3 className="text-3xl sm:text-5xl font-black uppercase text-[#F5F3FF] tracking-tight">
              {club.name}
            </h3>
            <p className="text-sm font-semibold text-[#9C94B8]">
              {club.tagline}
            </p>
          </div>
        </div>

        <button
          onClick={() => onApply(club)}
          className="btn-glow px-6 py-3.5 rounded-2xl font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer text-white shrink-0 shadow-lg"
          style={{ backgroundColor: club.accentColor, borderColor: "#A78BFA" }}
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span>JOIN {club.id.toUpperCase()}</span>
        </button>
      </div>

      {/* 4 Clean Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-[#1A1729] border border-white/10 p-4 rounded-2xl text-center">
          <p className="text-3xl font-black font-mono text-[#F5F3FF]">
            <StatCountUp value={club.stats.membersCount} />
          </p>
          <p className="text-[11px] font-mono font-bold text-[#9C94B8] uppercase mt-1">
            ACTIVE MEMBERS
          </p>
        </div>

        <div className="bg-[#1A1729] border border-white/10 p-4 rounded-2xl text-center">
          <p className="text-3xl font-black font-mono text-[#F5F3FF]">
            <StatCountUp value={club.stats.activeProjects} />
          </p>
          <p className="text-[11px] font-mono font-bold text-[#9C94B8] uppercase mt-1">
            LIVE PROJECTS
          </p>
        </div>

        <div className="bg-[#1A1729] border border-white/10 p-4 rounded-2xl text-center">
          <p className="text-3xl font-black font-mono text-[#F5F3FF]">
            <StatCountUp value={`${club.stats.workshops}+`} />
          </p>
          <p className="text-[11px] font-mono font-bold text-[#9C94B8] uppercase mt-1">
            WORKSHOPS
          </p>
        </div>

        <div className="bg-[#1A1729] border border-white/10 p-4 rounded-2xl text-center flex flex-col justify-center">
          <p
            className="text-base font-black font-mono uppercase truncate"
            style={{ color: club.accentColor }}
          >
            <StatCountUp value={club.stats.rankOrMetric} />
          </p>
          <p className="text-[11px] font-mono font-bold text-[#9C94B8] uppercase mt-1">
            BENCHMARK
          </p>
        </div>
      </div>

      {/* Chapter Overview & Features List */}
      <div className="space-y-4">
        <h4 className="text-sm font-mono font-bold uppercase text-[#F5F3FF] flex items-center gap-2">
          <FolderTree className="w-4 h-4 text-[#A78BFA]" />
          <span>CHAPTER CHARTER & DOMAIN FOCUS</span>
        </h4>
        <p className="text-sm text-[#9C94B8] font-medium leading-relaxed">
          {club.detailedDescription}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {club.features.map((feat, fIdx) => (
            <div
              key={fIdx}
              className="flex items-center gap-2.5 text-xs font-mono text-[#F5F3FF] bg-[#1A1729] p-3 rounded-xl border border-white/10"
            >
              <Check className="w-4 h-4 text-[#27C93F] shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Terminal Output + Active Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Terminal Box */}
        <div className="lg:col-span-6">
          <TerminalBox
            header={club.terminalSnippet.header}
            lines={club.terminalSnippet.lines}
          />
        </div>

        {/* Projects & Tech Stack */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-[#1A1729] border border-white/10 rounded-2xl p-5 space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase text-[#F5F3FF] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#A78BFA]" />
              <span>ACTIVE PROJECTS</span>
            </h4>
            <div className="space-y-2">
              {club.activeProjectsList.map((proj, pIdx) => (
                <div
                  key={pIdx}
                  className="bg-[#12111A] border border-white/10 p-3 rounded-xl flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-[#F5F3FF] uppercase">
                      {proj.title}
                    </p>
                    <p className="text-[10px] text-[#9C94B8] font-mono mt-0.5">
                      {proj.desc}
                    </p>
                  </div>
                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-white/10 text-white shrink-0">
                    {proj.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1A1729] border border-white/10 rounded-2xl p-5 space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase text-[#F5F3FF] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#A78BFA]" />
              <span>TECH STACK & TOOLS</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {club.techStack.map((tech) => (
                <span
                  key={tech}
                  className="bg-[#12111A] text-[#F5F3FF] text-xs font-mono font-bold px-3 py-1.5 rounded-lg border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Squad Members */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#A78BFA]" />
            <h4 className="text-sm font-mono font-bold uppercase text-[#F5F3FF]">
              {club.name} — ACTIVE LEADERSHIP & MEMBERS
            </h4>
          </div>
          <span className="text-xs font-mono text-[#9C94B8]">
            {club.members.length} Members
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {club.members.map((mem, mIdx) => (
            <div
              key={mIdx}
              className="bg-[#1A1729] border border-white/10 rounded-xl p-2.5 flex flex-col justify-between hover:border-white/30 transition-all group"
            >
              <div>
                <div className="w-full aspect-square rounded-lg overflow-hidden mb-2 border border-white/10 bg-[#0A0A0F] relative">
                  <img
                    src={mem.image}
                    alt={mem.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  {mem.badge && (
                    <span
                      className="absolute top-1 right-1 text-white text-[8px] font-mono font-bold px-1.5 py-0.5 rounded shadow"
                      style={{
                        backgroundColor: mem.isPast
                          ? "#B45309"
                          : club.accentColor,
                      }}
                    >
                      {mem.badge}
                    </span>
                  )}
                </div>
                <h5 className="text-xs font-bold text-[#F5F3FF] uppercase truncate leading-tight">
                  {mem.name}
                </h5>
                <p className="text-[10px] font-mono text-[#A78BFA] truncate mt-0.5">
                  {mem.role}
                </p>
              </div>

              <div className="flex items-center gap-1 pt-2 mt-2 border-t border-white/10">
                <a
                  href={mem.linkedin || "https://www.linkedin.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0A66C2] p-1 bg-[#12111A] rounded border border-white/10 hover:scale-110 transition-transform"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-3 h-3" />
                </a>
                <a
                  href={mem.github || "https://github.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F3FF] p-1 bg-[#12111A] rounded border border-white/10 hover:scale-110 transition-transform"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Parent Clubs Directory Component (Raycast / Vercel Directory Style)
 */
export function ClubsDirectory() {
  const TARGET_EMAIL = "akshagr10@gmail.com";

  const [activeClubId, setActiveClubId] = useState<string>("gnosvia");
  const [applyClub, setApplyClub] = useState<DedicatedClub | null>(null);

  // Application Modal state
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantYear, setApplicantYear] = useState("1st Year");
  const [applicantReason, setApplicantReason] = useState("");
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [copiedDetails, setCopiedDetails] = useState(false);

  const activeClub =
    dedicatedClubsData.find((c) => c.id === activeClubId) || dedicatedClubsData[0];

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
    <div id="clubs" className="w-full flex flex-col items-center overflow-x-clip">
      {/* Section Header */}
      <motion.section
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 pt-16 pb-8 border-t-2 border-[#7C3AED]/30 text-left relative"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="sticker-tag mb-4">
              <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
              <span>FIVE WAYS TO BUILD // PPTS CHAPTERS</span>
            </div>
            <h2 className="text-4xl sm:text-7xl font-black uppercase tracking-tight leading-[0.88] text-[#F5F3FF] font-sans">
              MEET THE <br />
              <span className="text-purple-gradient">CHAPTERS</span>
            </h2>
          </div>
          <p className="text-[#9C94B8] text-sm sm:text-base max-w-xl font-medium leading-relaxed bg-[#12111A] p-5 rounded-2xl border-2 border-[#7C3AED]/40 shadow-[3px_3px_0px_#7C3AED]">
            ProgPara Technical Society houses 5 specialized technical wings illustrated as distinct characters in our engineering world. Select a chapter to explore projects, tech stacks, and team members.
          </p>
        </div>
      </motion.section>

      {/* Main Raycast-Style Directory Showcase Grid */}
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Directory Index Dock Sidebar */}
          <div className="lg:col-span-4 cartoon-box p-4 sm:p-5 text-left sticky top-24 relative">
            <DoodleTape className="absolute -top-3 left-6" />

            <div className="flex items-center justify-between px-3 py-2 border-b-2 border-[#7C3AED]/30 mb-3">
              <span className="font-mono text-xs font-black text-[#A78BFA] uppercase tracking-wider">
                CHAPTER DIRECTORY (05 CLUBS)
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] animate-pulse" />
            </div>

            <div className="space-y-3">
              {dedicatedClubsData.map((club) => {
                const isActive = activeClubId === club.id;
                const isAce = club.id === "ace";
                const isMatrix = club.id === "matrix";

                return (
                  <div key={club.id} className="relative">
                    {/* Visual Connector Line for Parent ACE -> Child MATRIX */}
                    {isMatrix && (
                      <div className="absolute -top-3 left-6 z-10 flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#EC4899]">
                        <div className="w-0.5 h-3 bg-[#EC4899] animate-pulse" />
                        <span className="bg-[#1A1729] px-2 py-0.5 rounded border border-[#EC4899]/40">
                          ↳ CHILD CLUB OF ACE
                        </span>
                      </div>
                    )}

                    <button
                      onClick={() => setActiveClubId(club.id)}
                      className={`w-full p-3.5 rounded-2xl border-2 transition-all text-left flex items-center justify-between group cursor-pointer ${
                        isMatrix ? "mt-3" : ""
                      }`}
                      style={{
                        backgroundColor: isActive ? `${club.accentColor}25` : "#1A1729",
                        borderColor: isActive ? club.accentColor : "rgba(124, 58, 237, 0.4)",
                        boxShadow: isActive ? `3px 3px 0px ${club.accentColor}` : "none",
                      }}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className="w-12 h-12 rounded-xl bg-[#12111A] border-2 p-2 flex items-center justify-center shrink-0 shadow"
                          style={{ borderColor: club.accentColor }}
                        >
                          <img
                            src={club.logo}
                            alt={club.name}
                            className="w-full h-full object-contain filter drop-shadow group-hover:scale-105 transition-transform"
                          />
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4
                              className="text-sm font-black uppercase tracking-tight transition-colors"
                              style={{ color: isActive ? "#FFFFFF" : "#F5F3FF" }}
                            >
                              {club.name}
                            </h4>
                            {isAce && (
                              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 bg-[#F59E0B] text-black rounded">
                                PARENT
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] font-mono text-[#9C94B8] truncate max-w-[180px]">
                            {club.categoryLabel}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-[#C4B5FD] font-bold">
                          {club.stats.membersCount}m
                        </span>
                        <ChevronRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-1"
                          style={{ color: isActive ? club.accentColor : "#9C94B8" }}
                        />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Master Showcase Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <ChapterShowcase
                key={activeClub.id}
                club={activeClub}
                onApply={(c) => setApplyClub(c)}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Chapter Proposal Footer Banner */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-12"
      >
        <div className="bg-[#12111A] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#7C3AED]/20 text-[#A78BFA] rounded-md font-mono text-[11px] font-bold uppercase mb-3 border border-[#7C3AED]/40">
              <Flame className="w-3.5 h-3.5 text-[#FF5F56]" />
              <span>DIRECTORY EXTENSION PROPOSAL</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight mb-3">
              WANT TO PROPOSE A NEW TECHNICAL CHAPTER?
            </h3>
            <p className="text-sm text-[#9C94B8] font-medium leading-relaxed">
              ProgPara Technical Society supports new student initiatives. Submit your proposal to our board for specialized chapters in Quantum Computing, Game Dev, or Embedded Intelligence.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-mono text-xs font-black uppercase px-6 py-3.5 rounded-xl border border-[#A78BFA] shadow transition-all hover:translate-y-[-2px] shrink-0"
          >
            <span>SUBMIT CHAPTER PROPOSAL</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </motion.section>

      {/* JOIN APPLICATION MODAL */}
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
                    <strong style={{ color: applyClub.accentColor }}>{applyClub.name}</strong>{" "}
                    was formatted for dispatch to{" "}
                    <span className="text-white font-semibold">
                      {TARGET_EMAIL}
                    </span>
                    .
                  </p>
                </div>

                <div className="bg-[#1A1729] border border-white/10 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold" style={{ color: applyClub.accentColor }}>
                    <span>RECIPIENT ADMIN</span>
                    <span className="text-white">{TARGET_EMAIL}</span>
                  </div>
                  <div className="text-xs text-[#C4B5FD] font-mono border-t border-white/10 pt-2 space-y-1">
                    <p>
                      <strong>Applicant:</strong> {applicantName} ({applicantEmail})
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
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8]">
                    DIRECT MAIL DISPATCH OPTIONS
                  </label>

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
                    className="px-4 py-2 rounded-xl bg-[#1A1729] hover:bg-white/10 text-white border border-white/20 font-mono text-xs font-bold uppercase transition-all cursor-pointer"
                  >
                    Done / Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <p className="text-xs text-[#9C94B8]">
                  Fill out this application to join{" "}
                  <strong className="text-[#F5F3FF]">{applyClub.name}</strong>.
                  Members get access to internal repositories, workshops, and production projects.
                </p>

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

// Export default alias as ClubsSection for backward compatibility
export const ClubsSection = ClubsDirectory;
