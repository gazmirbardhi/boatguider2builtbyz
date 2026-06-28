import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Info,
  AlertTriangle,
  Lightbulb,
  Anchor as AnchorIcon,
  Sailboat,
  CheckCircle2,
  ListChecks,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { relForExternalLink } from "@/lib/mdx";

/**
 * MDX component kit used by next-mdx-remote/rsc when rendering article bodies.
 * Each component is fully typed, accessible, and Tailwind-styled.
 * Optimized for mobile readability — generous spacing, large text, clear hierarchy.
 */

/* ---------- Tldr (Too Long; Didn't Read) summary box ---------- */
export function Tldr({ children }: { children: React.ReactNode }) {
  return (
    <aside
      className="my-8 rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 p-5 shadow-sm md:p-6"
      aria-label="TL;DR summary"
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sailboat className="h-4 w-4" aria-hidden="true" />
        </span>
        <h2 className="m-0 font-serif text-base font-bold uppercase tracking-wider text-primary md:text-sm">
          TL;DR
        </h2>
      </div>
      <div className="text-base leading-relaxed text-foreground/90 md:text-[0.95rem] md:leading-relaxed [&>p]:my-2 [&>ul]:my-2 [&>ul>li]:my-1.5">
        {children}
      </div>
    </aside>
  );
}

/* ---------- Callout — variant-driven info / warning / tip / danger ---------- */
type CalloutVariant = "info" | "warning" | "tip" | "danger";

const calloutConfig: Record<
  CalloutVariant,
  { icon: React.ElementType; label: string; className: string; iconClass: string; iconBg: string }
> = {
  info: {
    icon: Info,
    label: "Note",
    className: "border-sky-500/30 bg-sky-500/5",
    iconClass: "text-sky-600 dark:text-sky-400",
    iconBg: "bg-sky-500/15",
  },
  warning: {
    icon: AlertTriangle,
    label: "Warning",
    className: "border-amber-500/30 bg-amber-500/5",
    iconClass: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-500/15",
  },
  tip: {
    icon: Lightbulb,
    label: "Tip",
    className: "border-emerald-500/30 bg-emerald-500/5",
    iconClass: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-500/15",
  },
  danger: {
    icon: AlertTriangle,
    label: "Danger",
    className: "border-red-500/30 bg-red-500/5",
    iconClass: "text-red-600 dark:text-red-400",
    iconBg: "bg-red-500/15",
  },
};

export function Callout({
  variant = "info",
  title,
  children,
}: {
  variant?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
}) {
  const cfg = calloutConfig[variant];
  const Icon = cfg.icon;
  return (
    <aside
      className={cn(
        "my-6 rounded-2xl border-2 p-5 shadow-sm md:p-6",
        cfg.className,
      )}
      aria-label={`${cfg.label} callout`}
    >
      <div className="mb-3 flex items-center gap-2.5">
        <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", cfg.iconBg)}>
          <Icon className={cn("h-4 w-4", cfg.iconClass)} aria-hidden="true" />
        </span>
        <span className={cn("font-serif text-base font-bold uppercase tracking-wider md:text-sm", cfg.iconClass)}>
          {title ?? cfg.label}
        </span>
      </div>
      <div className="text-base leading-relaxed text-foreground/90 md:text-[0.95rem] md:leading-relaxed [&>p]:my-2 [&>ul]:my-2 [&>ul>li]:my-1.5">
        {children}
      </div>
    </aside>
  );
}

/* ---------- Anchor — heading anchor link, appears on hover ---------- */
export function Anchor({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <a
      href={`#${id}`}
      className="ml-2 text-primary/0 transition-colors hover:text-primary focus-visible:text-primary"
      aria-label={`Permalink to this section`}
    >
      #
    </a>
  );
}

/* ---------- External / internal link with affiliate rel handling ---------- */
export function MdxLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isExternal = /^https?:\/\//i.test(href);
  if (!isExternal) {
    return (
      <Link href={href} className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary">
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel={relForExternalLink(href)}
      className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary"
    >
      {children}
    </a>
  );
}

/* ---------- Image optimized with next/image — prevents CLS, delivers WebP/AVIF ---------- */
export function MdxImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-8">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 800px, 1200px"
        className="w-full rounded-xl border border-border shadow-sm"
      />
      {caption ? (
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ---------- PreBlock wrapper — renders the data-rehype-pretty-code-figure ---------- */
export function PreBlock(props: React.HTMLAttributes<HTMLPreElement>) {
  return (
    <pre
      {...props}
      className={cn(
        "my-6 overflow-x-auto rounded-xl border border-border bg-[#0b1120] p-4 text-sm leading-relaxed text-[#e2e8f0]",
        props.className,
      )}
    >
      {props.children}
    </pre>
  );
}

/* ---------- Blockquote — already styled in .prose; this is for explicit usage ---------- */
export function Blockquote({ children }: { children: React.ReactNode }) {
  return <blockquote className="my-6 border-l-4 border-primary/40 bg-muted/40 px-4 py-3 italic">{children}</blockquote>;
}

/* ---------- Table wrapper for horizontal scroll on small screens ----------
 * When MDX compiles `| col1 | col2 |`, it produces <table><thead>...</thead><tbody>...</tbody></table>.
 * The `table` mapping receives the full <table> element as children.
 * We wrap it in a scrollable <div> but must NOT create a second <table> —
 * that would cause invalid double-nesting. We render the children (which already
 * include the <table>) inside the scrollable wrapper.
 */
export function TableWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-border scroll-area-styled">
      {children}
    </div>
  );
}

/* ---------- CodeBlock — for non-pre inline code styling ---------- */
export function CodeBlock({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-primary">
      {children}
    </code>
  );
}

/* ---------- Section anchor wrapper for headings produced by rehype-slug ---------- */
export function Heading({ id, level, children }: { id?: string; level: 2 | 3; children: React.ReactNode }) {
  const Tag = (`h${level}` as "h2" | "h3");
  return (
    <Tag id={id} className="scroll-mt-24">
      {children}
    </Tag>
  );
}

/* ---------- BoatGuider brand:marine spec table ---------- */
export function SpecTable({
  rows,
}: {
  rows?: { label: string; value: string }[];
}) {
  const safeRows = Array.isArray(rows) ? rows : [];
  return (
    <section
      className="my-6 overflow-hidden rounded-2xl border border-border shadow-sm"
      aria-label="Specifications"
    >
      <table className="w-full border-collapse">
        <tbody>
          {safeRows.map((row, i) => (
            <tr
              key={row.label}
              className={cn(
                "transition-colors",
                i % 2 === 0 ? "bg-muted/30" : "bg-background",
                "hover:bg-primary/5",
              )}
            >
              <th
                scope="row"
                className="w-2/5 border-b border-border px-4 py-3 text-left text-sm font-bold text-foreground md:py-2.5"
              >
                {row.label}
              </th>
              <td className="border-b border-border px-4 py-3 text-sm text-foreground/90 md:py-2.5">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/* ---------- KeyTakeaways — scannable summary with checkmark bullets ---------- */
export function KeyTakeaways({ items }: { items: string[] }) {
  const safeItems = Array.isArray(items) ? items : [];
  return (
    <aside
      className="my-8 rounded-2xl border-2 border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 p-5 shadow-sm md:p-6"
      aria-label="Key takeaways"
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <ListChecks className="h-4 w-4" aria-hidden="true" />
        </span>
        <h2 className="m-0 font-serif text-base font-bold uppercase tracking-wider text-accent-foreground md:text-sm">
          Key Takeaways
        </h2>
      </div>
      <ul className="m-0 list-none space-y-3 p-0">
        {safeItems.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <span className="text-base leading-relaxed text-foreground/90 md:text-[0.95rem]">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/* ---------- Affiliate disclosure pill shown inline with affiliate links ---------- */
export function AffiliateDisclosure() {
  return (
    <p className="my-4 rounded-md border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-xs text-muted-foreground">
      <AnchorIcon className="mr-1 inline h-3 w-3 align-text-bottom" aria-hidden="true" />
      Some links on this page are affiliate links. If you buy through them we may earn a commission at no extra cost to you.
    </p>
  );
}

/**
 * The full component map passed to next-mdx-remote. Keys map to JSX element
 * names used inside MDX content (e.g. `<Tldr>…</Tldr>`).
 */
export const mdxComponents = {
  Tldr,
  Callout,
  Anchor,
  KeyTakeaways,
  a: MdxLink,
  img: MdxImage,
  pre: PreBlock,
  blockquote: Blockquote,
  table: TableWrapper,
  code: CodeBlock,
  Heading,
  SpecTable,
  AffiliateDisclosure,
};
