import { getSite } from "@/lib/content";
import ContactForm from "./ContactForm";
import SectionTitle from "./ui/SectionTitle";
import WhatsAppIcon from "./WhatsAppIcon";

export default async function Contact() {
  const site = await getSite();
  return (
    <section className="bg-bg2 py-[78px]" id="contact">
      <div className="wrap grid gap-11 md:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionTitle align="left">Ready to Grow Across <span className="hl">Search &amp; AI?</span></SectionTitle>
          <p className="my-4 text-mut">Tell us about your business and we’ll craft a custom strategy covering search, social and AI-generated answers.</p>
          <p className="my-4 text-mut">✉ <strong>{site.email}</strong></p>
          <a className="btn btn--wa" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />Chat on WhatsApp
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
