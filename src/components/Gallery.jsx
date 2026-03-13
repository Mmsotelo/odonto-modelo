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

export default function Gallery() {
  const gallery = currentVariant.gallery;
  const gallerySection = currentVariant.gallerySection;
  return (
    <section id="galeria" className="bg-emerald-50/50 py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            badge={gallerySection.badge}
            title={gallerySection.title}
            text={gallerySection.text}
            center
          />
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="overflow-hidden rounded-[30px] border border-black/5 bg-white shadow-sm md:col-span-7"
          >
            <img
              src={gallery[0]}
              alt="Galeria principal"
              className="h-[260px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[320px] md:h-[420px]"
            />
          </motion.div>

          <div className="grid gap-5 md:col-span-5">
            {gallery.slice(1).map((src, index) => (
              <motion.div
                key={src}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.05 }}
                className="overflow-hidden rounded-[30px] border border-black/5 bg-white shadow-sm"
              >
                <img
                  src={src}
                  alt={`Galeria ${index + 2}`}
                  className="h-[180px] w-full object-cover transition duration-500 hover:scale-105 md:h-[130px]"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
