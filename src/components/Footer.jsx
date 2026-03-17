import { theme } from "../config/theme";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060b16] py-10 text-white/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 text-sm sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© 2026 {theme.brandName}. Todos os direitos reservados.</p>

        <div className="flex items-center gap-5">
          <a
            href="#inicio"
            className="transition hover:text-amber-300"
          >
            Início
          </a>

          <a
            href="#servicos"
            className="transition hover:text-amber-300"
          >
            Áreas de atuação
          </a>

          <a
            href="#contato"
            className="transition hover:text-amber-300"
          >
            Contato
          </a>
        </div>
      </div>
    </footer>
  );
}