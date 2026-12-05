"use client";

import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { CATEGORIES, Category } from "@/constants/categories";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CategoryCatalogGrid() {
    return (
        <Section className="bg-muted">
            <Container>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                    {CATEGORIES.map((cat: Category, index: number) => (
                        <Link
                            key={cat.slug}
                            href={`/categories/${cat.slug}`}
                            data-testid={`catalog-card-${cat.slug}`}
                            className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:border-primary/50 hover:shadow-lg transition-all duration-300 overflow-hidden"
                        >
                            {/* Clean Studio Image */}
                            <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-50 border-b border-slate-100">
                                <Image
                                    src={cat.image}
                                    alt={cat.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    priority={index < 4}
                                />
                                <span className="absolute top-3 left-3 bg-primary/90 backdrop-blur-xs text-white text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                            </div>

                            {/* Minimal Card Body */}
                            <div className="p-5 flex flex-col flex-1 justify-between">
                                <div>
                                    <h2 className="font-heading text-base sm:text-lg font-bold text-primary leading-snug">
                                        {cat.title}
                                    </h2>
                                    <p className="mt-1.5 text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2">
                                        {cat.description}
                                    </p>
                                </div>

                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-primary">
                                    <span>View Details</span>
                                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
