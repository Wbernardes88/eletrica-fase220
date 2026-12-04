import { Zap } from "lucide-react";

const items = [
  "Quadros sem gambiarra",
  "Norma NBR 5410",
  "Iluminação de acabamento fino",
  "Tomadas 110V / 220V",
  "Carregador veicular",
  "Ambiente 100% limpo",
  "Mogi das Cruzes · Suzano · Poá",
];

const Row = () => (
  <div className="flex shrink-0 items-center">
    {items.map((t) => (
      <span key={t} className="flex items-center gap-8 pr-8">
        <span className="font-display uppercase font-800 text-4xl sm:text-6xl tracking-tight text-outline whitespace-nowrap">{t}</span>
        <Zap className="w-6 h-6 text-volt shrink-0" fill="currentColor" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section data-testid="editorial-marquee" aria-label="Destaques" className="relative py-8 sm:py-10 border-y border-white/[0.06] overflow-hidden">
    <div className="marquee flex w-max">
      <Row />
      <Row />
    </div>
  </section>
);
