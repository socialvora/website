import { Fragment } from "react";
import { hero } from "@/content/site";
import { getSite } from "@/lib/content";
import WhatsAppIcon from "./WhatsAppIcon";

export default async function Hero() {
  const site = await getSite();
  return (
    <div className="hero pt-[84px] pb-[70px] text-center">
      <div className="wrap">
        <span className="mb-[18px] inline-block rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-semibold text-pri">
          {hero.tag}
        </span>
        <h1 className="mx-auto mb-[18px] max-w-[900px] text-[clamp(32px,5vw,56px)] leading-[1.12] font-bold tracking-[-0.02em]">
          {hero.title.map((p, i) =>
            p.highlight ? <span key={i} className="hl">{p.text}</span> : <Fragment key={i}>{p.text}</Fragment>
          )}
        </h1>
        <p className="mx-auto mb-2.5 max-w-[720px] text-lg text-mut">
          <strong className="text-xl text-ink">{site.hero.subtitle}</strong>
        </p>
        <p className="mx-auto mb-2.5 max-w-[720px] text-lg text-mut">{site.hero.body}</p>
        <p className="mx-auto mb-7 max-w-[720px] text-lg text-mut">
          <strong className="text-pri">{site.hero.motto}</strong>
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <a className="btn" href="#contact">Get a Free Strategy Audit</a>
          <a className="btn btn--ghost" href="#services">Explore Services</a>
          <a className="btn btn--wa" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />Chat on WhatsApp
          </a>
        </div>
        <div className="mt-[26px] text-sm text-mut">{site.hero.trust}</div>
      </div>
    </div>
  );
}
