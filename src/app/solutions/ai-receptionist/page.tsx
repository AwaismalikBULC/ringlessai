import { PhoneIncoming, UserPlus, CalendarCheck, Users, History, Hash } from "lucide-react";
import SolutionPageLayout, { buildSolutionMetadata, type SolutionPageContent } from "@/components/solution/SolutionPageLayout";

const content: SolutionPageContent = {
  slug: "ai-receptionist",
  eyebrow: "Solutions / AI Receptionist & Inbound Sales",
  h1: "AI Receptionist for Inbound Sales &",
  h1Accent: "Inquiries.",
  lede: "Xovra helps your business respond to incoming calls with an AI-powered conversational front line. Answer questions, identify why someone is calling, qualify sales inquiries, and move customers toward the appropriate next step.",
  primaryCtaLabel: "Hear Xovra in Action",
  primaryCtaHref: "/demo",
  secondaryCtaLabel: "Book a Demo",
  secondaryCtaHref: "/contact",
  narrativeHeading: "For businesses that cannot afford to overlook",
  narrativeHeadingAccent: "an inquiry.",
  narrativeBody: [
    "From service businesses and professional offices to sales organizations, incoming calls can represent a new customer, an existing relationship, or an urgent question.",
    "Xovra helps your organization respond consistently and capture the information needed to take action — whether you want the AI to handle it or hand it off.",
    "Your business, your instructions. Define how your agent greets callers, what information it can provide, what it should collect, and when a conversation needs a human.",
  ],
  featuresEyebrow: "Capabilities",
  featuresHeading: "More than an",
  featuresHeadingAccent: "answering service.",
  features: [
    {
      icon: PhoneIncoming,
      title: "Answer incoming inquiries",
      body: "Configure AI answering on supported phone numbers and use business-specific instructions to help respond to callers consistently.",
    },
    {
      icon: UserPlus,
      title: "Capture new sales opportunities",
      body: "Identify what prospective customers need, gather relevant details, and determine whether the inquiry meets your qualification criteria.",
    },
    {
      icon: CalendarCheck,
      title: "Support appointments",
      body: "Collect requested meeting details and agreed times. Where a verified scheduling workflow is configured, support appointment booking end to end.",
    },
    {
      icon: Users,
      title: "Connect to your team",
      body: "Use human answering or supported live handoff workflows for conversations that require your staff's attention — with context, not a blind transfer.",
    },
    {
      icon: History,
      title: "Keep conversations connected",
      body: "Review call history and available AI transcripts so your team has context for follow-up without asking the customer to repeat themselves.",
    },
    {
      icon: Hash,
      title: "Multiple business numbers",
      body: "Use organization-specific phone numbers and configured inbound AI settings to support different lines of business or client environments.",
    },
  ],
  stepsEyebrow: "Example applications",
  stepsHeading: "Turn incoming calls into",
  stepsHeadingAccent: "actionable opportunities.",
  stepsSub: "An intelligent first point of contact for your business.",
  steps: [
    { n: "01", title: "New customer inquiries", body: "A prospect calls about your service. Xovra answers using approved information, captures needs, and routes the appropriate next step." },
    { n: "02", title: "Appointment requests", body: "A caller asks to schedule a conversation. Xovra captures the requested time and contact information and uses the configured scheduling workflow." },
    { n: "03", title: "Sales inquiries", body: "A caller wants to learn about an offer. Xovra qualifies the opportunity and can progress it to an approved sales action or human handoff." },
    { n: "04", title: "Existing customer questions", body: "A customer asks a routine question. Xovra responds within its configured knowledge and refers matters outside its authority to your team." },
    { n: "05", title: "After-hours coverage", body: "Calls arriving outside staffed hours receive a consistent response and structured capture so your team starts the next morning informed." },
  ],
  pullquoteEyebrow: "Your business. Your instructions.",
  pullquote: "Define how your agent greets callers, what information it can provide, what it should collect, and when a conversation needs a human. Your team can adjust the instructions as business needs evolve.",
  pullquoteCtaLabel: "Hear an AI receptionist demo",
  pullquoteCtaHref: "/demo",
  faqEyebrow: "AI receptionist FAQ",
  faqHeading: "How inbound answering works with",
  faqHeadingAccent: "your business.",
  faqs: [
    {
      q: "Can Xovra answer calls on my business number?",
      a: "Xovra supports inbound AI answering on configured numbers. During onboarding we identify the phone-number arrangement that fits your business — new dedicated numbers, routing from an existing number, or both.",
    },
    {
      q: "Can the receptionist book appointments?",
      a: "Xovra can capture appointment details. Confirm the supported scheduling connection during setup if you need direct calendar booking end to end. Where a scheduler isn't connected, the AI captures the request and routes it to your team.",
    },
    {
      q: "Can I control what the AI says?",
      a: "Yes. Configure greetings, business information, instructions, and the outcomes that are appropriate for your business. Administrators review and approve changes before they go live.",
    },
    {
      q: "Can my team answer calls too?",
      a: "Yes. Xovra supports human answering through its browser dialer and configured live handoff capabilities. Your deployment determines the exact routing arrangement between AI and your team.",
    },
  ],
  relatedEyebrow: "Related",
  relatedHeading: "Other ways teams use Xovra",
  related: [
    { title: "AI-Assisted Sales Teams", sub: "Outbound qualification + live transfers to your sales reps.", href: "/solutions/ai-assisted-sales" },
    { title: "Warm Lead Engagement", sub: "Follow up on inquiries and reactivate dormant leads.", href: "/solutions/warm-lead-engagement" },
    { title: "Additional Capabilities", sub: "Prospect research, dialer, SMS, data workflows, team admin.", href: "/platform/capabilities" },
  ],
  finalCtaH2Prefix: "Build your AI receptionist.",
  finalCtaH2Accent: "Capture every call.",
  finalCtaSub: "Hear an incoming call handled by Xovra and see the structured capture flow to your team.",
};

export const metadata = buildSolutionMetadata(
  content,
  "AI Receptionist for Inbound Sales & Inquiries | Xovra",
  "Answer every incoming call, capture sales inquiries, qualify opportunities, and route the right calls to your team with an AI receptionist.",
);

export default function Page() {
  return <SolutionPageLayout c={content} />;
}
