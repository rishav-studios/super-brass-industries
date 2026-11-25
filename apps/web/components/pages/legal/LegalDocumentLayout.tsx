"use client";

import Container from "@/components/layout/Container";
import HomeCTA from "@/components/pages/home/cta/HomeCTA";
import { Link } from "@/i18n/navigation";
import { ArrowRight, FileCheck2, Mail, ShieldCheck } from "lucide-react";

export interface LegalSectionItem {
    id: string;
    number: string;
    title: string;
    paragraphs: string[];
    bullets?: string[];
}

interface LegalDocumentLayoutProps {
    eyebrow: string;
    title: string;
    subtitle: string;
    effectiveDate: string;
    documentCode: string;
    sections: LegalSectionItem[];
    summaryNote: string;
    crossLink: {
        label: string;
        href: string;
    };
}

export default function LegalDocumentLayout({
    eyebrow,
    title,
    subtitle,
    effectiveDate,
    documentCode,
    sections,
    summaryNote,
    crossLink,
}: LegalDocumentLayoutProps) {
    return (
        <main className="min-h-screen bg-[#f8f9fc]">
            {/* Compact Primary Dark Header (Ensures white Navbar contrast at scrollY = 0) */}
            <section className="relative bg-[#1a2845] text-white pt-28 pb-12 lg:pt-32 lg:pb-16 border-b border-white/10">
                <Container>
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-2 mb-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-300 font-semibold">
                                    {eyebrow}
                                </span>
                            </div>
                            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                                {title}
                            </h1>
                            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                                {subtitle}
                            </p>
                        </div>

                        <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 shrink-0">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/5 text-[11px] font-mono uppercase tracking-wider text-slate-200">
                                <FileCheck2 className="w-3.5 h-3.5 text-slate-300" />
                                {documentCode}
                            </span>
                            <span className="text-xs font-mono text-slate-400">
                                Effective: {effectiveDate}
                            </span>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Two-Column Document Body */}
            <section className="py-14 lg:py-20">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        {/* Left Sticky Table of Contents & Compliance Desk */}
                        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                                <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400 font-semibold mb-4">
                                    Document Index
                                </span>
                                <nav aria-label="Document sections" className="space-y-1">
                                    {sections.map((sec) => (
                                        <a
                                            key={sec.id}
                                            href={`#${sec.id}`}
                                            className="flex items-baseline gap-3 px-3 py-2 rounded-lg text-xs sm:text-sm text-slate-600 hover:text-[#1a2845] hover:bg-slate-50 transition-colors group"
                                        >
                                            <span className="font-mono text-[11px] font-bold text-slate-400 group-hover:text-[#0052FF] shrink-0">
                                                {sec.number}
                                            </span>
                                            <span className="font-medium leading-snug">{sec.title}</span>
                                        </a>
                                    ))}
                                </nav>

                                <div className="mt-5 pt-4 border-t border-slate-100">
                                    <Link
                                        href={crossLink.href}
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0052FF] hover:text-[#1a2845] transition-colors"
                                    >
                                        <span>{crossLink.label}</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* Legal / NDA Contact Box */}
                            <div className="rounded-2xl border border-slate-200 bg-[#1a2845] text-white p-6">
                                <div className="flex items-center gap-2.5 mb-2">
                                    <ShieldCheck className="w-4 h-4 text-slate-300 shrink-0" />
                                    <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                                        Compliance &amp; NDA Desk
                                    </span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Need a signed mutual NDA or export compliance documentation prior to sharing CAD drawings?
                                </p>
                                <a
                                    href="mailto:info@superbrassindustries.com"
                                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-slate-200 underline underline-offset-4"
                                >
                                    <Mail className="w-3.5 h-3.5" />
                                    <span>info@superbrassindustries.com</span>
                                </a>
                            </div>
                        </aside>

                        {/* Right Structured Legal Clauses */}
                        <article className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-2xs">
                            {/* Summary Callout */}
                            <div className="rounded-xl border border-slate-200 bg-[#f8f9fc] p-5 mb-10">
                                <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#1a2845] font-bold mb-1.5">
                                    Executive Summary
                                </span>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    {summaryNote}
                                </p>
                            </div>

                            {/* Numbered Clauses */}
                            <div className="space-y-10 divide-y divide-slate-100">
                                {sections.map((sec, idx) => (
                                    <section
                                        key={sec.id}
                                        id={sec.id}
                                        className={idx === 0 ? "scroll-mt-28" : "pt-10 scroll-mt-28"}
                                    >
                                        <div className="flex items-baseline gap-3 mb-3">
                                            <span className="font-mono text-xs font-bold text-[#0052FF] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
                                                {sec.number}
                                            </span>
                                            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1a2845] tracking-tight">
                                                {sec.title}
                                            </h2>
                                        </div>

                                        <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                                            {sec.paragraphs.map((p, pIdx) => (
                                                <p key={pIdx}>{p}</p>
                                            ))}
                                        </div>

                                        {sec.bullets && sec.bullets.length > 0 && (
                                            <ul className="mt-4 space-y-2.5 pl-1">
                                                {sec.bullets.map((b, bIdx) => (
                                                    <li
                                                        key={bIdx}
                                                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
                                                    >
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#1a2845] shrink-0 mt-2" />
                                                        <span>{b}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </section>
                                ))}
                            </div>
                        </article>
                    </div>
                </Container>
            </section>

            {/* Global Conversion CTA */}
            <HomeCTA />
        </main>
    );
}
