// ONE place for site-wide settings. Edit text here; later this moves to the Google Sheet.
export const site = {
  name: "SocialVora",
  url: "https://socialvora.in",
  email: "hello@socialvora.in",
  phoneDisplay: "+91 78753 49616",
  phoneLink: "+917875349616",
  whatsappNumber: "917875349616",
  whatsappMessage: "Hello SocialVora, I want to know about your digital marketing services",
  location: "Pune, Maharashtra, India",
  year: 2026,
};

// Turn whole sections on/off. true = show, false = hide.
export const sections = {
  banner: false,
  platforms: true,
  visibility: true,
  services: true,
  aiPlatform: true,
  stats: true,
  whyUs: true,
  contact: true,
  faq: true,
};

export const banner = {
  text: "Welcome to SocialVora. Ask us for a free strategy audit.",
  linkText: "Contact us",
  linkHref: "#contact",
};

export const hero = {
  tag: "✦ Visibility · Opportunity · Reach · Advancement",
  title: [
    { text: "Digital", highlight: true },
    { text: " Marketing ", highlight: false },
    { text: "Services", highlight: true },
    { text: " in Pune that ", highlight: false },
    { text: "Grow", highlight: true },
    { text: " Traffic ", highlight: false },
    { text: "and", highlight: true },
    { text: " Increase ", highlight: false },
    { text: "Revenue", highlight: true },
  ],
  subtitle: "SocialVora – Your Digital Marketing Growth Partner",
  body: "We support, guide, and advise businesses with creative digital marketing strategies to grow their online presence, increase brand visibility, and generate leads.",
  motto: "Your Vision. Our Strategy. Together, We Grow!",
  trust: "Helping startups and growing brands turn attention into revenue.",
};

export const platforms = {
  label: "We optimize your brand across",
  items: ["Google", "ChatGPT", "Gemini", "Perplexity", "Claude", "Copilot", "Instagram", "YouTube"],
};

export const visibilityIntro = {
  titleBefore: "Grow Your Visibility Across ",
  titleHighlight: "Search, Social & AI",
  subtitle:
    "Discovery has changed. People now get answers from AI before they ever click a link. SocialVora builds one connected presence so your brand is found on every platform where intent exists.",
};

export const nav = [
  { label: "Services", href: "#services", section: "services" },
  { label: "AI Platform", href: "#ai", section: "aiPlatform" },
  { label: "Why Us", href: "#why", section: "whyUs" },
  { label: "FAQ", href: "#faq", section: "faq" },
  { label: "Contact", href: "#contact", section: "contact" },
] as const;
