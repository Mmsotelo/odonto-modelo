import { motion } from "framer-motion";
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

export default function Services() {
  const services = currentVariant.services;
  const servicesSection = currentVariant.servicesSection;

  return (
    <section id="servicos" className="bg-[#081120] py-20 text-white md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            badge={servicesSection.badge}
            title={servicesSection.title}
            text={servicesSection.text}
            width="max-w-5xl"
            dark
          />
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.05 }}
                className="group flex h-full flex-col rounded-[28px] border border-white/10 bg-black/40 p-7 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/30 hover:bg-black/50 hover:shadow-[0_15px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20 transition-all duration-300 group-hover:bg-amber-500/20 group-hover:text-amber-200 group-hover:ring-amber-500/30">
                  <Icon size={24} />
                </div>

                <h3 className="mt-6 min-h-[56px] text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 leading-relaxed text-white/70">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
