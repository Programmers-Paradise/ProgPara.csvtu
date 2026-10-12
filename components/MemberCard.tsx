import type { CardMember } from "@/lib/clubMembers";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

function IconLink({
  href,
  label,
  children,
}: {
  href?: string;
  label: string;
  children: React.ReactNode;
}) {
  const base =
    "w-10 h-10 rounded-xl border border-[var(--purple-accent)]/40 bg-[var(--bg-deep)] flex items-center justify-center text-[var(--lavender-light)]";

  if (!href) {
    return (
      <span aria-hidden className={`${base} opacity-30`}>
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${base} hover:border-[var(--lilac-hover)] hover:text-[var(--lilac-hover)] hover:-translate-y-0.5 transition`}
    >
      {children}
    </a>
  );
}

export default function MemberCard({ member }: { member: CardMember }) {
  return (
    <div className="cartoon-card rounded-2xl border border-[var(--purple-accent)]/30 bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] p-5 text-center">
      <div className="w-28 h-28 mx-auto rounded-2xl overflow-hidden border-2 border-[var(--purple-primary)] bg-[var(--bg-deep)]">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-[var(--lavender-light)]">
            {member.name[0]}
          </div>
        )}
      </div>

      <h3 className="mt-4 text-base font-bold uppercase text-[var(--text-heading)]">
        {member.name}
      </h3>
      {member.sem && (
        <p className="mt-1 text-sm font-bold text-[var(--lavender-light)]">
          {member.sem}
        </p>
      )}
      {member.branch && (
        <p className="mt-1 text-xs text-[var(--text-muted)]">{member.branch}</p>
      )}

      <div className="mt-4 pt-4 border-t border-[var(--purple-accent)]/20 flex justify-center gap-3">
        <IconLink href={member.github} label="GitHub">
          <GithubIcon className="w-4 h-4" />
        </IconLink>
        <IconLink href={member.linkedin} label="LinkedIn">
          <LinkedinIcon className="w-4 h-4" />
        </IconLink>
      </div>
    </div>
  );
}