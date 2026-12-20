"use client";

import Container from "@/components/layout/Container";
import { useIntroRevealed } from "@/components/layout/intro/introState";
import { EyeBrowSimple } from "@/components/shared/SectionHeader";
import { DetailedCategory } from "@/constants/category-details";
import { cn } from "@super/ui/lib/utils";
import {
    Check,
    Layers,
    ListChecks,
    ShieldCheck,
    SlidersHorizontal
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

interface CategoryHeroShowcaseProps {
    category: DetailedCategory;
    categoryName?: string;
}

type DetailTab = "specs" | "configurations" | "highlights";

export default function CategoryHeroShowcase({ category, categoryName }: CategoryHeroShowcaseProps) {
    const [activeTab, setActiveTab] = useState<DetailTab>("specs");
    const revealed = useIntroRevealed();
    const specs = category.specifications;
    const displayName = categoryName ?? category.shortTitle;

    // Crisp, structured key-value specifications (preserving exact existing content)
    const tableSpecs = [
        {
            label: "Material Specification",
            value: specs.materials.slice(0, 3).join(", ") + (specs.materials.length > 3 ? ", or custom alloy" : ""),
        },
        {
            label: "Thread Standards",
            value: specs.threads.slice(0, 3).join(", ") + (specs.threads.length > 3 ? ", custom pitches" : ""),
        },
        {
            label: "Size & Dimensions",
            value: specs.sizes[0] || "Custom size as per drawing",
        },
        {
            label: "Finish & Coating",
            value: specs.finishes.slice(0, 4).join(", "),
        },
        {
            label: "Machining Tolerance",
            value: `${category.capabilities.tolerance} • International Go & No-Go Standards`,
        },
        {
            label: "Typical Applications",
            value: specs.applications.slice(0, 3).join(", "),
        },
    ];

    const tabs: { id: DetailTab; label: string; icon: typeof SlidersHorizontal; count?: number }[] = [
        { id: "specs", label: "Technical Specs", icon: SlidersHorizontal, count: tableSpecs.length },
        { id: "configurations", label: "Configurations", icon: Layers, count: category.variants.length },
        { id: "highlights", label: "Key Highlights", icon: ListChecks, count: 3 },
    ];

    return (
        <section className="relative bg-white pt-8 pb-14 lg:pt-12 lg:pb-18">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                    {/* LEFT COLUMN: Visual Product Showcase & Direct Actions */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={revealed ? { opacity: 1, y: 0 } : undefined}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-28"
                    >
                        {/* Image Showcase Card */}
                        <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-sm overflow-hidden">
                            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-50 border border-slate-200/70 flex items-center justify-center">
                                <Image
                                    src={category.image}
                                    alt={displayName}
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 460px"
                                    className="object-cover transition-transform duration-500 hover:scale-105 pointer-events-none"
                                />


                                {/* Tolerance Badge */}
                                {/* <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                                    <span className="inline-flex items-center gap-1 bg-[#1a2845] text-white text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md shadow-sm">
                                        <Sparkles className="w-3 h-3 text-slate-300" />
                                        {category.capabilities.tolerance}
                                    </span>
                                </div> */}

                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[10px] font-semibold z-10">
                                    <span className="inline-flex items-center gap-1 bg-[#1a2845]/90 backdrop-blur-xs px-2.5 py-1 rounded">
                                        <ShieldCheck className="w-3.5 h-3.5 text-white" />
                                        100% Inspected
                                    </span>
                                    <span className="bg-[#1a2845]/90 backdrop-blur-xs px-2.5 py-1 rounded">
                                        ISO 9001:2015
                                    </span>
                                </div>
                            </div>

                            {/* Trust badges strip */}
                            <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                                <span className="font-medium text-[11px]">✓ Tested with Go/No-Go</span>
                                <span className="font-medium text-[11px] text-right">Factory Direct Jamnagar</span>
                            </div>
                        </div>

                        {/* Direct CTA Buttons */}
                        {/* <div className="flex flex-col sm:flex-row gap-2.5">
                            <CustomLink
                                href={`/quote?category=${encodeURIComponent(displayName)}`}
                                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1a2845] hover:bg-[#121c31] text-white font-semibold text-sm shadow-sm transition-all duration-200 active:scale-[0.98]"
                            >
                                <span>Request A Quote</span>
                                <ArrowRight className="w-4 h-4 text-white" />
                            </CustomLink>

                            <a
                                href="tel:+918141100249"
                                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm border border-slate-200 transition-colors"
                            >
                                <PhoneCall className="w-4 h-4 text-[#1a2845]" />
                                <span>Call Sales</span>
                            </a>
                        </div> */}
                    </motion.div>

                    {/* RIGHT COLUMN: Executive Intro, Quick Metrics & Interactive Tabbed Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={revealed ? { opacity: 1, y: 0 } : undefined}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-7 flex flex-col"
                    >
                        <EyeBrowSimple>{category.eyebrow}</EyeBrowSimple>

                        <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1a2845] leading-tight mt-2">
                            {displayName}
                        </h1>

                        <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                            {category.heroDescription}
                        </p>

                        {/* Promoted Quick-Glance Ordering Metrics */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-5 [&>div]:px-2.5 sm:[&>div]:px-3.5 [&>div]:min-w-0 [&>div>span]:wrap-break-word">
                            <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-3">
                                <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">
                                    MOQ
                                </span>
                                <span className="mt-0.5 block text-xs sm:text-sm font-bold text-[#1a2845]">
                                    {category.capabilities.moq}
                                </span>
                            </div>
                            <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-3">
                                <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">
                                    Capacity
                                </span>
                                <span className="mt-0.5 block text-xs sm:text-sm font-bold text-[#1a2845]">
                                    {category.capabilities.monthlyCapacity}
                                </span>
                            </div>
                            <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-3">
                                <span className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">
                                    Lead Time
                                </span>
                                <span className="mt-0.5 block text-xs sm:text-sm font-bold text-[#1a2845]">
                                    {category.capabilities.leadTime}
                                </span>
                            </div>
                        </div>

                        {/* Interactive Segmented Tab Bar */}
                        <div className="mt-6">
                            <div
                                role="tablist"
                                aria-label="Category specifications"
                                className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 border border-slate-200/80"
                            >
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    const isActive = activeTab === tab.id;
                                    return (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={cn(
                                                "flex-1 min-w-28 sm:min-w-32.5 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer",
                                                isActive
                                                    ? "bg-[#1a2845] text-white shadow-sm"
                                                    : "text-slate-600 hover:text-[#1a2845] hover:bg-white/70"
                                            )}
                                        >
                                            <Icon className="w-3.5 h-3.5 shrink-0" />
                                            <span>{tab.label}</span>
                                            {tab.count !== undefined && (
                                                <span
                                                    className={cn(
                                                        "text-[10px] px-1.5 py-0.5 rounded-full font-bold",
                                                        isActive
                                                            ? "bg-white/20 text-white"
                                                            : "bg-slate-200/80 text-slate-600"
                                                    )}
                                                >
                                                    {tab.count}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Tab Panels */}
                            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs min-h-67.5">
                                <AnimatePresence mode="wait">
                                    {activeTab === "specs" && (
                                        <motion.div
                                            key="specs"
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: 0.18 }}
                                        >
                                            <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
                                                <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#1a2845]">
                                                    Technical Specifications
                                                </span>
                                                <span className="text-[11px] font-medium text-slate-400">
                                                    DIN / ISO / BS Standards
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {tableSpecs.map((spec) => (
                                                    <div
                                                        key={spec.label}
                                                        className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 hover:border-[#1a2845]/30 transition-colors"
                                                    >
                                                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#1a2845]">
                                                            {spec.label}
                                                        </span>
                                                        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                                            {spec.value}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === "configurations" && (
                                        <motion.div
                                            key="configurations"
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: 0.18 }}
                                        >
                                            <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-100">
                                                <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#1a2845]">
                                                    Available Configurations
                                                </span>
                                                <span className="text-[11px] font-medium text-slate-400">
                                                    {category.variants.length} Standard Types
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                                {category.variants.map((variant, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50/80 border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-700"
                                                    >
                                                        <span className="w-5 h-5 rounded-md bg-[#1a2845]/10 text-[#1a2845] text-[10px] font-bold flex items-center justify-center shrink-0">
                                                            {String(i + 1).padStart(2, "0")}
                                                        </span>
                                                        <span>{variant}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === "highlights" && (
                                        <motion.div
                                            key="highlights"
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: 0.18 }}
                                        >
                                            <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-100">
                                                <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#1a2845]">
                                                    Quality & Design Highlights
                                                </span>
                                                <span className="text-[11px] font-medium text-slate-400">
                                                    ISO 9001:2015 Controlled
                                                </span>
                                            </div>
                                            <div className="space-y-3">
                                                {category.features.slice(0, 3).map((feat, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed"
                                                    >
                                                        <span className="w-5 h-5 rounded-full bg-[#1a2845] text-white flex items-center justify-center shrink-0 mt-0.5">
                                                            <Check className="w-3 h-3 stroke-[2.5]" />
                                                        </span>
                                                        <span>{feat}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                    </motion.div>

                </div>
            </Container>
        </section>
    );
}
