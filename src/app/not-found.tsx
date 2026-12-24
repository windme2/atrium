import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div id="top">
      <Navbar page="none" />
      <main id="main" className="grid min-h-[78svh] place-items-center px-6 pt-[76px]">
        <div className="max-w-xl py-24 text-center">
          <p className="mono-label text-ink-2">Error 404</p>
          <h1 className="font-display-tight mt-5 text-[clamp(2.6rem,6vw,4.75rem)] font-medium">This room isn’t on the plan.</h1>
          <p className="mx-auto mt-6 max-w-[42ch] text-ink-2">
            The page you’re looking for has moved or never existed. Try one of our projects instead.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <Link href="/projects" className="more-link">
              View projects <ArrowRight size={16} />
            </Link>
            <Link href="/" className="more-link">
              Back to home <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
