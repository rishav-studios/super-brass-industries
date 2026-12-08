import type { MetadataRoute } from "next";

const BASE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://superbrassindustries.com"
).replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/", "/_next/"],
            },
        ],
        sitemap: [
            `${BASE_URL}/sitemap.xml`,
            "https://www.superbrassindustries.com/blogs/sitemap.xml",
        ],
    };
}
