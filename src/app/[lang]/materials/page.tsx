import type { Metadata } from "next";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Materiality } from "@/components/Materiality";

export async function generateMetadata({ params }: PageProps<"/[lang]/materials">): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata(hasLocale(lang) ? lang : defaultLocale, "materials", "/materials");
}

export default function MaterialsPage() {
  return (
    <div id="top">
      <Navbar page="materials" />
      <main id="main" className="pt-[76px]">
        <Materiality />
      </main>
      <Footer />
    </div>
  );
}
