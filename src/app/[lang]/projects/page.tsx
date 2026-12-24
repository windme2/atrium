import type { Metadata } from "next";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SelectedSpaces } from "@/components/SelectedSpaces";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata(hasLocale(lang) ? lang : defaultLocale, "projects", "/projects");
}

export default function ProjectsPage() {
  return (
    <div id="top">
      <Navbar page="projects" />
      <main id="main" className="pt-[76px]">
        <SelectedSpaces />
      </main>
      <Footer />
    </div>
  );
}
