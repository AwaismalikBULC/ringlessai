import { PhoneCall, Smartphone, History, LineChart, BellRing, UsersRound } from "lucide-react";
import SolutionPageLayout, { buildSolutionMetadata, type SolutionPageContent } from "@/components/solution/SolutionPageLayout";

const content: SolutionPageContent = {
  slug: "mobile-sales-assistant",
  basePath: "platform",
  eyebrow: "Platform / Mobile Sales Assistant",
  h1: "Mobile Sales Assistant for AI",
  h1Accent: "Live Transfers.",
  lede: "Give sales representatives and management the power of Xovra wherever business takes them. Receive live qualified sales transfers, review conversation history, and monitor performance from a mobile sales environment designed to connect AI with your people.",
  primaryCtaLabel: "Hear Xovra in Action",
  primaryCtaHref: "/demo",
  secondaryCtaLabel: "Book a Demo",
  secondaryCtaHref: "/contact",
  narrativeHeading: "AI handles the introduction. Your team handles the",
  narrativeHeadingAccent: "relationship.",
  narrativeBody: [
    "The mobile sales assistant is the connection between an automated sales campaign and a human-led sale.",
    "It helps your representatives make the most of qualified opportunities rather than spending time rebuilding context — and keeps managers in view of activity when they're away from the office.",
    "Designed for both sales reps closing deals and managers tracking performance.",
  ],
  featuresEyebrow: "Capabilities",
  featuresHeading: "For reps and managers, in one connected",
  featuresHeadingAccent: "mobile sales workspace.",
  features: [
    {
      icon: BellRing,
      title: "Receive live opportunities",
      body: "Take live transfers from Xovra's AI dialer when a qualifying prospect is ready for a human conversation — right when the moment is warm.",
    },
    {
      icon: UsersRound,
      title: "Know who you're speaking with",
      body: "Review available contact information and previous call history before continuing the conversation. No cold-start awkwardness.",
    },
    {
      icon: History,
      title: "Pick up where AI left off",
      body: "Use prior interaction context to reduce repetition and focus on what matters to the prospect — pain point, offer, next step.",
    },
    {
      icon: Smartphone,
      title: "Stay connected away from your desk",
      body: "Support your sales workflow without being tied to the browser dialer. Receive, review, and continue sales conversations from anywhere.",
    },
    {
      icon: LineChart,
      title: "Monitor activity (for managers)",
      body: "Review performance and campaign activity through the mobile management experience. Keep your operation in view on the move.",
    },
    {
      icon: PhoneCall,
      title: "Supports both AI and human calls",
      body: "The mobile assistant works alongside the browser dialer. Take AI transfers, make outbound calls, or follow up on callbacks from one place.",
    },
  ],
  stepsEyebrow: "Four screens, one sale",
  stepsHeading: "Show the product, not just the",
  stepsHeadingAccent: "promise.",
  stepsSub: "The complete mobile sales experience in four connected moments.",
  steps: [
    { n: "01", title: "Opportunity identified", body: "Xovra's AI agent conducts a conversation and identifies when a prospect meets your sales handoff criteria." },
    { n: "02", title: "Live transfer arrives", body: "Your sales representative receives the opportunity through the mobile sales assistant — notification, prospect name, and quick-accept action." },
    { n: "03", title: "Conversation history in view", body: "Review prior prospect information and interactions before continuing — no need to re-qualify from scratch." },
    { n: "04", title: "Performance within reach", body: "Management can monitor sales activity and campaign performance from the mobile experience, not just the desk." },
    { n: "05", title: "Outcomes synced back", body: "Call outcomes, notes, and follow-up actions sync to the campaign record so the team stays aligned." },
  ],
  pullquoteEyebrow: "Your next opportunity, one transfer away",
  pullquote: "A sales opportunity should never arrive without context. The mobile sales assistant makes sure every live transfer lands with the information your rep needs to win the conversation.",
  pullquoteCtaLabel: "Book a mobile product demonstration",
  pullquoteCtaHref: "/contact",
  faqEyebrow: "Mobile sales assistant FAQ",
  faqHeading: "How the app fits with your",
  faqHeadingAccent: "sales workflow.",
  faqs: [
    {
      q: "Is the mobile app a separate sales product?",
      a: "The mobile sales assistant is part of the connected Xovra sales experience. It's designed for sales representatives and management already using Xovra workflows on desktop.",
    },
    {
      q: "Can I review earlier conversations?",
      a: "Yes. The mobile assistant provides access to available call history and context associated with sales opportunities — the same record the browser dialer surfaces.",
    },
    {
      q: "Can managers use the app too?",
      a: "Yes. The mobile experience supports management performance tracking as well as representative sales workflows, so both roles stay connected on the go.",
    },
    {
      q: "What devices are supported?",
      a: "Supported devices, sign-in, distribution, and push behavior are confirmed during onboarding. Ask our team about the exact arrangement for your deployment.",
    },
  ],
  relatedEyebrow: "Related",
  relatedHeading: "Where the mobile assistant fits",
  related: [
    { title: "AI-Assisted Sales Teams", sub: "The solution the mobile assistant was built to support.", href: "/solutions/ai-assisted-sales" },
    { title: "Sales Intelligence & Management", sub: "Campaign visibility and management on desktop.", href: "/platform/sales-intelligence" },
    { title: "How It Works", sub: "The five-step Xovra workflow from objective to outcome.", href: "/how-it-works" },
  ],
  finalCtaH2Prefix: "See the Mobile Sales Assistant in action.",
  finalCtaH2Accent: "Live transfers, on mobile.",
  finalCtaSub: "Hear an AI-qualified live transfer and see it land on a rep's phone with full context.",
};

export const metadata = buildSolutionMetadata(
  content,
  "Mobile Sales Assistant for AI Live Transfers | Xovra",
  "Reps receive AI-qualified transfers, review prior conversation context, and continue the sale from a mobile sales workspace. See the handoff.",
);

export default function Page() {
  return <SolutionPageLayout c={content} />;
}
