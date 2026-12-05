import { BlogPost } from "@/constants/blogs";
import { DetailedCategory } from "@/constants/category-details";
import { routing } from "@/i18n/routing";
import type { Metadata } from "next";

export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://superbrassindustries.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Super Brass Industries";
export const DEFAULT_OG_IMAGE = "/all-products.webp";
export const CONTACT_EMAIL = "info@superbrassindustries.com";
export const CONTACT_PHONE = "+91-8320776463";

const OG_LOCALE_MAP: Record<string, string> = {
    en: "en_US",
    ar: "ar_AE",
    nl: "nl_NL",
    fr: "fr_FR",
    de: "de_DE",
    it: "it_IT",
    pt: "pt_PT",
};

export function getLocalizedPath(locale: string, path: string): string {
    const normalizedPath =
        !path || path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
    if (locale === routing.defaultLocale) {
        return normalizedPath || "/";
    }
    return `/${locale}${normalizedPath}`;
}

export function getLocalizedUrl(locale: string, path: string): string {
    return `${SITE_URL}${getLocalizedPath(locale, path)}`;
}

export function buildAlternates(locale: string, path: string) {
    const languages: Record<string, string> = {};
    for (const loc of routing.locales) {
        languages[loc] = getLocalizedUrl(loc, path);
    }
    languages["x-default"] = getLocalizedUrl(routing.defaultLocale, path);

    return {
        canonical: getLocalizedUrl(locale, path),
        languages,
    };
}

interface CreatePageMetadataOptions {
    locale: string;
    path: string;
    title: string;
    description: string;
    keywords?: string[];
    image?: string;
    imageAlt?: string;
    type?: "website" | "article";
    publishedTime?: string;
    authors?: string[];
}

export function createPageMetadata({
    locale,
    path,
    title,
    description,
    keywords,
    image = DEFAULT_OG_IMAGE,
    imageAlt,
    type = "website",
    publishedTime,
    authors,
}: CreatePageMetadataOptions): Metadata {
    const url = getLocalizedUrl(locale, path);
    const ogLocale = OG_LOCALE_MAP[locale] ?? "en_US";
    const resolvedImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

    return {
        title,
        description,
        keywords,
        alternates: buildAlternates(locale, path),
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            locale: ogLocale,
            type,
            ...(type === "article" && publishedTime ? { publishedTime } : {}),
            ...(type === "article" && authors ? { authors } : {}),
            images: [
                {
                    url: resolvedImage,
                    width: 1200,
                    height: 630,
                    alt: imageAlt ?? title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [resolvedImage],
        },
    };
}

export function buildOrganizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": ["Organization", "ManufacturingBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo-main.svg`,
        image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
        description:
            "ISO 9001:2015 certified OEM manufacturer and global exporter of precision CNC turned brass components in Jamnagar, India.",
        foundingDate: "2012",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        address: {
            "@type": "PostalAddress",
            streetAddress: "Plot No. 34-36, GIDC Phase II, Dared",
            addressLocality: "Jamnagar",
            addressRegion: "Gujarat",
            postalCode: "361004",
            addressCountry: "IN",
        },
        areaServed: "Worldwide",
        contactPoint: [
            {
                "@type": "ContactPoint",
                telephone: CONTACT_PHONE,
                email: CONTACT_EMAIL,
                contactType: "sales",
                availableLanguage: ["English"],
            },
        ],
    };
}

export function buildWebSiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: {
            "@id": `${SITE_URL}/#organization`,
        },
    };
}

export function buildBreadcrumbSchema(
    items: Array<{ name: string; path: string }>,
    locale: string
) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            item: getLocalizedUrl(locale, item.path),
        })),
    };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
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

export function buildProductSchema(
    category: DetailedCategory,
    displayTitle: string,
    locale: string
) {
    const url = getLocalizedUrl(locale, `/categories/${category.slug}`);
    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: displayTitle,
        description: category.heroDescription,
        image: `${SITE_URL}${category.image}`,
        url,
        category: category.eyebrow,
        material: category.specifications.materials.slice(0, 3).join(", "),
        brand: {
            "@type": "Brand",
            name: SITE_NAME,
        },
        manufacturer: {
            "@id": `${SITE_URL}/#organization`,
        },
        additionalProperty: [
            {
                "@type": "PropertyValue",
                name: "Machining Tolerance",
                value: category.capabilities.tolerance,
            },
            {
                "@type": "PropertyValue",
                name: "Minimum Order Quantity",
                value: category.capabilities.moq,
            },
            {
                "@type": "PropertyValue",
                name: "Lead Time",
                value: category.capabilities.leadTime,
            },
            {
                "@type": "PropertyValue",
                name: "Monthly Capacity",
                value: category.capabilities.monthlyCapacity,
            },
        ],
    };
}

export function buildArticleSchema(post: BlogPost, locale: string) {
    const url = getLocalizedUrl(locale, `/blog/${post.slug}`);
    const parsedDate = new Date(post.date);
    const isoDate = Number.isNaN(parsedDate.getTime())
        ? undefined
        : parsedDate.toISOString();

    return {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: post.title,
        description: post.excerpt,
        image: `${SITE_URL}${post.image}`,
        url,
        articleSection: post.category,
        ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
        author: {
            "@type": "Organization",
            name: `${post.author.name} - ${SITE_NAME}`,
        },
        publisher: {
            "@id": `${SITE_URL}/#organization`,
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": url,
        },
    };
}

export function buildCollectionSchema(
    name: string,
    description: string,
    path: string,
    items: Array<{ name: string; path: string }>,
    locale: string
) {
    const url = getLocalizedUrl(locale, path);
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name,
        description,
        url,
        isPartOf: {
            "@id": `${SITE_URL}/#website`,
        },
        mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.name,
                url: getLocalizedUrl(locale, item.path),
            })),
        },
    };
}

export function buildWebPageSchema(
    type: "WebPage" | "AboutPage" | "ContactPage",
    name: string,
    description: string,
    path: string,
    locale: string
) {
    const url = getLocalizedUrl(locale, path);
    return {
        "@context": "https://schema.org",
        "@type": type,
        name,
        description,
        url,
        isPartOf: {
            "@id": `${SITE_URL}/#website`,
        },
        about: {
            "@id": `${SITE_URL}/#organization`,
        },
    };
}
