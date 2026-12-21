import { useLocation, matchPath } from "react-router-dom";
import SEO from "./SEO";

/**
 * Site-wide SEO injector. Mounted once in PublicLayout, it looks up the current
 * pathname in the map below and injects a unique <SEO /> with title,
 * description, canonical, OG, Twitter and JSON-LD for that route.
 *
 * Pages that already render their own <SEO /> component simply override this
 * via react-helmet-async's dedupe on <title> / <meta name|property>.
 */

type Entry = {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object | object[];
  /** Overrides the canonical/og:url path (used by /share/* aliases). */
  canonicalPath?: string;
  noindex?: boolean;
};

// Exact-path map. For dynamic routes we fall back to pattern matching below.
const map: Record<string, Entry> = {
  "/careers/hackathon": { title: "Upcoming Hackathons — Anoneurx", description: "Dates, themes and prizes of Anoneurx hackathon events, and how to apply." },
  "/hackathon/enroll": { title: "Hackathon Registration — Anoneurx", description: "Choose an Anoneurx hackathon event and register yourself or your team." },
  "/careers/submissions": { title: "Submitted Projects — Anoneurx Careers", description: "Projects submitted by Anoneurx participants." },
  "/other-opportunities": { title: "Other Opportunities — Anoneurx", description: "Fellowships, grants, incubation and global exchange opportunities at Anoneurx." },
  "/opportunities/fellowships": { title: "Fellowships — Anoneurx Opportunities", description: "Anoneurx research and engineering fellowships for outstanding scholars." },
  "/opportunities/research-grants": { title: "Research Grants — Anoneurx Opportunities", description: "Grants and compute sponsorship for academic and independent research." },
  "/opportunities/tech-partnerships": { title: "Tech Partnerships — Anoneurx Opportunities", description: "Partner with Anoneurx on technology, co-development and integrations." },
  "/opportunities/startup-incubation": { title: "Startup Incubation — Anoneurx Opportunities", description: "Incubation, cloud credits and mentorship for early-stage startups." },
  "/opportunities/global-exchange": { title: "Global Exchange — Anoneurx Opportunities", description: "Cross-border engineering exchange programs and global internships." },
  "/careers": { title: "Careers at Anoneurx", description: "Join Anoneurx — engineering, research, design and operations roles across our global teams." },
  "/careers/join": { title: "Join Anoneurx", description: "Apply to open Anoneurx roles and become part of our global engineering team." },
  "/careers/join-dev-team": { title: "Join the Anoneurx Dev Team", description: "Apply to join the core Anoneurx development team." },
  "/careers/other-opportunities": { title: "Other Opportunities at Anoneurx", description: "Fellowships, grants and partnerships beyond full-time roles." },
  "/internships": { title: "Anoneurx Internships", description: "Paid, remote-friendly internships across engineering, research, design and product." },
  "/hackathon": { title: "Anoneurx Hackathon", description: "Register for the Anoneurx global hackathon and build something remarkable." },
  "/investment-opportunities": { title: "Investment Opportunities — Anoneurx", description: "Explore investment opportunities across the Anoneurx portfolio." },
  "/partnership-inquiry": { title: "Partnership Inquiry — Anoneurx", description: "Submit a partnership inquiry to Anoneurx." },
  "/collaboration": { title: "Collaborate with Anoneurx", description: "Research, product and enterprise collaboration with Anoneurx." },
  "/collaboration/form": { title: "Collaboration Form — Anoneurx", description: "Start a collaboration with Anoneurx." },
  "/auth": { title: "Sign in — Anoneurx", description: "Sign in to Anoneurx." },
  "/login": { title: "Log in — Anoneurx", description: "Log in to Anoneurx." },
  "/signup": { title: "Create your Anoneurx account", description: "Create a free Anoneurx account." },
};

// Pattern-based fallbacks for dynamic routes
const patterns: { pattern: string; build: (params: Record<string, string | undefined>) => Entry }[] = [
];

const NOINDEX_PREFIXES = ["/auth", "/login", "/signup", "/dashboard", "/checkout/thanks", "/blacklink/auth", "/blacklink/dashboard", "/share/"];
const isNoindexPath = (p: string) => NOINDEX_PREFIXES.some((x) => p === x || p.startsWith(x));

const RouteSEO = () => {
  const { pathname } = useLocation();
  const noindex = isNoindexPath(pathname);

  const exact = map[pathname];
  if (exact) {
    return <SEO title={exact.title} description={exact.description} path={pathname} image={exact.image} type={exact.type} jsonLd={exact.jsonLd} noindex={noindex || exact.noindex} />;
  }

  for (const p of patterns) {
    const match = matchPath(p.pattern, pathname);
    if (match) {
      const entry = p.build(match.params as Record<string, string | undefined>);
      return <SEO title={entry.title} description={entry.description} path={entry.canonicalPath ?? pathname} image={entry.image} type={entry.type} jsonLd={entry.jsonLd} noindex={noindex || entry.noindex} />;

    }
  }

  // Fallback — still unique per pathname
  return <SEO title={undefined} description={undefined} path={pathname} noindex={noindex} />;
};

export default RouteSEO;