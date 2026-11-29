import type { Metadata, Viewport } from "next";
// Order matters: Tailwind first, then our SCSS.
import "@/styles/tailwind.css";
import "@/styles/main.scss";

const description =
  "SocialVora is an AI-powered digital marketing agency in Pune offering SEO, social media marketing, Meta & Google Ads, content, influencer marketing and GEO/AEO to grow your traffic, leads and revenue.";

export const metadata: Metadata = {
  metadataBase: new URL("https://socialvora.in"),
  title: "Digital Marketing Agency in Pune | SEO, Social Media & AI Marketing – SocialVora",
  description,
  keywords: "digital marketing agency in Pune, digital marketing services Pune, SEO agency Pune, social media marketing Pune, Google Ads, Meta Ads, influencer marketing, GEO, AEO, AI SEO, SocialVora",
  authors: [{ name: "SocialVora" }],
  alternates: { canonical: "https://socialvora.in/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website",
    url: "https://socialvora.in/",
    siteName: "SocialVora",
    locale: "en_IN",
    title: "SocialVora – Digital Marketing Agency in Pune",
    description,
    images: [{ url: "/logo.jpg", width: 1600, height: 600, alt: "SocialVora logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SocialVora – Digital Marketing Agency in Pune",
    description,
    images: ["/logo.jpg"],
  },
  other: { "geo.placename": "Pune", "geo.region": "IN-MH" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#7a1fe0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
