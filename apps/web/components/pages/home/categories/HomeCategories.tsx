"use client";

import Container from "@/components/layout/Container";
import { EyeBrow } from "@/components/shared/SectionHeader";
import { CATEGORIES, Category } from "@/constants/categories";
import { Link } from "@/i18n/navigation";
import { icons } from "@super/ui";
import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const HomeCategories = () => {
    const t = useTranslations("HomeCategories");
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [scrollDistance, setScrollDistance] = useState(0);

    // Measure total horizontal track travel distance so the user must scroll through ALL cards
    useEffect(() => {
        const updateDistance = () => {
            if (trackRef.current) {
                const totalTrackWidth = trackRef.current.scrollWidth;
                const viewWidth = window.innerWidth;
                // Last card lands in view with generous end margin before unpinning
                const distance = Math.max(0, totalTrackWidth - viewWidth + (viewWidth < 768 ? 40 : 120));
                setScrollDistance(distance);
            }
        };

        updateDistance();
        window.addEventListener("resize", updateDistance);

        let observer: ResizeObserver | null = null;
        if (typeof ResizeObserver !== "undefined" && trackRef.current) {
            observer = new ResizeObserver(updateDistance);
            observer.observe(trackRef.current);
        }

        const timer = setTimeout(updateDistance, 400);

        return () => {
            window.removeEventListener("resize", updateDistance);
            observer?.disconnect();
            clearTimeout(timer);
        };
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Webflow-style smooth horizontal translation
    const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);
    const currentIndex = useTransform(scrollYProgress, [0, 1], [1, CATEGORIES.length]);

    // Section height provides ample vertical scroll budget for all 8 cards
    const sectionHeight =
        scrollDistance > 0
            ? `calc(100vh + ${Math.round(scrollDistance * 1.25)}px)`
            : "400vh";

    return (
        <>
        <MobileCategoryStack />
        <section
            ref={containerRef}
            style={{ height: sectionHeight }}
            className="relative hidden sm:block bg-[#f8f9fc] border-t border-slate-200 py-16 lg:py-24"
            data-testid="categories-section"
        >
            {/* Sticky Viewport Wrap */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-8 sm:pt-10 pb-6 sm:pb-8">
                {/* ── Top Header Area ── */}
                <Container >
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-slate-200/80">
                        <div>
                            <EyeBrow>product categories</EyeBrow>
                            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1a2845] leading-[1.15]">
                                {t("heading")}
                            </h2>
                        </div>

                        {/* Progress Bar & Live Counter */}
                        <div className="flex items-center gap-5 sm:gap-6 self-start md:self-end">
                            <div className="flex flex-col gap-1.5 w-36 sm:w-44">
                                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                                    <span className="font-medium">CATEGORIES</span>
                                    <span className="text-[#1a2845] font-bold tabular-nums">
                                        <CounterDisplay value={currentIndex} /> / {String(CATEGORIES.length).padStart(2, "0")}
                                    </span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-[#1a2845] rounded-full origin-left"
                                        style={{ scaleX: scrollYProgress }}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-wider bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-2xs">
                                <span>Scroll to browse</span>
                                <icons.arrowRight className="w-3.5 h-3.5 text-[#1a2845]" />
                            </div>
                        </div>
                    </div>
                </Container>

                {/* ── Horizontal Scroll Inner Track (Webflow-Style Cards) ── */}
                <div className="relative w-full flex-1 flex items-end overflow-hidden my-auto pb-2 sm:pb-4">
                    <motion.div
                        ref={trackRef}
                        style={{ x }}
                        className="flex items-end will-change-transform pl-[max(1.5rem,calc((100vw-80rem)/2))] pr-16 lg:pr-24"
                    >
                        {CATEGORIES.map((cat: Category, i: number) => (
                            <div
                                key={cat.slug}
                                className="w-[85vw] sm:w-[50vw] md:w-[42vw] lg:w-[30vw] xl:w-[28vw] shrink-0 mx-2.5 sm:mx-3.5 first:ml-0"
                            >
                                <Link
                                    href={`/categories/${cat.slug}`}
                                    className="group relative flex flex-col justify-between h-[68vh] sm:h-[72vh] min-h-120 max-h-160 bg-white rounded-lg border border-black/10 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 overflow-hidden"
                                    data-testid={`category-card-${cat.slug}`}
                                >
                                    {/* ── Golden Ratio Media Wrapper (~61.8% height) ── */}
                                    <div className="relative w-full h-[62%] overflow-hidden bg-linear-to-b from-slate-50 to-slate-100 flex items-center justify-center">
                                        {/* Subtle radial blueprint dot grid */}
                                        <div
                                            className="absolute inset-0 opacity-[0.04] pointer-events-none"
                                            style={{
                                                backgroundImage: "radial-gradient(#1a2845 1.5px, transparent 1.5px)",
                                                backgroundSize: "20px 20px",
                                            }}
                                        />

                                        {/* Catalog Serial Number Badge */}
                                        <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
                                            <span className="font-mono text-xs font-bold text-slate-700 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-2xs border border-slate-200/80">
                                                {String(i + 1).padStart(2, "0")}{" // "}{String(CATEGORIES.length).padStart(2, "0")}
                                            </span>
                                        </div>

                                        {/* Product Image with smooth scale */}
                                        <img
                                            src={cat.image}
                                            alt={cat.title}
                                            className="w-full h-full object-cover filter drop-shadow-md group-hover:scale-108 transition-transform duration-700 ease-out pointer-events-none-"
                                        />
                                    </div>

                                    {/* ── Content Wrapper (~38.2% height) ── */}
                                    <div className="relative w-full flex-1 p-6 sm:p-8 flex flex-col justify-between bg-slate-50 z-10">
                                        {/* Background hover reveal panel */}
                                        <div className="absolute inset-0 bg-slate-100 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-out -z-10" />

                                        <div>
                                            <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#1a2845] transition-colors leading-snug line-clamp-1">
                                                {cat.title}
                                            </h3>
                                            <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2">
                                                {cat.description}
                                            </p>
                                        </div>

                                        {/* Bottom Action Footer */}
                                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                            <span className="text-xs font-bold uppercase tracking-wider text-[#1a2845] group-hover:translate-x-1 transition-transform">
                                                {t("viewDetails")}
                                            </span>
                                            <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-[#1a2845] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-2xs">
                                                <icons.arrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* ── Bottom Section Assurance ── */}
                <Container className="w-full">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-3 border-t border-slate-200/80 text-[11px] font-mono text-slate-400">
                        <span>ISO 9001:2015 certified production • 100% batch inspected</span>
                        <span>Custom geometries manufactured to customer drawing / sample</span>
                    </div>
                </Container>
            </div>
        </section>
        </>
    );
};

/* ─────────────────────────────────────────────────────────────────────────────
 * Mobile (< sm): sticky card stack.
 * Each card sticks a little lower than the previous one, so the next card
 * slides up over it and the edges of the cards underneath peek out like a
 * deck. Cards already in the deck shrink slightly as the stack grows.
 * ──────────────────────────────────────────────────────────────────────────── */

const STACK_TOP_REM = 5.5;   // clears the fixed navbar
const STACK_PEEK_REM = 0.75; // visible edge of each card underneath

const MobileCategoryStack = () => {
    const t = useTranslations("HomeCategories");
    const stackRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: stackRef,
        offset: ["start start", "end end"],
    });

    return (
        <section
            className="sm:hidden relative bg-[#f8f9fc] border-t border-slate-200 pt-16 pb-20"
            data-testid="categories-section-mobile"
        >
            <Container>
                <div className="pb-6 mb-8 border-b border-slate-200/80">
                    <EyeBrow>product categories</EyeBrow>
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-[#1a2845] leading-[1.15]">
                        {t("heading")}
                    </h2>
                    <p className="mt-3 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        {String(CATEGORIES.length).padStart(2, "0")} categories • ISO 9001:2015 certified
                    </p>
                </div>

                <div ref={stackRef} className="flex flex-col gap-6">
                    {CATEGORIES.map((cat, i) => (
                        <StackCard
                            key={cat.slug}
                            cat={cat}
                            index={i}
                            progress={scrollYProgress}
                            viewDetails={t("viewDetails")}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
};

type StackCardProps = {
    cat: Category;
    index: number;
    progress: MotionValue<number>;
    viewDetails: string;
};

const StackCard = ({ cat, index, progress, viewDetails }: StackCardProps) => {
    const total = CATEGORIES.length;
    // Cards further down the deck end up slightly smaller.
    const targetScale = 1 - (total - 1 - index) * 0.03;
    const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

    return (
        <div
            className="sticky"
            style={{ top: `${STACK_TOP_REM + index * STACK_PEEK_REM}rem`, zIndex: index + 1 }}
        >
            <motion.div style={{ scale, transformOrigin: "top center" }}>
                <Link
                    href={`/categories/${cat.slug}`}
                    className="group flex flex-col h-[min(28rem,64svh)] bg-white rounded-lg border border-black/10 shadow-[0_-8px_30px_-12px_rgba(26,40,69,0.25)] overflow-hidden"
                    data-testid={`category-stack-card-${cat.slug}`}
                >
                    <div className="relative flex-1 min-h-0 overflow-hidden bg-linear-to-b from-slate-50 to-slate-100">
                        <span className="absolute top-4 left-4 z-10 font-mono text-xs font-bold text-slate-700 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-2xs border border-slate-200/80">
                            {String(index + 1).padStart(2, "0")}{" // "}{String(total).padStart(2, "0")}
                        </span>
                        <Image
                            src={cat.image}
                            alt={cat.title}
                            fill
                            sizes="90vw"
                            className="object-cover"
                        />
                    </div>

                    <div className="p-5 bg-slate-50 shrink-0">
                        <h3 className="font-heading text-xl font-bold text-slate-900 leading-snug line-clamp-1">
                            {cat.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-500 leading-relaxed line-clamp-2">
                            {cat.description}
                        </p>
                        <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#1a2845]">
                                {viewDetails}
                            </span>
                            <span className="w-9 h-9 rounded-full bg-[#1a2845] text-white flex items-center justify-center">
                                <icons.arrowRight className="w-4 h-4" />
                            </span>
                        </div>
                    </div>
                </Link>
            </motion.div>
        </div>
    );
};

/** Displays a MotionValue as a zero-padded integer (01, 02, …) */
function CounterDisplay({ value }: { value: MotionValue<number> }) {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const unsubscribe = value.on("change", (latest: number) => {
            if (ref.current) {
                const rounded = Math.min(Math.max(1, Math.round(latest)), CATEGORIES.length);
                ref.current.textContent = String(rounded).padStart(2, "0");
            }
        });
        return unsubscribe;
    }, [value]);

    return <span ref={ref}>01</span>;
}

export default HomeCategories;