import { SITE_URL, absoluteUrl } from "@/lib/site-url";

interface BlogStructuredDataProps {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  image: string;
  url: string;
}

export function generateBlogStructuredData({
  title,
  description,
  publishedAt,
  updatedAt,
  image,
  url,
}: BlogStructuredDataProps) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description,
    author: [
      {
        "@type": "Person",
        name: "don-social Team",
        url: SITE_URL,
      },
      {
        "@type": "Organization",
        name: "don-social",
        url: SITE_URL,
      },
    ],
    publisher: {
      "@type": "Organization",
      name: "don-social",
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/opengraph-image"),
      },
    },
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
    image: image,
    url: url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    about: {
      "@type": "Thing",
      name: "Social Media Management",
    },
    keywords: "social media management, instagram growth, tiktok marketing, linkedin strategy, content creation",
  };
}

interface ServiceStructuredDataProps {
  serviceName: string;
  description: string;
  provider: string;
  areaServed: string;
  hasOfferCatalog: string;
}

export function generateServiceStructuredData({
  serviceName,
  description,
  provider,
  areaServed,
  hasOfferCatalog,
}: ServiceStructuredDataProps) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: description,
    provider: {
      "@type": "Organization",
      name: provider,
      url: SITE_URL,
    },
    areaServed: areaServed,
    hasOfferCatalog: hasOfferCatalog,
    serviceType: "Social Media Management",
  };
}

interface LocalBusinessStructuredDataProps {
  name: string;
  description: string;
  url: string;
  telephone?: string;
  email?: string;
  address?: string;
}

export function generateLocalBusinessStructuredData({
  name,
  description,
  url,
  telephone,
  email,
  address,
}: LocalBusinessStructuredDataProps) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: name,
    description: description,
    url: url,
    telephone: telephone,
    email: email,
    address: address
      ? {
          "@type": "PostalAddress",
          addressCountry: "DE",
          addressLocality: address,
        }
      : undefined,
    openingHours: "Mo-Fr 09:00-18:00",
    availableLanguage: ["English", "German"],
    serviceArea: { "@type": "Place", name: "Worldwide" },
    knowsAbout: [
      "Social Media Management",
      "Instagram Marketing",
      "TikTok Growth",
      "LinkedIn Strategy",
      "Content Creation",
      "Community Management",
      "Paid Social Advertising",
    ],
  };
}

interface FAQItem {
  question: string;
  answer: string;
}

export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

interface BreadcrumbItem {
  label: string;
  href: string;
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${SITE_URL}${item.href.startsWith("/") ? item.href : `/${item.href}`}`,
    })),
  };
}

export function generateSocialMediaServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Social Media Account Management",
    serviceType: "Social Media Management",
    provider: {
      "@type": "Organization",
      name: "don-social",
      url: SITE_URL,
      logo: absoluteUrl("/opengraph-image"),
      sameAs: [
        "https://instagram.com/don.social",
        "https://tiktok.com/@don.social",
        "https://linkedin.com/company/don-social",
      ],
    },
    description:
      "Full-service social media management: content creation, community management, analytics and paid social advertising — all handled for you on Instagram, TikTok & LinkedIn.",
    areaServed: { "@type": "Place", name: "Worldwide" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Social Media Management Packages",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Starter — 1 Platform",
            description: "Content creation, scheduling, community management and monthly analytics for 1 social platform.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Growth — 2 Platforms",
            description: "Advanced content strategy, daily engagement, bi-weekly performance reviews and dedicated account manager.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Scale — 3+ Platforms",
            description: "Full-service content production, paid social campaigns, weekly strategy calls and priority support.",
          },
        },
      ],
    },
    audience: {
      "@type": "Audience",
      audienceType: "Growing brands, startups, and businesses looking to grow their social media presence",
    },
  };
}
