import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SelectedSpaces } from "@/components/SelectedSpaces";

export const metadata = {
  title: "Projects",
  description: "Explore Atrium interiors for homes, workplaces, restaurants and exhibitions.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Atrium",
    url: "/projects",
    description: "Explore Atrium interiors for homes, workplaces, restaurants and exhibitions.",
  },
};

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
