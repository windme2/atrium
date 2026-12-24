import type { Metadata } from "next";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Disciplines } from "@/components/Disciplines";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { getLocale } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata(hasLocale(lang) ? lang : defaultLocale, "services", "/services");
}

export default async function ServicesPage() {
  const { t, href } = await getLocale();
  return (
    <div id="top">
      <Navbar page="services" />
      <main id="main" className="pt-[76px]">
        <Disciplines standalone />
        <Process />
        <Faq className="bg-obsidian py-16 md:py-24" />
        <section aria-label={t.servicesPage.cta} className="bg-light py-16 md:py-20">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-6 px-6 md:px-10">
            <div>
              <p className="mono-label text-oak">{t.servicesPage.nextStep}</p>
              <p className="font-display-tight mt-3 max-w-2xl text-[clamp(1.9rem,3.6vw,3rem)] font-medium">{t.servicesPage.ready}</p>
            </div>
            <Link
              href={href("/contact")}
              className="mono-label inline-flex items-center rounded-full bg-deep px-8 py-4 text-obsidian transition-colors hover:bg-oak"
            >
              {t.servicesPage.cta}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
