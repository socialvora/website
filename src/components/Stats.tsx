import { getStats } from "@/lib/content";

export default async function Stats() {
  const stats = await getStats();
  if (stats.length === 0) return null;
  return (
    <div className="bg-grad py-[54px] text-white">
      <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-[22px] text-center">
        {stats.map((s) => (
          <div key={s.id}>
            <b className="block text-[42px] leading-[1.1] font-bold">{s.value}</b>
            <span className="text-sm opacity-90">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
