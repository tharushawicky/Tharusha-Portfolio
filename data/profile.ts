import type { PortfolioImage } from "./images";

export const profile = {
  name: "Tharusha WickramaArachchi",
  firstName: "Tharusha",
  lastName: "WickramaArachchi",
  role: "Computer Engineering Undergraduate",
  headline: "Building intelligent systems and scalable engineering solutions.",
  intro:
    "Exploring Linux, cloud infrastructure, automation, data engineering and artificial intelligence.",
  about:
    "I am a Computer Engineering undergraduate passionate about Linux systems, infrastructure engineering, DevOps, data engineering and artificial intelligence. I enjoy exploring emerging technologies and building practical solutions using cloud platforms, automation, data systems and AI.",
  university: "General Sir John Kotelawala Defence University",
  universityShort: "KDU",
  faculty: "Faculty of Computing",
  department: "Department of Computer Engineering",
  intake: "Intake 41",
  /** Shown in the hero and contact section. Leave blank when not looking. */
  availabilityDetail:
    "I’m looking for an internship in AI or data engineering, and I’m happy to talk about cloud and DevOps roles too.",
  /** Optional. Leave blank to hide every email link on the site. */
  email: "tharushawickramaarachchi2003@gmail.com",
};

/** Transparent cutout, made locally from the original studio photo. */
export const portrait: PortfolioImage = {
  src: "/images/portrait.webp",
  alt: "Tharusha WickramaArachchi in a navy suit and open white shirt",
  width: 893,
  height: 1053,
};

export const universityPhoto: PortfolioImage = {
  src: "/images/university.webp",
  alt: "Tharusha in university uniform, working on a laptop at an outdoor table under trees",
  objectPosition: "60% 60%",
};

export const interests = [
  "Linux Systems Administration",
  "Platform Engineering",
  "DevOps Engineering",
  "Cloud Engineering",
  "Data Engineering",
  "AI Engineering",
  "Technical Writing",
];
