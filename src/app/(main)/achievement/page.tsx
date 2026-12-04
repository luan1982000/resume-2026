import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Achievement } from "@/components";

export const metadata: Metadata = buildPageMetadata({
  title: "Achievements & Certifications",
  description:
    "14 verified certifications and awards: 7 Anthropic Academy AI certificates, 2 NVIDIA DLI competencies, FPT Software LevelUp AI, and VMO-Group honors.",
  path: "/achievement",
  keywords: [
    "Anthropic Claude Code certificate",
    "NVIDIA DLI certificate",
    "Model Context Protocol certification",
    "FPT Software AI awards",
    "Nguyen Van Luan certifications",
  ],
});

export default function AchievementPage() {
  return <Achievement />;
}
