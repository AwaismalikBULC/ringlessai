import type { Metadata } from "next";
import { Rocket, Users, PhoneIncoming, Smartphone, BarChart3, Play, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Eyebrow, CtaButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Hear AI Sales Agents in Action | Xovra Demo",
  description:
    "Listen to real AI sales conversations: autonomous close, live transfer, receptionist, mobile handoff. Five labeled product demos.",
  alternates: { canonical: "/demo" },
  openGraph: {
    title: "Hear AI Sales Agents in Action | Xovra Demo",
    description:
      "Autonomous sales, assisted sales, AI receptionist, mobile transfer, and sales intelligence — in one place.",
    url: "/demo",
    type: "website",
  },
};

type DemoCard = {
  icon: React.ElementType;
  tag: string;
  title: string;
  body: string;
  duration: string;
  href: string;
};

const demos: DemoCard[] = [
  {
    icon: Rocket,
    tag: "Autonomous Sales",
    title: "AI agent closes an approved offer",
    body: "Hear how an AI agent guides an eligible prospect through an approved offer and initiates the next transaction action end to end.",
    duration: "2:14",
    href: "/solutions/autonomous-ai-sales",
  },
  {
    icon: Users,
    tag: "AI-Assisted Sales",
    title: "Live transfer to a sales rep",
    body: "Experience a conversation that identifies a qualified prospect and connects the opportunity to a sales representative with context.",
    duration: "1:52",
    href: "/solutions/ai-assisted-sales",
  },
  {
    icon: PhoneIncoming,
    tag: "AI Receptionist",
    title: "Incoming call handled by AI",
    body: "Hear an incoming caller receive an AI-powered response and have relevant inquiry information captured for your team.",
    duration: "1:38",
    href: "/solutions/ai-receptionist",
  },
  {
    icon: Smartphone,
    tag: "Mobile Sales Assistant",
    title: "Transfer landing on a rep's phone",
    body: "Watch how a representative receives a live transfer on mobile, reviews prior conversation history, and continues the sales conversation.",
    duration: "1:24",
    href: "/platform/mobile-sales-assistant",
  },
  {
    icon: BarChart3,
    tag: "Sales Intelligence",
    title: "Campaign review and optimization",
    body: "See how managers review campaign activity, structured outcomes, and AI instruction recommendations across tenants.",
    duration: "2:02",
    href: "/platform/sales-intelligence",
  },
];

export default function DemoPage() {
  return (
    <main className="relative bg-white text-ink">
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
              <Eyebrow dark>Demo</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight leading-[1.02] md:text-6xl lg:text-[72px]">
                Hear Xovra in <span className="accent-text">action.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70">
                Listen to how Xovra can engage a prospect, respond to questions, qualify an opportunity, and move a conversation toward a sale or a live human handoff. Explore the workflows that matter to your business.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CtaButton href="/contact" variant="light">
                  Book a Tailored Demo
                </CtaButton>
                <a
                  href="#demos"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/[0.1]"
                >
                  Browse the demos
                  <ArrowRight size={14} strokeWidth={2.2} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Demo cards */}
      <section id="demos" className="relative bg-white">
        <div className="section-shell">
          <div className="mb-14 max-w-2xl">
            <Reveal>
              <Eyebrow className="mb-3">Choose a product demonstration</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="h-section">
                Five workflows. <span className="accent-text">Real conversations.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="lead mt-4">
                Each demo is a labeled audio or short video with accessible transcript. We never autoplay audio.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {demos.map((d, i) => {
              const Icon = d.icon;
              return (
                <Reveal key={d.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <article className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-white p-7 md:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <Icon size={20} strokeWidth={2} />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                        {d.tag}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold tracking-tight text-ink">{d.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-body">{d.body}</p>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-brand"
                        aria-label={`Play ${d.title}`}
                      >
                        <Play size={14} strokeWidth={2.4} fill="currentColor" />
                        Play {d.duration}
                      </button>
                      <a href={d.href} className="text-[13.5px] font-semibold text-brand hover:underline">
                        Learn more →
                      </a>
                    </div>
                    <p className="text-[12px] text-body">
                      Transcript and captions available. Approved test recording.
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tailored CTA */}
      <section className="relative bg-surface">
        <div className="section-shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Reveal>
              <Eyebrow className="mb-3">Want it in your sales process?</Eyebrow>
              <h2 className="h-section">
                Book a tailored <span className="accent-text">demonstration.</span>
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <div className="flex flex-col gap-5 text-[16.5px] leading-relaxed text-body">
                <p>
                  Tell us what you sell, how your sales team works, and the outcomes you want to achieve. We&rsquo;ll walk through the Xovra capabilities most relevant to your business.
                </p>
                <p>
                  Prefer to read first? Browse the <a href="/solutions/autonomous-ai-sales" className="text-brand underline">four primary solutions</a> or <a href="/how-it-works" className="text-brand underline">the five-step process</a>.
                </p>
                <div>
                  <CtaButton href="/contact">Book a Demo</CtaButton>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
