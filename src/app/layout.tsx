import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://xovra.ai"),
  title: {
    default: "Xovra | AI Sales Platform — From First Contact to Closed Deal",
    template: "%s | Xovra",
  },
  description:
    "Xovra is an AI sales platform that turns conversations into revenue — autonomous AI sales, AI-assisted sales teams, AI receptionist, and sales intelligence in one connected system.",
  keywords: [
    "ai sales platform",
    "autonomous ai sales",
    "ai sales agent",
    "ai receptionist",
    "ai assisted sales",
    "ai outbound sales",
    "ai inbound sales",
    "sales intelligence",
    "mobile sales assistant",
    "ai sales automation",
    "ai sales closing",
    "ai qualification",
  ],
  openGraph: {
    title: "Xovra | AI Sales Platform — From First Contact to Closed Deal",
    description:
      "One intelligent platform. Four powerful solutions. Xovra turns conversations into revenue — autonomously or alongside your sales team.",
    type: "website",
    siteName: "Xovra",
    url: "https://xovra.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xovra | AI Sales Platform",
    description:
      "From first contact to closed deal. Autonomous AI sales, AI-assisted teams, AI receptionist, and sales intelligence.",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Xovra",
  url: "https://xovra.ai",
  logo: "https://xovra.ai/favicon.ico",
  sameAs: ["https://dialer.xovra.ai"],
  description:
    "Xovra is an AI sales platform turning conversations into revenue through autonomous sales, assisted sales, inbound AI, and sales intelligence.",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Xovra",
  url: "https://xovra.ai",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://xovra.ai/?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-black text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
