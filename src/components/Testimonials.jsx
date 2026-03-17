import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { currentVariant } from "../config/theme";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function Testimonials() {
  const testimonials = currentVariant.testimonials;
  const testimonialsSection = currentVariant.testimonialsSection;

  return (
    <section id="depoimentos" className="bg-[#081120] py-24 text-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            badge={testimonialsSection.badge}
            title={testimonialsSection.title}
            text={testimonialsSection.text}
            center
            dark
          />
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.05 }}
              className="h-full rounded-[28px] border border-white/10 bg-white/[0.03] p-7 shadow-sm"
            >
              <div className="inline-flex rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-amber-300">
                Atendimento elogiado
              </div>

              <p className="mt-5 leading-relaxed text-white/75">
                “{item.text}”
              </p>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{item.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
