import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { currentVariant } from "../config/theme";
import PropTypes from "prop-types";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function FAQItem({ item, isOpen, onClick }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.03] shadow-sm">
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-base font-semibold text-white md:text-lg">
          {item.question}
        </span>

        <ChevronDown
          size={20}
          className={`shrink-0 text-white/60 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="px-6 pb-6">
          <p className="leading-relaxed text-white/70">{item.answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const faqSection = currentVariant.faqSection;
  const faq = currentVariant.faq;
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqSection || !faq?.length) return null;

  return (
    <section id="faq" className="bg-[#081120] py-20 text-white md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            badge={faqSection.badge}
            title={faqSection.title}
            text={faqSection.text}
            width="max-w-4xl"
            dark
          />
        </motion.div>

        <div className="mt-12 grid gap-4">
          {faq.map((item, index) => (
            <motion.div
              key={item.question}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.04 }}
            >
              <FAQItem
                item={item}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
  
}
FAQItem.propTypes = {
  item: PropTypes.shape({
    question: PropTypes.string.isRequired,
    answer: PropTypes.string.isRequired,
  }).isRequired,
  isOpen: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};