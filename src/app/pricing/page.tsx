import type { Metadata } from "next";
import { Rocket, Users, PhoneIncoming, BarChart3, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Eyebrow, CtaButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Xovra Sales Platform Pricing (Request Quote)",
  description:
    "Choose autonomous sales, AI-assisted sales, AI receptionist, or sales intelligence. Volume-based configurations priced to your campaign.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Xovra Pricing | AI Sales & Business Communications",
    description:
      "Explore configurations across autonomous sales, assisted sales, inbound AI, and sales intelligence. Request pricing for your business.",
    url: "/pricing",
    type: "website",
  },
};

type Package = {
  icon: React.ElementType;
  tag: string;
  title: string;
  body: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
};

const packages: Package[] = [
  {
    icon: Rocket,
    tag: "Autonomous Sales",
    title: "AI closes the deal",
    body: "For businesses that want AI to engage, qualify, and progress approved sales through closing, invoicing, or payment initiation.",
    bullets: [
      "Personalized AI sales conversations",
      "Intelligent qualification against your rubric",
      "Autonomous closing of approved offers",
      "Invoicing and payment initiation",
      "Follow-up, retries, and performance visibility",
    ],
    ctaLabel: "Request a quote",
    ctaHref: "/contact?intent=autonomous",
    featured: true,
  },
  {
    icon: Users,
    tag: "AI-Assisted Sales",
    title: "AI qualifies, your team closes",
    body: "For organizations that want AI-qualified conversations and live transfers delivered to sales representatives with full context.",
    bullets: [
      "AI-led personalized outreach campaigns",
      "Structured qualification and transfer logic",
      "Live transfers with conversation context",
      "Mobile sales assistant for reps on the go",
      "Browser-based sales dialer for human-led work",
    ],
    ctaLabel: "Request a quote",
    ctaHref: "/contact?intent=assisted",
  },
  {
    icon: PhoneIncoming,
    tag: "AI Receptionist",
    title: "AI handles incoming calls",
    body: "For businesses that want AI answering, customer inquiry capture, and inbound qualification across their business numbers.",
    bullets: [
      "Inbound AI answering on configured numbers",
      "Qualification and structured inquiry capture",
      "Appointment-oriented conversation support",
      "Human answering and handoff options",
      "Multi-number management for your business",
    ],
    ctaLabel: "Request a quote",
    ctaHref: "/contact?intent=receptionist",
  },
  {
    icon: BarChart3,
    tag: "Sales Intelligence",
    title: "Campaign management & analytics",
    body: "For teams that need visibility, campaign control, mobile sales support, and organization-specific workflows across clients or brands.",
    bullets: [
      "Campaign activity and outcomes dashboards",
      "AI conversation review with transcripts",
      "Multi-tenant organizations and subaccounts",
      "Role-based permissions per team",
      "Usage, spend, and balance visibility",
    ],
    ctaLabel: "Discuss your configuration",
    ctaHref: "/contact?intent=intelligence",
  },
];

const determinesQuote = [
  "Expected call volume and duration",
  "Number of configured agents or business numbers",
  "Supported messaging and transaction actions",
  "Data connectivity (CRM, Sheets, API)",
  "Administrative users and role structure",
  "Implementation and onboarding scope",
];

const faqs = [
  {
    q: "Can I combine solutions?",
    a: "Yes. Xovra supports connected sales workflows. We can discuss a configuration that includes autonomous sales, human handoffs, and inbound communications under one platform.",
  },
  {
    q: "Do I need to purchase lead generation?",
    a: "No. You can bring your existing eligible contacts. Prospect sourcing and research are supporting capabilities — not a required purchase.",
  },
  {
    q: "Is there a self-serve plan?",
    a: "Not today. Xovra's commercial model is quote-based so each configuration matches the way the customer actually sells. Ask about managed and self-serve as our product tiers evolve.",
  },
  {
    q: "What's included in onboarding?",
    a: "Onboarding covers campaign configuration, AI instruction setup, phone-number provisioning, and workflow testing against your approved sales process. Exact scope depends on the package.",
  },
  {
    q: "How is usage billed?",
    a: "Billing shape varies by package and usage tier. Voice and SMS usage, agent capacity, and transaction actions are the primary dimensions. We review the applicable terms with you before launch.",
  },
  {
    q: "What about contracts?",
    a: "Terms, renewals, and cancellation conditions are reviewed as part of the quote so there are no surprises later.",
  },
];

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Xovra AI Sales Platform",
  brand: { "@type": "Brand", name: "Xovra" },
  offers: [
    { "@type": "Offer", name: "Autonomous AI Sales", availability: "https://schema.org/InStock", url: "https://xovra.ai/pricing" },
    { "@type": "Offer", name: "AI-Assisted Sales Teams", availability: "https://schema.org/InStock", url: "https://xovra.ai/pricing" },
    { "@type": "Offer", name: "AI Receptionist & Inbound Sales", availability: "https://schema.org/InStock", url: "https://xovra.ai/pricing" },
    { "@type": "Offer", name: "Sales Intelligence & Management", availability: "https://schema.org/InStock", url: "https://xovra.ai/pricing" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function PricingPage() {
  return (
    <main className="relative bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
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
              <Eyebrow dark>Pricing</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight leading-[1.02] md:text-6xl lg:text-[72px]">
                A sales solution sized for <span className="accent-text">your business.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70">
                Every sales operation is different. Choose a configuration based on the role AI will play, the number of conversations you expect, the actions you want to automate, and the support your team needs.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CtaButton href="/contact" variant="light">
                  Request Pricing
                </CtaButton>
                <a
                  href="/demo"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/[0.1]"
                >
                  Hear Xovra in Action
                  <ArrowRight size={14} strokeWidth={2.2} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Package cards */}
      <section className="relative bg-surface">
        <div className="section-shell">
          <div className="mb-14 max-w-2xl">
            <Reveal>
              <Eyebrow className="mb-3">Choose your starting point</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="h-section">
                Four packages. <span className="accent-text">One connected platform.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="lead mt-4">
                Each configuration can be combined. We&rsquo;ll review your sales process and recommend the right blend before you commit.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:gap-6 lg:grid-cols-2">
            {packages.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={(((i % 3) + 1) as 1 | 2 | 3)}>
                  <article
                    className={`relative flex h-full flex-col gap-6 rounded-2xl p-7 md:p-8 ${
                      p.featured
                        ? "border border-brand bg-white shadow-[0_24px_80px_rgba(139,47,248,0.18)]"
                        : "border border-line bg-white"
                    }`}
                  >
                    {p.featured && (
                      <span className="absolute -top-3 left-7 inline-flex items-center rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                        Most requested
                      </span>
                    )}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <Icon size={22} strokeWidth={2} />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                        {p.tag}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-ink">{p.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-body">{p.body}</p>
                    </div>
                    <ul className="flex flex-col gap-2 border-t border-line pt-5 text-[14.5px] text-ink">
                      {p.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <CtaButton href={p.ctaHref} className="mt-auto w-full justify-between">
                      {p.ctaLabel}
                    </CtaButton>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-10 text-center text-[13px] text-body">
            Billing dimensions and included usage are confirmed in writing before launch. No published rates on this page — ask us.
          </p>
        </div>
      </section>

      {/* What determines the right package */}
      <section className="relative bg-white">
        <div className="section-shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Reveal>
              <Eyebrow className="mb-3">What determines the right package?</Eyebrow>
              <h2 className="h-section">
                Six inputs shape the <span className="accent-text">quote.</span>
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <div className="flex flex-col gap-5 text-[16.5px] leading-relaxed text-body">
                <p>
                  We review your needs and explain the applicable pricing and included capabilities before you begin.
                </p>
                <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {determinesQuote.map((x) => (
                    <li key={x} className="flex items-start gap-2 text-ink">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative bg-surface">
        <div className="section-shell">
          <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16 md:mb-16">
            <Reveal>
              <Eyebrow className="mb-3">Pricing FAQ</Eyebrow>
              <h2 className="h-section">
                Clear answers on <span className="accent-text">how we quote.</span>
              </h2>
              <p className="lead mt-4">
                If the question you have isn&rsquo;t here, ask on the call.
              </p>
              <CtaButton href="/contact" className="mt-6">
                Request pricing
              </CtaButton>
            </Reveal>

            <Reveal delay={1}>
              <div className="flex flex-col gap-3">
                {faqs.map((f, i) => (
                  <details
                    key={i}
                    className="group rounded-xl border border-line bg-white px-5 py-4 open:bg-white open:shadow-[0_12px_40px_rgba(139,47,248,0.06)]"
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
                <Eyebrow dark>Request pricing</Eyebrow>
                <h2 className="h-section mt-4 max-w-3xl">
                  Turn more conversations into <span className="accent-text">revenue.</span>
                </h2>
                <p className="lead mx-auto mt-5 max-w-xl !text-white/60">
                  Tell us about your business and we&rsquo;ll scope the right Xovra configuration and quote.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <CtaButton href="/contact" variant="light">
                    Request pricing
                  </CtaButton>
                  <CtaButton href="/demo">Hear Xovra in Action</CtaButton>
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
