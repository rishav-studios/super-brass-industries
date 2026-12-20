"use client";

import Container from "@/components/layout/Container";
import { CustomLink } from "@/components/shared/clickables/CustomLink";
import { CATEGORIES } from "@/constants/categories";
import { cn } from "@super/ui/lib/utils";
import { ChevronRight, Home, Layers } from "lucide-react";

interface CategoryBreadcrumbsProps {
    currentSlug: string;
    currentTitle: string;
}

export default function CategoryBreadcrumbs({ currentSlug, currentTitle }: CategoryBreadcrumbsProps) {
    return (
        <div className="w-full bg-primary border-b border-slate-200/80 pt-28 pb-4 sm:pt-36 md:pt-56">
            <Container>
                {/* Breadcrumbs Row */}
                <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-xs md:text-sm text-slate-200 mb-4">
                    <CustomLink
                        href="/"
                        className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white font-medium transition-colors"
                    >
                        <Home className="w-3.5 h-3.5" />
                        <span>Home</span>
                    </CustomLink>

                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />

                    <CustomLink
                        href="/categories"
                        className="inline-flex items-center gap-1.5 text-slate-00 hover:text-white font-medium transition-colors"
                    >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Categories</span>
                    </CustomLink>

                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />

                    <span className="font-semibold text-white truncate max-w-60 sm:max-w-none">
                        {currentTitle}
                    </span>
                </nav>

                {/* Quick-Switch Pill Bar for all 8 categories */}
                <div className="relative">
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none no-scrollbar py-1">
                        <span className="text-[11px] uppercase tracking-wider font-bold text-slate-300 shrink-0 mr-1 hidden sm:inline-block">
                            Browse Categories:
                        </span>
                        {CATEGORIES.map((cat) => {
                            const isActive = cat.slug === currentSlug;
                            return (
                                <CustomLink
                                    key={cat.slug}
                                    href={`/categories/${cat.slug}`}
                                    variant="custom"
                                    className={cn(
                                        "shrink-0 inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300",
                                        isActive
                                            ? " text-primary shadow-md shadow-[#1a2845]/15 bg-white"
                                            : " text-slate-200 border border-slate-200 hover:bg-white hover:text-primary"
                                    )}
                                >
                                    {cat.title}
                                </CustomLink>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </div>
    );
}
