export interface Member {
  timestamp: string;
  name: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  photoUrl: string;
  directPhotoUrl: string;
  currentPosition: string;
  formerPosition: string;
  batchYear: "2023" | "2024" | "2025" | "2026" | "2027";
  category: "mentors" | "leads" | "secretaries";
  badge?: string;
  isPast?: boolean;
  isFormer: boolean;
  isClubLeader: boolean;
  isCurrentCouncil: boolean;
  imagePosition?: string; // Developer controls crop/focus: e.g. "center top", "center 20%", "50% 30%", "left center"
  imageScale?: number;    // Developer zoom control: e.g. 1.0, 1.1, 1.2
}

export const LOCAL_MEMBER_PHOTOS: Record<string, string> = {
  "DOORVI SAHU": "/members/doorvi_sahu.jpg",
  "AKSH AGRAWAL": "/members/aksh_agrawal.jpg",
  "AKSH AGARWAL": "/members/aksh_agrawal.jpg",
  "VANSH GUPTA": "/members/vansh_gupta.jpeg",
  "ARNAV JHA": "/members/arnav_jha.jpg",
  "DIKESH PATEL": "/members/dikesh_patel.jpeg",
  "ASHLESHA MUKESH RAMTEKE": "/members/ashlesha_mukesh_ramteke.jpg",
  "HARSHIT KUMAR": "/members/harshit_kumar.jpg",
  "ABHINAV SHUKLA": "/members/abhinav_shukla.jpg",
  "ANSH TAYAL": "/members/ansh_tayal.png",
  "SRIJAN DUBEY": "/members/srijan_dubey.jpg",
  "ARYAN PARICHHA": "/members/aryan_parichha.png",
  "ARYAN CHANDRAKAR": "/members/aryan_chandrakar.png",
  "KAVYA SAHU": "/members/kavya_sahu.jpeg",
  "SHIVAM TANDON": "/members/shivam_tandon.jpg",
  "JAI KESHAV SHARMA": "/members/jai_keshav_sharma.jpg",
  "SRI SAI SOUMYAJIT": "/members/SRI_SAI_SOUMYAJIT.png",
  "ROHIT RANA": "/members/Rohit_Rana.png",
};

export function getDriveImageUrl(url: string): string {
  if (!url) return "";
  if (url.includes("drive.google.com")) {
    const idMatch = url.match(/id=([a-zA-Z0-9_-]+)/) || url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (idMatch && idMatch[1]) {
      return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
    }
  }
  return url;
}

export function checkIsFormer(formerPosition: string): boolean {
  if (!formerPosition) return false;
  const fp = formerPosition.trim().toLowerCase();
  return fp !== "" && fp !== "none";
}

export function checkIsClubLeader(currentPosition: string): boolean {
  if (!currentPosition) return false;
  const cp = currentPosition.trim().toLowerCase();
  return cp.includes("president") || cp.includes("vice president") || cp.includes("vice-president");
}

function sanitizeGithub(val: string): string {
  if (!val || val.trim() === "" || val.toLowerCase() === "none") return "";
  const trimmed = val.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return `https://github.com/${trimmed}`;
}

function sanitizeLinkedin(val: string): string {
  if (!val || val.trim() === "" || val.toLowerCase() === "none") return "";
  let trimmed = val.trim();
  if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
    if (trimmed.startsWith("www.")) {
      trimmed = `https://${trimmed}`;
    } else {
      trimmed = `https://www.linkedin.com/in/${trimmed}`;
    }
  }
  return trimmed;
}

function sanitizeInstagram(val: string): string {
  if (!val || val.trim() === "" || val.toLowerCase() === "none") return "";
  const trimmed = val.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return `https://www.instagram.com/${trimmed}`;
}

export const rawFormMembers = [
  {
    timestamp: "8/11/2026 18:54:21",
    name: "DOORVI SAHU",
    email: "gs_ppts@csvtu.ac.in",
    github: sanitizeGithub("https://github.com/DOORVI02"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/doorvi-s-780143327/"),
    instagram: sanitizeInstagram(""),
    photoUrl: "https://drive.google.com/open?id=1hmVldbxY2fb0LdIsIuzsFV5_siHNs7p2",
    currentPosition: "General Secretary",
    formerPosition: "",
    batchYear: "2024" as const,
    category: "secretaries" as const,
    badge: "GEN SECRETARY",
    imagePosition: "center 20%",
  },
  {
    timestamp: "8/13/2026 15:20:00",
    name: "Aksh Agrawal",
    email: "ts_ppts@csvtu.ac.in",
    github: sanitizeGithub("https://github.com/aksh-agrawal"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/akshagr10/"),
    instagram: sanitizeInstagram(""),
    photoUrl: "/members/aksh_agrawal.jpg",
    currentPosition: "Technical SECRETARY",
    formerPosition: "",
    batchYear: "2024" as const,
    category: "secretaries" as const,
    badge: "TECH SECRETARY",
    imagePosition: "center 20%",
  },
  {
    timestamp: "8/12/2026 8:52:10",
    name: "VANSH GUPTA",
    email: "vanshgupta7776@gmail.com",
    github: sanitizeGithub(""),
    linkedin: sanitizeLinkedin(""),
    instagram: sanitizeInstagram(""),
    photoUrl: "https://drive.google.com/open?id=1e7F9HjbiHM_llkGw8BLH-kfQqljsDN-j",
    currentPosition: "Gnosvia club president",
    formerPosition: "None",
    batchYear: "2024" as const,
    category: "leads" as const,
    badge: "GNOSVIA PRESIDENT",
    imagePosition: "center 30%",
    imageScale: 1.0,
  },
  {
    timestamp: "8/12/2026 8:53:28",
    name: "ARNAV JHA",
    email: "arnavjha77@gmail.com",
    github: sanitizeGithub(""),
    linkedin: sanitizeLinkedin(""),
    instagram: sanitizeInstagram(""),
    photoUrl: "https://drive.google.com/open?id=1rb71ZIJPH76E3HcaOMk_-9ooI_KUFiZr",
    currentPosition: "Advisor",
    formerPosition: "President ( Aegis )",
    batchYear: "2023" as const,
    category: "mentors" as const,
    badge: "ADVISOR / EX-PRESIDENT"
  },
  {
    timestamp: "8/12/2026 8:53:28",
    name: "Abhay Singh Sisoodiya",
    email: "abhaysingh2005xyz@gmail.com",
    github: sanitizeGithub("https://github.com/Sisoodiya"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/abhay-singh-sisoodiya-859a63299/"),
    instagram: sanitizeInstagram("https://www.instagram.com/abhaysinghsisoodiya/"),
    photoUrl: "https://drive.google.com/open?id=1rb71ZIJPH76E3HcaOMk_-9ooI_KUFiZr",
    currentPosition: "Advisor",
    formerPosition: "Vice-President - Gnosvia",
    batchYear: "2023" as const,
    category: "mentors" as const,
    badge: "ADVISOR / EX-PRESIDENT"
  },
  {
    timestamp: "8/12/2026 8:55:19",
    name: "DIKESH PATEL",
    email: "heisdk25@gmail.com",
    github: sanitizeGithub("heisdk25"),
    linkedin: sanitizeLinkedin("heisdk25"),
    instagram: sanitizeInstagram("heisdk25"),
    photoUrl: "https://drive.google.com/open?id=1j4uxiOlWezG3S7pT8kvEgDrsxXhHTSgQ",
    currentPosition: "HEAD OF TECHNICAL COUNCIL",
    formerPosition: "",
    batchYear: "2024" as const,
    category: "leads" as const,
    badge: "TECH COUNCIL HEAD"
  },
  {
    timestamp: "8/12/2026 9:11:01",
    name: "ASHLESHA MUKESH RAMTEKE",
    email: "ashlesharamteke02@gmail.com",
    github: sanitizeGithub("https://github.com/ashlesha2306"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/ashlesha-ramteke23062007"),
    instagram: sanitizeInstagram("https://www.instagram.com/simply__ashhh"),
    photoUrl: "https://drive.google.com/open?id=1jpPO8HTmCqCJbXTcSFxCpC4k1ExrBIVI",
    currentPosition: "Vice-president of Aegis",
    formerPosition: "",
    batchYear: "2025" as const,
    category: "leads" as const,
    badge: "AEGIS VICE-PRESIDENT"
  },
  {
    timestamp: "8/12/2026 9:29:07",
    name: "HARSHIT KUMAR",
    email: "Harshitkumar810271@gmail.com",
    github: sanitizeGithub("https://github.com/Harshitttech"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/harshit-kumar-connect"),
    instagram: sanitizeInstagram(""),
    photoUrl: "https://drive.google.com/open?id=1iKJ-f-f8ZWGtqSeo9zIw_n4H3wwsDlhm",
    currentPosition: "Vice President of Ace Club",
    formerPosition: "",
    batchYear: "2025" as const,
    category: "leads" as const,
    badge: "ACE VICE-PRESIDENT"
  },
  {
    timestamp: "8/12/2026 10:32:06",
    name: "ABHINAV SHUKLA",
    email: "abhinavcsvtu@gmail.com",
    github: sanitizeGithub("Maxprogrammer007"),
    linkedin: sanitizeLinkedin("Maxprogrammer007"),
    instagram: sanitizeInstagram("maxprogrammer007"),
    photoUrl: "https://drive.google.com/open?id=1qEhU5NLL2g_QgYybYy4yvD0UllbQKpcp",
    currentPosition: "",
    formerPosition: "Head of Technical Council",
    batchYear: "2023" as const,
    category: "mentors" as const,
    badge: "PAST TECH HEAD"
  },
  {
    timestamp: "8/12/2026 12:18:24",
    name: "ANSH TAYAL",
    email: "President_programming_ppts@csvtu.ac.in",
    github: sanitizeGithub("https://github.com/wide-shunks-67"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/ansh-tayal-439b1b31a"),
    instagram: sanitizeInstagram(""),
    photoUrl: "https://drive.google.com/open?id=1wEiPNtrbNJ8PNaOCSVp0L_nEn9NzOjS9",
    currentPosition: "President (Ace)",
    formerPosition: "",
    batchYear: "2024" as const,
    category: "leads" as const,
    badge: "ACE PRESIDENT"
  },
  {
    timestamp: "8/12/2026 17:02:26",
    name: "KAVYA SAHU",
    email: "kavyasahu.0712@gmail.com",
    github: sanitizeGithub("https://github.com/Kavyasahu077"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/kavya-sahu-1873a2327/"),
    instagram: sanitizeInstagram("https://www.instagram.com/_kav.yeaa/"),
    photoUrl: "https://drive.google.com/open?id=1FJGsLA4LFdWK_ahPFae5qW7K-veMcpeY",
    currentPosition: "PR & Outreach Secretary",
    formerPosition: "",
    batchYear: "2024" as const,
    category: "secretaries" as const,
    badge: "PR & OUTREACH"
  },
  {
    timestamp: "8/12/2026 13:00:53",
    name: "SRIJAN DUBEY",
    email: "srijandubey639@gmail.com",
    github: sanitizeGithub("Needtostudyfr"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/srijandubey639"),
    instagram: sanitizeInstagram("https://www.instagram.com/ig_srijannnnnnnn"),
    photoUrl: "https://drive.google.com/open?id=1VxLrkxxAZuLxJiAxBhPZ74SCKX9yEkPC",
    currentPosition: "Media secretary",
    formerPosition: "",
    batchYear: "2024" as const,
    category: "secretaries" as const,
    badge: "MEDIA SECRETARY",
    imagePosition: "top 60%",
    imageScale: 1.4,
  },
  {
    timestamp: "8/12/2026 13:54:08",
    name: "ARYAN PARICHHA",
    email: "aryanonesix@gmail.com",
    github: sanitizeGithub("https://github.com/AryanParichha10705"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/aryan-parichha-15b3b5265"),
    instagram: sanitizeInstagram("https://www.instagram.com/aryan_parichha"),
    photoUrl: "https://drive.google.com/open?id=1sMksnl2HKhSuBHZsCIBSiumJORy89m8T",
    currentPosition: "Event secretary",
    formerPosition: "",
    batchYear: "2024" as const,
    category: "secretaries" as const,
    badge: "EVENT SECRETARY"
  },
  {
    timestamp: "8/12/2026 13:54:35",
    name: "ARYAN CHANDRAKAR",
    email: "aryanchandrakar2403@gmail.com",
    github: sanitizeGithub("https://github.com/Aryan2436"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/aryan-chandrakar-834670327"),
    instagram: sanitizeInstagram("https://www.instagram.com/aryan.2403"),
    photoUrl: "https://drive.google.com/open?id=1zFBOXU9FaLdR3ovt2NGlwn4IuAmyH1X5",
    currentPosition: "Event Secretary",
    formerPosition: "",
    batchYear: "2024" as const,
    category: "secretaries" as const,
    badge: "EVENT SECRETARY",
    imagePosition: "center 20%",
  },
  {
    timestamp: "8/12/2026 17:21:08",
    name: "SHIVAM TANDON",
    email: "shivamtandonn@gmail.com",
    github: sanitizeGithub("https://github.com/tShivam25"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/tshivam25"),
    instagram: sanitizeInstagram(""),
    photoUrl: "https://drive.google.com/open?id=1Tng8cjnuH0nLu4lx7Kb5fdWlyl3smmzH",
    currentPosition: "Vice President (PR) - Nextronix",
    formerPosition: "",
    batchYear: "2025" as const,
    category: "leads" as const,
    badge: "NEXTRONIX VP"
  },
  {
    timestamp: "8/12/2026 22:40:08",
    name: "JAI KESHAV SHARMA",
    email: "ksharma9719@gmail.com",
    github: sanitizeGithub("https://github.com/Jai-Keshav-Sharma"),
    linkedin: sanitizeLinkedin("www.linkedin.com/in/jai-keshav-sharma"),
    instagram: sanitizeInstagram(""),
    photoUrl: "https://drive.google.com/open?id=1k3dAWkbW9YBPKkke9Ts8GUSDa-E6R4w9",
    currentPosition: "President, MATRIX",
    formerPosition: "",
    batchYear: "2023" as const,
    category: "leads" as const,
    badge: "MATRIX PRESIDENT"
  },
  {
    timestamp: "8/12/2026 22:40:35",
    name: "SRI SAI SOUMYAJIT",
    email: "srisaisoumyajit@gmail.com",
    github: sanitizeGithub("https://github.com/srisaisoumyajit-lgtm"),
    linkedin: sanitizeLinkedin("https://www.linkedin.com/in/sri-sai-soumyajit-534394382/"),
    instagram: sanitizeInstagram("https://www.instagram.com/ro.ny2359/"),
    photoUrl: "https://drive.google.com/open?id=13rUmzJrMUaFHqZd45rLdH5_MVYpE7Q0H",
    currentPosition: "Vice President (Gnosvia)",
    formerPosition: "",
    batchYear: "2025" as const,
    category: "leads" as const,
    badge: "GNOSVIA VP",
    imagePosition: "center 30%",
  },
  {
    timestamp: "8/13/2026 0:04:22",
    name: "ROHIT RANA",
    email: "contactranarohit@gmail.com",
    github: sanitizeGithub("https://github.com/rana-rohit"),
    linkedin: sanitizeLinkedin("www.linkedin.com/in/rohitrana22"),
    instagram: sanitizeInstagram("https://www.instagram.com/rohit.rana.in"),
    photoUrl: "https://drive.google.com/open?id=1OzJk8psV8qMzo8vPm304c3GmeESdp8PC",
    currentPosition: "",
    formerPosition: "Design Head",
    batchYear: "2023" as const,
    category: "mentors" as const,
    badge: "PAST DESIGN HEAD"
  }
];

export const allMembers: Member[] = rawFormMembers.map((m) => {
  const isFormer = checkIsFormer(m.formerPosition);
  const isClubLeader = checkIsClubLeader(m.currentPosition);
  const isCurrentCouncil = !isFormer && !isClubLeader;
  const localPhoto = LOCAL_MEMBER_PHOTOS[m.name.trim()];

  return {
    ...m,
    directPhotoUrl: localPhoto || getDriveImageUrl(m.photoUrl),
    isFormer,
    isClubLeader,
    isCurrentCouncil,
    isPast: isFormer
  };
});
