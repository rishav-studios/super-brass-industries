"use client";

import Fade from "@/components/animations/Fade";
import Container from "@/components/layout/Container";
import { useIntroRevealed } from "@/components/layout/intro/introState";
import Section from "@/components/layout/Section";
import { EyeBrow } from "@/components/shared/SectionHeader";
import { Clock, Cpu, Globe2, ShieldCheck } from "lucide-react";
import { Easing, motion } from "motion/react";
import { useTranslations } from "next-intl";
import Image from "next/image";

const EASE: Easing = [0.25, 0.1, 0.25, 0.95];

const ContactHero = () => {
    const t = useTranslations('Contact');
    const revealed = useIntroRevealed();

    const trustBadges = [
        { icon: Clock, label: t('hero.badges.turnaround'), desc: "Guaranteed DFM review" },
        { icon: ShieldCheck, label: t('hero.badges.nda'), desc: "Strict confidentiality" },
        { icon: Cpu, label: t('hero.badges.tolerance'), desc: "High-precision turning" },
        { icon: Globe2, label: t('hero.badges.exports'), desc: "Global door delivery" },
    ];

    return (
        <Section className="p-0! overflow-hidden relative min-h-max">
            {/* Background Image & Brass/Navy Gradient Overlay */}
            <div className="absolute inset-0 pointer-events-none">
                <Image
                    src="/about/mission-cnc.jpg"
                    alt="Super Brass Industries Machining Facility"
                    fill
                    priority
                    className="object-cover opacity-20 filter grayscale"
                />
            </div>
            <div className="absolute inset-0 bg-primary" />

            <Container className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-50 lg:pb-28">
                <div className="max-w-4xl">
                    <Fade>
                        <EyeBrow light className="mb-5">{t('hero.eyebrow')}</EyeBrow>
                    </Fade>
                    <Fade delay={0.2}>
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
                            <span className="block overflow-hidden pb-2">
                                {t('hero.titleStart')}
                            </span>
                            <span className={`relative before:absolute before:inset-0 before:w-full before:h-1 before:bg-white before:translate-y-2 before:top-auto before:origin-left before:animate-[drawLine_0.8s_ease-out_0.5s_both] ${revealed ? "" : "before:[animation-play-state:paused]!"}`} >
                                {t('hero.titleHighlight')}
                            </span>
                        </h1>
                    </Fade>
                    <Fade delay={0.4}>
                        <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
                            {t('hero.subtitle')}
                        </p>
                    </Fade>
                </div>
            </Container>

            {/* Trust and Engineering Metrics Strip */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={revealed ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative border-t border-white/10 bg-primary/80 backdrop-blur-md"
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4">
                    {trustBadges.map((badge, i) => {
                        const Icon = badge.icon;
                        return (
                            <div
                                key={badge.label}
                                className={`py-4 px-3 sm:px-6 flex items-center gap-2.5 sm:gap-3.5 border-white/10 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}
                            >
                                <div className="p-2 rounded-lg bg-white text-primary shrink-0">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs sm:text-sm font-semibold text-white tracking-wide leading-snug sm:truncate">
                                        {badge.label}
                                    </p>
                                    <p className="text-[11px] text-slate-400 hidden sm:block">
                                        {badge.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </motion.div>
        </Section>
    );
};

export default ContactHero;
