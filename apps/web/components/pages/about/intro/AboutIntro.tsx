"use client";

import Fade from "@/components/animations/Fade";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { Arrow, CustomLink } from "@/components/shared/clickables/CustomLink";
import { EyeBrow } from "@/components/shared/SectionHeader";
import { useTranslations } from "next-intl";
import Image from "next/image";

const AboutIntro = () => {
    const t = useTranslations("About");

    const eyebrow = t.has("intro.eyebrow" as any) ? t("intro.eyebrow" as any) : "About Super Brass";
    const statementStart = t.has("intro.statementStart" as any)
        ? t("intro.statementStart" as any)
        : "Super Brass Industries manufactures and supplies ";
    const statementHighlight = t.has("intro.statementHighlight" as any)
        ? t("intro.statementHighlight" as any)
        : "precision brass components";
    const statementEnd = t.has("intro.statementEnd" as any)
        ? t("intro.statementEnd" as any)
        : " for industries like automotive, electrical, gas, and plumbing.";
    const body = t.has("intro.body" as any)
        ? t("intro.body" as any)
        : t("intro.p2");
    const cta = t.has("intro.cta" as any) ? t("intro.cta" as any) : "Explore Categories";

    return (
        <Section className="relative bg-[#f8f9fc] py-20 lg:py-28">
            <Container>
                {/* ── Top Row: Asymmetrical Editorial Header ── */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start mb-12 lg:mb-16">
                    <Fade className="lg:col-span-1 pt-1">
                        <EyeBrow>
                            {eyebrow}
                        </EyeBrow>
                    </Fade>

                    <Fade delay={0.1} className="lg:col-span-2">
                        <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.15rem] font-medium tracking-tight text-slate-900 leading-[1.22]">
                            {statementStart}
                            <span className="relative before:absolute before:inset-0 before:w-full before:h-1 before:bg-black before:translate-y-2 before:top-auto">{statementHighlight}</span>
                            {statementEnd}
                        </h2>
                    </Fade>
                </div>

                {/* ── Bottom Row: 3-Image Asymmetrical Showcase ── */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
                    {/* Left Column: Portrait Image + Bottom-Left Rectangular CTA */}
                    <Fade delay={0.15} className="lg:col-span-1 flex flex-col justify-between gap-6">
                        <div className="relative aspect-3/4 w-full overflow-hidden bg-slate-200/70">
                            <Image
                                src="/about-parts.png"
                                alt="Precision brass components"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                            />
                        </div>

                        <div>
                            <CustomLink
                                href="/categories"
                                variant="button-brand"
                                className="w-max"
                            >
                                {cta}
                                <Arrow variant="white" />
                            </CustomLink>
                        </div>
                    </Fade>

                    {/* Center Column: Dominant Wide Focal Image */}
                    <Fade delay={0.2} className="lg:col-span-2">
                        <div className="relative min-h-85 sm:min-h-110 lg:min-h-135 h-full w-full overflow-hidden bg-slate-200/70">
                            <Image
                                src="/all-products.webp"
                                alt="Super Brass Industries product portfolio"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                            />
                        </div>
                    </Fade>

                    {/* Right Column: Landscape Image + Bottom-Right Supporting Copy */}
                    <Fade delay={0.25} className="lg:col-span-1 flex flex-col justify-between gap-8">
                        <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-200/70">
                            <Image
                                src="/sectors/automobile.png"
                                alt="Automotive and industrial brass applications"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                            />
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed">
                            {body}
                        </p>
                    </Fade>
                </div>
            </Container>
        </Section>
    );
};

export default AboutIntro;
