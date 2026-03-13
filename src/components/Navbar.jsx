import { useState } from "react";
import { Dog } from "lucide-react";
import { theme, whatsappLink } from "../config/theme";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          <a
            href="#inicio"
            className="flex items-center gap-3 text-lg font-bold text-slate-900"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
              <Dog size={20} />
            </div>
            {theme.brandName}
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#servicos" className="transition hover:text-slate-900">Serviços</a>
            <a href="#estrutura" className="transition hover:text-slate-900">Estrutura</a>
            <a href="#galeria" className="transition hover:text-slate-900">Galeria</a>
            <a href="#depoimentos" className="transition hover:text-slate-900">Depoimentos</a>
            <a href="#contato" className="transition hover:text-slate-900">Contato</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Chamar no whatsapp
            </a>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 md:hidden"
              aria-label="Abrir menu"
            >
              ☰
            </button>
          </div>
        </div>

        {open && (
          <div className="pb-4 md:hidden">
            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              <nav className="flex flex-col gap-3 text-sm text-slate-700">
                <a href="#servicos" onClick={() => setOpen(false)}>Serviços</a>
                <a href="#estrutura" onClick={() => setOpen(false)}>Estrutura</a>
                <a href="#galeria" onClick={() => setOpen(false)}>Galeria</a>
                <a href="#depoimentos" onClick={() => setOpen(false)}>Depoimentos</a>
                <a href="#contato" onClick={() => setOpen(false)}>Contato</a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white"
                >
                  Chamar no WhatsApp
                </a>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}