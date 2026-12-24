import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Materiality } from "@/components/Materiality";

export const metadata = {
  title: "Materials",
  description: "Explore concrete, oak, steel and wool in Atrium interiors, with finish and care notes.",
  alternates: { canonical: "/materials" },
  openGraph: {
    title: "Materials | Atrium",
    url: "/materials",
    description: "Explore concrete, oak, steel and wool in Atrium interiors, with finish and care notes.",
  },
};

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
