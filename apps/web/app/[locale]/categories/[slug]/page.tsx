import CategoryBreadcrumbs from "@/components/pages/category/CategoryBreadcrumbs";
import CategoryCustomOemBanner from "@/components/pages/category/CategoryCustomOemBanner";
import CategoryHeroShowcase from "@/components/pages/category/CategoryHeroShowcase";
import CategoryRelatedGrid from "@/components/pages/category/CategoryRelatedGrid";
import HomeCTA from "@/components/pages/home/cta/HomeCTA";
import JsonLd from "@/components/shared/JsonLd";
import { CATEGORIES } from "@/constants/categories";
import { CATEGORY_DETAILS } from "@/constants/category-details";
import { routing } from "@/i18n/routing";
import {
    buildBreadcrumbSchema,
    buildProductSchema,
    createPageMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface CategoryPageProps {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
}

export async function generateStaticParams() {
    const paramsList: { locale: string; slug: string }[] = [];

    for (const locale of routing.locales) {
        for (const cat of CATEGORIES) {
            paramsList.push({
                locale,
                slug: cat.slug,
            });
        }
    }

    return paramsList;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { locale, slug } = await params;
    const category = CATEGORY_DETAILS[slug];
    const baseCategory = CATEGORIES.find((c) => c.slug === slug);

    if (!category) {
        return {
            title: "Category Not Found",
        };
    }

    const displayTitle = baseCategory?.title ?? category.shortTitle;

    return createPageMetadata({
        locale,
        path: `/categories/${slug}`,
        title: `${displayTitle} Manufacturer & Exporter`,
        description: `${category.heroDescription} Tolerance: ${category.capabilities.tolerance}. ISO 9001:2015 certified OEM manufacturer in Jamnagar, India.`,
        keywords: [
            displayTitle,
            `${displayTitle} manufacturer India`,
            `${displayTitle} Jamnagar`,
            category.eyebrow,
            ...category.variants.slice(0, 4),
            "CW614N",
            "IS 319",
        ],
        image: category.image,
        imageAlt: displayTitle,
    });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { locale, slug } = await params;
    const category = CATEGORY_DETAILS[slug];
    const baseCategory = CATEGORIES.find((c) => c.slug === slug);

    if (!category) {
        notFound();
    }

    const displayTitle = baseCategory?.title ?? category.shortTitle;

    const schemas = [
        buildProductSchema(category, displayTitle, locale),
        buildBreadcrumbSchema(
            [
                { name: "Home", path: "/" },
                { name: "Categories", path: "/categories" },
                { name: displayTitle, path: `/categories/${category.slug}` },
            ],
            locale
        ),
    ];

    return (
        <main className="min-h-screen bg-white">
            <JsonLd data={schemas} />

            {/* Top Breadcrumb & Quick Switch Bar */}
            <CategoryBreadcrumbs
                currentSlug={category.slug}
                currentTitle={displayTitle}
            />

            {/* Main Visual & Crisp Tabular Specifications Hero */}
            <CategoryHeroShowcase category={category} categoryName={displayTitle} />

            {/* OEM CAD Drawing Submission Callout */}
            <CategoryCustomOemBanner categoryShortTitle={displayTitle} />

            {/* Related Categories Navigation */}
            <CategoryRelatedGrid currentSlug={category.slug} />

            {/* Global Final CTA Banner */}
            <HomeCTA />
        </main>
    );
}
