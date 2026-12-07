import { Activity, FileText, MessageSquare, Smartphone, Settings2, Wallet } from "lucide-react";
import SolutionPageLayout, { buildSolutionMetadata, type SolutionPageContent } from "@/components/solution/SolutionPageLayout";

const content: SolutionPageContent = {
  slug: "sales-intelligence",
  basePath: "platform",
  eyebrow: "Platform / Sales Intelligence & Management",
  h1: "Sales Intelligence & AI",
  h1Accent: "Campaign Management.",
  lede: "Xovra gives management a connected view of campaign activity, conversation outcomes, and sales performance. Understand which opportunities need attention, how your campaigns are progressing, and where your sales approach can improve.",
  primaryCtaLabel: "Hear Xovra in Action",
  primaryCtaHref: "/demo",
  secondaryCtaLabel: "Book a Demo",
  secondaryCtaHref: "/contact",
  narrativeHeading: "Visibility from campaign to",
  narrativeHeadingAccent: "conversation.",
  narrativeBody: [
    "The questions a sales leader needs to answer every week don't change: Which campaigns are working? Where are opportunities stuck? What should we do next?",
    "Xovra surfaces the structured outcomes, campaign activity, and conversation detail that let your team answer those questions with evidence instead of instinct.",
    "Use what you learn to refine messaging, tighten qualification, and improve how both AI and humans engage customers.",
  ],
  featuresEyebrow: "Capabilities",
  featuresHeading: "The view that keeps management",
  featuresHeadingAccent: "ahead of the sale.",
  features: [
    {
      icon: Activity,
      title: "Campaign activity",
      body: "See the status of campaign worklists: queued contacts, calls in progress, completed outcomes, and pending retries — all live, all one place.",
    },
    {
      icon: FileText,
      title: "Structured qualification",
      body: "Review interest levels, lead scores, qualification status, appointment outcomes, and recorded next actions across every campaign.",
    },
    {
      icon: MessageSquare,
      title: "Conversation history",
      body: "Access available AI transcripts, call histories, and notes so your team understands what happened, not just how a call was categorized.",
    },
    {
      icon: Smartphone,
      title: "Management on mobile",
      body: "Keep sales performance within reach through the mobile sales assistant — because management doesn't only happen at a desk.",
    },
    {
      icon: Settings2,
      title: "Campaign control",
      body: "Configure objectives, instructions, pacing, retry intervals, qualification criteria, and supported follow-up actions per campaign.",
    },
    {
      icon: Wallet,
      title: "Usage & spend visibility",
      body: "Monitor available balance, usage, and spending information so campaigns stay aligned with your operating budget.",
    },
  ],
  stepsEyebrow: "Manage multiple teams and brands",
  stepsHeading: "Organizations, agencies, and",
  stepsHeadingAccent: "subaccounts.",
  stepsSub: "Supports organization-specific campaigns, AI instructions, phone numbers, role-based permissions, and agency subaccounts.",
  steps: [
    { n: "01", title: "Set up the organization", body: "Define the organization, its users, phone numbers, and approved campaign instructions." },
    { n: "02", title: "Assign roles", body: "Give team members the right permissions for campaign setup, conversation review, and administrative actions." },
    { n: "03", title: "Run campaigns", body: "Each organization runs independent campaigns with its own messaging, pacing, and qualification rules." },
    { n: "04", title: "Review outcomes", body: "Management reviews structured results and transcripts to understand what worked and what needs refinement." },
    { n: "05", title: "Refine the approach", body: "Use insight from conversation patterns and campaign results to improve how your AI and reps engage customers." },
  ],
  pullquoteEyebrow: "Turn insight into action",
  pullquote: "Use campaign results and conversation patterns to identify recurring objections, refine your messaging, and improve the way your AI and human representatives engage customers.",
  pullquoteCtaLabel: "Explore the Self-Optimizing AI Engine",
  pullquoteCtaHref: "/platform/ai-optimization",
  faqEyebrow: "Sales intelligence FAQ",
  faqHeading: "How intelligence supports",
  faqHeadingAccent: "sales management.",
  faqs: [
    {
      q: "Does Xovra support multiple teams or brands?",
      a: "Yes. Xovra supports organization-specific campaigns, AI instructions, phone numbers, role-based permissions, and agency subaccounts. Teams work within their assigned organization, and administrators manage configured client environments.",
    },
    {
      q: "Can I review AI conversations?",
      a: "Yes. Available AI transcripts, call histories, and recorded notes are accessible within the sales workflow so management and reps can understand what happened on each call.",
    },
    {
      q: "Can I control campaign pacing and retries?",
      a: "Yes. Pacing, maximum attempts, retry intervals, calling windows, and suppression rules are all configurable per campaign.",
    },
    {
      q: "How do I know what a campaign is costing me?",
      a: "Usage and spending visibility shows available balance, voice and SMS usage, and organization-specific usage records. Configured safeguards help limit unintended high-volume activity.",
    },
  ],
  relatedEyebrow: "Related",
  relatedHeading: "Where management connects",
  related: [
    { title: "Self-Optimizing AI Engine", sub: "Turn conversation patterns into approved AI instruction improvements.", href: "/platform/ai-optimization" },
    { title: "Mobile Sales Assistant", sub: "Management performance tracking on the go.", href: "/platform/mobile-sales-assistant" },
    { title: "AI-Assisted Sales Teams", sub: "The solution management intelligence is built to support.", href: "/solutions/ai-assisted-sales" },
  ],
  finalCtaH2Prefix: "Know what's happening across your sales operation.",
  finalCtaH2Accent: "Book a walkthrough.",
  finalCtaSub: "See campaign activity, conversation review, and management dashboards together in one demo.",
};

export const metadata = buildSolutionMetadata(
  content,
  "Sales Intelligence & AI Campaign Management | Xovra",
  "Track campaign activity, review AI conversations, and manage multi-tenant sales workflows from one connected sales intelligence console.",
);

export default function Page() {
  return <SolutionPageLayout c={content} />;
}
