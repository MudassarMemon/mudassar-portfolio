import Image from "next/image";
import type { ProjectPreview } from "@/lib/content";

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

export function ProjectTitle({
  name,
  href,
  preview,
}: {
  name: string;
  href: string;
  preview?: ProjectPreview;
}) {
  return (
    <div className="project-name">
      <h3 className="font-display text-lg font-bold">
        <a href={href} target="_blank" rel="noopener noreferrer" className="project-title-link">
          {name}
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </h3>
      {preview && (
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
      )}
    </div>
  );
}

export function ExternalLink({ href, children, label }: { href: string; children: React.ReactNode; label?: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
    >
      {children} <span aria-hidden>↗</span>
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
