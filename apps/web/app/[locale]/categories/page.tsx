import Container from "@/components/layout/Container";
import CategoryCatalogGrid from "@/components/pages/category/CategoryCatalogGrid";
import HomeCTA from "@/components/pages/home/cta/HomeCTA";
import JsonLd from "@/components/shared/JsonLd";
import { CATEGORIES } from "@/constants/categories";
import {
    buildBreadcrumbSchema,
    buildCollectionSchema,
    createPageMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";

interface CategoriesPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: CategoriesPageProps): Promise<Metadata> {
    const { locale } = await params;

    return createPageMetadata({
        locale,
        path: "/categories",
        title: "Product Categories | 8 Precision Brass Component Families",
        description:
            "Explore all 8 precision brass component categories manufactured by Super Brass Industries in Jamnagar: Brass Inserts, Electrical Terminals, Screws, Auto Parts, Pins, Gas & Pipe Fittings.",
        keywords: [
            "brass product categories",
            "brass inserts",
            "brass electrical terminals",
            "brass screws",
            "brass auto parts",
            "brass electrical pins",
            "brass gas parts",
            "brass pipe fitting parts",
            "custom brass parts",
        ],
        image: "/all-products.webp",
        imageAlt: "Super Brass Industries Product Categories",
    });
}

export default async function CategoriesPage({ params }: CategoriesPageProps) {
    const { locale } = await params;

    const schemas = [
        buildCollectionSchema(
            "Product Categories",
            "8 precision-machined brass component categories manufactured by Super Brass Industries.",
            "/categories",
            CATEGORIES.map((cat) => ({
                name: cat.title,
                path: `/categories/${cat.slug}`,
            })),
            locale
        ),
        buildBreadcrumbSchema(
            [
                { name: "Home", path: "/" },
                { name: "Categories", path: "/categories" },
            ],
            locale
        ),
    ];

    return (
        <main className="min-h-screen bg-[#f8f9fc]">
            <JsonLd data={schemas} />

            {/* Compact Primary Header */}
            <section className="relative bg-[#1a2845] text-white pt-28 pb-12 lg:pt-32 lg:pb-14 border-b border-white/10">
                <Container>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div className="max-w-2xl">
                            <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-slate-300 font-semibold">
                                Product Catalog
                            </span>
                            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-2">
                                Product Categories
                            </h1>
                            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                                Precision-turned brass components manufactured to your specifications.
                            </p>
                        </div>

                        <div className="shrink-0">
                            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs font-mono uppercase tracking-wider text-slate-200">
                                {String(CATEGORIES.length).padStart(2, "0")} Categories
                            </span>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Clean 4x2 Category Catalog Grid */}
            <CategoryCatalogGrid />

            {/* Global Final CTA */}
            <HomeCTA />
        </main>
    );
}
