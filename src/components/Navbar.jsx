import { useState } from "react";
import { Landmark } from "lucide-react";
import { theme, whatsappLink } from "../config/theme";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060b16]/80 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          <a
            href="#inicio"
            className="flex items-center gap-3 text-lg font-semibold text-white"
          >
            <Landmark size={30} strokeWidth={1.6} className="text-amber-400" />
            {theme.brandName}
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <a href="#servicos" className="transition hover:text-white">
              Áreas de atuação
            </a>
            <a href="#estrutura" className="transition hover:text-white">
              O escritório
            </a>
            <a href="#depoimentos" className="transition hover:text-white">
              Depoimentos
            </a>
            <a href="#contato" className="transition hover:text-white">
              Contato
            </a>
          </nav>

          <div className="flex items-center gap-2">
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
  text-sm font-semibold
  text-white

  bg-gradient-to-b from-[#0b1220] to-[#070c18]
  border border-amber-500/30

  shadow-[0_2px_0_0_rgba(251,191,36,0.15)]

  transition-all duration-150

  hover:border-amber-400/50
  hover:shadow-[0_3px_10px_rgba(251,191,36,0.15)]

  active:translate-y-[2px]
  active:shadow-[0_1px_0_0_rgba(251,191,36,0.2)]
  "
            >
              Falar com o escritório
            </a>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white md:hidden"
              aria-label="Abrir menu"
            >
              ☰
            </button>
          </div>
        </div>

        {open && (
          <div className="pb-4 md:hidden">
            <div className="rounded-3xl border border-white/10 bg-[#0f172a] p-4 shadow-lg">
              <nav className="flex flex-col gap-3 text-sm text-white/80">
                <a href="#servicos" onClick={() => setOpen(false)}>
                  Áreas de atuação
                </a>
                <a href="#estrutura" onClick={() => setOpen(false)}>
                  O escritório
                </a>
                <a href="#galeria" onClick={() => setOpen(false)}>
                  Estrutura
                </a>
                <a href="#depoimentos" onClick={() => setOpen(false)}>
                  Depoimentos
                </a>
                <a href="#contato" onClick={() => setOpen(false)}>
                  Contato
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-amber-600 px-5 py-3 text-sm font-semibold text-white"
                >
                  Falar no WhatsApp
                </a>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
