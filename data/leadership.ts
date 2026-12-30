export type LeadershipRole = {
  id: string;
  organisation: string;
  role: string;
  /** Leave out when the dates are not confirmed; nothing is shown. */
  dates?: string;
  description?: string;
};

export const leadership: LeadershipRole[] = [
  {
    id: "ieee",
    organisation: "IEEE",
    role: "Program Team",
    dates: "August 2024 – January 2026",
  },
  {
    id: "explorers",
    organisation: "KDU Explorers",
    role: "Faculty Coordinator",
    dates: "February 2025 – Present",
    description:
      "Served as a bridge between the club and Faculty of Computing students, supporting communication, coordination and student engagement.",
  },
  {
    id: "cssl",
    organisation: "CSSL GenZ Chapter, Kotelawala Defence University",
    role: "Organizing Committee",
    description:
      "Collaborated on organizing events and initiatives to engage young technology enthusiasts.",
  },
];
