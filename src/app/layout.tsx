import type { Metadata, Viewport } from "next";
import {
  Chakra_Petch,
  IBM_Plex_Sans,
  JetBrains_Mono,
} from "next/font/google";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGES,
  DEFAULT_TITLE,
  DEFAULT_TWITTER_IMAGES,
  PERSON_NAME,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

const displayFont = Chakra_Petch({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const textFont = IBM_Plex_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-text",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06070a" },
    { media: "(prefers-color-scheme: light)", color: "#e9ecef" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Luan Luan (Levi)",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  category: "technology",
  keywords: [
    "Nguyen Van Luan",
    "Luan Luan",
    "Levi",
    "Senior Full-Stack Engineer",
    "AI Engineer Vietnam",
    "Next.js Developer Hanoi",
    "React Developer",
    "Node.js",
    "Python",
    "AI Agents",
    "RAG",
    "FPT Software AI Center",
    "Luyện Viết Cùng AI",
    "luanluan.tech",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      inLanguage: ["en", "vi"],
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: DEFAULT_TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON_NAME,
      alternateName: ["Luan Luan", "Levi", "Nguyễn Văn Luân"],
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image.png`,
      jobTitle: "Senior Full-Stack & AI Engineer",
      description: DEFAULT_DESCRIPTION,
      email: "mailto:luan1982000@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hanoi",
        addressCountry: "VN",
      },
      worksFor: {
        "@type": "Organization",
        name: "FPT Software AI Center",
      },
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "AI Agents",
        "Retrieval-Augmented Generation (RAG)",
        "Model Context Protocol (MCP)",
        "Large Language Models",
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Claude Code in Action",
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: "Anthropic" },
          url: "https://verify.skilljar.com/c/4nx3rfxxmcqo",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "NVIDIA Deep Learning Institute Certificate of Competency",
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: "NVIDIA" },
        },
      ],
      sameAs: [
        "https://github.com/KhungLongAnCo",
        "https://www.linkedin.com/in/lu%C3%A2n-nguy%E1%BB%85n-7266b1224",
        "https://www.youtube.com/@KhungLongAnCo2000",
        "https://www.facebook.com/luan.nguyenvanluan.393/",
        "https://www.instagram.com/yuull_1908/",
        "https://www.tiktok.com/@khunglonganco1908",
      ],
    },
  ],
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('THEME');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${displayFont.variable} ${textFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
