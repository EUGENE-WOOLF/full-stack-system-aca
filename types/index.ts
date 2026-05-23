// ─── Announcements ─────────────────────────────────────────
export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string; // ISO string
  priority: "low" | "normal" | "high";
  tags: string[];
}

// ─── Modules ───────────────────────────────────────────────
export type WeekStatus = "done" | "active" | "locked";

export interface Module {
  id: string;
  week: number;
  title: string;
  description: string;
  status: WeekStatus;
  topics: string[];
  assignmentCount: number;
}

// ─── Resources ─────────────────────────────────────────────
export type ResourceTag =
  | "documentation"
  | "video"
  | "article"
  | "tool"
  | "repository"
  | "cheatsheet";

export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  tag: ResourceTag;
  tagColor: string; // hex color for the tag pill
  week?: number; // optional: tied to a specific week
}

// ─── Students ──────────────────────────────────────────────
export type SubmissionStatus =
  | "on-track"
  | "behind"
  | "ahead"
  | "inactive";

export interface Student {
  id: string;
  name: string;
  handle: string; // e.g. GitHub username
  avatar?: string;
  submissionStatus: SubmissionStatus;
  completedWeeks: number;
  cohort: number;
}

// ─── Projects ──────────────────────────────────────────────
export type ProjectDifficulty = "beginner" | "intermediate" | "advanced";

export interface Project {
  id: string;
  title: string;
  codename: string;
  description: string;
  difficulty: ProjectDifficulty;
  techStack: string[];
  dueWeek: number;
  objectives: string[];
}
