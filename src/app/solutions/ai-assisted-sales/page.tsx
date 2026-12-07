import { PhoneCall, Target, Users, Clock, Edit3, BarChart3 } from "lucide-react";
import SolutionPageLayout, { buildSolutionMetadata, type SolutionPageContent } from "@/components/solution/SolutionPageLayout";

const content: SolutionPageContent = {
  slug: "ai-assisted-sales",
  eyebrow: "Solutions / AI-Assisted Sales Teams",
  h1: "AI-Qualified Live Transfers to Your",
  h1Accent: "Sales Team.",
  lede: "Your best sales representatives should spend more time speaking with interested prospects and less time dialing, researching, and repeating introductory conversations. Xovra handles eligible outreach and qualification, then connects sales-ready opportunities directly to your people with full context.",
  primaryCtaLabel: "Hear Xovra in Action",
  primaryCtaHref: "/demo",
  secondaryCtaLabel: "Book a Demo",
  secondaryCtaHref: "/contact",
  narrativeHeading: "Built to complement the people who",
  narrativeHeadingAccent: "close your business.",
  narrativeBody: [
    "Xovra is designed for sales organizations, agencies, professional services teams, and businesses where representatives handle discovery, negotiation, or complex customer questions.",
    "Your team concentrates on relationship-building and decisions. AI handles the repeatable work that comes before the human conversation.",
    "The prospect never has to start over when a person joins the sale.",
  ],
  featuresEyebrow: "Capabilities",
  featuresHeading: "A more productive way to",
  featuresHeadingAccent: "sell.",
  features: [
    {
      icon: PhoneCall,
      title: "Let AI start the conversation",
      body: "Run personalized AI outreach campaigns based on your business's approved messaging and qualification criteria across your target audience.",
    },
    {
      icon: Target,
      title: "Identify meaningful opportunities",
      body: "Capture structured interest levels, qualification outcomes, and requested next steps so your representatives focus their attention where it matters.",
    },
    {
      icon: Users,
      title: "Transfer interested prospects live",
      body: "Connect qualified conversations to available sales representatives when configured handoff conditions are met — on desktop or mobile.",
    },
    {
      icon: Clock,
      title: "Give representatives the context",
      body: "Review prior call history, prospect details, and conversation information before continuing the discussion. No re-qualifying from scratch.",
    },
    {
      icon: Edit3,
      title: "Support human-led outreach",
      body: "Use the browser-based sales dialer, personalized scripts, callback queues, contact notes, and two-way SMS when your team needs to initiate or follow up.",
    },
    {
      icon: BarChart3,
      title: "Keep management informed",
      body: "Track campaign activity, review conversations, and identify patterns through Xovra's management tools — on desktop or in the mobile sales assistant.",
    },
  ],
  stepsEyebrow: "How Xovra supports your sales team",
  stepsHeading: "A better handoff. A better",
  stepsHeadingAccent: "conversation.",
  stepsSub: "The prospect should not have to start over when a person joins the sale.",
  steps: [
    { n: "01", title: "Start with your process", body: "Bring your existing prospect list or use optional Xovra research tools. Define the offer, qualifying questions, and handoff conditions." },
    { n: "02", title: "Run the campaign", body: "Xovra works through eligible contacts using configured pacing, retry logic, and personalized instructions." },
    { n: "03", title: "Recognize the moment", body: "The AI identifies when a prospect meets criteria for a live transfer, appointment request, or callback." },
    { n: "04", title: "Connect to a rep", body: "The mobile sales assistant lets the representative receive the transfer and review prior conversation history." },
    { n: "05", title: "Continue the relationship", body: "The representative takes responsibility for the human-led conversation. Management reviews outcomes." },
  ],
  pullquoteEyebrow: "Complement, not replace",
  pullquote: "Your team can concentrate on relationship-building and the decisions that need a person. AI handles the repeatable work that comes before the human conversation — and management keeps visibility on both.",
  pullquoteCtaLabel: "Explore the Mobile Sales Assistant",
  pullquoteCtaHref: "/platform/mobile-sales-assistant",
  faqEyebrow: "AI-assisted sales FAQ",
  faqHeading: "How it works with your",
  faqHeadingAccent: "existing team.",
  faqs: [
    {
      q: "Do I need to replace my sales team?",
      a: "No. Xovra is designed to complement an existing sales organization as well as operate autonomously. Choose the workflow that suits your business — and switch between them per campaign if your teams work differently.",
    },
    {
      q: "Can we use our existing leads?",
      a: "Yes. Import contacts through supported CSV, Google Sheets, manual entry, or API workflows. Xovra's lead sourcing is optional, not required.",
    },
    {
      q: "Can representatives make calls themselves?",
      a: "Yes. The intelligent browser dialer supports manual campaigns, personalized scripts, callbacks, and structured outcomes. Your reps can work alongside AI campaigns or run their own.",
    },
    {
      q: "Can Xovra guarantee a qualified transfer?",
      a: "The platform follows the criteria you configure. Whether a prospect is interested, available, or ultimately purchases depends on the campaign, the offer, and the conversation — Xovra executes your rules, not promises about outcomes.",
    },
  ],
  relatedEyebrow: "Related",
  relatedHeading: "Other ways teams use Xovra",
  related: [
    { title: "Mobile Sales Assistant", sub: "Where your reps receive live transfers with context on the go.", href: "/platform/mobile-sales-assistant" },
    { title: "Autonomous AI Sales", sub: "Let AI engage, qualify, and close approved offers end to end.", href: "/solutions/autonomous-ai-sales" },
    { title: "Sales Intelligence & Management", sub: "See campaign activity, review conversations, and manage workflows.", href: "/platform/sales-intelligence" },
  ],
  finalCtaH2Prefix: "See Xovra work with your sales team.",
  finalCtaH2Accent: "Live transfer, your reps, your pipeline.",
  finalCtaSub: "Hear an AI-qualified live transfer and see how your team receives it on mobile.",
};

export const metadata = buildSolutionMetadata(
  content,
  "AI-Qualified Live Transfers to Your Sales Team | Xovra",
  "AI handles outreach and qualification; your reps receive warm transfers with full conversation context on mobile. Hear the handoff.",
);

export default function Page() {
  return <SolutionPageLayout c={content} />;
}
