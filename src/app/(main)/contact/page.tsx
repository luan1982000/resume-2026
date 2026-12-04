import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Contact } from "@/components";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Nguyen Van Luan (Levi) in Hanoi for freelance full-stack web products, Next.js front-end leadership, and applied AI engineering.",
  path: "/contact",
  keywords: [
    "Hire Next.js developer Vietnam",
    "Freelance AI engineer Hanoi",
    "Contact Luan Luan",
    "Full-Stack consulting",
  ],
});

export default function ContactPage() {
  return <Contact />;
}
