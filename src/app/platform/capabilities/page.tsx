import { Search, PhoneCall, Layers3, MessageSquare, Plug, Users } from "lucide-react";
import SolutionPageLayout, { buildSolutionMetadata, type SolutionPageContent } from "@/components/solution/SolutionPageLayout";

const content: SolutionPageContent = {
  slug: "capabilities",
  basePath: "platform",
  eyebrow: "Platform / Additional Capabilities",
  h1: "The Capabilities That Make the",
  h1Accent: "Platform Work.",
  lede: "Xovra brings prospect intelligence, communications, campaign controls, and operational tools into one connected sales environment. Explore the capabilities that support your sales process from preparing a campaign to managing outcomes.",
  primaryCtaLabel: "Hear Xovra in Action",
  primaryCtaHref: "/demo",
  secondaryCtaLabel: "Book a Demo",
  secondaryCtaHref: "/contact",
  narrativeHeading: "A powerful sales platform, supported by the tools",
  narrativeHeadingAccent: "that make it work.",
  narrativeBody: [
    "The primary solutions cover what Xovra is used for: autonomous sales, assisted sales, inbound receptionist, warm lead reactivation. Everything on this page supports those solutions.",
    "Bring your own prospects or use optional research tools. Dial manually when you want to. Send and receive SMS. Control calling windows and suppression. Manage multi-tenant teams and client subaccounts.",
    "The capabilities are deep, but none of them replace the four primary sales motions. They support them.",
  ],
  featuresEyebrow: "Capabilities",
  featuresHeading: "Everything that supports",
  featuresHeadingAccent: "the sale.",
  features: [
    {
      icon: Search,
      title: "Prospect sourcing & research",
      body: "Research businesses by category and location, enrich available contact information, evaluate website signals, and identify indicators that help personalize an appropriate pitch.",
    },
    {
      icon: PhoneCall,
      title: "Intelligent browser dialer",
      body: "Support human-led sales with browser-based calling, prioritized callback queues, personalized scripts, contact notes, structured outcomes, and keyboard shortcuts.",
    },
    {
      icon: Layers3,
      title: "Campaign management",
      body: "Create AI or manual campaigns, import eligible contacts, configure pacing and maximum attempts, review live worklists, and apply campaign-specific qualification rules.",
    },
    {
      icon: MessageSquare,
      title: "Messaging & conversation history",
      body: "Two-way SMS, editable AI-assisted drafts, delivery status, and supported email-capture follow-up. Review AI transcripts, notes, and prior conversations in one place.",
    },
    {
      icon: Plug,
      title: "Data connectivity",
      body: "Supported CSV uploads, pasted numbers, Google Sheets imports, versioned API workflows. Export data and mirror supported outcomes to Google Sheets.",
    },
    {
      icon: Users,
      title: "Team & agency administration",
      body: "Manage organizations, client subaccounts, user invitations, and assigned roles. Switch between organizations you're authorized to access with separate campaigns and numbers.",
    },
  ],
  stepsEyebrow: "Operational depth",
  stepsHeading: "Control, connectivity, and",
  stepsHeadingAccent: "visibility.",
  stepsSub: "Built to support the people who operate the sales process.",
  steps: [
    { n: "01", title: "Phone-number management", body: "Manage multiple numbers per organization, maintain consistent caller identity, and review number-health indicators." },
    { n: "02", title: "Responsible outreach controls", body: "Configure calling windows, maximum attempts, suppression rules, AI disclosure instructions, and automated SMS opt-out detection." },
    { n: "03", title: "Usage & cost management", body: "Review balance, voice and SMS usage, and spending records. Configured safeguards limit unintended high-volume billable activity." },
    { n: "04", title: "Platform access & reliability", body: "Role-based administration, authenticated access, organization-scoped workflows, and internal operational monitoring." },
    { n: "05", title: "Lead sourcing (optional)", body: "Use optional Google Maps business sourcing with enriched signals, or skip entirely and bring your own contact lists." },
  ],
  pullquoteEyebrow: "Everything connects to a solution",
  pullquote: "The capabilities on this page exist to support the four primary ways teams use Xovra. They're the tools; the solutions are the work.",
  pullquoteCtaLabel: "See how these capabilities work together",
  pullquoteCtaHref: "/how-it-works",
  faqEyebrow: "Capabilities FAQ",
  faqHeading: "How the supporting tools fit",
  faqHeadingAccent: "together.",
  faqs: [
    {
      q: "Do I need lead sourcing to use Xovra?",
      a: "No. Lead sourcing is optional. Most teams bring their existing eligible contacts from a CRM, CSV, Google Sheets, or past form submissions. Sourcing is available if you need it.",
    },
    {
      q: "Can I use Xovra as a manual dialer?",
      a: "Yes. The intelligent browser dialer supports human-led campaigns with scripts, callbacks, contact notes, and structured outcomes alongside your AI campaigns.",
    },
    {
      q: "Does Xovra send email?",
      a: "Email drafting and capture are supported within the sales workflow. Confirm the sending arrangement during onboarding — not every deployment includes outbound email delivery.",
    },
    {
      q: "Can agencies run multiple clients?",
      a: "Yes. Agency subaccounts, organization-specific campaigns, separate phone numbers, assigned roles, and per-organization usage tracking are supported for multi-client operations.",
    },
  ],
  relatedEyebrow: "Related",
  relatedHeading: "Where capabilities land",
  related: [
    { title: "Autonomous AI Sales", sub: "The solution most of the capabilities above support.", href: "/solutions/autonomous-ai-sales" },
    { title: "AI-Assisted Sales Teams", sub: "Where the dialer, scripts, and transfers come together.", href: "/solutions/ai-assisted-sales" },
    { title: "Sales Intelligence & Management", sub: "Where capabilities produce the data you review.", href: "/platform/sales-intelligence" },
  ],
  finalCtaH2Prefix: "Everything you need to support the sale.",
  finalCtaH2Accent: "In one platform.",
  finalCtaSub: "See the capabilities in action across a real campaign — from sourcing or import, through dialing, to CRM sync.",
};

export const metadata = buildSolutionMetadata(
  content,
  "AI Sales Platform Features & Capabilities | Xovra",
  "Prospect research, browser dialer, campaign management, two-way SMS, data workflows, team administration — the connected Xovra sales toolkit.",
);

export default function Page() {
  return <SolutionPageLayout c={content} />;
}
