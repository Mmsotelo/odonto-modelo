import { motion } from "framer-motion";
import { MapPin, Clock3, Phone, Instagram } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { theme, whatsappLink, currentVariant } from "../config/theme";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function Contact() {
  const contactData = currentVariant.contact;

  return (
    <section id="contato" className="pb-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-[30px] border border-black/5 bg-white p-8 shadow-sm"
          >
            <SectionHeading
              badge="Contato"
              title={contactData.title}
              text={contactData.text}
            />

            <div className="mt-8 space-y-6 text-slate-700">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Endereço</p>
                  <p className="mt-1 text-slate-600">{theme.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Clock3 size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Horário</p>
                  <p className="mt-1 text-slate-600">{theme.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">WhatsApp</p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-slate-600 transition hover:text-emerald-700"
                  >
                    {theme.whatsappNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Instagram</p>
                  <a
                    href="#"
                    className="mt-1 inline-block text-slate-600 transition hover:text-emerald-700"
                  >
                    {theme.instagram}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="overflow-hidden rounded-[30px] border border-black/5 bg-white p-3 shadow-sm"
          >
            <div className="flex min-h-[320px] h-full items-center justify-center rounded-[24px] bg-[linear-gradient(135deg,#ecfdf5,#f8fafc,#ecfeff)] p-8 text-center sm:min-h-[420px]">
              <div className="max-w-md">
                <MapPin className="mx-auto text-emerald-600" size={34} />
                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  {contactData.mapTitle}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  {contactData.mapText}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}