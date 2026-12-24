import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Commission } from "@/components/Commission";
import { Faq } from "@/components/Faq";

export const metadata = {
  title: "Contact",
  description: "Contact Atrium and prepare a project brief with your saved spaces.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact · Atrium",
    url: "/contact",
    description: "Contact Atrium and prepare a project brief with your saved spaces.",
  },
};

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
