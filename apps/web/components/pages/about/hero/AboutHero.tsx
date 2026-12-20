"use client";

import Fade from "@/components/animations/Fade";
import Container from "@/components/layout/Container";
import { useIntroRevealed } from "@/components/layout/intro/introState";
import Section from "@/components/layout/Section";
import { EyeBrow } from "@/components/shared/SectionHeader";
import { Easing } from "motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

const EASE: Easing = [0.25, 0.1, 0.25, 0.95];

const AboutHero = () => {
    const t = useTranslations('About');
    const revealed = useIntroRevealed();
    const [isScaled, setIsScaled] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsScaled(true), 800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <Section className="p-0! overflow-hidden relative min-h-max">
            <div className="absolute inset-0">
                <Image
                    src="/about/mission-cnc.jpg"
                    alt="Super Brass Industries facility"
                    fill
                    className="object-cover opacity-25"
                />
            </div>
            <div className="absolute inset-0 bg-primary" />


            <Container className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-32">
                <Fade>
                    <EyeBrow light className="mb-5">{t('hero.eyebrow')}</EyeBrow>
                </Fade>
                <Fade delay={0.2}>
                    <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05] max-w-3xl">
                        <span className="block overflow-hidden pb-2">
                            {t('hero.titleStart')}<span className={`relative before:absolute before:inset-0 before:w-full before:h-1 before:bg-white before:translate-y-2 before:top-auto before:origin-left before:animate-[drawLine_0.8s_ease-out_0.5s_both] ${revealed ? "" : "before:[animation-play-state:paused]!"}`}>{t('hero.titleHighlight')}</span>
                        </span>
                    </h1>
                </Fade>
                <Fade delay={0.4}>

                    <p className="mt-6 sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                        {t('hero.subtitle')}
                    </p>
                </Fade>
            </Container>

            {/* Bottom stat strip */}
            <Fade delay={0.6}
                className="relative border-t border-white/10 bg-primary/70 backdrop-blur"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3">
                    {[
                        { v: 'Est. 2012', l: t('intro.stats.established') },
                        { v: '40+', l: t('intro.stats.team') },
                        { v: '8', l: t('intro.stats.categories') },
                    ].map((s, i) => (
                        <div key={s.l} className={`py-5 px-5 flex items-baseline gap-3 ${i !== 0 ? 'md:border-l border-white/10' : ''}`}>
                            <span className="font-heading text-2xl font-bold text-white">{s.v}</span>
                            <span className="text-[11px] uppercase tracking-[0.15em] text-slate-400">{s.l}</span>
                        </div>
                    ))}
                </div>
            </Fade>
        </Section>
    );
};

export default AboutHero;
