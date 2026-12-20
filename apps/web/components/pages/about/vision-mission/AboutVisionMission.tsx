"use client";

import Fade from "@/components/animations/Fade";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import ImageReveal from "@/components/shared/ImageReveal";
import { EyeBrow } from "@/components/shared/SectionHeader";
import { icons } from "@super/ui";
import { useTranslations } from "next-intl";

const AboutVisionMission = () => {
    const t = useTranslations("About");

    return (
        <Section className="relative bg-white py-20 lg:py-28 min-h-max border-t border-slate-200/80 overflow-hidden">
            <Container className="space-y-10 lg:space-y-14">
                {/* ── Section Header ── */}
                <Fade>
                    <div className="max-w-2xl">
                        <EyeBrow>Purpose &amp; Direction</EyeBrow>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary leading-[1.12]">
                            Driven by precision. Built for global manufacturing.
                        </h2>
                    </div>
                </Fade>

                {/* ── Row 1: Our Vision (Dark Content Left + Bespoke Visual Right) ── */}
                <Fade>
                    <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm">
                        <div className="lg:col-span-5 bg-[#1a2845] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-slate-300 font-semibold">
                                        01 / Our Vision
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
                                        <icons.eye className="w-5 h-5 text-white" />
                                    </div>
                                </div>

                                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-8">
                                    {t("vision.title")}
                                </h3>
                                <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                                    {t("vision.desc")}
                                </p>
                            </div>

                            <div className="pt-6 mt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] font-mono uppercase tracking-wider text-slate-300">
                                <span>Made in Jamnagar</span>
                                <span>Global OEM Standard</span>
                            </div>
                        </div>

                        <div className="lg:col-span-7 relative min-h-70 sm:min-h-90 lg:min-h-105 bg-slate-900 overflow-hidden group">
                            <ImageReveal
                                src="/about/vision-brass.jpg"
                                alt={t("vision.title")}
                                fill
                                sizes="(max-width: 1024px) 100vw, 58vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        </div>
                    </div>
                </Fade>

                {/* ── Row 2: Our Mission (Bespoke Visual Left + Light Content Right) ── */}
                <Fade delay={0.1}>
                    <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm">
                        <div className="lg:col-span-7 order-2 lg:order-1 relative min-h-70 sm:min-h-90 lg:min-h-105 bg-slate-100 overflow-hidden group">
                            <ImageReveal
                                src="/about/mission-cnc.jpg"
                                alt={t("mission.title")}
                                fill
                                sizes="(max-width: 1024px) 100vw, 58vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        </div>

                        <div className="lg:col-span-5 order-1 lg:order-2 bg-[#f8f9fc] p-8 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-l border-slate-200/80">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 font-semibold">
                                        02 / Our Mission
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-[#1a2845]/10 border border-[#1a2845]/10 flex items-center justify-center">
                                        <icons.crosshair className="w-5 h-5 text-[#1a2845]" />
                                    </div>
                                </div>

                                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1a2845] mt-8">
                                    {t("mission.title")}
                                </h3>
                                <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                                    {t("mission.desc")}
                                </p>
                            </div>

                            <div className="pt-6 mt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] font-mono uppercase tracking-wider text-slate-500">
                                <span>Zero-Defect Machining</span>
                                <span>Continuous Investment</span>
                            </div>
                        </div>
                    </div>
                </Fade>
            </Container>
        </Section>
    );
};

export default AboutVisionMission;
