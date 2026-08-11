"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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
  History,
  Check,
  Mail,
  ExternalLink,
  Copy,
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

const dedicatedClubsData: DedicatedClub[] = [
  {
    id: "gnosvia",
    sectionId: "club-gnosvia",
    name: "GNOSVIA - AI & MACHINE LEARNING LAB",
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
      {
        name: "Siddharth Sen",
        role: "GNOSVIA Founder '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Megha Sahu",
        role: "ML Specialist '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Tarun Gupta",
        role: "Research Head '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Swati Sahu",
        role: "Data Lead '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Alok Nair",
        role: "Lab Lead '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
      },
      {
        name: "Bhavna Joshi",
        role: "Neural Eng '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
      },
      {
        name: "Chirag Shah",
        role: "MLOps Lead '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
      },
      {
        name: "Pooja Sahu",
        role: "ML Lead '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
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
    name: "NEXTRONIX - ROBOTICS & IOT CLUB",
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
      {
        name: "Naman Sharma",
        role: "Firmware Head '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Riya Kapoor",
        role: "PCB Designer '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Sahil Khan",
        role: "Telemetry Lead '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Garima Sahu",
        role: "Embedded Dev '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Varun Roy",
        role: "Robotics Lead '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Divyansh Jain",
        role: "IoT Specialist '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Sneha Deshmukh",
        role: "Automation Head '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Rohan Agrawal",
        role: "Wing Founder '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
      },
      {
        name: "Tanvi Patel",
        role: "Drone Lead '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
      },
      {
        name: "Jayesh Sahu",
        role: "Hardware Lead '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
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
    name: "AEGIS - BLOCKCHAIN & CYBERSECURITY CLUB",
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
      {
        name: "Sameer Verma",
        role: "Smart Contract Lead '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Nisha Gupta",
        role: "Red Team Specialist '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Parth Sahu",
        role: "CTF Captain '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Mayank Sharma",
        role: "Security Lead '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Isha Srivastava",
        role: "Crypto Analyst '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Ayush Sahu",
        role: "Wing Founder '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
      },
      {
        name: "Deepa Verma",
        role: "Cybersec Lead '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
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
    name: "ACE - COMPETITIVE PROGRAMMING CLUB",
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
      {
        name: "Vivek Sharma",
        role: "Grandmaster '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Shreya Gupta",
        role: "Graph Theory Head '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Abhishek Sahu",
        role: "CP Lead '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Pallavi Sen",
        role: "Algo Architect '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Sandeep Sahu",
        role: "Founding President '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
      },
      {
        name: "Anjali Patel",
        role: "ICPC Regionalist '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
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
    name: "MATRIX - OPEN SOURCE CLUB",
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
      {
        name: "Pranav Sharma",
        role: "GSoC Scholar '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Sanya Gupta",
        role: "Repo Maintainer '26",
        year: "Batch 2026",
        batchYear: "2026",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '26",
      },
      {
        name: "Tarak Sahu",
        role: "Open Source Lead '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Ritu Verma",
        role: "DevOps Contributor '25",
        year: "Batch 2025",
        batchYear: "2025",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '25",
      },
      {
        name: "Hemant Sahu",
        role: "Founding Lead '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
      },
      {
        name: "Urvashi Patel",
        role: "GSoC Mentor '24",
        year: "Batch 2024",
        batchYear: "2024",
        isPast: true,
        image:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
        badge: "BATCH '24",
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

function ClubClubSection({
  club,
  onApply,
}: {
  club: DedicatedClub;
  onApply: () => void;
}) {
  const [viewMode, setViewMode] = useState<"current" | "past">("current");
  const [selectedPastYear, setSelectedPastYear] = useState<
    "2024" | "2025" | "2026"
  >("2024");

  const currentMembers = club.members.filter(
    (m) => !m.isPast || m.batchYear === "2027",
  );
  const pastMembersForYear = club.members.filter(
    (m) => m.isPast && m.batchYear === selectedPastYear,
  );

  const activeMembers =
    viewMode === "current" ? currentMembers : pastMembersForYear;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-3xl p-6 sm:p-8 text-left shadow-2xl"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6 border-b border-[#7C3AED]/20 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#A78BFA]" />
            <h4 className="text-xl font-black uppercase text-[#F5F3FF] tracking-tight">
              {club.name} —{" "}
              {viewMode === "current"
                ? "CURRENT Club"
                : `BATCH OF ${selectedPastYear} Club`}{" "}
              ({activeMembers.length})
            </h4>
          </div>
          <p className="text-xs text-[#9C94B8] font-mono mt-1">
            {viewMode === "current"
              ? "Active student leaders, domain specialists, and mentors shaping this wing."
              : `Student leaders and members from the Batch of ${selectedPastYear}.`}
          </p>
        </div>

        {/* Current vs Batch Of Toggle */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-[#1A1729] p-1.5 rounded-xl border border-[#7C3AED]/40">
            <button
              onClick={() => setViewMode("current")}
              className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === "current"
                  ? "bg-[#7C3AED] text-white shadow"
                  : "text-[#9C94B8] hover:text-white"
              }`}
            >
              <Users className="w-3 h-3" />
              <span>CURRENT</span>
            </button>

            <button
              onClick={() => setViewMode("past")}
              className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === "past"
                  ? "bg-[#7C3AED] text-white shadow"
                  : "text-[#9C94B8] hover:text-white"
              }`}
            >
              <span>BATCH OF</span>
              <span className="bg-[#F59E0B] text-black text-[8px] font-black px-1 rounded">
                TAG
              </span>
            </button>
          </div>

          <button
            onClick={onApply}
            className="bg-[#1A1729] hover:bg-[#7C3AED] text-[#C4B5FD] hover:text-white px-3 py-2 rounded-xl border border-[#7C3AED]/40 font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>JOIN Club</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* If Batch Of mode, show Year Filter Pills */}
      {viewMode === "past" && (
        <div className="mb-6 flex flex-wrap items-center gap-2 bg-[#1A1729] p-2.5 rounded-xl border border-[#7C3AED]/30">
          <span className="font-mono text-xs font-bold text-[#A78BFA] uppercase flex items-center gap-1 mr-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>SELECT BATCH YEAR:</span>
          </span>
          {(["2024", "2025", "2026"] as const).map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedPastYear(yr)}
              className={`px-3.5 py-1.5 font-mono text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                selectedPastYear === yr
                  ? "bg-[#F59E0B] text-black border-amber-300 font-black shadow-md"
                  : "bg-[#12111A] text-[#C4B5FD] border-[#7C3AED]/30 hover:border-[#F59E0B] hover:text-white"
              }`}
            >
              <span>BATCH OF {yr}</span>
              <span className="text-[10px] opacity-80 ml-1">
                (&apos;{yr.slice(2)})
              </span>
            </button>
          ))}
          <span className="ml-auto font-mono text-[10px] text-[#9C94B8] font-bold uppercase bg-[#12111A] px-2.5 py-1 rounded-md border border-[#7C3AED]/20">
            BATCH OF {selectedPastYear}: {pastMembersForYear.length} MEMBERS
          </span>
        </div>
      )}

      {/* Grid of Members Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {activeMembers.map((mem, mIdx) => (
          <motion.div
            key={mIdx}
            initial={{ opacity: 0, y: 25, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.4, delay: mIdx * 0.08 }}
            whileHover={{ y: -4, scale: 1.03 }}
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
                  <span
                    className={`absolute top-1 right-1 text-white text-[8px] font-mono font-black px-1.5 py-0.5 rounded shadow ${mem.isPast ? "bg-[#B45309]" : "bg-[#7C3AED]"}`}
                  >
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

            {/* LinkedIn, GitHub, Instagram Social Icons for ALL Club Profiles */}
            <div className="flex items-center gap-1.5 pt-2 mt-2 border-t border-[#7C3AED]/20">
              <a
                href={mem.linkedin || "https://www.linkedin.com/"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-[#0A66C2] bg-[#12111A] p-1 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-3 h-3" />
              </a>

              <a
                href={mem.github || "https://github.com/"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-[#F5F3FF] bg-[#12111A] p-1 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                aria-label="GitHub"
              >
                <GithubIcon className="w-3 h-3" />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-[#E1306C] bg-[#12111A] p-1 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function ClubsSection() {
  const TARGET_EMAIL = "akshagr10@gmail.com";

  const [applyClub, setApplyClub] = useState<DedicatedClub | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantYear, setApplicantYear] = useState("1st Year");
  const [applicantReason, setApplicantReason] = useState("");
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [copiedDetails, setCopiedDetails] = useState(false);

  const getEmailContent = () => {
    if (!applyClub)
      return { subject: "", body: "", mailtoUrl: "", gmailUrl: "" };

    const subject = `[ClubAPPLICATION] ${applyClub.name} (${applyClub.shortCode}) - ${applicantName}`;
    const body = `ClubAPPLICATION DETAILS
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
      // Launch default mail client directly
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
      className="w-full flex flex-col items-center overflow-x-clip"
    >
      {/* Top Main Section Header */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 pt-16 pb-10 border-t border-[#7C3AED]/20"
      >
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
            ProgPara Technical Society houses 5 dedicated technical wings. Each
            club has its own charter, domain leads, specialized tech stack,
            active member Club, live projects, and hands-on sessions.
          </p>
        </div>

        {/* Floating Jump Navigation Strip for the 5 Clubs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 bg-[#12111A] border-2 border-[#7C3AED]/40 p-4 rounded-2xl shadow-2xl flex flex-wrap items-center justify-center gap-3"
        >
          <span className="font-mono text-xs text-[#A78BFA] font-bold uppercase tracking-wider mr-2">
            JUMP TO CLUB SECTION:
          </span>
          {dedicatedClubsData.map((club) => (
            <a
              key={club.id}
              href={`#${club.sectionId}`}
              className="flex items-center gap-2 bg-[#1A1729] hover:bg-[#7C3AED] text-[#F5F3FF] hover:text-white px-4 py-2 rounded-xl border border-[#7C3AED]/40 font-mono text-xs font-black uppercase transition-all shadow-md hover:scale-105"
            >
              <img
                src={club.logo}
                alt={club.name}
                className="w-5 h-5 object-contain"
              />
              <span>{club.id}</span>
            </a>
          ))}
        </motion.div>
      </motion.section>

      {/* Render Each Club's Dedicated Full-Width Section */}
      <div className="w-full flex flex-col gap-20 py-8">
        {dedicatedClubsData.map((club, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.section
              key={club.id}
              id={club.sectionId}
              initial={{ opacity: 0, y: 70, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-16 scroll-mt-24 border-t-2 border-dashed border-[#7C3AED]/25"
            >
              {/* Club Header Banner with macOS Window Chrome */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                className="bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden text-left mb-12"
              >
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
                        <div
                          key={fIdx}
                          className="flex items-center gap-2 text-xs font-mono text-[#F5F3FF]"
                        >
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
              </motion.div>

              {/* Grid Section: Terminal Output + Active Projects + Tech Stack */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 text-left"
              >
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
                            <p className="text-[10px] text-[#9C94B8] font-mono">
                              {proj.desc}
                            </p>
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
              </motion.div>

              {/* Members ClubSection inside Dedicated Club Block */}
              <ClubClubSection club={club} onApply={() => setApplyClub(club)} />
            </motion.section>
          );
        })}
      </div>

      {/* Bottom Propose Charter Banner */}
      <motion.section
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-12"
      >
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
              ProgPara Technical Society supports new student initiatives. If
              you want to start a specialized chapter for Quantum Computing,
              Blockchain, Robotics, or Game Dev, submit your proposal to our
              board.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-mono text-xs font-black uppercase px-6 py-3.5 rounded-xl border border-[#A78BFA] shadow-[4px_4px_0px_0px_#1A1729] transition-all hover:translate-y-[-2px] shrink-0"
          >
            <span>SUBMIT CHAPTER PROPOSAL</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </motion.section>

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
                onClick={handleResetModal}
                className="text-[#9C94B8] hover:text-white bg-[#1A1729] p-1.5 rounded-lg border border-[#7C3AED]/30 cursor-pointer"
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
                    <strong className="text-[#A78BFA]">{applyClub.name}</strong>{" "}
                    was formatted for dispatch to{" "}
                    <span className="text-white font-semibold">
                      {TARGET_EMAIL}
                    </span>
                    .
                  </p>
                </div>

                <div className="bg-[#1A1729] border border-[#7C3AED]/40 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#A78BFA]">
                    <span>RECIPIENT ADMIN</span>
                    <span className="text-white">{TARGET_EMAIL}</span>
                  </div>
                  <div className="text-xs text-[#C4B5FD] font-mono border-t border-[#7C3AED]/20 pt-2 space-y-1">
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
                  <label className="block font-mono text-[10px] font-bold text-[#A78BFA] uppercase">
                    DIRECT MAIL DISPATCH OPTIONS
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getEmailContent().gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-mono text-xs font-black uppercase border border-[#A78BFA] shadow-md transition-all text-center cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Send in Gmail</span>
                    </a>

                    <a
                      href={getEmailContent().mailtoUrl}
                      className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#1A1729] border border-[#7C3AED]/50 hover:bg-[#7C3AED]/20 text-[#C4B5FD] font-mono text-xs font-bold uppercase transition-all text-center cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Mail Client</span>
                    </a>
                  </div>

                  <button
                    onClick={handleCopyDetails}
                    type="button"
                    className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#12111A] border border-[#7C3AED]/30 hover:border-[#A78BFA] text-xs font-mono text-[#9C94B8] hover:text-white transition-all cursor-pointer"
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

                <div className="pt-2 border-t border-[#7C3AED]/20 flex justify-end">
                  <button
                    onClick={handleResetModal}
                    className="px-4 py-2 rounded-xl bg-[#1A1729] hover:bg-[#7C3AED] text-[#C4B5FD] hover:text-white border border-[#7C3AED]/40 font-mono text-xs font-bold uppercase transition-all cursor-pointer"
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
                  Members get access to internal repositories, workshops, and
                  production projects.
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
