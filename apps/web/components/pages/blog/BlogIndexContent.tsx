"use client";

import Container from "@/components/layout/Container";
import { BLOG_POSTS, BlogPost } from "@/constants/blogs";
import { Link } from "@/i18n/navigation";
import { cn } from "@super/ui/lib/utils";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const CATEGORIES_LIST = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

export default function BlogIndexContent() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredPosts =
        selectedCategory === "All"
            ? BLOG_POSTS
            : BLOG_POSTS.filter((p) => p.category === selectedCategory);

    return (
        <section className="relative bg-[#f6f6f6] py-14 lg:py-20">
            <Container>
                {/* Clean Category Filter Strip */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200/80">
                    <div className="flex flex-wrap items-center gap-2">
                        {CATEGORIES_LIST.map((cat) => {
                            const isActive = cat === selectedCategory;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setSelectedCategory(cat)}
                                    className={cn(
                                        "px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors cursor-pointer border",
                                        isActive
                                            ? "bg-primary text-white border-[#1a2845] font-semibold"
                                            : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#1a2845]"
                                    )}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>

                    <span className="text-xs font-mono text-slate-500">
                        Showing {String(filteredPosts.length).padStart(2, "0")} Articles
                    </span>
                </div>

                {/* Machin-Inspired 3-Column Editorial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {filteredPosts.map((post: BlogPost, index: number) => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            data-testid={`blog-card-${post.slug}`}
                            className="group flex flex-col bg-white border border-slate-200/90 hover:border-[#1a2845]/50 hover:shadow-xl transition-all duration-300 overflow-hidden"
                        >
                            {/* Cover Image */}
                            <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    priority={index < 3}
                                />
                            </div>

                            {/* Card Body */}
                            <div className="p-6 flex flex-col flex-1 justify-between">
                                <div>
                                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-400">
                                        <span>{post.date}</span>
                                        <span className="text-[#0052FF] font-semibold uppercase tracking-wider text-[10px]">
                                            {post.category}
                                        </span>
                                    </div>

                                    <h2 className="font-heading text-lg sm:text-xl font-bold text-primary  transition-colors leading-snug mt-3">
                                        {post.title}
                                    </h2>

                                    <p className="mt-2.5 text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                </div>

                                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#1a2845]">
                                    <span>{post.readTime}</span>
                                    <span className="inline-flex items-center gap-1.5 group-hover:text-[#0052FF] transition-colors">
                                        Read Article
                                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
}
