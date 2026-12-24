import { Commission } from "@/components/Commission";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Disciplines } from "@/components/Disciplines";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { SelectedSpaces } from "@/components/SelectedSpaces";
import { Sample } from "@/components/Sample";
import { SectionHeader } from "@/components/SectionHeader";
import { Stagger, StaggerItem } from "@/components/Stagger";
import { StudioPreview } from "@/components/StudioPreview";
import { getLocale } from "@/i18n/server";

export default async function Home() {
  const { t, c, href } = await getLocale();
  const { materials, sections } = c;
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <SelectedSpaces preview />
        <Disciplines />
        <Process />
        <section id="materials" className="bg-light py-12 md:py-20">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeader {...sections.materials} />
              <Link href={href("/materials")} className="more-link">
                {t.materials.viewAll} <ArrowRight size={16} />
              </Link>
            </div>
            <Stagger className="mt-7 grid grid-cols-2 gap-4 md:mt-12 md:grid-cols-4 md:gap-6">
              {materials.map(m => (
                <StaggerItem key={m.id}>
                  <Link href={href(`/materials#${m.id}`)} className="group block">
                    <span className="block overflow-hidden rounded-2xl">
                      <Sample material={m} className="block aspect-[1.65] w-full transition-transform duration-700 group-hover:scale-105" />
                    </span>
                    <span className="mt-3 block text-sm tracking-tight transition-colors group-hover:text-oak md:text-lg">{m.name}</span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
        <StudioPreview />
        <Commission />
      </main>
      <Footer />
    </>
  );
}
