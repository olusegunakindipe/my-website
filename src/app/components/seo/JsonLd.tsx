import { siteConfig } from "@/lib/site";

export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function personJsonLd() {
  return {
    "@type": "Person",
    name: siteConfig.author.name,
    url: siteConfig.url,
    sameAs: siteConfig.author.sameAs,
    alternateName: "Olusegun Francis Akindipe",
    jobTitle: "Full Stack Engineer",
    worksFor: { "@type": "Organization", name: "Keystone Education Group" },
    homeLocation: { "@type": "Country", name: "United Kingdom" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Xiamen University" },
      { "@type": "CollegeOrUniversity", name: "University of Ibadan" },
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "AWS",
      "OAuth 2.0",
      "OpenID Connect",
      "Sanity CMS",
      "Core Web Vitals",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: personJsonLd(),
  };
}
