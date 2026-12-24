import type { Metadata } from "next";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Commission } from "@/components/Commission";
import { Faq } from "@/components/Faq";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata(hasLocale(lang) ? lang : defaultLocale, "contact", "/contact");
}

export default function ContactPage() {
  return (
    <div id="top">
      <Navbar page="contact" />
      <main id="main" className="pt-[76px]">
        <Commission standalone />
        <Faq className="bg-obsidian py-16 md:py-24" />
      </main>
      <Footer />
    </div>
  );
}
