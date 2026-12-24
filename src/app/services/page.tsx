import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Disciplines } from "@/components/Disciplines";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";

const description = "Spatial architecture, lighting and acoustics, bespoke furniture and end-to-end delivery from Atrium.";

export const metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: "Services · Atrium", url: "/services", description },
};

export default function ServicesPage() {
  return (
    <div id="top">
      <Navbar page="services" />
      <main id="main" className="pt-[76px]">
        <Disciplines standalone />
        <Process />
        <Faq className="bg-obsidian py-16 md:py-24" />
        <section aria-label="Start a project" className="bg-light py-16 md:py-20">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-6 px-6 md:px-10">
            <div>
              <p className="mono-label text-oak">Next step</p>
              <p className="font-display-tight mt-3 max-w-2xl text-[clamp(1.9rem,3.6vw,3rem)] font-medium">
                Ready to discuss scope, timeline and budget?
              </p>
            </div>
            <Link
              href="/contact"
              className="mono-label inline-flex items-center rounded-full bg-deep px-8 py-4 text-obsidian transition-colors hover:bg-oak"
            >
              Start a project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
