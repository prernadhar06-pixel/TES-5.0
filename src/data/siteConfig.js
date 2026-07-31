// ============================================================
// TES 5.0 — Site Configuration
// Edit this file to update all site-wide settings in one place
// ============================================================

export const siteConfig = {
  // ── Event Identity ─────────────────────────────────────────
  eventName: "TES 5.0",
  fullName: "The Entrepreneurship Show",
  tagline: "IDEA → IMPACT",
  edition: "5.0",
  organizer: "E-Cell ABESEC",
  theme: "Where Ideas Take the Stage",
  subTheme: "The biggest entrepreneurship confluence of the season",

  // ── Event Details (TBA) ────────────────────────────────────
  eventDate: null,          // e.g. "2024-11-15T09:00:00"  ← fill when confirmed
  eventVenue: "TBA",        // e.g. "ABES Engineering College, Ghaziabad"
  eventCity: "TBA",
  eventDuration: "TBA",     // e.g. "1-Day Summit"

  // ── Registration ──────────────────────────────────────────
  registrationLink: "#",    // ← replace with Google Form / Unstop / Devfolio URL
  registrationOpen: false,  // set true when registration opens

  // ── Social Media ──────────────────────────────────────────
  socials: {
    instagram: "#",   // e.g. "https://www.instagram.com/ecell_abesec"
    linkedin:  "#",   // e.g. "https://www.linkedin.com/company/ecell-abesec"
    twitter:   "#",   // e.g. "https://twitter.com/ecell_abesec"
    email:     "#",   // e.g. "mailto:ecell@abes.ac.in"
  },

  // ── Stats / Social Proof ──────────────────────────────────
  // Use null for unknown values — they render as "[TBA]"
  stats: [
    { value: 250,   suffix: "", label: "Attendees Expected" },
    { value: 5,    suffix: "", label: "Industry Speakers" },
    { value: 4,     suffix: "",  label: "Successful Editions" },
    { value: null,  suffix: "+", label: "Colleges Represented" },
  ],

  // ── Navigation ────────────────────────────────────────────
  navLinks: [
    { label: "About",    href: "#about"      },
    { label: "Events",   href: "#events"     },
    { label: "Speakers", href: "#speakers"   },
    { label: "Schedule", href: "#schedule"   },
    { label: "Sponsors", href: "#sponsors"   },
  ],
};
