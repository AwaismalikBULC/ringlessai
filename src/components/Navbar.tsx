"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

type NavLink = { label: string; href: string };

type NavGroup = {
  label: string;
  items: { label: string; href: string; desc?: string }[];
};

const groups: NavGroup[] = [
  {
    label: "Solutions",
    items: [
      { label: "Autonomous AI Sales", href: "/solutions/autonomous-ai-sales", desc: "AI engages, qualifies, and closes approved deals." },
      { label: "AI-Assisted Sales Teams", href: "/solutions/ai-assisted-sales", desc: "AI qualifies conversations and transfers to your reps." },
      { label: "AI Receptionist & Inbound", href: "/solutions/ai-receptionist", desc: "AI handles inbound calls across your business numbers." },
      { label: "Warm Lead Engagement", href: "/solutions/warm-lead-engagement", desc: "Follow up and re-engage interested contacts at scale." },
    ],
  },
  {
    label: "Platform",
    items: [
      { label: "Capabilities Overview", href: "/platform/capabilities", desc: "What Xovra does across outbound and inbound." },
      { label: "Sales Intelligence", href: "/platform/sales-intelligence", desc: "Visibility, control, and campaign management." },
      { label: "Mobile Sales Assistant", href: "/platform/mobile-sales-assistant", desc: "Your sales desk, in a mobile app." },
      { label: "AI Optimization", href: "/platform/ai-optimization", desc: "A system that improves with every conversation." },
    ],
  },
];

const singleLinks: NavLink[] = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

function Logo({ dark, gid }: { dark: boolean; gid: string }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Xovra AI home">
      <span className="relative flex h-7 w-7 items-center justify-center">
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <path d="M4 6 L16 26 L28 6 L22 6 L16 16 L10 6 Z" fill={`url(#${gid})`} />
          <defs>
            <linearGradient id={gid} x1="4" y1="6" x2="28" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ec6afb" />
              <stop offset="1" stopColor="#8b2ff8" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className={`text-xl font-semibold tracking-wide transition-colors duration-300 ${dark ? "text-ink" : "text-white"}`}>
        XOVRA AI
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const probe = 40;
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      let dark = false;
      document.querySelectorAll("[data-nav-theme='dark']").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) dark = true;
      });
      setOnDark(dark);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenGroup(null);
      }
    };
    window.addEventListener("keydown", onKey);
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const dark = scrolled && !onDark;
  const barClass = !scrolled
    ? "bg-transparent"
    : onDark
      ? "bg-night/75 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
      : "bg-white/90 shadow-[0_1px_0_rgba(0,0,0,0.07)] backdrop-blur-xl";

  const openWith = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenGroup(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenGroup(null), 140);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${barClass}`}
      >
        <div
          className={`mx-auto flex max-w-[1500px] items-center justify-between px-6 transition-[padding] duration-300 md:px-14 lg:px-20 ${
            scrolled ? "py-3" : "py-6"
          }`}
        >
          <Logo dark={dark} gid="xg" />

          <nav className="hidden items-center gap-10 lg:flex">
            {groups.map((g) => (
              <div
                key={g.label}
                className="relative"
                onMouseEnter={() => openWith(g.label)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={openGroup === g.label}
                  onClick={() => setOpenGroup((v) => (v === g.label ? null : g.label))}
                  className={`inline-flex items-center gap-1 text-[15px] transition-colors duration-300 ${
                    dark ? "text-ink hover:text-brand" : "text-white/90 hover:text-white"
                  }`}
                >
                  {g.label}
                  <ChevronDown size={14} strokeWidth={2} className={`transition-transform ${openGroup === g.label ? "rotate-180" : ""}`} />
                </button>
                {openGroup === g.label && (
                  <div
                    role="menu"
                    className="absolute left-1/2 top-full z-40 mt-3 w-[380px] -translate-x-1/2 rounded-2xl border border-line bg-white p-3 shadow-[0_24px_80px_rgba(15,10,35,0.18)]"
                    onMouseEnter={() => openWith(g.label)}
                    onMouseLeave={scheduleClose}
                  >
                    {g.items.map((it) => (
                      <a
                        key={it.href}
                        href={it.href}
                        className="group block rounded-xl px-3 py-2.5 transition-colors hover:bg-surface"
                      >
                        <div className="text-[14.5px] font-semibold text-ink group-hover:text-brand">{it.label}</div>
                        {it.desc && <div className="mt-0.5 text-[12.5px] leading-snug text-body">{it.desc}</div>}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {singleLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`text-[15px] transition-colors duration-300 ${
                  dark ? "text-ink hover:text-brand" : "text-white/90 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/contact"
              className={`hidden items-center rounded-full border px-6 py-3 text-sm font-medium transition-colors duration-300 sm:inline-flex ${
                dark
                  ? "border-transparent bg-surface-2 text-ink hover:bg-line"
                  : "border-white/10 bg-white/[0.06] text-white backdrop-blur-xl hover:bg-white/[0.1]"
              }`}
            >
              Contact us
            </a>
            <a href="https://dialer.xovra.ai/" className="cta-primary py-2.5 pl-6 pr-2.5 text-sm">
              <span>Login</span>
              <span className="arrow">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
                dark ? "text-ink hover:bg-black/5" : "text-white hover:bg-white/10"
              }`}
            >
              <Menu size={26} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] overflow-y-auto bg-white transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5 md:px-14">
          <Logo dark gid="xg-menu" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5"
          >
            <X size={26} strokeWidth={1.8} />
          </button>
        </div>

        <nav className="flex flex-col items-stretch gap-2 px-6 pb-16 pt-4 md:px-14">
          {groups.map((g, gi) => (
            <div
              key={g.label}
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(18px)",
                transition: "opacity 500ms, transform 500ms",
                transitionDelay: open ? `${120 + gi * 60}ms` : "0ms",
              }}
            >
              <button
                type="button"
                onClick={() => setOpenMobileGroup((v) => (v === g.label ? null : g.label))}
                aria-expanded={openMobileGroup === g.label}
                className="flex w-full items-center justify-between py-3 text-left text-2xl font-semibold tracking-tight text-ink"
              >
                {g.label}
                <ChevronDown size={22} strokeWidth={2} className={`transition-transform ${openMobileGroup === g.label ? "rotate-180" : ""}`} />
              </button>
              {openMobileGroup === g.label && (
                <ul className="mb-2 flex flex-col gap-1 border-l border-line pl-4">
                  {g.items.map((it) => (
                    <li key={it.href}>
                      <a
                        href={it.href}
                        tabIndex={open ? 0 : -1}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-[17px] text-body hover:text-brand"
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {[...singleLinks, { label: "Contact Us", href: "/contact" }].map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="py-3 text-2xl font-semibold tracking-tight text-ink hover:text-brand"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(18px)",
                transition: "opacity 500ms, transform 500ms",
                transitionDelay: open ? `${280 + i * 60}ms` : "0ms",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://dialer.xovra.ai/"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="cta-primary mt-6 self-start py-3 pl-7 pr-3 text-base"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? "none" : "translateY(18px)",
              transition: "opacity 500ms, transform 500ms",
              transitionDelay: open ? "560ms" : "0ms",
            }}
          >
            <span>Login</span>
            <span className="arrow">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </a>
        </nav>
      </div>
    </>
  );
}
