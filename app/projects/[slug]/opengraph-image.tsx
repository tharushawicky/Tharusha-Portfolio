import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

export const alt = "Project case study by " + profile.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () =>
  featuredProjects.map(({ id }) => ({ slug: id }));

export default async function ProjectImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.id === slug);
  const accent = project?.caseStudy.accent === "pulse" ? "#FF9D85" : "#72F5AE";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#050706",
        color: "#F4F7F5",
        padding: 64,
        borderBottom: "10px solid " + accent,
      }}
    >
      <span style={{ fontSize: 30, color: "#9CA8A1" }}>{profile.name}</span>
      <span
        style={{ fontSize: 92, letterSpacing: -4, lineHeight: 1, width: 1000 }}
      >
        {project?.title}
      </span>
      <span style={{ fontSize: 32, lineHeight: 1.35, color: "#9CA8A1" }}>
        {project?.subtitle ?? project?.category}
      </span>
    </div>,
    size,
  );
}
