import { Brain, Lightbulb, MessageSquare, ShieldCheck, Target, Settings2 } from "lucide-react";
import SolutionPageLayout, { buildSolutionMetadata, type SolutionPageContent } from "@/components/solution/SolutionPageLayout";

const content: SolutionPageContent = {
  slug: "ai-optimization",
  basePath: "platform",
  eyebrow: "Platform / Self-Optimizing AI Engine",
  h1: "Self-Optimizing AI Sales Scripts",
  h1Accent: "(Admin-Approved).",
  lede: "Xovra goes beyond a static sales script. Its AI instruction tools analyze recent conversations, identify recurring patterns, and recommend changes to the way your sales agent engages prospects. You decide which improvements go live.",
  primaryCtaLabel: "Hear Xovra in Action",
  primaryCtaHref: "/demo",
  secondaryCtaLabel: "Book a Demo",
  secondaryCtaHref: "/contact",
  narrativeHeading: "Improve the playbook without losing",
  narrativeHeadingAccent: "control.",
  narrativeBody: [
    "The way customers respond to an offer can reveal what works and what needs attention. A phrase that keeps triggering objections. A question your AI doesn't answer well. A moment where conversations stall.",
    "Xovra helps turn those signals into practical changes, while your team retains responsibility for the approved messaging, sales authority, and operating rules.",
    "No unsupervised self-modification. Every change ships through review.",
  ],
  featuresEyebrow: "Capabilities",
  featuresHeading: "Intelligence with your team in",
  featuresHeadingAccent: "control.",
  features: [
    {
      icon: MessageSquare,
      title: "Analyze conversation patterns",
      body: "Review available transcripts and surface recurring objections, missed questions, or opportunities to clarify the message across campaigns.",
    },
    {
      icon: Lightbulb,
      title: "Receive suggested improvements",
      body: "Xovra generates proposals to improve the AI's instructions based on what it's learning from recent conversations.",
    },
    {
      icon: Brain,
      title: "Refine instructions conversationally",
      body: "Use an AI-powered administrative chat to discuss changes and propose adjustments to the agent's approach — like editing with a collaborator.",
    },
    {
      icon: ShieldCheck,
      title: "Review before publishing",
      body: "Administrators approve or reject suggested changes before approved instructions are applied to the live AI agent. No unsupervised drift.",
    },
    {
      icon: Target,
      title: "Adapt by campaign",
      body: "Configure individual campaign briefs, greetings, and qualification criteria without using the same pitch for every audience.",
    },
    {
      icon: Settings2,
      title: "Versioned instruction history",
      body: "Track which instruction version ran during which campaign so you can tie outcomes to the specific pitch that produced them.",
    },
  ],
  stepsEyebrow: "How optimization runs",
  stepsHeading: "Every conversation makes the next one",
  stepsHeadingAccent: "better.",
  stepsSub: "A loop of analyze → propose → review → approve → deploy that your team drives.",
  steps: [
    { n: "01", title: "Conversations analyzed", body: "Xovra reviews available transcripts across your campaigns and surfaces recurring patterns." },
    { n: "02", title: "Improvements proposed", body: "The engine generates specific proposals for how the AI's instructions could be refined." },
    { n: "03", title: "Administrator reviews", body: "Your team evaluates the proposals in the review queue — accept, modify, or reject each one." },
    { n: "04", title: "Approved changes deploy", body: "Approved instruction changes are applied to the live agent for the specified campaigns." },
    { n: "05", title: "Impact measured", body: "Track the effect of changes on qualification rates and conversation outcomes going forward." },
  ],
  pullquoteEyebrow: "Approved changes only",
  pullquote: "The way customers respond to an offer can reveal what works and what needs attention. Xovra helps turn those signals into practical changes, while your team retains responsibility for approved messaging and sales authority.",
  pullquoteCtaLabel: "See how Xovra improves sales conversations",
  pullquoteCtaHref: "/demo",
  faqEyebrow: "AI optimization FAQ",
  faqHeading: "How the optimization engine",
  faqHeadingAccent: "actually works.",
  faqs: [
    {
      q: "Does the AI change its own live instructions without approval?",
      a: "No. The instruction-improvement workflow uses administrator review and approval before changes are applied. There is no unsupervised self-modification of live instructions.",
    },
    {
      q: "Can different campaigns use different instructions?",
      a: "Yes. Campaigns can use their own briefs, greetings, and qualification rules, with additional administrative configuration available per campaign.",
    },
    {
      q: "Does this guarantee better conversion?",
      a: "No. The engine surfaces proposals; outcomes depend on the offer, the audience, and the market. What it does guarantee is that your messaging doesn't go stale while you're busy running the business.",
    },
    {
      q: "Can I revert an approved change?",
      a: "Yes. Instruction changes are versioned, so administrators can roll back to a prior approved version if a new direction underperforms.",
    },
  ],
  relatedEyebrow: "Related",
  relatedHeading: "Where optimization connects",
  related: [
    { title: "Sales Intelligence & Management", sub: "The conversation data optimization draws from.", href: "/platform/sales-intelligence" },
    { title: "Autonomous AI Sales", sub: "Where improved instructions have the biggest impact on close rate.", href: "/solutions/autonomous-ai-sales" },
    { title: "AI-Assisted Sales Teams", sub: "How refined AI openers hand off to human closers more cleanly.", href: "/solutions/ai-assisted-sales" },
  ],
  finalCtaH2Prefix: "See how Xovra improves sales conversations.",
  finalCtaH2Accent: "Transcript to proposal to live.",
  finalCtaSub: "Walk through a real optimization proposal in the review queue and see how an approved change goes live.",
};

export const metadata = buildSolutionMetadata(
  content,
  "Self-Optimizing AI Sales Scripts (Admin-Approved) | Xovra",
  "Xovra proposes AI script improvements from recent conversations. Your admins approve what goes live. No unsupervised changes.",
);

export default function Page() {
  return <SolutionPageLayout c={content} />;
}
