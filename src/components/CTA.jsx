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
    <section className="bg-[#081120] py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,1)_0%,rgba(10,16,30,1)_100%)] px-8 py-10 text-white shadow-xl shadow-black/20 md:px-12 md:py-14"
        >
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute left-0 bottom-0 h-40 w-40 rounded-full bg-white/5 blur-3xl" />

          <div className="relative max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300/90">
              {ctaData.badge}
            </p>

            <h2 className="mt-4 max-w-4xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              {ctaData.title}
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              {ctaData.text}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  if (window.fbq) window.fbq("track", "Contact");
                  if (window.gtag) window.gtag("event", "whatsapp_click");
                }}
                className="
                  hidden sm:inline-flex items-center justify-center
                  rounded-full
                  px-5 py-3
                  text-[13px] font-medium tracking-wide
                  text-white
                  bg-gradient-to-b from-[#0b1220] to-[#070c18]
                  border border-amber-500/30
                  shadow-[0_2px_0_0_rgba(251,191,36,0.15)]
                  transition-all duration-200 hover:scale-[1.02]
                  hover:border-amber-400/50
                  hover:shadow-[0_3px_10px_rgba(251,191,36,0.15)]
                  active:translate-y-[2px]
                  active:shadow-[0_1px_0_0_rgba(251,191,36,0.2)]
                "
              >
                Falar com o escritório{" "}
                <ChevronRight size={16} className="ml-1" />
              </a>

              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Solicitar atendimento
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
