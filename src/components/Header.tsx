import { nav } from "@/content/site";
import { getSections, getSite } from "@/lib/content";

export default async function Header() {
  const [sections, site] = await Promise.all([getSections(), getSite()]);

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 border-b border-line bg-white">
      <div className="wrap flex h-[72px] items-center justify-between">
        <a href="#top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpg" alt="SocialVora" className="block h-[46px]" />
        </a>
        <ul className="m-0 hidden list-none gap-[26px] p-0 text-[15px] font-medium text-[#1c0a52] md:flex">
          {nav.filter((n) => sections[n.section]).map((n) => (
            <li key={n.href}><a href={n.href} className="hover:text-pri">{n.label}</a></li>
          ))}
        </ul>
        <a
          className="btn max-md:px-[18px] max-md:py-2.5 max-md:text-sm"
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Us
        </a>
      </div>
    </header>
  );
}
