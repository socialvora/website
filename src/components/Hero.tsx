import Image from "next/image";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="sv-hero bg-linear-to-b from-bg2 to-bg py-14 lg:py-24"
    >
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .sv-hero .sv-enter {
            animation: sv-hero-enter 600ms cubic-bezier(.22, 1, .36, 1) both;
            animation-delay: var(--sv-delay, 0ms);
          }

          .sv-hero .sv-float {
            animation: sv-hero-float 7s ease-in-out infinite;
            animation-delay: var(--sv-delay, 0s);
          }
        }

        @keyframes sv-hero-enter {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes sv-hero-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>

      <div className="wrap grid items-center gap-10 md:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="sv-enter text-xs font-bold tracking-[0.14em] text-[#7800cb] uppercase dark:text-[#d5a4ff]">
            Digital Marketing Agency in Pune
          </p>

          <h1
            id="hero-heading"
            className="sv-enter mt-4 text-[clamp(2.35rem,4.7vw,4.25rem)] leading-none font-extrabold tracking-[-0.05em] text-ink uppercase [--sv-delay:80ms]"
          >
            Your digital growth{" "}
            <span className="block bg-linear-to-r from-[#6900d7] to-[#9a00df] bg-clip-text text-transparent dark:from-[#d5a4ff] dark:to-[#eeaaff]">
              starts here.
            </span>
          </h1>

          <p className="sv-enter mt-5 text-lg leading-snug font-bold text-ink [--sv-delay:160ms] sm:text-xl">
            Social Media &amp; Digital Marketing Solutions That Make Your Brand
            Stand Out.
          </p>

          <p className="sv-enter mt-4 max-w-xl leading-relaxed text-mut [--sv-delay:240ms]">
            We help businesses build a powerful online presence through creative
            social media management, performance-driven advertising,
            professional website design and strategic digital marketing.
          </p>

          <div className="sv-enter mt-8 flex flex-wrap gap-3 [--sv-delay:320ms]">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#6900d7] to-[#9300d1] px-6 py-2.5 text-sm font-bold text-white uppercase shadow-[0_14px_28px_#7900ca35] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pri"
            >
              Get a Free Consultation
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </a>

            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-pri/40 bg-card px-6 py-2.5 text-sm font-bold text-ink uppercase hover:border-pri focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pri"
            >
              Explore Our Services
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="sv-enter relative isolate mx-auto aspect-square w-full max-w-[34rem] text-[#251052] [--sv-delay:200ms]"
        >
          <div className="absolute inset-[12%] rounded-full bg-violet-400/30 blur-3xl" />
          <div
            className="absolute inset-0 rounded-3xl"
            style={{
              backgroundImage:
                "radial-gradient(circle, #a855f775 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />

          <svg
            viewBox="0 0 400 400"
            className="pointer-events-none absolute inset-0 size-full text-pri opacity-25"
            fill="none"
            stroke="currentColor"
            strokeDasharray="4 6"
          >
            <path d="M70 90 C150 60 220 120 200 200 S260 330 340 310" />
            <path d="M330 80 C280 150 150 170 80 300" />
          </svg>

          {/* Local shop ad */}
          <div className="sv-float absolute top-[19%] left-[14%] h-[50%] w-[62%] overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-xl">
            <Image
              src="/hero-shop-ad.webp"
              alt=""
              width={1240}
              height={1000}
              unoptimized
              className="block size-full object-cover"
            />
          </div>

          {/* Instagram profile */}
          <div className="sv-float absolute top-[4%] right-[2%] z-10 w-[36%] overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-xl [--sv-delay:-2s]">
            <Image
              src="/instagram-profile.webp"
              alt=""
              width={512}
              height={755}
              unoptimized
              className="block h-auto w-full"
            />
            {/* Animated logo in a story ring; still logo for reduced motion */}
            <div className="absolute top-[19.6%] left-1/2 aspect-square w-[31%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br from-[#4a00ff] via-[#9a00df] to-[#ff14b8] p-[2px]">
              <picture>
                <source
                  srcSet="/logo-still.webp"
                  media="(prefers-reduced-motion: reduce)"
                />
                <img
                  src="/logo-animated.webp"
                  alt=""
                  width={160}
                  height={160}
                  className="block size-full rounded-full border-2 border-white bg-white"
                />
              </picture>
            </div>
          </div>

          {/* Client website */}
          <div className="sv-float absolute bottom-[3%] left-0 h-[25%] w-[44%] [--sv-delay:-4s] overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-xl">
            <Image
              src="/hero-institute-enquiries.webp"
              alt=""
              width={880}
              height={500}
              unoptimized
              className="block size-full object-cover"
            />
          </div>

          {/* Meta Ads leads */}
          <div className="sv-float absolute right-[4%] bottom-[3%] h-[25%] w-[40%] [--sv-delay:-1s] overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-xl">
            <Image
              src="/hero-meta-leads.webp"
              alt=""
              width={800}
              height={500}
              unoptimized
              className="block size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}