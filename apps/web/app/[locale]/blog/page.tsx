import Container from "@/components/layout/Container";
import BlogIndexContent from "@/components/pages/blog/BlogIndexContent";
import HomeCTA from "@/components/pages/home/cta/HomeCTA";
import JsonLd from "@/components/shared/JsonLd";
import { BLOG_POSTS } from "@/constants/blogs";
import {
    buildBreadcrumbSchema,
    buildCollectionSchema,
    createPageMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";

interface BlogPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
    const { locale } = await params;

    return createPageMetadata({
        locale,
        path: "/blog",
        title: "Insights & Engineering Resources",
        description:
            "Technical articles on brass alloys (CW614N, C36000, IS 319), ±0.005 mm CNC turning, RoHS lead-free compliance, surface finishes, and OEM procurement.",
        keywords: [
            "brass machining blog",
            "CW614N vs C36000",
            "CNC brass turning tolerances",
            "knurled brass insert design",
            "RoHS lead-free brass",
            "Super Brass Industries insights",
        ],
        image: "/about/vision-brass.jpg",
        imageAlt: "Super Brass Industries Technical Insights",
    });
}

export default async function BlogPage({ params }: BlogPageProps) {
    const { locale } = await params;

    const schemas = [
        buildCollectionSchema(
            "Insights & Engineering Resources",
            "Technical articles on brass metallurgy, CNC machining, surface finishing, and OEM sourcing.",
            "/blog",
            BLOG_POSTS.map((post) => ({
                name: post.title,
                path: `/blog/${post.slug}`,
            })),
            locale
        ),
        buildBreadcrumbSchema(
            [
                { name: "Home", path: "/" },
                { name: "Blog", path: "/blog" },
            ],
            locale
        ),
    ];

    return (
        <main className="min-h-screen bg-[#f6f6f6]">
            <JsonLd data={schemas} />

            {/* Compact Primary Dark Header (Ensures transparent Navbar legibility) */}
            <section className="relative bg-[#1a2845] text-white pt-28 pb-14 lg:pt-36 lg:pb-16 border-b border-white/10">
                <Container>
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-300 font-semibold">
                                Insights &amp; Resources
                            </span>
                        </div>
                        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                            Industrial insights that drive smart decisions.
                        </h1>
                        <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                            Practical engineering notes on brass metallurgy, tight-tolerance CNC turning, plating specifications, and OEM procurement workflows from Jamnagar.
                        </p>
                    </div>
                </Container>
            </section>

            {/* 3-Column Machin-Style Editorial Grid */}
            <BlogIndexContent />

            {/* Global Conversion CTA */}
            <HomeCTA />
        </main>
    );
}
