import Container from "@/components/layout/Container";
import HomeCTA from "@/components/pages/home/cta/HomeCTA";
import JsonLd from "@/components/shared/JsonLd";
import { BLOG_POSTS, getBlogBySlug } from "@/constants/blogs";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
    buildArticleSchema,
    buildBreadcrumbSchema,
    createPageMetadata,
} from "@/lib/seo";
import { ArrowLeft, ArrowRight, Clock, User } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

interface BlogDetailPageProps {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
}

export async function generateStaticParams() {
    const paramsList: { locale: string; slug: string }[] = [];
    for (const locale of routing.locales) {
        for (const post of BLOG_POSTS) {
            paramsList.push({
                locale,
                slug: post.slug,
            });
        }
    }
    return paramsList;
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
    const { locale, slug } = await params;
    const post = getBlogBySlug(slug);

    if (!post) {
        return {
            title: "Article Not Found",
        };
    }

    const parsedDate = new Date(post.date);
    const publishedTime = Number.isNaN(parsedDate.getTime())
        ? undefined
        : parsedDate.toISOString();

    return createPageMetadata({
        locale,
        path: `/blog/${post.slug}`,
        title: post.title,
        description: post.excerpt,
        keywords: [
            post.category,
            "Super Brass Industries",
            "brass manufacturing",
            "precision CNC turning",
        ],
        image: post.image,
        imageAlt: post.title,
        type: "article",
        publishedTime,
        authors: [post.author.name],
    });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
    const { locale, slug } = await params;
    const post = getBlogBySlug(slug);

    if (!post) {
        notFound();
    }

    const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
    const schemas = [
        buildArticleSchema(post, locale),
        buildBreadcrumbSchema(
            [
                { name: "Home", path: "/" },
                { name: "Blog", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
            ],
            locale
        ),
    ];

    return (
        <main className="min-h-screen bg-[#f6f6f6]">
            <JsonLd data={schemas} />
            {/* Article Header */}
            <section className="relative bg-[#1a2845] text-white pt-28 pb-12 lg:pt-36 lg:pb-16 border-b border-white/10">
                <Container>
                    <div className="max-w-4xl">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white transition-colors mb-6"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back to All Insights</span>
                        </Link>

                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300 mb-4">
                            <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-white font-semibold uppercase tracking-wider">
                                {post.category}
                            </span>
                            <span>{post.date}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {post.readTime}
                            </span>
                        </div>

                        <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                            {post.title}
                        </h1>

                        <p className="mt-4 text-sm sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                            {post.excerpt}
                        </p>

                        <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2.5 text-xs text-slate-300">
                            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white">
                                <User className="w-4 h-4" />
                            </div>
                            <div>
                                <span className="font-semibold text-white block">{post.author.name}</span>
                                <span className="text-[11px] text-slate-400">{post.author.role}</span>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Article Reading Canvas */}
            <section className="py-12 lg:py-18 pt-0!">
                <div className="relative w-full h-56 sm:h-96 lg:h-150 mb-8 sm:mb-10">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw"
                        className="object-cover flex"
                    />
                </div>
                <Container>
                    <div className="max-w-4xl mx-auto">
                        {/* Featured Cover Image */}


                        {/* Article Content Card */}
                        <article className="bg-white border border-slate-200 p-6 sm:p-10 lg:p-12 shadow-2xs">
                            {/* Engineering Takeaway Callout */}
                            <div className="border-l-4 border-[#0052FF] bg-[#f8f9fc] p-5 sm:p-6 mb-10">
                                <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#0052FF] font-bold mb-1.5">
                                    Key Engineering Takeaway
                                </span>
                                <p className="text-sm sm:text-base font-medium text-[#1a2845] leading-relaxed">
                                    {post.keyTakeaway}
                                </p>
                            </div>

                            {/* Long-Form Sections */}
                            <div className="space-y-10">
                                {post.sections.map((section, idx) => (
                                    <section key={idx} className="space-y-4">
                                        <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1a2845] tracking-tight">
                                            {section.heading}
                                        </h2>
                                        <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                                            {section.paragraphs.map((para, pIdx) => (
                                                <p key={pIdx}>{para}</p>
                                            ))}
                                        </div>
                                        {section.bullets && section.bullets.length > 0 && (
                                            <ul className="mt-4 space-y-2.5 bg-slate-50/80 border border-slate-200/80 p-5">
                                                {section.bullets.map((bullet, bIdx) => (
                                                    <li
                                                        key={bIdx}
                                                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                                                    >
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#0052FF] shrink-0 mt-2" />
                                                        <span>{bullet}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </section>
                                ))}
                            </div>
                        </article>
                    </div>
                </Container>
            </section>

            {/* Related Articles Strip */}
            <section className="pb-16 lg:pb-24">
                <Container>
                    <div className="pt-12 border-t border-slate-200">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                            <h2 className="font-heading text-2xl font-bold text-[#1a2845]">
                                More Technical Insights
                            </h2>
                            <Link
                                href="/blog"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0052FF] hover:text-[#1a2845] transition-colors"
                            >
                                <span>View All</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedPosts.map((rel) => (
                                <Link
                                    key={rel.slug}
                                    href={`/blog/${rel.slug}`}
                                    className="group flex flex-col bg-white border border-slate-200 hover:border-[#1a2845]/50 hover:shadow-lg transition-all duration-300 overflow-hidden"
                                >
                                    <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                                        <Image
                                            src={rel.image}
                                            alt={rel.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 400px"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-5 flex flex-col flex-1 justify-between">
                                        <div>
                                            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                                                <span>{rel.date}</span>
                                                <span className="text-[#0052FF] font-semibold uppercase">
                                                    {rel.category}
                                                </span>
                                            </div>
                                            <h3 className="font-heading text-base font-bold text-[#1a2845] group-hover:text-[#0052FF] transition-colors mt-2 leading-snug line-clamp-2">
                                                {rel.title}
                                            </h3>
                                        </div>
                                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#1a2845]">
                                            <span>{rel.readTime}</span>
                                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            {/* Global Conversion CTA */}
            <HomeCTA />
        </main>
    );
}
