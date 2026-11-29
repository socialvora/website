import { faqIntro } from "@/content/faq";
import { getFaqs } from "@/lib/content";
import SectionTitle from "./ui/SectionTitle";

export default async function Faq() {
  const faqs = await getFaqs();
  if (faqs.length === 0) return null;
  return (
    <section className="py-[78px]" id="faq">
      <div className="wrap">
        <SectionTitle subtitle={faqIntro}>Frequently Asked <span className="hl">Questions</span></SectionTitle>
        {faqs.map((f) => (
          <details key={f.id} className="mx-auto mb-3 max-w-[820px] rounded-[14px] border border-line bg-card px-5 py-4">
            <summary className="cursor-pointer font-semibold">{f.question}</summary>
            <p className="mt-2.5 text-[15px] text-mut">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
