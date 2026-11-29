import { getServices } from "@/lib/content";
import SectionTitle from "./ui/SectionTitle";

export default async function Services() {
  const services = await getServices();
  if (services.length === 0) return null;
  return (
    <section className="bg-bg2 py-[78px]" id="services">
      <div className="wrap">
        <SectionTitle subtitle="Everything you need to be seen, chosen and remembered, under one roof.">
          Our <span className="hl">Services</span>
        </SectionTitle>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[22px]">
          {services.map((s) => (
            <div className="card" key={s.id}>
              <div className="card__icon">{s.icon}</div>
              <h3 className="mb-2 text-[19px] font-bold">
                {s.title}
                {s.isNew && <> <span className="text-[11px] text-mag">NEW</span></>}
              </h3>
              <p className="mb-3 text-[15px] text-mut">{s.description}</p>
              <ul className="m-0 list-disc pl-[18px] text-sm text-mut">
                {s.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
