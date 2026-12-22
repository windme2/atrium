import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Commission } from "@/components/Commission";

export const metadata = {
  title: "Contact",
  description: "Contact Atrium and prepare a project brief with your saved spaces.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact · Atrium", url: "/contact", description: "Contact Atrium and prepare a project brief with your saved spaces." },
};

export default function ContactPage() {
  return (
    <div id="top">
      <Navbar page="contact" />
      <main id="main" className="pt-[76px]">
        <Commission standalone />
      </main>
      <Footer />
    </div>
  );
}
