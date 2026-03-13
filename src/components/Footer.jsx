import { theme } from "../config/theme";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© 2026 {theme.brandName}. Todos os direitos reservados.</p>

        <div className="flex items-center gap-5">
          <a href="#inicio" className="transition hover:text-slate-900">Início</a>
          <a href="#servicos" className="transition hover:text-slate-900">Serviços</a>
          <a href="#contato" className="transition hover:text-slate-900">Contato</a>
        </div>
      </div>
    </footer>
  );
}