import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

// Building blocks for blog post bodies (used by src/data/blogPosts.tsx).
//
// Money pages a post may link to: /services/, the /applications/... pages and
// /contact/. The four /services/<detail> pages are unlisted, so never link them.

const linkClass =
  "font-medium text-forest-700 underline decoration-clay decoration-[1.5px] underline-offset-[5px] hover:text-clay hover:decoration-2 transition-colors";

/** In-text link to another page on the site. */
export function BlogLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className={linkClass}>
      {children}
    </Link>
  );
}

/** In-text link to an outside source (OSHA, PlayCore...). Opens in a new tab. */
export function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={`${linkClass} inline-flex items-baseline gap-0.5`}>
      {children}
      <ArrowUpRight size={13} className="self-center shrink-0" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Click-to-call link for the company phone number. */
export function PhoneLink() {
  return (
    <a href="tel:4805151300" className={linkClass}>
      480-515-1300
    </a>
  );
}

export interface SectionCta {
  /** Small label above the heading, e.g. the service or application name. */
  eyebrow: string;
  heading: string;
  body: string;
  label: string;
  to: string;
}

/** Mid-article call to action that points to a money page. */
export function ServiceCta({ cta }: { cta: SectionCta }) {
  return (
    <aside className="my-12 rounded-[4px] border border-border bg-background shadow-[0_1px_0_rgba(15,42,29,0.04)] overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="sm:w-1.5 h-1.5 sm:h-auto bg-clay shrink-0" aria-hidden="true" />
        <div className="flex-1 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
          <div className="flex-1">
            <p className="text-[11px] font-medium tracking-widest uppercase text-clay mb-2">{cta.eyebrow}</p>
            <p className="font-serif text-2xl font-light text-forest-900 leading-snug mb-2">{cta.heading}</p>
            <p className="text-base text-foreground/70 leading-relaxed">{cta.body}</p>
          </div>
          <Link
            to={cta.to}
            className="group shrink-0 inline-flex items-center justify-center gap-2 bg-forest-900 hover:bg-forest-700 text-primary-foreground px-6 py-3 rounded-[2px] text-sm font-medium transition-colors"
          >
            {cta.label}
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

/** Comparison table with a clear header row and readable cells. */
export function BlogTable({ head, rows, minWidth = 560 }: { head: ReactNode[]; rows: ReactNode[][]; minWidth?: number }) {
  return (
    <>
    {/* Phones: one card per row, so nothing is cut off or scrolls sideways. */}
    <div className="md:hidden my-8 space-y-4">
      {rows.map((row, r) => (
        <div key={r} className="rounded-[4px] border border-border overflow-hidden">
          <p className="bg-forest-900 text-primary-foreground px-4 py-3 text-[15px] font-medium">{row[0]}</p>
          <dl className="divide-y divide-border text-[15px] leading-relaxed">
            {row.slice(1).map((cell, c) => (
              <div key={c} className="px-4 py-3">
                <dt className="text-[11px] font-medium tracking-widest uppercase text-clay mb-1">{head[c + 1]}</dt>
                <dd className="text-foreground/80">{cell}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
    <div className="hidden md:block my-8 overflow-x-auto rounded-[4px] border border-border">
      <table className="w-full text-[15px] leading-relaxed text-left border-collapse" style={{ minWidth }}>
        <thead>
          <tr className="bg-forest-900 text-primary-foreground">
            {head.map((cell, i) => (
              <th key={i} scope="col" className="px-4 py-3.5 font-medium align-bottom">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-border even:bg-secondary/60">
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row" className="px-4 py-3.5 font-medium text-forest-900 align-top">{cell}</th>
                ) : (
                  <td key={c} className="px-4 py-3.5 text-foreground/80 align-top">{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}
