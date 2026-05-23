import type { Module, WeekStatus } from "@/types";

export const modules: Module[] = Array.from({ length: 10 }, (_, i) => {
  const week = i + 1;
  let status: WeekStatus = "locked";
  if (week === 1) status = "active";

  return {
    id: `week-${week}`,
    week,
    title: `Week ${week}`,
    description: "",
    status,
    topics: [],
    assignmentCount: 0,
  };
});
