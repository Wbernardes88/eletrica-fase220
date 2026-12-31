import { ArrowUp } from "lucide-react";
import { LogoMark } from "./Logo";
import { waLink, PHONE_DISPLAY, HOURS } from "@/lib/site";

export const Footer = () => (
  <footer data-testid="footer-section" className="relative border-t border-white/[0.06] pt-20 pb-28 sm:pb-12 overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <p data-testid="footer-brand-title" className="font-display uppercase font-900 leading-[0.8] text-[26vw] lg:text-[22rem] text-outline select-none">
        Fase<span className="text-volt [-webkit-text-stroke:0]">220</span>
      </p>
      <div className="mt-12 grid sm:grid-cols-3 gap-8 items-end">
        <div className="flex items-center gap-3">
          <LogoMark className="w-10 h-10" />
          <p className="text-sm text-zinc-300">Elétrica residencial e comercial<br />Mogi das Cruzes, Suzano e Poá (SP)</p>
        </div>
        <div className="text-sm text-zinc-300">
          <a data-testid="footer-whatsapp-link" href={waLink("Olá! Vim pelo site da Fase 220.")} target="_blank" rel="noopener noreferrer" className="link-underline text-white">WhatsApp {PHONE_DISPLAY}</a>
          <p className="mt-1 font-mono text-xs text-zinc-400">{HOURS}</p>
        </div>
        <a href="#topo" data-testid="footer-back-top" className="sm:justify-self-end inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 hover:text-white">
          Voltar ao topo <ArrowUp className="w-4 h-4" />
        </a>
      </div>
      <p className="mt-12 pt-6 border-t border-white/[0.06] font-mono text-xs text-zinc-400">
        © {new Date().getFullYear()} Fase 220 · Instalações conforme ABNT NBR 5410
        <span className="block mt-2 text-[10px] text-zinc-500">Imagens ilustrativas.</span>
      </p>
    </div>
  </footer>
);
