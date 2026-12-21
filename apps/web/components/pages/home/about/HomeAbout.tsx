"use client";

import Fade from "@/components/animations/Fade";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { EyeBrow } from "@/components/shared/SectionHeader";
import { icons } from "@super/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";

const HomeAbout = () => {
    const t = useTranslations("HomeAbout");

    return (
        <Section className="bg-[#fbfcff] py-20 lg:py-32 border-t border-slate-200/80">
            <Container className="space-y-12 lg:space-y-16">
                {/* ── Section Header ── */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-200/80">
                    <div className="max-w-2xl">
                        <Fade>
                            <EyeBrow>{t('eyebrow')}</EyeBrow>
                        </Fade>
                        <Fade delay={0.1}>
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.12]">
                                From the brass city of India, to production lines worldwide.
                            </h2>
                        </Fade>
                    </div>

                    <Fade delay={0.2} className="max-w-md">
                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                            Super Brass Industries manufactures and supplies precision brass components and custom-turned parts for OEMs across automotive, electrical, plumbing, and industrial engineering.
                        </p>
                    </Fade>
                </div>

                {/* ── Bento Grid ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                    {/* Bento Card 1: Featured Image Showcase (Large Left - 7 cols) */}
                    <Fade className="lg:col-span-7">
                        <div className="h-full rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-900 relative group flex flex-col justify-between shadow-sm min-h-105 sm:min-h-120 lg:min-h-135">
                            {/* Background Product Image */}
                            <Image
                                src="/all-products.webp"
                                alt="Precision Brass Components by Super Brass Industries"
                                fill
                                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                                priority
                            />
                            <div className="absolute inset-0 w-full h-full z-10" />

                            {/* Subtle gradient vignette to guarantee text legibility */}
                            {/* <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/30 pointer-events-none" /> */}

                            {/* Top Pill Badge */}
                            {/* <div className="relative z-10 p-6 sm:p-7 flex items-center justify-between">
                                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-md text-slate-900 shadow-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    Product Showcase
                                </span>
                                <span className="text-xs font-mono text-white/80 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 hidden sm:inline-block">
                                    CuZn39Pb3 • CW614N • Custom
                                </span>
                            </div> */}

                            {/* Bottom Content Card Overlay */}
                            {/* <div className="relative z-10 p-6 sm:p-8">
                                <p className="text-white text-base sm:text-lg font-medium leading-relaxed max-w-xl mb-5 text-balance">
                                    Every component is precision-engineered to withstand corrosion, high pressure, and demanding environments, helping businesses improve reliability while reducing operational risks.
                                </p>
                                <CustomLink
                                    href="/about"
                                    variant="button-white"
                                    className="w-fit shadow-md font-semibold text-xs tracking-wider uppercase"
                                >
                                    Learn more about us
                                    <Arrow variant="primary" />
                                </CustomLink>
                            </div> */}
                        </div>
                    </Fade>

                    {/* Right Column Stack (5 cols): 2 Modular Bento Cards */}
                    <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6">
                        {/* Bento Card 2: Heritage & Regional Sourcing Advantage */}
                        <Fade delay={0.15} className="flex-1 flex flex-col">
                            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:border-slate-300 transition-colors flex-1">
                                <div>
                                    <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5">
                                        <icons.mapPin className="w-5 h-5" />
                                    </div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <h3 className="font-heading text-xl font-bold text-slate-900">
                                            The Brass Capital of India
                                        </h3>
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        Headquartered in Jamnagar, Gujarat — the manufacturing hub responsible for over 70% of India’s brass components. Immediate access to local continuous foundries, raw extruded rods, and recycling networks keeps supply chains resilient.
                                    </p>
                                </div>

                                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
                                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold">
                                        Est. 2012
                                    </span>
                                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold">
                                        Jamnagar, Gujarat
                                    </span>
                                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 font-semibold border border-amber-200/60">
                                        Direct Factory Floor
                                    </span>
                                </div>
                            </div>
                        </Fade>

                        {/* Bento Card 3: In-House Machining & Capabilities */}
                        <Fade delay={0.3} className="flex-1 flex flex-col">
                            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:border-slate-300 transition-colors flex-1">
                                <div>
                                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center mb-5">
                                        <icons.factory className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">
                                        Full In-House Machining Fleet
                                    </h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        From automated Traub turning to multi-axis CNC machines and threading centers, all operations happen under one roof to guarantee complete dimensional repeat-accuracy.
                                    </p>
                                </div>

                                <div className="pt-6 mt-6 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                                    <div className="flex items-center gap-2">
                                        <icons.check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                        <span>CNC Turning & Milling</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <icons.check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                        <span>Traub Automatics</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <icons.check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                        <span>Threading & Knurling</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <icons.check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                        <span>Nickel / Tin Plating</span>
                                    </div>
                                </div>
                            </div>
                        </Fade>
                    </div>
                </div>

                {/* ── Bottom Material & Specification Ribbon ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                    <Fade>
                        <div className="h-full p-5 rounded-xl border border-slate-200/70 bg-white shadow-2xs">
                            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 block mb-1">
                                Alloy Standards
                            </span>
                            <p className="text-sm font-bold text-slate-900">
                                IS 319, CZ121, CW614N, CDA 360
                            </p>
                        </div>
                    </Fade>

                    <Fade delay={0.1}>
                        <div className="h-full p-5 rounded-xl border border-slate-200/70 bg-white shadow-2xs">
                            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 block mb-1">
                                Environmental Compliance
                            </span>
                            <p className="text-sm font-bold text-slate-900">
                                RoHS & REACH Compliant Lead-Free
                            </p>
                        </div>
                    </Fade>

                    <Fade delay={0.2}>
                        <div className="h-full p-5 rounded-xl border border-slate-200/70 bg-white shadow-2xs">
                            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 block mb-1">
                                Custom Formats Accepted
                            </span>
                            <p className="text-sm font-bold text-slate-900">
                                2D Prints (PDF/DWG) & 3D STEP
                            </p>
                        </div>
                    </Fade>

                    <Fade delay={0.3}>
                        <div className="h-full p-5 rounded-xl border border-slate-200/70 bg-white shadow-2xs">
                            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 block mb-1">
                                Surface Finishes
                            </span>
                            <p className="text-sm font-bold text-slate-900">
                                Natural, Nickel, Tin, Zinc & Chrome
                            </p>
                        </div>
                    </Fade>
                </div>
            </Container>
        </Section>
    );
};

export default HomeAbout;
