import details from "@/data/membersDetails.json";
import { LOCAL_MEMBER_PHOTOS } from "@/lib/members";

export type CardMember = {
  name: string;
  sem: string;
  branch?: string;
  github?: string;
  linkedin?: string;
  photo?: string;
};

type Details = Record<
  string,
  { branch?: string; github?: string; linkedin?: string; photo?: string }
>;

export function toCardMember(entry: string): CardMember {
  const m = entry.match(/^(.*?)\s*\(\s*(.*?)\s*\)\s*$/);
  const name = (m ? m[1] : entry).trim();
  const sem = m ? m[2].trim() : "";
  const key = name.toUpperCase();
  const d = (details as Details)[key] || {};
  return { name, sem, ...d, photo: LOCAL_MEMBER_PHOTOS[key] || d.photo };
}