// The ONLY place pages read content from.
// Source of truth = your Google Sheet. If the Sheet is not set up (or is unreachable),
// everything falls back to the local files in src/content, so the site always renders.
import { cacheLife } from "next/cache";
import type { Faq, Service, Stat, TextCard, Visibility } from "@/types/content";
import { banner as localBanner, hero as localHero, sections as localSections, site as localSite } from "@/content/site";
import { services as localServices, stats as localStats, whyUs as localWhyUs, visibilityCards as localVisibility } from "@/content/services";
import { faqs as localFaqs } from "@/content/faq";
import { fetchTab, type Row } from "./sheet";
import { whatsappLink } from "./whatsapp";

// ---------- helpers ----------
const bool = (v: string | undefined, fallback = true) => {
  if (v === undefined || v.trim() === "") return fallback;
  return !/^(false|no|0)$/i.test(v.trim());
};
const num = (v: string | undefined, fallback = 999) => {
  const n = Number(v);
  return v && Number.isFinite(n) ? n : fallback;
};
function shown<T extends Visibility>(items: T[]): T[] {
  return items.filter((i) => i.visible).sort((a, b) => a.order - b.order);
}
const common = (r: Row, index: number) => ({
  visible: bool(r.visible),
  order: num(r.order, 1000 + index),
});

// ---------- section on/off switches ----------
export type SectionName = keyof typeof localSections;

export async function getSections(): Promise<Record<SectionName, boolean>> {
  "use cache";
  cacheLife({ stale: 120, revalidate: 120, expire: 86400 });

  const result = { ...localSections };
  const rows = await fetchTab("Sections", ["key", "visible"]);
  if (rows) {
    for (const r of rows) {
      if (r.key in result) result[r.key as SectionName] = bool(r.visible);
    }
  }
  return result;
}

// ---------- site settings (contact details, hero text) ----------
export type SiteInfo = {
  name: string;
  url: string;
  email: string;
  phoneDisplay: string;
  phoneLink: string;
  location: string;
  year: number;
  whatsappUrl: string;
  hero: { subtitle: string; body: string; motto: string; trust: string };
};

export async function getSite(): Promise<SiteInfo> {
  "use cache";
  cacheLife({ stale: 120, revalidate: 120, expire: 86400 });

  const s: Record<string, string> = {};
  const rows = await fetchTab("Settings", ["key", "value"]);
  if (rows) for (const r of rows) if (r.value) s[r.key] = r.value;

  return {
    name: localSite.name,
    url: localSite.url,
    email: s.email ?? localSite.email,
    phoneDisplay: s.phone_display ?? localSite.phoneDisplay,
    phoneLink: s.phone_link ?? localSite.phoneLink,
    location: s.location ?? localSite.location,
    year: new Date().getFullYear(),
    whatsappUrl: whatsappLink(
      s.whatsapp_number ?? localSite.whatsappNumber,
      s.whatsapp_message ?? localSite.whatsappMessage,
    ),
    hero: {
      subtitle: s.hero_subtitle ?? localHero.subtitle,
      body: s.hero_body ?? localHero.body,
      motto: s.hero_motto ?? localHero.motto,
      trust: s.hero_trust ?? localHero.trust,
    },
  };
}

// ---------- banner ----------
export type BannerInfo = { text: string; linkText: string; linkHref: string };

export async function getBanner(): Promise<BannerInfo | null> {
  "use cache";
  cacheLife({ stale: 120, revalidate: 120, expire: 86400 });

  const rows = await fetchTab("Banner", ["visible", "text"]);
  let b: { visible: boolean; text: string; linkText: string; linkHref: string; start: string; end: string };

  if (rows) {
    const r = rows[0];
    if (!r) return null;
    b = { visible: bool(r.visible, false), text: r.text, linkText: r.link_text ?? "", linkHref: r.link_href ?? "", start: r.start_date ?? "", end: r.end_date ?? "" };
  } else {
    b = { visible: localSections.banner, text: localBanner.text, linkText: localBanner.linkText, linkHref: localBanner.linkHref, start: "", end: "" };
  }

  if (!b.visible || !b.text) return null;

  // Optional schedule, written as yyyy-mm-dd (India time). Anything else is ignored.
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);
  if (isDate(b.start) && today < b.start) return null;
  if (isDate(b.end) && today > b.end) return null;

  return { text: b.text, linkText: b.linkText, linkHref: b.linkHref };
}

// ---------- lists ----------
export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife({ stale: 120, revalidate: 120, expire: 86400 });

  const rows = await fetchTab("Services", ["title", "description", "points"]);
  if (!rows) return shown(localServices);
  return shown(
    rows.filter((r) => r.title).map((r, i): Service => ({
      id: r.id || `service-${i}`,
      ...common(r, i),
      icon: r.icon || "✦",
      title: r.title,
      description: r.description,
      points: (r.points ?? "").split("|").map((p) => p.trim()).filter(Boolean),
      isNew: bool(r.new_badge, false),
    })),
  );
}

export async function getFaqs(): Promise<Faq[]> {
  "use cache";
  cacheLife({ stale: 120, revalidate: 120, expire: 86400 });

  const rows = await fetchTab("FAQ", ["question", "answer"]);
  if (!rows) return shown(localFaqs);
  return shown(
    rows.filter((r) => r.question).map((r, i): Faq => ({
      id: r.id || `faq-${i}`,
      ...common(r, i),
      question: r.question,
      answer: r.answer,
    })),
  );
}

export async function getStats(): Promise<Stat[]> {
  "use cache";
  cacheLife({ stale: 120, revalidate: 120, expire: 86400 });

  const rows = await fetchTab("Stats", ["value", "label"]);
  if (!rows) return shown(localStats);
  return shown(
    rows.filter((r) => r.value).map((r, i): Stat => ({
      id: r.id || `stat-${i}`,
      ...common(r, i),
      value: r.value,
      label: r.label,
    })),
  );
}

export async function getWhyUs(): Promise<TextCard[]> {
  "use cache";
  cacheLife({ stale: 120, revalidate: 120, expire: 86400 });

  const rows = await fetchTab("WhyUs", ["title", "description"]);
  if (!rows) return shown(localWhyUs);
  return shown(
    rows.filter((r) => r.title).map((r, i): TextCard => ({
      id: r.id || `why-${i}`,
      ...common(r, i),
      title: r.title,
      description: r.description,
    })),
  );
}

// Not Sheet-driven yet (stays in code)
export async function getVisibilityCards(): Promise<TextCard[]> {
  return shown(localVisibility);
}
