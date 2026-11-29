import { getSite } from "@/lib/content";
import WhatsAppIcon from "./WhatsAppIcon";

export default async function WhatsAppFloat() {
  const site = await getSite();
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-[60px] bottom-[calc(80px+env(safe-area-inset-bottom,0px))] z-30 grid size-[58px] place-items-center rounded-full bg-[#25d366] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition hover:scale-[1.08]"
    >
      <WhatsAppIcon className="size-8 fill-white" />
    </a>
  );
}
