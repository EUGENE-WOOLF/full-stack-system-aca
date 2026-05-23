import type { Project, ProjectDifficulty } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectSpecProps {
  project: Project;
  className?: string;
}

const difficultyConfig: Record<
  ProjectDifficulty,
  { color: string; bg: string }
> = {
  beginner: { color: "#4ade80", bg: "bg-[#4ade80]/10" },
  intermediate: { color: "#fbbf24", bg: "bg-[#fbbf24]/10" },
  advanced: { color: "#f87171", bg: "bg-[#f87171]/10" },
};

export function ProjectSpec({ project, className }: ProjectSpecProps) {
  const config = difficultyConfig[project.difficulty];

  return (
    <div
      id={`project-${project.id}`}
      className={cn(
        "group rounded-lg border border-[#1f1f1f] bg-[#111111] p-4 transition-colors hover:border-[#2a2a2a] sm:p-6",
        className
      )}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="font-mono text-xs tracking-widest text-[#4ade80]">
            {project.codename}
          </span>
          <span
            className={cn(
              "rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
              config.bg
            )}
            style={{ color: config.color }}
          >
            {project.difficulty}
          </span>
        </div>
        <span className="rounded bg-[#1f1f1f] px-2 py-0.5 font-mono text-[10px] text-[#6b7280]">
          Due W{project.dueWeek}
        </span>
      </div>

      <h3 className="mb-2 font-mono text-lg font-semibold text-[#f9fafb]">
        {project.title}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-[#6b7280]">
        {project.description}
      </p>

      {project.techStack.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#1f1f1f] bg-[#0a0a0a] px-2 py-0.5 font-mono text-[10px] text-[#6b7280]"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {project.objectives.length > 0 && (
        <div className="border-t border-[#1f1f1f] pt-4">
          <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-[#6b7280]">
            Objectives
          </h4>
          <ul className="space-y-1.5">
            {project.objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#4ade80]/50" />
                <span className="text-[#9ca3af]">{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
