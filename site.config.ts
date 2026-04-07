export const siteConfig = {
  // ─── BUSINESS INFO ───
  name: "Your Business Name",
  tagline: "Your tagline here",
  phone: "(555) 123-4567",
  phoneRaw: "5551234567",
  email: "info@yourbusiness.com",
  address: "123 Main St, City, Province",
  city: "Ottawa-Gatineau",
  url: "https://yourbusiness.com",

  // ─── BRAND ───
  colors: {
    primary: "#1F4DB6",      // Trust color (nav, headers, trust bar)
    primaryDark: "#17398a",
    accent: "#F26522",       // CTA color (buttons, highlights)
    accentHover: "#e0551a",
    dark: "#111111",
    light: "#F5F5F5",
    grey: "#666666",
  },
  fonts: {
    heading: "'Inter', sans-serif",
    body: "'Inter', sans-serif",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
  },
  logo: {
    text: "Your Business",
    highlight: "Name",   // Colored part of logo text
  },

  // ─── NAV ───
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  cta: {
    label: "Get a Free Quote",
    href: "/contact",
  },

  // ─── SERVICES ───
  services: [
    { name: "Service One", slug: "service-one", icon: "🔧", price: "From $199" },
    { name: "Service Two", slug: "service-two", icon: "🏠", price: "From $299" },
    { name: "Service Three", slug: "service-three", icon: "⚡", price: "From $399" },
  ],

  // ─── TRUST INDICATORS ───
  trustBar: [
    { text: "Licensed & Insured", bold: true },
    { text: "5-Star Rated", bold: true },
    { text: "Free Estimates", bold: true },
  ],

  // ─── PROCESS STEPS ───
  process: [
    { number: "1", title: "Book a Consultation", description: "Tell us about your project. We'll schedule a free in-home visit." },
    { number: "2", title: "Get Your Plan", description: "We prepare a detailed scope, timeline, and transparent quote." },
    { number: "3", title: "We Deliver", description: "Our team executes on schedule with clear communication throughout." },
  ],

  // ─── FORMS ───
  forms: {
    provider: "formspree" as "formspree" | "netlify" | "zoho",
    formspreeId: "YOUR_FORMSPREE_ID",
    zohoFormUrl: "",
  },

  // ─── TRACKING ───
  tracking: {
    ga4Id: "",         // G-XXXXXXXXXX
    gtmId: "",         // GTM-XXXXXXX
    metaPixelId: "",
    googleAdsId: "",
  },

  // ─── SEO DEFAULTS ───
  seo: {
    titleTemplate: "%s | Your Business Name",
    defaultDescription: "Professional services in Ottawa-Gatineau. Licensed, insured, and trusted by homeowners.",
    ogImage: "/images/og-default.jpg",
  },

  // ─── SOCIAL ───
  social: {
    facebook: "",
    instagram: "",
    google: "",
  },

  // ─── FOOTER ───
  footer: {
    description: "Professional services you can trust.",
    serviceAreas: ["Ottawa", "Gatineau", "Kanata", "Orleans"],
    copyright: `© ${new Date().getFullYear()} Your Business Name`,
  },
};

export type SiteConfig = typeof siteConfig;
