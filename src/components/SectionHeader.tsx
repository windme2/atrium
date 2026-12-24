import { Reveal } from "./Reveal";
import { TextReveal } from "./TextReveal";
import { cn } from "@/lib/motion";

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  pageTitle?: boolean;
  className?: string;
}

export function SectionHeader({ eyebrow, heading, pageTitle, className }: SectionHeaderProps) {
  const Title = pageTitle ? "h1" : "h2";
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <p className="mono-label inline-flex text-ink-2">
          {eyebrow}
        </p>
      </Reveal>
      <TextReveal as={Title} className="section-title font-display-tight mt-3 text-[clamp(2.4rem,5vw,4.5rem)] font-medium text-ink">
        {heading}
      </TextReveal>
    </div>
  );
}
