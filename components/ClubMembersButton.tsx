"use client";
import { useState } from "react";
import ClubMembersModal, { type ClubData } from "./ClubMemberModal";

export default function ClubMembersButton({ club }: { club: ClubData }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="font-mono text-[11px] font-semibold tracking-wider px-4 py-2 rounded-lg text-white hover:brightness-110 transition"
        style={{
          background: "var(--purple-gradient)",
          boxShadow: "var(--cartoon-shadow)",
        }}
      >
        VIEW MEMBER DETAILS →
      </button>
      {open && <ClubMembersModal club={club} onClose={() => setOpen(false)} />}
    </>
  );
}