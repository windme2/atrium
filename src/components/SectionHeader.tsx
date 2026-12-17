import { Reveal } from "./Reveal";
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
    <Reveal className={cn("max-w-3xl", className)}>
      <p className="mono-label inline-flex text-ink-2">
        {eyebrow}
      </p>
      <Title className="section-title font-display-tight mt-3 text-[clamp(2.4rem,5vw,4.5rem)] font-medium text-ink">
        {heading}
      </Title>
    </Reveal>
  );
}
