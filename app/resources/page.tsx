import { resources } from "@/data/resources";
import { ResourceRow } from "@/components/ResourceRow";

export default function ResourcesPage() {
  return (
    <div id="page-resources">
      <div className="mb-8">
        <h1 className="font-mono text-lg font-semibold text-[#f9fafb]">
          Resources
        </h1>
        <p className="mt-1 text-sm text-[#6b7280]">
          Curated docs, tools, and references for the cohort.
        </p>
      </div>

      {resources.length > 0 ? (
        <div className="space-y-2">
          {resources.map((r) => (
            <ResourceRow key={r.id} resource={r} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#1f1f1f] py-16">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#111111]">
            <svg
              className="h-5 w-5 text-[#6b7280]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
              />
            </svg>
          </div>
          <p className="font-mono text-sm text-[#6b7280]">
            Resource library is empty
          </p>
          <p className="mt-1 text-xs text-[#4a4a4a]">
            Resources will be added as the course progresses.
          </p>
        </div>
      )}
    </div>
  );
}
