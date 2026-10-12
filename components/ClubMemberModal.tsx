"use client";
import { createPortal } from "react-dom";
import { toCardMember } from "@/lib/clubMembers";
import MemberCard from "./MemberCard";

export type ClubData = {
  name: string;
  members?: (string | { name: string })[];
  teams?: { name: string; members: string[] }[];
};

export default function ClubMembersModal({
  club,
  onClose,
}: {
  club: ClubData;
  onClose: () => void;
}) {
  const direct = (club.members ?? []).map((m) =>
  toCardMember(typeof m === "string" ? m : m.name)
);
  const teams = (club.teams ?? []).map((t) => ({
    name: t.name,
    members: t.members.map(toCardMember),
  }));
  const total = direct.length + teams.reduce((n, t) => n + t.members.length, 0);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[var(--purple-primary)]/50 bg-[var(--bg-deep)] p-6 font-mono"
        style={{ boxShadow: "var(--cartoon-shadow-hover)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6 pb-4 border-b border-[var(--purple-accent)]/20">
          <div>
            <p className="text-[10px] text-[var(--lavender-light)] tracking-widest">
              {"//"} {club.name} {"//"} MEMBER DIRECTORY
            </p>
            <h2 className="text-xl font-bold text-[var(--text-heading)] mt-1">
              {club.name} TEAM
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] px-2 py-1 rounded border border-emerald-500/60 bg-emerald-900/30 text-emerald-300">
              {total} MEMBERS
            </span>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded border border-[var(--purple-accent)]/40 text-[var(--text-muted)] hover:border-[var(--lilac-hover)] hover:text-[var(--lilac-hover)]"
            >
              ✕
            </button>
          </div>
        </div>

        {direct.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {direct.map((m) => (
              <MemberCard key={m.name} member={m} />
            ))}
          </div>
        )}

        {teams.map((team) => (
          <div key={team.name} className="mb-6">
            <p className="text-[10px] text-[var(--lavender-light)] tracking-widest mb-2">
              {team.name.toUpperCase()} ({team.members.length}):
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {team.members.map((m) => (
                <MemberCard key={m.name} member={m} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>,
    document.body
  );
}