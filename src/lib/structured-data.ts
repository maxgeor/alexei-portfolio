import {
  aboutCopy,
  exhibitionSections,
  pressItems,
  recentWorks,
} from "@/data/content";
import { absoluteUrl, pageDescriptions, siteConfig } from "@/lib/site";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: siteConfig.name,
    givenName: siteConfig.givenName,
    familyName: siteConfig.familyName,
    alternateName: [...siteConfig.alternateNames],
    url: siteConfig.url,
    mainEntityOfPage: absoluteUrl("/"),
    email: siteConfig.email,
    jobTitle: ["Painter", "Artist", "Peintre"],
    description: siteConfig.description,
    image: absoluteUrl("/works/01.AKL.png"),
    sameAs: [siteConfig.instagram],
    nationality: {
      "@type": "Country",
      name: "Canada",
    },
    homeLocation: {
      "@type": "Place",
      name: "Montreal, QC",
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.location.locality,
        addressRegion: siteConfig.location.region,
        addressCountry: siteConfig.location.country,
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.locality,
      addressRegion: siteConfig.location.region,
      addressCountry: siteConfig.location.country,
    },
    knowsLanguage: ["en", "fr"],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteConfig.name,
    alternateName: [
      `${siteConfig.name} Official Website`,
      ...siteConfig.alternateNames,
    ],
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: ["en", "fr"],
    publisher: { "@id": absoluteUrl("/#person") },
    about: { "@id": absoluteUrl("/#person") },
    mainEntity: { "@id": absoluteUrl("/#person") },
  };
}

export function worksItemListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} — Recent Works`,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: recentWorks.length,
    itemListElement: recentWorks.map((work, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VisualArtwork",
        name: work.title,
        alternateName: `${work.title} by ${siteConfig.name}`,
        dateCreated: work.year || undefined,
        artMedium: work.material.en,
        image: absoluteUrl(work.image),
        creator: { "@id": absoluteUrl("/#person") },
        copyrightHolder: { "@id": absoluteUrl("/#person") },
        description: `${work.title}${work.year ? `, ${work.year}` : ""} by ${siteConfig.name}. ${work.material.en}. ${work.size.en}.`,
      },
    })),
  };
}

export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${siteConfig.name} — About`,
    url: absoluteUrl("/about"),
    mainEntity: { "@id": absoluteUrl("/#person") },
    about: { "@id": absoluteUrl("/#person") },
    description: aboutCopy.paragraphs.en[0],
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `${siteConfig.name} — Contact`,
    url: absoluteUrl("/contact"),
    mainEntity: { "@id": absoluteUrl("/#person") },
    about: { "@id": absoluteUrl("/#person") },
    description: pageDescriptions.contact,
  };
}

export function exhibitionJsonLd() {
  const montreal = {
    "@type": "Place" as const,
    address: {
      "@type": "PostalAddress" as const,
      addressLocality: "Montreal",
      addressRegion: "QC",
      addressCountry: "CA",
    },
  };

  return exhibitionSections.map((section) => {
    const curator = "curator" in section ? section.curator.en : "";
    const description = [siteConfig.name, section.introduction.en, curator]
      .filter(Boolean)
      .join(". ");

    const performers =
      section.title.en === "Ceremony"
        ? [
            { "@id": absoluteUrl("/#person") },
            { "@type": "Person" as const, name: "Tomas Dessureault" },
          ]
        : { "@id": absoluteUrl("/#person") };

    return {
      "@context": "https://schema.org",
      "@type": "ExhibitionEvent",
      name: `${section.title.en} — ${siteConfig.name}`,
      alternateName: section.title.en,
      startDate: "2026",
      description,
      image: section.images.map((item) => absoluteUrl(item.image)),
      location: montreal,
      performer: performers,
    };
  });
}

export function pressJsonLd() {
  return pressItems.map((item) => {
    if (item.type === "link") {
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: item.title.en,
        url: item.url,
        datePublished: item.datePublished,
        image: absoluteUrl(item.image),
        author: {
          "@type": "Person",
          name: item.author,
        },
        publisher: {
          "@type": "Organization",
          name: item.publication,
        },
        about: { "@id": absoluteUrl("/#person") },
        description: `${item.publication} — ${item.title.en}`,
        inLanguage: "en",
      };
    }

    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: item.url
        ? item.intro.en.emphasis
        : `${siteConfig.name} — Ceremony accompanying text`,
      url: item.url,
      datePublished: item.datePublished,
      author: {
        "@type": "Person",
        name: item.author ?? "Thomas Antoine-Girard",
      },
      publisher: item.publication
        ? {
            "@type": "Organization",
            name: item.publication,
          }
        : undefined,
      about: { "@id": absoluteUrl("/#person") },
      description: `${item.intro.en.before}${item.intro.en.emphasis}${item.intro.en.after}`,
      text: item.quoteEn,
      inLanguage: "en",
    };
  });
}
