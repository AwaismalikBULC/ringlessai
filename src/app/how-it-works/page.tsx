import type { Metadata } from "next";
import { Target, Settings2, Plug, Rocket, BarChart3, Users, PhoneIncoming, Clock, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Eyebrow, CtaButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "How Xovra AI Sales Automation Works (5 Steps)",
  description:
    "Define the objective, configure the playbook, connect the workflow, engage prospects, review outcomes. Xovra's five-step sales process.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How Xovra AI Sales Automation Works",
    description:
      "The five-step Xovra process from objective to conversion. Autonomous or human-assisted — your choice.",
    url: "/how-it-works",
    type: "article",
  },
};

const steps = [
  {
    n: "01",
    title: "Define the objective",
    body: "Tell us what you want to achieve: sell an approved offer, qualify leads, connect opportunities to your team, answer inbound inquiries, or reengage existing contacts.",
  },
  {
    n: "02",
    title: "Configure the playbook",
    body: "Establish your business information, messaging, qualification questions, authorized actions, escalation conditions, and outreach permissions.",
  },
  {
    n: "03",
    title: "Connect the sales workflow",
    body: "Import eligible contacts, configure phone numbers and supported data connections, and select the transaction or human-handoff actions relevant to your objective.",
  },
  {
    n: "04",
    title: "Engage and convert",
    body: "Run configured campaigns or receive inbound calls. Xovra conducts conversations and progresses opportunities toward the authorized next step.",
  },
  {
    n: "05",
    title: "Review and optimize",
    body: "Monitor outcomes, review conversations, and approve instruction improvements to refine the sales process going forward.",
  },
];

const paths = [
  {
    title: "Autonomous Sales",
    icon: Rocket,
    rows: [
      "AI engages and qualifies the prospect.",
      "AI progresses an approved offer to an agreed sale.",
      "Invoice or payment workflow is initiated.",
    ],
  },
  {
    title: "Human-Assisted Sales",
    icon: Users,
    rows: [
      "AI engages and qualifies the prospect.",
      "AI connects an eligible opportunity to a representative.",
      "Representative reviews context and continues the sale.",
    ],
  },
];

const objectives = [
  { icon: Target, title: "Sell an approved offer", body: "Progress qualifying conversations to an agreed purchase with configured invoicing or payment." },
  { icon: Users, title: "Qualify and transfer", body: "Hand live-qualified opportunities to your sales reps with full conversation context." },
  { icon: PhoneIncoming, title: "Answer inbound", body: "Field incoming inquiries, capture structured sales opportunities, and route the right calls to your team." },
  { icon: Clock, title: "Reengage existing leads", body: "Reconnect with inquiries, dormant leads, and customers with consistent, personalized outreach." },
  { icon: Settings2, title: "Mix workflows", body: "Combine autonomous sales, assisted handoffs, and inbound coverage under one connected platform." },
  { icon: BarChart3, title: "Improve over time", body: "Review conversation data and approve AI instruction improvements that make the next conversation better." },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How Xovra AI Sales Automation Works",
  author: { "@type": "Organization", name: "Xovra" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
};
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://xovra.ai/" },
    { "@type": "ListItem", position: 2, name: "How It Works", item: "https://xovra.ai/how-it-works" },
  ],
};

export default function HowItWorksPage() {
  return (
    <main className="relative bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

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
              <Eyebrow dark>How It Works</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight leading-[1.02] md:text-6xl lg:text-[72px]">
                From conversation to <span className="accent-text">conversion.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70">
                A sales workflow shaped around the way your business operates. Choose the role you want Xovra to play — build a fully autonomous sales workflow, connect AI to your existing sales team, or use the platform to respond to incoming business inquiries.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CtaButton href="/demo" variant="light">
                  Hear Xovra in Action
                </CtaButton>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/[0.1]"
                >
                  Book a Demo
                  <ArrowRight size={14} strokeWidth={2.2} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Five-step process */}
      <section className="relative bg-white">
        <div className="section-shell">
          <div className="mb-14 max-w-2xl">
            <Reveal>
              <Eyebrow className="mb-3">The five-step Xovra process</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="h-section">
                Shape the workflow. <span className="accent-text">Xovra runs it.</span>
              </h2>
            </Reveal>
          </div>

          <ol className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <li className="group flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-brand/40 hover:bg-white hover:shadow-[0_24px_60px_rgba(139,47,248,0.1)]">
                  <div className="text-3xl font-semibold tracking-tight bg-gradient-to-br from-[#ec6afb] to-[#8b2ff8] bg-clip-text text-transparent">
                    {s.n}
                  </div>
                  <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                  <p className="text-[14px] leading-relaxed text-body">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Objectives grid */}
      <section className="relative bg-surface">
        <div className="section-shell">
          <div className="mb-14 max-w-2xl">
            <Reveal>
              <Eyebrow className="mb-3">Pick what you want Xovra to do</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="h-section">
                Six objectives, <span className="accent-text">one platform.</span>
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {objectives.map((o, i) => {
              const Icon = o.icon;
              return (
                <Reveal key={o.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <article className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-white p-7 md:p-8">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">{o.title}</h3>
                    <p className="text-[15px] leading-relaxed text-body">{o.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Choose your conversion path */}
      <section className="relative bg-white">
        <div className="section-shell">
          <div className="mb-14 max-w-2xl">
            <Reveal>
              <Eyebrow className="mb-3">Choose your conversion path</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="h-section">
                Autonomous sales or <span className="accent-text">human-assisted sales.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="lead mt-4">
                Configure one workflow, the other, or a hybrid where AI qualifies and a human closes.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6">
            {paths.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={(i + 1) as 1 | 2}>
                  <article className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-surface p-7 md:p-8">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <Icon size={20} strokeWidth={2} />
                      </div>
                      <h3 className="text-2xl font-semibold tracking-tight text-ink">{p.title}</h3>
                    </div>
                    <ol className="flex flex-col gap-3 text-[15px] text-ink">
                      {p.rows.map((r, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-semibold text-white">
                            {j + 1}
                          </span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ol>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* You remain in control */}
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
                You remain in control
              </p>
              <blockquote className="text-2xl font-medium leading-snug text-white/90 md:text-3xl">
                &ldquo;Your organization defines the authorized sales process, the audience, the offer, and the circumstances that call for human involvement. Review the workflow before launch and refine it as your business evolves.&rdquo;
              </blockquote>
            </div>
          </Reveal>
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
                <Eyebrow dark>See it live</Eyebrow>
                <h2 className="h-section mt-4 max-w-3xl">
                  See the Xovra workflow <span className="accent-text">built around your business.</span>
                </h2>
                <p className="lead mx-auto mt-5 max-w-xl !text-white/60">
                  Book a demonstration. Tell us what you sell, how your sales team works, and the outcomes you want.
                </p>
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
