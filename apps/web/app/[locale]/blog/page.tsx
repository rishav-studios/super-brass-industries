import Container from "@/components/layout/Container";
import BlogIndexContent from "@/components/pages/blog/BlogIndexContent";
import HomeCTA from "@/components/pages/home/cta/HomeCTA";
import { EyeBrow } from "@/components/shared/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Insights & Engineering Resources | Super Brass Industries",
    description:
        "Technical articles on brass alloys, high-precision CNC turning, RoHS lead-free compliance, surface finishes, and OEM procurement from Super Brass Industries.",
};

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-[#f6f6f6]">
            {/* Compact Primary Dark Header (Ensures transparent Navbar legibility) */}
            <section className="relative bg-primary text-white pt-28 pb-14 lg:pt-50 lg:pb-16 border-b border-white/10">
                <Container>
                    <div className="max-w-3xl">
                        <EyeBrow light>Insights &amp; Resources</EyeBrow>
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
