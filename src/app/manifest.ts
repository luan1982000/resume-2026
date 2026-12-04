import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Luan Luan (Levi) — Senior Full-Stack & AI Engineer",
    short_name: "Luan Luan (Levi)",
    description:
      "Portfolio of Nguyen Van Luan (Levi), Senior Full-Stack & AI Engineer in Hanoi, Vietnam specializing in React, Next.js, Node.js, Python, and production AI systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#090c11",
    theme_color: "#090c11",
    icons: [
      {
        src: "/icon.png",
        sizes: "158x156",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
