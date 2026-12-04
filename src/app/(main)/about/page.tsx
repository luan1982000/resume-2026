import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { About } from "@/components";

export const metadata: Metadata = buildPageMetadata({
  title: "About & Experience",
  description:
    "Explore Nguyen Van Luan's 6+ year career across FPT Software AI Center, VMO-Group, full-stack architecture, skills mindmap, and applied AI systems.",
  path: "/about",
  keywords: [
    "Nguyen Van Luan bio",
    "FPT Software AI Center engineer",
    "Full-Stack skills",
    "Next.js architect Hanoi",
    "AI engineer resume 2026",
  ],
});

export default function AboutPage() {
  return <About />;
}
