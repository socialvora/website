import { getWhyUs } from "@/lib/content";
import SectionTitle from "./ui/SectionTitle";

export default async function WhyUs() {
  const items = await getWhyUs();
  if (items.length === 0) return null;
  return (
    <section className="py-[78px]" id="why">
      <div className="wrap">
        <SectionTitle subtitle="Plenty of agencies promise growth. Here is what sets us apart.">
          Why Brands Choose <span className="hl">SocialVora</span>
        </SectionTitle>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[18px]">
          {items.map((w) => (
            <div key={w.id} className="rounded-[14px] border border-l-4 border-line border-l-pri bg-card p-[22px]">
              <h3 className="mb-1.5 text-[17px] font-bold">{w.title}</h3>
              <p className="m-0 text-[15px] text-mut">{w.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
