import type { PortfolioImage } from "./images";

/**
 * The Xelerate stage photos carry a notice that prohibits unauthorised use.
 * The photographer has agreed to their use here. Set this to false to
 * withdraw them: `npm run dev` and `npm run build` then take them back out
 * of /public. The held copies stay in media/restricted.
 */
const XELERATE_PHOTOS_APPROVED = true;

export type CommunityEvent = {
  id: string;
  /** Matches an id in data/leadership.ts. */
  roleId: string;
  title: string;
  subtitle?: string;
  organization: string;
  role: string;
  date?: string;
  description: string;
  /** src of the image used as the cover. Defaults to the first image. */
  coverImage?: string;
  /** Show the whole cover instead of cropping it. For posters. */
  coverFit?: "cover" | "contain";
  images: PortfolioImage[];
};

const careerFair = "/images/volunteering/career-fair-2025/";
const agm = "/images/volunteering/cssl-agm-2025/";
const xelerate = "/images/volunteering/xelerate-2025/";
const xelerateCredit = "Duvindu Lasath, Legacy Lens";

export const events: CommunityEvent[] = [
  {
    id: "cssl-agm-2025",
    roleId: "cssl",
    title: "CSSL GenZ Chapter Annual General Meeting 2025",
    organization: "Computer Society of Sri Lanka GenZ Chapter – KDU",
    role: "Organizing Committee Member",
    date: "March 2025",
    description:
      "Served on the organizing committee, collaborating with fellow members to organize the event and support student engagement within the computing community.",
    coverImage: agm + "agm-ceremony.webp",
    images: [
      {
        src: agm + "agm-ceremony.webp",
        alt: "Members and guests standing in a full auditorium during the CSSL GenZ Chapter AGM 2025",
        caption: "The ceremony",
        credit: "Malin Nayod Photography",
        objectPosition: "60% 50%",
      },
      {
        src: agm + "organizing-team.webp",
        alt: "Four organizing team members in formal wear in front of the AGM 2025 backdrop",
        caption: "With the organizing team",
      },
      {
        src: agm + "agm-portrait.webp",
        tall: true,
        alt: "Tharusha in a navy blazer in front of the CSSL GenZ Chapter AGM 2025 backdrop",
        caption: "At the AGM 2025 backdrop",
      },
      {
        src: agm + "team-selfie.webp",
        tall: true,
        alt: "Tharusha taking a group selfie with fellow members in the venue lobby",
        caption: "In the lobby with fellow members",
      },
      {
        src: agm + "formal-portrait.webp",
        tall: true,
        alt: "Tharusha in a navy blazer and striped tie in a glass-walled atrium",
        caption: "On the day",
      },
      {
        src: agm + "event-entrance.webp",
        tall: true,
        alt: "Venue entrance framed by a blue CSSL GenZ Chapter AGM 2025 arch",
        caption: "The event entrance",
      },
    ],
  },
  {
    id: "career-fair-2025",
    roleId: "ieee",
    title: "Career Fair 2025",
    organization: "IEEE Program Team, KDU",
    role: "Organizing Committee Member and Floor Coordinator",
    date: "March 2025",
    description:
      "Represented the IEEE Program Team, supporting event coordination and engagement between students and industry professionals.",
    coverImage: careerFair + "coordinators.webp",
    images: [
      {
        src: careerFair + "coordinators.webp",
        tall: true,
        alt: "Tharusha and two fellow floor coordinators in uniform with event passes at Career Fair 2025",
        caption: "With fellow floor coordinators",
        objectPosition: "50% 16%",
      },
      {
        src: careerFair + "career-fair-team.webp",
        alt: "Selfie of three team members under the Career Fair ’25 entrance sign",
        caption: "At the Career Fair ’25 entrance",
      },
      {
        src: careerFair + "ifs-booth.webp",
        tall: true,
        alt: "Tharusha standing beside the IFS company booth at Career Fair 2025",
        caption: "At the IFS booth",
      },
    ],
  },
  {
    id: "xelerate-2025",
    roleId: "ieee",
    title: "Xelerate 2025",
    subtitle: "Entrepreneurship & Pitching Competition",
    organization: "IEEE Program Team, KDU",
    role: "Organizing Committee Member",
    date: "September 2025",
    description:
      "Contributed to organizing a competition designed to develop students’ entrepreneurial thinking, business idea presentation and pitching skills.",
    coverImage: xelerate + "program-team.webp",
    images: [
      {
        src: xelerate + "program-team.webp",
        alt: "Tharusha and three program team members on stage in front of the Xelerate ’25 screen",
        caption: "With the program team",
        credit: xelerateCredit,
        published: XELERATE_PHOTOS_APPROVED,
      },
      {
        src: xelerate + "organizing-committee.webp",
        alt: "Six organizing committee members on stage at Xelerate ’25",
        caption: "Members of the organizing committee",
        credit: xelerateCredit,
        published: XELERATE_PHOTOS_APPROVED,
      },
      {
        src: xelerate + "full-team.webp",
        alt: "The full Xelerate ’25 team on stage holding illuminated letters",
        caption: "The full team",
        credit: xelerateCredit,
        published: XELERATE_PHOTOS_APPROVED,
      },
      {
        src: xelerate + "team-selfie.webp",
        alt: "A team member taking a selfie-stick photo with the Xelerate ’25 team on stage behind",
        caption: "Team selfie",
        credit: xelerateCredit,
        published: XELERATE_PHOTOS_APPROVED,
      },
      {
        src: xelerate + "committee-pass.webp",
        tall: true,
        alt: "Mirror selfie of Tharusha in uniform wearing the Xelerate ’25 organizing committee pass",
        caption: "On duty with the committee pass",
      },
    ],
  },
  {
    id: "techdrive-4",
    roleId: "cssl",
    title: "TechDrive 4.0",
    subtitle: "Turning Vision into Reality",
    organization: "CSSL GenZ Chapter, KDU",
    role: "Organizing Team Member",
    description:
      "Collaborated with fellow CSSL GenZ Chapter members to support event planning, coordination and execution.",
    coverFit: "contain",
    images: [
      {
        src: "/images/volunteering/techdrive-4/organizing-team.webp",
        alt: "TechDrive 4.0 recognition poster listing the co-chairs and the organizing, design, compere, content writing, PR and social media teams, with Tharusha in the organizing team",
        caption: "The organizing team recognition poster",
      },
    ],
  },
];
