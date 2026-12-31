import { ArrowUpRight, Cpu, Lightbulb, PlugZap, DraftingCompass } from "lucide-react";
import { Reveal, SectionTag } from "./Reveal";
import { openWhatsapp } from "@/lib/site";

const Card = ({ id, testId, img, alt, icon: Icon, tag, title, text, service, className = "", children, delay }) => (
  <Reveal delay={delay} className={`bento group relative rounded-[20px] overflow-hidden hairline bg-[#111113] flex flex-col ${className}`}>
    <div id={id} data-testid={testId} className="contents">
      <div className="relative h-56 sm:h-64 lg:h-auto lg:flex-1 lg:min-h-[240px] overflow-hidden">
        <img src={img} alt={alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/10 to-transparent" />
        <span className="absolute top-4 left-4 glass rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-volt flex items-center gap-1.5">
          <Icon className="w-3.5 h-3.5" /> {tag}
        </span>
      </div>
      <div className="relative p-6 sm:p-8 flex flex-col gap-5">
        <div>
          <h3 className="font-display uppercase font-800 text-3xl sm:text-4xl leading-[0.95] text-white">{title}</h3>
          <p className="text-sm sm:text-base text-zinc-300 mt-3 leading-relaxed max-w-xl">{text}</p>
          {children}
        </div>
        <button
          type="button"
          data-testid={`${testId}-btn`}
          onClick={() => openWhatsapp(service)}
          className="self-start inline-flex items-center gap-2 text-sm font-semibold text-white link-underline"
        >
          Orçar este serviço
          <ArrowUpRight className="w-4 h-4 text-volt transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  </Reveal>
);

export const Services = () => (
  <section id="servicos" data-testid="services-section" className="relative py-24 sm:py-32">
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <div className="grid lg:grid-cols-12 gap-8 mb-14 sm:mb-20 items-end">
        <Reveal className="lg:col-span-7">
          <SectionTag n="01">Serviços</SectionTag>
          <h2 className="font-display uppercase font-900 text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-white mt-6">
            O que eu faço<br />no seu imóvel
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
            Atendimento para casas, apartamentos e comércios, com ferramentas adequadas, diagnóstico claro e execução sem improvisos.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:auto-rows-[minmax(560px,auto)]">
        <Card
          className="lg:col-span-7"
          testId="service-card-quadro"
          img="/img/panel.jpg"
          alt="Quadro de disjuntores organizado"
          icon={Cpu}
          tag="Segurança elétrica"
          title="Quadros de distribuição (QDC)"
          text="Montagem do zero e reforma: organização de cabos, identificação de circuitos e proteções DR e DPS."
          service="Quadro de distribuição (QDC)"
        />
        <Card
          className="lg:col-span-5"
          testId="service-card-tomadas"
          img="/img/tomada.jpg"
          alt="Tomada dupla padrão brasileiro"
          icon={PlugZap}
          tag="110V e 220V"
          title="Instalações e adequações"
          text="Novos circuitos, tomadas e pontos dedicados para forno, cooktop, chuveiro e equipamentos, em casas e comércios."
          service="Instalações e adequações"
          delay={0.08}
        />
        <Card
          className="lg:col-span-5"
          testId="service-card-luminarias"
          img="/img/lighting.jpg"
          alt="Sala com pendente linear e spots embutidos"
          icon={Lightbulb}
          tag="Acabamento fino"
          title="Iluminação"
          text="Fixação segura e ligação de lustres, pendentes, plafons, spots embutidos no gesso e interruptores paralelos/intermediários com cuidado no acabamento."
          service="Iluminação e Lustres"
        />
        <Card
          className="lg:col-span-7"
          testId="service-card-projetos"
          img="/img/projeto.svg"
          alt="Ilustração de planta baixa com pontos elétricos"
          icon={DraftingCompass}
          tag="Revit / AutoCAD"
          title="Projetos elétricos"
          text="Dimensionamento de circuitos e desenho do projeto para obras, reformas e parceria com arquitetos."
          service="Projeto elétrico"
          delay={0.08}
        />
      </div>
    </div>
  </section>
);
