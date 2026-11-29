import { aiSection as a } from "@/content/services";
import SectionTitle from "./ui/SectionTitle";

export default function AiPlatform() {
  return (
    <section className="py-[78px]" id="ai">
      <div className="wrap grid items-center gap-11 md:grid-cols-2">
        <div>
          <SectionTitle align="left">
            {a.titleBefore}<span className="hl">{a.titleHighlight}</span>{a.titleAfter}
          </SectionTitle>
          <p className="my-4 text-mut">{a.intro}</p>
          <div className="mt-5 grid gap-3.5">
            {a.steps.map((s) => (
              <div key={s.n} className="flex gap-3.5">
                <b className="bg-grad grid size-9 flex-none place-items-center rounded-full text-sm text-white">{s.n}</b>
                <p className="m-0 text-[15px] text-mut"><strong className="text-ink">{s.bold}</strong> {s.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="dash">
          <h4>{a.dashboardTitle}</h4>
          <div className="kpis">
            {a.kpis.map((k) => (
              <div key={k.label}><b>{k.value}</b><small>{k.label}</small></div>
            ))}
          </div>
          {a.bars.map((b) => (
            <div className="bar" key={b.label}>
              {b.label} · {b.pct}%
              <i><u style={{ width: `${b.pct}%` }} /></i>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
