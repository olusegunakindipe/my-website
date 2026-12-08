export const siteConfig = {
  name: "Segun Akindipe",
  title: "Segun Akindipe | Full Stack Engineer",
  description:
    "Portfolio and engineering articles of Segun Akindipe, UK-based Full Stack Engineer with 6+ years building scalable, high-performance web apps with React, Next.js, TypeScript, Node.js, and Python on AWS and GCP.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://segunakindipe.com"
  ).replace(/\/$/, ""),
  locale: "en_GB",
  twitter: "@AkinFergie",
  author: {
    name: "Segun Akindipe",
    url: "https://www.linkedin.com/in/olusegun-francis-akindipe/",
    sameAs: [
      "https://github.com/olusegunakindipe",
      "https://www.linkedin.com/in/olusegun-francis-akindipe/",
      "https://x.com/AkinFergie",
      "https://www.instagram.com/akinfergie/",
    ],
  },
} as const;

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}
