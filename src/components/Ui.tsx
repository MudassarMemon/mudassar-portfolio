import Image from "next/image";
import type { ProjectPreview as Preview } from "@/lib/content";

export function SheetLabel({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs tracking-widest text-accent uppercase">{children}</p>;
}

export function SectionHeading({ id, sheet, title }: { id: string; sheet: string; title: string }) {
  return (
    <div id={id} className="scroll-mt-24 mb-8">
      <SheetLabel>{sheet}</SheetLabel>
      <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

export function ProjectPreview({ preview }: { preview: Preview }) {
  return (
    <div className="project-preview" style={{ aspectRatio: `${preview.width} / ${preview.height}` }}>
      <Image
        src={preview.src}
        alt={preview.alt}
        fill
        sizes="280px"
        loading="lazy"
        className="object-cover object-top"
      />
    </div>
  );
}

export function ExternalLink({
  href,
  children,
  label,
  className,
}: {
  href: string;
  children: React.ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className={`font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent${className ? ` ${className}` : ""}`}
    >
      {children} <span aria-hidden>↗</span>
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
