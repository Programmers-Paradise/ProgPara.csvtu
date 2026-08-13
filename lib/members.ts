import membersJson from "@/data/members.json";

export interface Member {
  timestamp?: string;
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
  imagePosition?: string;
  imageScale?: number;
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

export function checkHasCurrentCouncilRole(currentPosition: string): boolean {
  if (!currentPosition) return false;
  const cp = currentPosition.trim().toLowerCase();
  return cp !== "" && cp !== "none" && !checkIsClubLeader(currentPosition);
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

export const rawFormMembers = (membersJson as Record<string, any>[]).map((m) => ({
  ...m,
  name: m.name || "",
  email: m.email || "",
  photoUrl: m.photoUrl || "",
  currentPosition: m.currentPosition || "",
  formerPosition: m.formerPosition || "",
  badge: m.badge || "",
  timestamp: m.timestamp || "",
  github: sanitizeGithub(m.github || ""),
  linkedin: sanitizeLinkedin(m.linkedin || ""),
  instagram: sanitizeInstagram(m.instagram || ""),
  batchYear: (m.batchYear || "2024") as "2023" | "2024" | "2025" | "2026" | "2027",
  category: (m.category || "secretaries") as "mentors" | "leads" | "secretaries",
}));

export const allMembers: Member[] = rawFormMembers.map((m) => {
  const isFormer = checkIsFormer(m.formerPosition);
  const isClubLeader = checkIsClubLeader(m.currentPosition);
  const isCurrentCouncil = checkHasCurrentCouncilRole(m.currentPosition);

  const localPhotoKey = Object.keys(LOCAL_MEMBER_PHOTOS).find(
    (k) => k.toLowerCase() === m.name.trim().toLowerCase()
  );
  const localPhoto = localPhotoKey ? LOCAL_MEMBER_PHOTOS[localPhotoKey] : undefined;

  return {
    ...m,
    directPhotoUrl: localPhoto || getDriveImageUrl(m.photoUrl),
    isFormer,
    isClubLeader,
    isCurrentCouncil,
    isPast: isFormer
  };
});
