import { Reveal, SectionTag } from "./Reveal";

export const Sobre = () => (
  <section id="sobre" data-testid="about-section" className="relative py-24 sm:py-32">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
      <Reveal className="lg:col-span-5">
        <SectionTag n="03">Sobre</SectionTag>
        <h2 className="font-display uppercase font-900 text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-white mt-6">
          Quem faz<br />o <span className="text-volt">serviço</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-7">
        <p className="text-xl sm:text-2xl text-zinc-200 leading-relaxed">
          Sou Wellington, técnico eletricista há mais de 9 anos, com passagem por distribuidora de energia e manutenção metroviária. Levo para casas e comércios o mesmo cuidado com segurança e organização. Você fala direto comigo, do orçamento à entrega.
        </p>
      </Reveal>
    </div>
  </section>
);
