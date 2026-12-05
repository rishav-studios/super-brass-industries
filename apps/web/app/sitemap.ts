import { BLOG_POSTS } from "@/constants/blogs";
import { CATEGORIES } from "@/constants/categories";
import { routing } from "@/i18n/routing";
import type { MetadataRoute } from "next";

const BASE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://superbrassindustries.com"
).replace(/\/+$/, "");

function buildLocalizedUrl(locale: string, path: string): string {
    const normalizedPath = path === "" ? "" : path.startsWith("/") ? path : `/${path}`;
    if (locale === routing.defaultLocale) {
        return `${BASE_URL}${normalizedPath || "/"}`;
    }
    return `${BASE_URL}/${locale}${normalizedPath}`;
}

function buildLanguageAlternates(path: string): Record<string, string> {
    const languages: Record<string, string> = {};
    for (const locale of routing.locales) {
        languages[locale] = buildLocalizedUrl(locale, path);
    }
    languages["x-default"] = buildLocalizedUrl(routing.defaultLocale, path);
    return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    const staticPages: Array<{
        path: string;
        changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
        priority: number;
    }> = [
        { path: "", changeFrequency: "weekly", priority: 1.0 },
        { path: "/about", changeFrequency: "monthly", priority: 0.8 },
        { path: "/categories", changeFrequency: "weekly", priority: 0.9 },
        { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
        { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
        { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
        { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    ];

    const categoryPages = CATEGORIES.map((cat) => ({
        path: `/categories/${cat.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.85,
    }));

    const blogPages = BLOG_POSTS.map((post) => ({
        path: `/blog/${post.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    const allPages = [...staticPages, ...categoryPages, ...blogPages];

    return allPages.flatMap((page) => {
        const languages = buildLanguageAlternates(page.path);
        return routing.locales.map((locale) => ({
            url: buildLocalizedUrl(locale, page.path),
            lastModified,
            changeFrequency: page.changeFrequency,
            priority: locale === routing.defaultLocale ? page.priority : Math.max(0.1, Number((page.priority - 0.1).toFixed(2))),
            alternates: {
                languages,
            },
        }));
    });
}
