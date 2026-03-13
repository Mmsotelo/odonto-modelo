import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { currentVariant, whatsappLink } from "../config/theme";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function CTA() {
  const ctaData = currentVariant.cta;

  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-emerald-600 to-emerald-500 px-8 py-10 text-white shadow-xl shadow-emerald-900/10 md:px-12 md:py-14"
        >
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

          <div className="relative max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/75">
              {ctaData.badge}
            </p>

            <h2 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight leading-tight md:text-5xl">
              {ctaData.title}
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              {ctaData.text}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Chamar agora
                <ChevronRight size={18} className="ml-1" />
              </a>

              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Ver informações
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}