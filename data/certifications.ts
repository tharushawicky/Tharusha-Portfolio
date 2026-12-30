import type { BrandIconName } from "./brand-icons";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  /** Exam code, when there is one. */
  code?: string;
  icon: BrandIconName;
  /** Official credential page. null shows no link at all. */
  verificationUrl: string | null;
  /** Optional official badge under /public. Replaces the issuer icon. */
  badgeImage?: string;
  /** Optional certificate scan under /public. Adds a "View certificate" button. */
  certificateImage?: string;
};

export const certifications: Certification[] = [
  {
    id: "dp-800",
    code: "DP-800",
    title: "Microsoft Certified: SQL AI Developer Associate",
    issuer: "Microsoft",
    icon: "microsoft",
    verificationUrl: null,
  },
  {
    id: "dp-700",
    code: "DP-700",
    title: "Microsoft Certified: Fabric Data Engineer Associate",
    issuer: "Microsoft",
    icon: "microsoft",
    verificationUrl:
      "https://learn.microsoft.com/en-us/users/watwwickramaarachchi-6342/credentials/d5c4aae13778b2f7",
  },
  {
    id: "dp-600",
    code: "DP-600",
    title: "Microsoft Certified: Fabric Analytics Engineer Associate",
    issuer: "Microsoft",
    icon: "microsoft",
    verificationUrl:
      "https://learn.microsoft.com/en-us/users/watwwickramaarachchi-6342/credentials/fa7cfa01ca531e07?ref=https%3A%2F%2Fwww.linkedin.com%2F",
  },
  {
    id: "github-foundations",
    title: "GitHub Foundations",
    issuer: "GitHub",
    icon: "github",
    verificationUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/WATWWickramaarachchi-6342/AB0B7DE40DE6AC18?sharingId",
  },
  {
    id: "ccna-itn",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    icon: "cisco",
    verificationUrl:
      "https://www.credly.com/badges/3f4e37a6-1504-4d87-a759-3edd43b85343/linked_in_profile",
  },
  {
    id: "aws-ccp",
    title: "AWS Certified Cloud Practitioner",
    issuer: "AWS",
    icon: "aws",
    verificationUrl: null,
  },
];
