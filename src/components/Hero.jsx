import { motion } from "framer-motion";
import { ShieldCheck, Star } from "lucide-react";
import { currentVariant, whatsappLink } from "../config/theme";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function Hero() {
  const heroData = currentVariant.hero;
  const stats = currentVariant.stats;

  const heroLayout = currentVariant.heroLayout ?? {
    showStats: true,
    showStars: true,
    textWidth: "max-w-2xl",
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.12),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.06),_transparent_30%)]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-14 pb-20 sm:px-6 md:pt-20 md:pb-28 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className={heroLayout.textWidth ?? "max-w-2xl"}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-4 py-2 text-sm font-medium text-cyan-700 shadow-sm">
              <ShieldCheck size={16} />
              {heroData.badge}
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl md:leading-[1.05]">
              {heroData.title}
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              {heroData.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Agendar avaliação
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
              >
                Ver tratamentos
              </a>
            </div>

            {heroLayout.showStats && (
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm"
                  >
                    <div className="text-lg font-bold text-slate-900">
                      {item.value}
                    </div>
                    <div className="mt-1 text-sm text-slate-500">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -left-6 top-10 hidden h-24 w-24 rounded-full bg-cyan-200 blur-3xl md:block" />
            <div className="absolute -right-8 bottom-6 hidden h-28 w-28 rounded-full bg-slate-200 blur-3xl md:block" />

            <div className="relative overflow-hidden rounded-[32px] border border-black/5 bg-white p-3 shadow-xl shadow-slate-900/5">
              <img
                src={heroData.image}
                alt="Hero do site"
                className="h-[340px] w-full rounded-[26px] object-cover sm:h-[420px] md:h-[500px]"
              />

              <div className="absolute inset-x-4 bottom-4 sm:inset-x-7 sm:bottom-7">
                <div className="rounded-[28px] border border-white/40 bg-white/88 p-5 backdrop-blur-xl shadow-lg">
                  {heroLayout.showStars && (
                    <div className="mb-3 flex items-center gap-1 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  )}

                  <p className="text-base font-semibold text-slate-900">
                    {heroData.imageTitle}
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {heroData.imageText}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}