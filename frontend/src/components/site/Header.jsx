import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { openWhatsapp } from "@/lib/site";

const links = [
  ["#servicos", "Serviços", "nav-services-link"],
  ["#carregador", "Carregador", "nav-charger-link"],
  ["#diferenciais", "Diferenciais", "nav-diferenciais-link"],
  ["#orcamento", "Orçamento", "nav-quote-link"],
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      data-testid="nav-header"
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color] duration-500 border-b ${
        scrolled ? "bg-[#0A0A0B]/80 backdrop-blur-xl border-white/[0.06]" : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden md:flex items-center gap-8">
          {links.map(([href, label, id]) => (
            <a key={href} href={href} data-testid={id} className="nav-link font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          data-testid="nav-cta-whatsapp"
          onClick={() => openWhatsapp()}
          className="btn-volt inline-flex items-center gap-2 px-4 sm:px-5 h-10 rounded-full text-sm font-semibold"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-[#0A0A0B] animate-ping opacity-60" />
            <span className="relative w-2 h-2 rounded-full bg-[#0A0A0B]" />
          </span>
          <MessageCircle className="w-4 h-4 hidden sm:block" />
          <span>Orçamento</span>
        </button>
      </div>
    </header>
  );
};
