import { motion } from "framer-motion";
import {
  MessageCircle,
  Clock3,
  ShieldCheck,
  Scale,
  Check,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { currentVariant, whatsappLink } from "../config/theme";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const icons = [Scale, MessageCircle, Clock3, ShieldCheck];

export default function Structure() {
  const structureData = currentVariant.structure;

  return (
    <section id="estrutura" className="bg-[#0b1220] py-20 text-white md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="max-w-xl"
          >
            <SectionHeading
              badge="Diferenciais"
              title={structureData.title}
              text={structureData.text}
              dark
            />

            <div className="mt-8 space-y-4">
              {structureData.highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20">
                    <Check size={18} />
                  </div>
                  <p className="text-base text-white/85">{item}</p>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-amber-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-amber-700"
            >
              Falar com o escritório
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-5 sm:grid-cols-2"
          >
            {structureData.cards.map((card, index) => {
              const Icon = icons[index] ?? ShieldCheck;

              return (
                <div
                  key={card.title}
                  className="h-full rounded-[24px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-4 min-h-[52px] text-xl font-semibold text-white">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {card.text}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}