import { modules } from "@/data/modules";
import { WeekModule } from "@/components/WeekModule";

export default function ModulesPage() {
  return (
    <div id="page-modules">
      <div className="mb-8">
        <h1 className="font-mono text-lg font-semibold text-[#f9fafb]">
          Weekly Modules
        </h1>
        <p className="mt-1 text-sm text-[#6b7280]">
          10-week curriculum. Complete each module to unlock the next.
        </p>
      </div>

      <div className="space-y-3">
        {modules.map((mod) => (
          <WeekModule key={mod.id} module={mod} />
        ))}
      </div>
    </div>
  );
}
