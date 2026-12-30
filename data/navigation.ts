export type SectionLink = {
  id: string;
  label: string;
  /** Other section ids that light up this entry in the navigation. */
  also?: string[];
};

export const sections: SectionLink[] = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About", also: ["skills"] },
  { id: "certifications", label: "Certifications" },
  { id: "writing", label: "Writing" },
  { id: "community", label: "Community" },
  { id: "contact", label: "Contact" },
];
