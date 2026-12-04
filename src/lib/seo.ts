import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_DOMAIN || "https://www.luanluan.tech"
).replace(/\/+$/, "");

export const SITE_NAME = "Luan Luan (Levi) Portfolio";
export const PERSON_NAME = "Nguyen Van Luan";
export const DEFAULT_TITLE =
  "Luan Luan (Levi) | Senior Full-Stack & AI Engineer";
export const DEFAULT_DESCRIPTION =
  "Nguyen Van Luan (Levi), Senior Full-Stack & AI Engineer in Hanoi with 6+ years shipping React, Next.js, Node.js, Python & production AI systems.";
export const OG_IMAGE_ALT =
  "Luan Luan (Levi) — Senior Full-Stack & AI Engineer portfolio in Hanoi, Vietnam";

export const DEFAULT_OG_IMAGES = [
  {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
    type: "image/png",
  },
];

export const DEFAULT_TWITTER_IMAGES = [
  {
    url: "/twitter-image.png",
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
}: PageSeoInput): Metadata {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;
  const fullUrl =
    normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  const socialTitle = absoluteTitle ? title : `${title} | Luan Luan (Levi)`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      alternateLocale: ["vi_VN"],
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}
