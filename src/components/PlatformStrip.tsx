import { platforms } from "@/content/site";

export default function PlatformStrip() {
  return (
    <div className="border-b border-line py-[34px] text-center">
      <div className="wrap">
        <small className="mb-3.5 block text-xs font-semibold tracking-[0.08em] text-mut uppercase">
          {platforms.label}
        </small>
        <div className="flex flex-wrap justify-center gap-3">
          {platforms.items.map((p) => (
            <b key={p} className="rounded-full border border-line bg-card px-5 py-[9px] text-[15px] font-semibold">{p}</b>
          ))}
        </div>
      </div>
    </div>
  );
}
