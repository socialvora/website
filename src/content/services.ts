import type { Service, TextCard, Stat } from "@/types/content";

export const services: Service[] = [
  { id: "seo", order: 1, visible: true, icon: "⌕", title: "Search Engine Optimization", description: "Sustainable organic growth built on data, not guesswork.", points: ["Technical SEO & audits", "Keyword & content strategy", "Link building & digital PR", "Local & international SEO"] },
  { id: "content", order: 2, visible: true, icon: "✎", title: "Content Marketing", description: "Content that ranks, educates and converts.", points: ["Blogs & long-form articles", "Pillar pages & clusters", "AI-assisted content briefs", "Content performance audits"] },
  { id: "ads", order: 3, visible: true, icon: "➚", title: "Meta & Google Ads", description: "ROI-driven paid campaigns managed by certified specialists.", points: ["Google Ads: Search, Display & YouTube", "Meta Ads: Facebook & Instagram", "Lead generation campaigns", "Retargeting"] },
  { id: "social", order: 4, visible: true, icon: "♥", title: "Social Media Marketing", description: "Build communities and turn followers into customers.", points: ["Organic strategy & management", "Community building", "Social listening & analytics", "Reels & short-form video", "Voter Awareness Promotion"] },
  { id: "influencer", order: 5, visible: true, icon: "★", title: "Influencer Marketing", description: "Authentic partnerships that deliver measurable results.", points: ["Influencer vetting", "Campaign management", "Micro to mega creators", "ROI & engagement reports"] },
  { id: "geo", order: 6, visible: true, icon: "✦", title: "AI SEO, GEO & AEO", isNew: true, description: "Make your brand citation-worthy across every major AI platform.", points: ["LLM optimization", "Entity & structured data", "AI citation building", "AI visibility tracking"] },
  { id: "video", order: 7, visible: true, icon: "▶", title: "Video & Reels Marketing", description: "Creative promotional videos and engaging reels.", points: ["Social Media Management", "Instagram, Facebook and LinkedIn management", "Content Creation", "Creative posts, banners, graphics and marketing content"] },
  { id: "growth", order: 8, visible: true, icon: "↗", title: "Followers & Engagement Growth", description: "Build your audience and increase engagement organically.", points: ["Brand Building", "Build brand awareness, trust and online visibility", "Lead Generation", "Reach potential customers and generate business enquiries"] },
  { id: "promotion", order: 9, visible: true, icon: "🏪", title: "Business Promotion", description: "Digital promotion for shops, local businesses and entrepreneurs.", points: ["Startup Marketing", "Branding and digital growth strategies for new businesses"] },
  { id: "website", order: 10, visible: true, icon: "⌕", title: "SEO & Website Promotion", description: "Improve online visibility and website traffic.", points: ["WhatsApp Marketing", "Customer engagement and promotional campaigns"] },
];

export const visibilityCards: TextCard[] = [
  { id: "seo", order: 1, visible: true, icon: "⌕", title: "Traditional SEO", description: "Rank higher on Google and Bing with technical SEO, smart keywords and authoritative content." },
  { id: "geo", order: 2, visible: true, icon: "✦", title: "Generative Engine Optimization", description: "Get your brand cited in AI-generated summaries on ChatGPT, Gemini and Perplexity." },
  { id: "aeo", order: 3, visible: true, icon: "❝", title: "Answer Engine Optimization", description: "Structure content to win featured snippets, voice results and direct AI answers." },
];

export const stats: Stat[] = [
  { id: "brands", order: 1, visible: true, value: "200+", label: "Brands Served" },
  { id: "industries", order: 2, visible: true, value: "10+", label: "Industries" },
  { id: "years", order: 3, visible: true, value: "5+", label: "Years of Excellence" },
  { id: "rating", order: 4, visible: true, value: "4.9★", label: "Client Rating" },
];

export const whyUs: TextCard[] = [
  { id: "ai-team", order: 1, visible: true, title: "A dedicated AI & automation team", description: "Researchers and prompt engineers work inside every marketing pod from day one." },
  { id: "reporting", order: 2, visible: true, title: "Transparent real-time reporting", description: "See what’s working and why, from organic rankings to AI citation monitoring." },
  { id: "geo-aeo", order: 3, visible: true, title: "GEO & AEO expertise", description: "If AI assistants are talking about your industry, we make sure they mention you." },
  { id: "industries", order: 4, visible: true, title: "Proven across industries", description: "From D2C startups to B2B enterprises, colleges, institutes and hospitals, our work is measured in results." },
  { id: "human", order: 5, visible: true, title: "Human strategy, machine speed", description: "Strategists set direction and brand voice while AI handles data and scale." },
  { id: "funnel", order: 6, visible: true, title: "One partner, full funnel", description: "SEO, social, paid and AI visibility all planned together for compounding growth." },
];

export const aiSection = {
  titleBefore: "How We Use ",
  titleHighlight: "AI",
  titleAfter: " in Marketing",
  intro: "AI isn’t a buzzword here. It’s built into how we research, plan, create and report, so every decision is faster and sharper while strategy stays human-led.",
  steps: [
    { n: "01", bold: "AI-augmented strategy.", text: "Every campaign starts with AI-powered research and audience analysis." },
    { n: "02", bold: "Live performance dashboard.", text: "Real-time data, anomaly alerts and automated insights in one place." },
    { n: "03", bold: "GEO & AEO tracking.", text: "We monitor your presence in AI answers, not just search result pages." },
  ],
  dashboardTitle: "SocialVora · AI Visibility Dashboard (sample)",
  kpis: [
    { value: "59%", label: "AI visibility" },
    { value: "2,500", label: "Citations" },
    { value: "354", label: "Mentions" },
  ],
  bars: [
    { label: "ChatGPT", pct: 62 },
    { label: "Perplexity", pct: 78 },
    { label: "Gemini", pct: 55 },
    { label: "Claude", pct: 58 },
    { label: "AI Mode", pct: 36 },
  ],
};
