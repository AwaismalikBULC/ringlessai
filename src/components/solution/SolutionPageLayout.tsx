import type { Metadata } from "next";
import { ArrowRight, type LucideIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Eyebrow, CtaButton } from "@/components/ui";

export type SolutionFeature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export type SolutionStep = {
  n: string;
  title: string;
  body: string;
};

export type SolutionFaq = { q: string; a: string };

export type SolutionPageContent = {
  slug: string;
  basePath?: "solutions" | "platform"; // default "solutions"
  eyebrow: string; // "Solutions / Autonomous AI Sales"
  h1: string;
  h1Accent?: string;
  lede: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  // Narrative intro
  narrativeHeading: string;
  narrativeHeadingAccent?: string;
  narrativeBody: string[];
  // 6 feature cards
  featuresEyebrow: string;
  featuresHeading: string;
  featuresHeadingAccent?: string;
  features: SolutionFeature[];
  // 5-step workflow
  stepsEyebrow: string;
  stepsHeading: string;
  stepsHeadingAccent?: string;
  stepsSub?: string;
  steps: SolutionStep[];
  // Dark pullquote / positioning
  pullquoteEyebrow: string;
  pullquote: string;
  pullquoteCtaLabel: string;
  pullquoteCtaHref: string;
  // FAQ
  faqEyebrow: string;
  faqHeading: string;
  faqHeadingAccent?: string;
  faqs: SolutionFaq[];
  // Related
  relatedEyebrow?: string;
  relatedHeading?: string;
  related: { title: string; sub: string; href: string }[];
  // Final CTA
  finalCtaH2Prefix: string;
  finalCtaH2Accent: string;
  finalCtaSub: string;
};

export function buildSolutionMetadata(
  c: SolutionPageContent,
  title: string,
  description: string,
): Metadata {
  const base = c.basePath ?? "solutions";
  return {
    title,
    description,
    alternates: { canonical: `/${base}/${c.slug}` },
    openGraph: {
      title,
      description,
      url: `/${base}/${c.slug}`,
      type: "website",
      images: [{ url: `/og/${base}-${c.slug}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function SolutionPageLayout({ c }: { c: SolutionPageContent }) {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Xovra ${c.h1}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    offers: { "@type": "Offer", priceCurrency: "USD", url: "https://xovra.ai/pricing" },
  };
  const base = c.basePath ?? "solutions";
  const crumbLabel = base === "platform" ? "Platform" : "Solutions";
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://xovra.ai/" },
      { "@type": "ListItem", position: 2, name: crumbLabel, item: `https://xovra.ai/${base}` },
      { "@type": "ListItem", position: 3, name: c.h1, item: `https://xovra.ai/${base}/${c.slug}` },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="relative bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-night text-white" data-nav-theme="dark">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 20% 20%, rgba(236,106,251,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 70% at 80% 90%, rgba(139,47,248,0.22) 0%, transparent 60%)",
          }}
        />
        <div className="section-shell relative pt-32 md:pt-40">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow dark>{c.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight leading-[1.02] md:text-6xl lg:text-[72px]">
                {c.h1}
                {c.h1Accent && (
                  <>
                    {" "}
                    <span className="accent-text">{c.h1Accent}</span>
                  </>
                )}
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70">{c.lede}</p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CtaButton href={c.primaryCtaHref} variant="light">
                  {c.primaryCtaLabel}
                </CtaButton>
                <a
                  href={c.secondaryCtaHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/[0.1]"
                >
                  {c.secondaryCtaLabel}
                  <ArrowRight size={14} strokeWidth={2.2} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Narrative intro */}
      <section className="relative bg-white">
        <div className="section-shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Reveal>
              <Eyebrow className="mb-3">Overview</Eyebrow>
              <h2 className="h-section">
                {c.narrativeHeading}
                {c.narrativeHeadingAccent && (
                  <>
                    {" "}
                    <span className="accent-text">{c.narrativeHeadingAccent}</span>
                  </>
                )}
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <div className="flex flex-col gap-5 text-[16.5px] leading-relaxed text-body">
                {c.narrativeBody.map((p, i) => (
                  <p key={i} className={i === c.narrativeBody.length - 1 ? "text-ink" : ""}>
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6 feature cards */}
      <section className="relative bg-surface">
        <div className="section-shell">
          <div className="mb-14 max-w-2xl">
            <Reveal>
              <Eyebrow className="mb-3">{c.featuresEyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="h-section">
                {c.featuresHeading}
                {c.featuresHeadingAccent && (
                  <>
                    {" "}
                    <span className="accent-text">{c.featuresHeadingAccent}</span>
                  </>
                )}
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {c.features.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <article className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-white p-7 md:p-8">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">{f.title}</h3>
                    <p className="text-[15px] leading-relaxed text-body">{f.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-step workflow */}
      <section className="relative bg-white">
        <div className="section-shell">
          <div className="mb-14 max-w-2xl">
            <Reveal>
              <Eyebrow className="mb-3">{c.stepsEyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="h-section">
                {c.stepsHeading}
                {c.stepsHeadingAccent && (
                  <>
                    {" "}
                    <span className="accent-text">{c.stepsHeadingAccent}</span>
                  </>
                )}
              </h2>
            </Reveal>
            {c.stepsSub && (
              <Reveal delay={2}>
                <p className="lead mt-4">{c.stepsSub}</p>
              </Reveal>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
            {c.steps.map((s, i) => (
              <Reveal key={s.n} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <article className="group flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-brand/40 hover:bg-white hover:shadow-[0_24px_60px_rgba(139,47,248,0.1)]">
                  <div className="text-3xl font-semibold tracking-tight bg-gradient-to-br from-[#ec6afb] to-[#8b2ff8] bg-clip-text text-transparent">
                    {s.n}
                  </div>
                  <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                  <p className="text-[14px] leading-relaxed text-body">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dark pullquote */}
      <section className="relative overflow-hidden bg-night text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 100% 0%, rgba(236,106,251,0.18) 0%, transparent 60%)",
          }}
        />
        <div className="section-shell relative">
          <Reveal>
            <div className="mx-auto max-w-4xl border-l-4 border-brand pl-6 md:pl-10">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c187fb]">
                {c.pullquoteEyebrow}
              </p>
              <blockquote className="text-2xl font-medium leading-snug text-white/90 md:text-3xl">
                &ldquo;{c.pullquote}&rdquo;
              </blockquote>
              <div className="mt-8">
                <CtaButton href={c.pullquoteCtaHref} variant="light">
                  {c.pullquoteCtaLabel}
                </CtaButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative bg-white">
        <div className="section-shell">
          <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16 md:mb-16">
            <Reveal>
              <Eyebrow className="mb-3">{c.faqEyebrow}</Eyebrow>
              <h2 className="h-section">
                {c.faqHeading}
                {c.faqHeadingAccent && (
                  <>
                    {" "}
                    <span className="accent-text">{c.faqHeadingAccent}</span>
                  </>
                )}
              </h2>
              <p className="lead mt-4">Clear answers to the questions buyers ask on an intro call.</p>
              <CtaButton href="/contact" className="mt-6">
                Book a demo
              </CtaButton>
            </Reveal>
            <Reveal delay={1}>
              <div className="flex flex-col gap-3">
                {c.faqs.map((f, i) => (
                  <details
                    key={i}
                    className="group rounded-xl border border-line bg-surface px-5 py-4 open:bg-white open:shadow-[0_12px_40px_rgba(139,47,248,0.06)]"
                    open={i === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <span className="text-[15.5px] font-semibold text-ink">{f.q}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-transform group-open:rotate-45">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-body">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related */}
      {c.related.length > 0 && (
        <section className="relative bg-surface">
          <div className="section-shell">
            <div className="mb-10 max-w-2xl">
              <Reveal>
                <Eyebrow className="mb-3">{c.relatedEyebrow ?? "Keep exploring"}</Eyebrow>
              </Reveal>
              {c.relatedHeading && (
                <Reveal delay={1}>
                  <h2 className="h-section">{c.relatedHeading}</h2>
                </Reveal>
              )}
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
              {c.related.map((r, i) => (
                <Reveal key={r.href} delay={(i + 1) as 1 | 2 | 3}>
                  <a
                    href={r.href}
                    className="group block rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_60px_rgba(139,47,248,0.12)]"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold text-ink">{r.title}</h3>
                      <ArrowRight
                        size={16}
                        strokeWidth={2.4}
                        className="text-brand transition-transform group-hover:translate-x-1"
                      />
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-body">{r.sub}</p>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-14 md:py-20 lg:px-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-night px-6 py-20 text-center text-white md:px-16 md:py-28 lg:px-24">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 70% at 50% 100%, rgba(139,47,248,0.45) 0%, rgba(139,47,248,0.1) 40%, transparent 70%), radial-gradient(ellipse 80% 60% at 50% 0%, rgba(236,106,251,0.2) 0%, transparent 60%)",
                }}
              />
              <div className="relative flex flex-col items-center">
                <Eyebrow dark>Start today</Eyebrow>
                <h2 className="h-section mt-4 max-w-3xl">
                  {c.finalCtaH2Prefix} <span className="accent-text">{c.finalCtaH2Accent}</span>
                </h2>
                <p className="lead mx-auto mt-5 max-w-xl !text-white/60">{c.finalCtaSub}</p>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <CtaButton href="/demo" variant="light">
                    Hear Xovra in Action
                  </CtaButton>
                  <CtaButton href="/contact">Book a Demo</CtaButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
