import type { Announcement } from "@/types";
import { cn } from "@/lib/utils";

interface AnnouncementCardProps {
  announcement: Announcement;
  className?: string;
}

export function AnnouncementCard({
  announcement,
  className,
}: AnnouncementCardProps) {
  const priorityStyles = {
    high: "border-l-red-500",
    normal: "border-l-[#4ade80]",
    low: "border-l-[#6b7280]",
  };

  return (
    <article
      id={`announcement-${announcement.id}`}
      className={cn(
        "group rounded-lg border border-[#1f1f1f] bg-[#111111] p-5 transition-colors hover:border-[#2a2a2a]",
        "border-l-2",
        priorityStyles[announcement.priority],
        className
      )}
    >
      <div className="mb-2 flex items-center gap-3">
        <span className="font-mono text-xs text-[#6b7280]">
          {announcement.date}
        </span>
        {announcement.priority === "high" && (
          <span className="rounded bg-red-500/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red-400">
            urgent
          </span>
        )}
      </div>
      <h3 className="mb-1 font-mono text-sm font-medium text-[#f9fafb] transition-colors group-hover:text-[#4ade80]">
        {announcement.title}
      </h3>
      <p className="text-sm leading-relaxed text-[#6b7280]">
        {announcement.content}
      </p>
      <div className="mt-3 flex items-center gap-2">
        <span className="font-mono text-xs text-[#6b7280]">
          — {announcement.author}
        </span>
        {announcement.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-[#1f1f1f] px-1.5 py-0.5 font-mono text-[10px] text-[#6b7280]"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
