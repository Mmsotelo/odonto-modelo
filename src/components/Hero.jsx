import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { currentVariant, whatsappLink } from "../config/theme";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const heroBg =
  "https://images.unsplash.com/photo-1600856506316-db98a9808c8f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export default function Hero() {
  const heroData = currentVariant.hero;
  const stats = currentVariant.stats;

  const heroLayout = currentVariant.heroLayout ?? {
    showStats: true,
    textWidth: "max-w-3xl",
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#081120]"
      style={{
        backgroundImage: `url("${heroBg}")`,
        backgroundSize: "cover",
        backgroundPosition: "50% 15%",
      }}
    >
      <div className="absolute inset-0 bg-[#081120]/62" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(8,17,32,0.2),rgba(8,17,32,0.8))]" />{" "}
      <div className="absolute left-1/2 top-0 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pt-16 pb-20 sm:px-6 md:pt-24 md:pb-28 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className={heroLayout.textWidth ?? "max-w-3xl"}
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/5 px-4 py-2 text-sm font-medium text-amber-300 backdrop-blur">
              <ShieldCheck size={16} />
              {heroData.badge}
            </div>

            <h1
              className="mt-10 text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl md:leading-[1.02]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {heroData.title}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.6] text-white/60">
              {heroData.description}
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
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
                Agendar atendimento
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white/80 transition-all duration-150 hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                Ver áreas de atuação
              </a>
            </div>

            {heroLayout.showStats && (
              <div className="mt-14 grid gap-4 sm:grid-cols-3">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-white/10 bg-black/50 p-5 text-center shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/20 hover:bg-white/[0.05] shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
                  >
                    <div className="text-lg font-bold text-white">
                      {item.value}
                    </div>
                    <div className="mt-1 text-sm text-white/60">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
