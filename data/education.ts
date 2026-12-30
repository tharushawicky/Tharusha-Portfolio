import { profile } from "./profile";

export type TimelineEntry = {
  id: string;
  kind: "Education" | "Professional development";
  title: string;
  role: string;
  details: string[];
  /** Leave out when not confirmed; nothing is shown. */
  dates?: string;
};

export const timeline: TimelineEntry[] = [
  {
    id: "kdu",
    kind: "Education",
    title: profile.university,
    role: profile.role,
    dates: "2024 – 2027 (expected)",
    details: [profile.faculty, profile.department, profile.intake],
  },
  {
    id: "choreo",
    kind: "Professional development",
    title: "Choreo Labs",
    role: "Linux Systems & DevOps Engineering Program",
    details: ["8-month program", "Selected participant"],
  },
];
