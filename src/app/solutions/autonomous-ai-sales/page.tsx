import { MessageSquare, CheckCircle2, Handshake, Receipt, Repeat, BarChart3 } from "lucide-react";
import SolutionPageLayout, { buildSolutionMetadata, type SolutionPageContent } from "@/components/solution/SolutionPageLayout";

const content: SolutionPageContent = {
  slug: "autonomous-ai-sales",
  eyebrow: "Solutions / Autonomous AI Sales",
  h1: "Autonomous AI Sales Agents That",
  h1Accent: "Close Deals.",
  lede: "Xovra goes beyond automated dialing and lead qualification. Its AI sales agents conduct personalized conversations, identify buying intent, and independently complete approved sales workflows — including sending invoices or initiating payment processing.",
  primaryCtaLabel: "Hear Xovra in Action",
  primaryCtaHref: "/demo",
  secondaryCtaLabel: "Book a Demo",
  secondaryCtaHref: "/contact",
  narrativeHeading: "A sales operation built around",
  narrativeHeadingAccent: "your playbook.",
  narrativeBody: [
    "Your business defines what is being sold, who is eligible, what questions must be answered, and which outcomes the AI is authorized to pursue.",
    "Xovra uses those instructions to guide every conversation toward the right next step. Your administrators remain in control of the offer, the terms, and when a conversation must escalate to a person.",
    "The result is a sales operation that scales conversations without losing your voice, your authority, or your judgment.",
  ],
  featuresEyebrow: "Capabilities",
  featuresHeading: "One AI agent. Every step of the",
  featuresHeadingAccent: "sale.",
  features: [
    {
      icon: MessageSquare,
      title: "Personalized AI conversations",
      body: "Campaign-specific greetings, instructions, and prospect information create conversations aligned with your product, service, and audience — not a generic script.",
    },
    {
      icon: CheckCircle2,
      title: "Intelligent qualification",
      body: "Define what makes a prospect qualified. Capture interest, key answers, buying signals, and next actions in structured outcomes your team can act on.",
    },
    {
      icon: Handshake,
      title: "Autonomous closing",
      body: "Allow Xovra to progress eligible conversations to an agreed sale using the offers, terms, and authority you approve. Escalate exceptions to your team.",
    },
    {
      icon: Receipt,
      title: "Invoicing & payment initiation",
      body: "Move from an agreed purchase to a configured invoice or payment process — without relying on someone to manually restart the transaction.",
    },
    {
      icon: Repeat,
      title: "Follow-up & retry logic",
      body: "Continue eligible outreach according to your campaign rules, with scheduled retries and supported follow-up actions across the buying journey.",
    },
    {
      icon: BarChart3,
      title: "Performance visibility",
      body: "Review conversation history, qualification results, and sales outcomes so your team can understand how each campaign is progressing.",
    },
  ],
  stepsEyebrow: "How autonomous sales works",
  stepsHeading: "Designed to move a sale",
  stepsHeadingAccent: "forward.",
  stepsSub: "A practical workflow from approved offer to transaction initiation.",
  steps: [
    { n: "01", title: "Configure your offer", body: "Define the product, approved pricing and terms, qualification conditions, and when to hand off to a person." },
    { n: "02", title: "Engage and qualify", body: "Xovra conducts the conversation, captures responses, and determines the appropriate next step." },
    { n: "03", title: "Confirm the decision", body: "The AI progresses eligible opportunities per the approved workflow and captures the agreed outcome." },
    { n: "04", title: "Initiate the transaction", body: "Send an invoice or initiate the configured payment process. Status depends on your connected system." },
    { n: "05", title: "Review the result", body: "Use conversation history and campaign outcomes to understand sales activity and inform improvements." },
  ],
  pullquoteEyebrow: "One agent. Multiple sales workflows.",
  pullquote: "Use Xovra for repeatable product or service offers, eligible renewal conversations, qualified inbound requests, and campaigns where the buying process can be clearly defined. For complex negotiations or high-value exceptions, configure a human-assisted path instead.",
  pullquoteCtaLabel: "See an autonomous sales demo",
  pullquoteCtaHref: "/demo",
  faqEyebrow: "Autonomous sales FAQ",
  faqHeading: "Can AI really",
  faqHeadingAccent: "close a sale?",
  faqs: [
    {
      q: "Can Xovra actually close a sale?",
      a: "Yes. When configured for an approved sales offer, Xovra can independently progress a qualifying conversation to an agreed purchase and initiate the associated invoicing or payment workflow. Your administrators define the eligibility, the offer, and the authority boundaries before launch.",
    },
    {
      q: "Can I restrict what the AI is allowed to offer?",
      a: "Yes. Your campaign instructions and configured sales rules define the offer, pricing, terms, and escalation requirements. Workflows should be tested against your business's approved terms before launch, and admin approval is required for changes to live instructions.",
    },
    {
      q: "Can a human take over mid-sale?",
      a: "Yes. Xovra supports a human-assisted sales path, including live transfers to sales representatives through the mobile sales assistant with full conversation context.",
    },
    {
      q: "Does payment initiation mean funds have settled?",
      a: "No. Payment authorization, settlement, refunds, and transaction status depend on the configured processor and its rules. Xovra initiates the payment workflow — your connected processor handles authorization and settlement. We should not be treated as the payment processor itself.",
    },
  ],
  relatedEyebrow: "Related",
  relatedHeading: "Other ways teams use Xovra",
  related: [
    { title: "AI-Assisted Sales Teams", sub: "For sales organizations that want AI to qualify and connect live, then let reps close.", href: "/solutions/ai-assisted-sales" },
    { title: "Warm Lead Engagement", sub: "Give existing inquiries, dormant leads, and customers another conversation.", href: "/solutions/warm-lead-engagement" },
    { title: "How It Works", sub: "The five-step Xovra workflow from objective to outcome.", href: "/how-it-works" },
  ],
  finalCtaH2Prefix: "Build your autonomous sales workflow.",
  finalCtaH2Accent: "Start with a demo.",
  finalCtaSub: "See how Xovra closes a sale end to end with your offer, your rules, and your authority.",
};

export const metadata = buildSolutionMetadata(
  content,
  "Autonomous AI Sales Agents That Close Deals | Xovra",
  "AI sales agents that engage, qualify, close approved offers, send invoices, and initiate payment workflows. See the complete autonomous workflow.",
);

export default function Page() {
  return <SolutionPageLayout c={content} />;
}
