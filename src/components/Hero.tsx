const barHeights = [38, 52, 46, 64, 58, 78, 92];
const metrics = ["Reach", "Engagement", "Enquiries"];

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

          {/* Campaign overview */}
          <div className="sv-float absolute top-[19%] left-[14%] flex h-[50%] w-[62%] flex-col rounded-2xl border border-violet-100 bg-white p-3 shadow-xl sm:p-5">
            <p className="text-[10px] font-bold sm:text-xs">
              Campaign overview
            </p>
            <div className="mt-1 h-1 w-20 rounded-full bg-violet-100" />

            <div className="mt-2 flex min-h-0 flex-1 items-end gap-1.5 sm:gap-2">
              {barHeights.map((height, index) => (
                <span
                  key={height}
                  style={{ height: `${height}%` }}
                  className={`flex-1 rounded-t-lg ${
                    index === barHeights.length - 1
                      ? "bg-violet-700"
                      : "bg-violet-200"
                  }`}
                />
              ))}
            </div>

            <div className="mt-2 grid grid-cols-3 gap-1 sm:mt-3 sm:gap-2">
              {metrics.map((label) => (
                <div key={label} className="rounded-lg bg-violet-50 p-1.5 sm:p-2">
                  <p className="hidden text-[9px] font-semibold text-[#625775] md:block">
                    {label}
                  </p>
                  <div className="h-1 w-3/4 rounded-full bg-violet-400 md:mt-1" />
                </div>
              ))}
            </div>
          </div>

          {/* Social media post */}
          <div className="sv-float absolute top-[4%] right-[2%] z-10 w-[36%] rounded-2xl border border-violet-100 bg-white p-2 shadow-xl [--sv-delay:-2s] sm:p-3">
            <div className="mb-2 flex items-center gap-2">
              <span className="size-4 rounded-full bg-violet-700 sm:size-6" />
              <span className="h-1.5 w-1/3 rounded-full bg-violet-100" />
            </div>
            <div className="flex aspect-square flex-col justify-end gap-1.5 rounded-xl bg-linear-to-br from-[#261052] to-[#8900d0] p-2 sm:p-3">
              <span className="h-1 w-2/5 rounded-full bg-white/80" />
              <span className="h-1 w-1/4 rounded-full bg-white/50" />
            </div>
            <div className="mt-2 flex gap-2.5 text-violet-700">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
                <path d="M12 21 3.5 13A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 8.5 7Z" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                className="size-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                className="size-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              >
                <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" />
              </svg>
            </div>
          </div>

          {/* Website preview */}
          <div className="sv-float absolute bottom-[4%] left-0 w-[44%] rounded-2xl border border-violet-100 bg-white shadow-xl [--sv-delay:-4s]">
            <div className="flex items-center gap-1.5 border-b border-violet-100 px-3 py-2">
              <span className="size-1.5 rounded-full bg-violet-300" />
              <span className="size-1.5 rounded-full bg-violet-300" />
              <span className="size-1.5 rounded-full bg-violet-300" />
              <span className="ml-1 h-1.5 flex-1 rounded-full bg-violet-100" />
            </div>
            <div className="space-y-2 p-2.5 sm:p-3">
              <div className="h-1.5 w-2/3 rounded-full bg-violet-900/60" />
              <div className="h-1 w-1/2 rounded-full bg-violet-100" />
              <div className="h-2.5 w-1/3 rounded-full bg-violet-700" />
              <div className="grid grid-cols-3 gap-1.5">
                <span className="h-4 rounded-lg bg-violet-50 sm:h-7" />
                <span className="h-4 rounded-lg bg-violet-50 sm:h-7" />
                <span className="h-4 rounded-lg bg-violet-50 sm:h-7" />
              </div>
            </div>
          </div>

          {/* Search ad */}
          <div className="sv-float absolute right-[4%] bottom-[10%] w-[40%] rounded-2xl border border-violet-100 bg-white p-2 shadow-xl [--sv-delay:-1s] sm:p-3">
            <div className="flex items-center gap-1.5 rounded-full bg-violet-50 px-2 py-1.5 text-violet-700">
              <svg
                viewBox="0 0 24 24"
                className="size-3 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 5 5" />
              </svg>
              <span className="h-1 flex-1 rounded-full bg-violet-300" />
            </div>

            <div className="mt-2 flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-700 sm:size-8">
                <svg
                  viewBox="0 0 24 24"
                  className="size-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                >
                  <path d="M3 9v5h5l10 4V5L8 9H3Zm5 5 2 5M8 9v5" />
                </svg>
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-[8px] font-bold tracking-wide text-violet-700 uppercase sm:text-[10px]">
                  Sponsored
                </p>
                <div className="h-1.5 rounded-full bg-violet-900/60" />
                <div className="h-1 w-2/3 rounded-full bg-violet-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}