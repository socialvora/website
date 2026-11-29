import { visibilityIntro } from "@/content/site";
import { getVisibilityCards } from "@/lib/content";
import SectionTitle from "./ui/SectionTitle";

export default async function VisibilitySection() {
  const cards = await getVisibilityCards();
  return (
    <section className="py-[78px]">
      <div className="wrap">
        <SectionTitle subtitle={visibilityIntro.subtitle}>
          {visibilityIntro.titleBefore}<span className="hl">{visibilityIntro.titleHighlight}</span>
        </SectionTitle>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[22px]">
          {cards.map((c) => (
            <div className="card" key={c.id}>
              <div className="card__icon">{c.icon}</div>
              <h3 className="mb-2 text-[19px] font-bold">{c.title}</h3>
              <p className="mb-3 text-[15px] text-mut">{c.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
