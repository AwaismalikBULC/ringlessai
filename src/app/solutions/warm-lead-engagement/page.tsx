import { Mail, Clock, RefreshCw, CalendarClock, Users, Handshake } from "lucide-react";
import SolutionPageLayout, { buildSolutionMetadata, type SolutionPageContent } from "@/components/solution/SolutionPageLayout";

const content: SolutionPageContent = {
  slug: "warm-lead-engagement",
  eyebrow: "Solutions / Warm Lead Engagement",
  h1: "Warm Lead Follow-Up &",
  h1Accent: "Reactivation.",
  lede: "Businesses invest significant time and resources generating leads. Xovra helps you get more value from the opportunities already in your database through consistent, personalized outreach and intelligent follow-through.",
  primaryCtaLabel: "Hear Xovra in Action",
  primaryCtaHref: "/demo",
  secondaryCtaLabel: "Book a Demo",
  secondaryCtaHref: "/contact",
  narrativeHeading: "Bring the database you",
  narrativeHeadingAccent: "already have.",
  narrativeBody: [
    "Import eligible contacts, configure the message, and select the outcome you want to achieve.",
    "Xovra works through the campaign at a defined pace and captures structured results so your team can see which opportunities need attention — and act on them before they go cold.",
    "Your organization confirms appropriate outreach permissions; Xovra executes the rules you configure.",
  ],
  featuresEyebrow: "Capabilities",
  featuresHeading: "Reconnect with the people who",
  featuresHeadingAccent: "already know you.",
  features: [
    {
      icon: Mail,
      title: "New inquiry follow-up",
      body: "Respond to eligible form submissions, campaign inquiries, and existing contact records using your configured sales process.",
    },
    {
      icon: Clock,
      title: "Dormant lead reactivation",
      body: "Reconnect with prospects who previously expressed interest but didn't move forward. Identify renewed interest and capture the next step.",
    },
    {
      icon: RefreshCw,
      title: "Customer & renewal outreach",
      body: "Engage eligible existing customers with approved offers, renewal discussions, or relevant service information at the right moment.",
    },
    {
      icon: CalendarClock,
      title: "Appointment & callback capture",
      body: "Identify who wants to speak with your team, capture agreed times, and prioritize follow-up according to campaign rules.",
    },
    {
      icon: Users,
      title: "Live sales transfers",
      body: "When configured criteria are met, connect interested prospects directly to your sales representatives — with full context.",
    },
    {
      icon: Handshake,
      title: "Autonomous sales options",
      body: "For repeatable, approved offers, allow Xovra to progress qualifying conversations to an agreed purchase and initiate invoicing or payment.",
    },
  ],
  stepsEyebrow: "How reactivation runs",
  stepsHeading: "Give the opportunity",
  stepsHeadingAccent: "another conversation.",
  steps: [
    { n: "01", title: "Import eligible contacts", body: "Pull from your CRM, CSV, Google Sheets, or past form submissions with the appropriate outreach permissions." },
    { n: "02", title: "Configure the message", body: "Pick the offer, the hook, and the authorized next step for the audience you're reaching back out to." },
    { n: "03", title: "Run at your pace", body: "Xovra works the campaign at configured pacing with retries, suppression rules, and appropriate calling windows." },
    { n: "04", title: "Act on interest signals", body: "Qualified prospects transfer live, book an appointment, or progress through an approved autonomous workflow." },
    { n: "05", title: "Review and iterate", body: "Review structured outcomes, refine the message, and identify which segments respond best to which offers." },
  ],
  pullquoteEyebrow: "The opportunity is already there",
  pullquote: "Most sales organizations have more leads than they can work. Give the ones already in your database another conversation, with a consistent message and a defined next step.",
  pullquoteCtaLabel: "Put your existing leads back to work",
  pullquoteCtaHref: "/contact",
  faqEyebrow: "Warm lead engagement FAQ",
  faqHeading: "How reactivation works with",
  faqHeadingAccent: "your database.",
  faqs: [
    {
      q: "Is this only for new leads?",
      a: "No. Warm lead engagement is designed for eligible existing contacts, prior inquiries, and customer relationships. Your organization confirms appropriate outreach permissions for each segment.",
    },
    {
      q: "How do I know a contact is eligible to reach out to again?",
      a: "Your organization defines eligibility. Xovra respects suppression lists, opt-outs, calling windows, and configured attempt limits. The responsibility for the underlying permission and jurisdiction compliance stays with the operator.",
    },
    {
      q: "Can I split a campaign by segment?",
      a: "Yes. Campaigns can target specific segments with different messaging, qualification rules, and offers. Each contact's outcomes are tracked per campaign so you can compare approaches.",
    },
    {
      q: "What happens when a prospect engages?",
      a: "You pick the authorized next step: live transfer to a rep, appointment booking, autonomous progression through an approved offer, or a captured callback request routed to your team.",
    },
  ],
  relatedEyebrow: "Related",
  relatedHeading: "Other ways teams use Xovra",
  related: [
    { title: "Autonomous AI Sales", sub: "Let AI engage, qualify, and close approved offers end to end.", href: "/solutions/autonomous-ai-sales" },
    { title: "AI-Assisted Sales Teams", sub: "AI qualifies and transfers live to your reps with context.", href: "/solutions/ai-assisted-sales" },
    { title: "How It Works", sub: "The five-step Xovra workflow from objective to outcome.", href: "/how-it-works" },
  ],
  finalCtaH2Prefix: "Put your existing leads back to work.",
  finalCtaH2Accent: "Book a workflow walkthrough.",
  finalCtaSub: "We'll review your database shape, outreach eligibility, and the right campaign structure for reactivation.",
};

export const metadata = buildSolutionMetadata(
  content,
  "Warm Lead Follow-Up & Reactivation Automation | Xovra",
  "Reconnect with inquiries, dormant leads, and customers at scale. AI follows up, qualifies interest, and books the right next step.",
);

export default function Page() {
  return <SolutionPageLayout c={content} />;
}
