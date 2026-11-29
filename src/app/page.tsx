// import Banner from "@/components/Banner";
// import Header from "@/components/Header";
// import Hero from "@/components/Hero";
// import PlatformStrip from "@/components/PlatformStrip";
// import VisibilitySection from "@/components/VisibilitySection";
// import Services from "@/components/Services";
// import AiPlatform from "@/components/AiPlatform";
// import Stats from "@/components/Stats";
// import WhyUs from "@/components/WhyUs";
// import Contact from "@/components/Contact";
// import Faq from "@/components/Faq";
// import Footer from "@/components/Footer";
// import WhatsAppFloat from "@/components/WhatsAppFloat";
// import { getSections } from "@/lib/content";
// import { Suspense } from "react";

// export default async function Home() {
//   const on = await getSections();

//   return (
//     <>
//        <Suspense fallback={null}>
//         <Banner />
//       </Suspense>
//       <Header />
//       <main id="top">
//         <Hero />
//         {on.platforms && <PlatformStrip />}
//         {on.visibility && <VisibilitySection />}
//         {on.services && <Services />}
//         {on.aiPlatform && <AiPlatform />}
//         {on.stats && <Stats />}
//         {on.whyUs && <WhyUs />}
//         {on.contact && <Contact />}
//         {on.faq && <Faq />}
//       </main>
//       <Footer />
//       <WhatsAppFloat />
//     </>
//   );
// }


import { Suspense } from "react";
import Banner from "@/components/Banner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PlatformStrip from "@/components/PlatformStrip";
import VisibilitySection from "@/components/VisibilitySection";
import Services from "@/components/Services";
import AiPlatform from "@/components/AiPlatform";
import Stats from "@/components/Stats";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { getSections } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Suspense fallback={null}>
        <Banner />
      </Suspense>

      <Suspense fallback={<p className="wrap py-8" role="status">Loading SocialVora…</p>}>
        <HomeContent />
      </Suspense>
    </>
  );
}

async function HomeContent() {
  const on = await getSections();

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        {on.platforms && <PlatformStrip />}
        {on.visibility && <VisibilitySection />}
        {on.services && <Services />}
        {on.aiPlatform && <AiPlatform />}
        {on.stats && <Stats />}
        {on.whyUs && <WhyUs />}
        {on.contact && <Contact />}
        {on.faq && <Faq />}
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}