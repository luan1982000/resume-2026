import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Project } from "@/components";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects & Case Studies",
  description:
    "15+ shipped web and AI projects by Luan Luan (Levi): PAS Brain AI, Luyện Viết Cùng AI, Code Vista, PM-GPT, and enterprise full-stack platforms.",
  path: "/project",
  keywords: [
    "AI projects portfolio",
    "Luyện Viết Cùng AI",
    "PAS Brain AI",
    "Code Vista",
    "Next.js case studies",
    "Full-Stack portfolio Vietnam",
  ],
});

export default function ProjectPage() {
  return <Project />;
}
