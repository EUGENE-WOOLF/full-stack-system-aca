import { projects } from "@/data/projects";
import { ProjectSpec } from "@/components/ProjectSpec";

export default function ProjectsPage() {
  return (
    <div id="page-projects">
      <div className="mb-8">
        <h1 className="font-mono text-lg font-semibold text-[#f9fafb]">
          Projects
        </h1>
        <p className="mt-1 text-sm text-[#6b7280]">
          Capstone projects. Build something real.
        </p>
      </div>

      {projects.length > 0 ? (
        <div className="space-y-4">
          {projects.map((p) => (
            <ProjectSpec key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#1f1f1f] py-16">
          <p className="font-mono text-sm text-[#6b7280]">
            No projects posted yet
          </p>
        </div>
      )}
    </div>
  );
}
