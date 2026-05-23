import { students } from "@/data/students";
import { StudentCard } from "@/components/StudentCard";

export default function CohortPage() {
  return (
    <div id="page-cohort">
      <div className="mb-8">
        <h1 className="font-mono text-lg font-semibold text-[#f9fafb]">
          Cohort
        </h1>
        <p className="mt-1 text-sm text-[#6b7280]">
          Student directory and submission tracking.
        </p>
      </div>

      {students.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {students.map((s) => (
            <StudentCard key={s.id} student={s} />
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
                d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
              />
            </svg>
          </div>
          <p className="font-mono text-sm text-[#6b7280]">
            No students enrolled yet
          </p>
          <p className="mt-1 text-xs text-[#4a4a4a]">
            The roster will populate once enrollment opens.
          </p>
        </div>
      )}
    </div>
  );
}
