import { motion } from "framer-motion";
import {
  MapPin,
  Clock3,
  Phone,
  Instagram,
  Facebook,
  Linkedin,
  Send,
} from "lucide-react";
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
    <section id="contato" className="bg-[#081120] pb-24 text-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-[30px] border border-white/10 bg-white/[0.03] p-8 shadow-sm"
          >
            <SectionHeading
              badge="Contato"
              title={contactData.title}
              text={contactData.text}
              dark
            />

            <div className="mt-8 space-y-6 text-white/75">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Endereço</p>
                  <p className="mt-1 text-white/70">{theme.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20">
                  <Clock3 size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Horário</p>
                  <p className="mt-1 text-white/70">{theme.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">WhatsApp</p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-white/70 transition hover:text-amber-300"
                  >
                    {theme.whatsappNumber}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
                Redes sociais
              </p>

              <div className="flex items-center gap-3">
                <a
                  href={theme.instagramUrl || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/80 transition hover:border-amber-500/30 hover:bg-amber-500/10 hover:text-amber-300"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>

                <a
                  href={theme.facebook || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/80 transition hover:border-amber-500/30 hover:bg-amber-500/10 hover:text-amber-300"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>

                <a
                  href={theme.linkedin || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/80 transition hover:border-amber-500/30 hover:bg-amber-500/10 hover:text-amber-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={theme.telegram || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/80 transition hover:border-amber-500/30 hover:bg-amber-500/10 hover:text-amber-300"
                  aria-label="Telegram"
                >
                  <Send size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] p-3 shadow-sm"
          >
            <div className="h-full min-h-[320px] overflow-hidden rounded-[24px] sm:min-h-[420px]">
              <iframe
                title={contactData.mapTitle}
                src={contactData.mapEmbedUrl}
                className="h-full min-h-[320px] w-full border-0 sm:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
