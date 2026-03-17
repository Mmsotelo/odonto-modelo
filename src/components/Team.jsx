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

export default function Team() {
  const teamSection = currentVariant.teamSection;
  const team = currentVariant.team;

  if (!teamSection || !team) return null;

  return (
    <section id="equipe" className="bg-[#081120] py-20 text-white md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            badge={teamSection.badge}
            title={teamSection.title}
            text={teamSection.text}
            width="max-w-4xl"
            dark
          />
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] p-3 shadow-sm"
          >
            <img
              src={team.image}
              alt={team.name}
              className="h-[340px] w-full rounded-[24px] object-cover sm:h-[420px] md:h-[500px]"
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-[30px] border border-white/10 bg-white/[0.03] p-8 shadow-sm"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
              Responsável técnico
            </p>

            <h3 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {team.name}
            </h3>

            <p className="mt-3 text-lg font-medium text-white/80">
              {team.role}
            </p>

            <p className="mt-1 text-sm text-white/50">{team.registration}</p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              {team.description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}