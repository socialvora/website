import { nav } from "@/content/site";
import { getSections, getSite } from "@/lib/content";

export default async function Footer() {
  const [sections, site] = await Promise.all([getSections(), getSite()]);
  return (
    <footer className="bg-dark pt-11 pb-[26px] text-sm text-[#cfc4f2]">
      <div className="wrap">
        <div className="flex flex-wrap items-start justify-between gap-[30px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpg" alt="SocialVora digital marketing agency logo" className="h-11 rounded-[10px] bg-white px-2.5 py-1" />
          <nav className="flex flex-wrap gap-5">
            {nav.filter((n) => sections[n.section]).map((n) => (
              <a key={n.href} href={n.href} className="hover:text-white">{n.label}</a>
            ))}
          </nav>
        </div>
        <small className="mt-[26px] block text-center opacity-70">
          {site.name} · Digital Marketing Agency in {site.location} ·{" "}
          <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a> ·{" "}
          <a href={`tel:${site.phoneLink}`} className="hover:text-white">{site.phoneDisplay}</a>
        </small>
        <small className="mt-2.5 block text-center opacity-70">© {site.year} {site.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
