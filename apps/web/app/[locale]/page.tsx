import HomeAbout from "@/components/pages/home/about/HomeAbout";
import HomeCategories from "@/components/pages/home/categories/HomeCategories";
import HomeCTA from "@/components/pages/home/cta/HomeCTA";
import Exports from "@/components/pages/home/exports/Exports";
import HomeFAQ from "@/components/pages/home/faq/HomeFAQ";
import Hero from "@/components/pages/home/hero/Hero";
import HomeIndustries from "@/components/pages/home/industries/HomeIndustries";
import HomeOEM from "@/components/pages/home/oem/HomeOEM";
import HomeStatistics from "@/components/pages/home/statistics/HomeStatistics";
import HomeWhyUs from "@/components/pages/home/why-us/HomeWhyUs";
import JsonLd from "@/components/shared/JsonLd";
import { GlobeProvider } from "@/contexts/GlobeContext";
import { buildFaqSchema, createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;

  return createPageMetadata({
    locale,
    path: "/",
    title: "Super Brass Industries | Precision Brass Components Manufacturer in Jamnagar, India",
    description:
      "ISO 9001:2015 certified OEM manufacturer of 10M+ precision brass components annually across 18+ countries. CNC turning, Traub machining, ±0.005 mm tolerance, and 24-hour RFQ turnaround.",
    keywords: [
      "precision brass components",
      "brass parts manufacturer India",
      "Jamnagar brass OEM",
      "CNC brass turning",
      "brass inserts",
      "brass electrical terminals",
      "brass auto parts",
      "Super Brass Industries",
    ],
    image: "/all-products.webp",
    imageAlt: "Precision Brass Components by Super Brass Industries",
  });
}

const HomePage = async ({ params }: HomePageProps) => {
  const { locale } = await params;
  const tFaq = await getTranslations({ locale, namespace: "HomeFAQ" });

  const faqSchema = buildFaqSchema([
    { question: tFaq("faqs.q1"), answer: tFaq("faqs.a1") },
    { question: tFaq("faqs.q2"), answer: tFaq("faqs.a2") },
    { question: tFaq("faqs.q3"), answer: tFaq("faqs.a3") },
    { question: tFaq("faqs.q4"), answer: tFaq("faqs.a4") },
    { question: tFaq("faqs.q5"), answer: tFaq("faqs.a5") },
    { question: tFaq("faqs.q6"), answer: tFaq("faqs.a6") },
  ]);

  return (
    <div className="">
      <JsonLd data={faqSchema} />
      <Hero />
      <HomeAbout />
      <HomeOEM />
      <HomeCategories />
      <HomeIndustries />
      <HomeStatistics />
      <GlobeProvider>
        <Exports />
      </GlobeProvider>
      <HomeWhyUs />
      <HomeFAQ />
      <HomeCTA />
    </div>
  );
};

export default HomePage;
