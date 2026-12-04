import { Clock, ShieldCheck, Sparkles, Handshake } from "lucide-react";
import { Reveal, SectionTag } from "./Reveal";

const items = [
  ["pontualidade", Clock, "Pontualidade", "Horário combinado e retorno rápido pelo WhatsApp."],
  ["nbr", ShieldCheck, "Padrão técnico", "Serviço executado seguindo a norma NBR 5410 e uso de EPI."],
  ["limpeza", Sparkles, "Ambiente limpo", "Cuidado com móveis, paredes e limpeza ao finalizar."],
  ["orcamento", Handshake, "Orçamento claro", "Explicação direta do que precisa ser feito, sem surpresas."],
];

export const Diferenciais = () => (
  <section id="diferenciais" data-testid="diferenciais-section" className="relative py-24 sm:py-32 bg-[#0E0E10] border-y border-white/[0.06]">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <Reveal>
        <SectionTag n="02">Diferenciais</SectionTag>
        <h2 className="font-display uppercase font-900 text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-white mt-6 max-w-3xl">
          Do jeito <span className="text-volt">certo</span>, do começo ao fim.
        </h2>
      </Reveal>

      <div className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.07]">
        {items.map(([id, Icon, title, text], i) => (
          <Reveal key={id} delay={i * 0.08} className="group relative border-r border-b border-white/[0.07] p-7 sm:p-9 min-h-[260px] flex flex-col justify-between overflow-hidden">
            <div data-testid={`diferencial-${id}`} className="contents">
              <div className="absolute inset-0 volt-wash opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-start justify-between">
                <Icon className="w-7 h-7 text-volt transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" strokeWidth={1.5} />
                <span className="font-mono text-xs text-zinc-400">0{i + 1}</span>
              </div>
              <div className="relative mt-10">
                <h3 className="font-display uppercase font-800 text-3xl text-white">{title}</h3>
                <p className="text-sm text-zinc-300 mt-2 leading-relaxed">{text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
