import { ArrowUpRight, Cpu, Lightbulb, PlugZap, BatteryCharging, CheckCircle2, Info } from "lucide-react";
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

const evList = [
  [CheckCircle2, "text-emerald-400", "Conferência do disjuntor, bitola do cabo e proteções (DR/DPS)"],
  [CheckCircle2, "text-emerald-400", "Fixação e ligação limpa do Wallbox ou tomada industrial"],
  [Info, "text-volt", "Necessário que o ponto já esteja disponível na vaga"],
];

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
            Atendimento focado em casas e apartamentos, com ferramentas adequadas, diagnóstico claro e execução sem improvisos.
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
          title="Revisão e troca de quadro de disjuntores"
          text="Substituição de disjuntores antigos, organização de cabos, identificação de circuitos, instalação de DR e DPS e correção de quedas de energia."
          service="Quadro de Disjuntores"
        />
        <Card
          id="carregador"
          className="lg:col-span-5"
          testId="service-card-wallbox"
          img="/img/wallbox.jpg"
          alt="Carregador veicular wallbox instalado em garagem"
          icon={BatteryCharging}
          tag="Ponto já preparado"
          title="Carregador de carro elétrico"
          text="Wallbox ou tomada dedicada para vagas de condomínio ou residências que já possuem ponto elétrico e disjuntor preparados até a vaga."
          service="Carregador Veicular (ponto já preparado)"
          delay={0.08}
        >
          <ul className="mt-5 space-y-2.5">
            {evList.map(([I, c, t]) => (
              <li key={t} className="flex items-start gap-2.5 text-sm text-zinc-300">
                <I className={`w-4 h-4 shrink-0 mt-0.5 ${c}`} /> {t}
              </li>
            ))}
          </ul>
        </Card>
        <Card
          className="lg:col-span-5"
          testId="service-card-luminarias"
          img="/img/lighting.jpg"
          alt="Sala com pendente linear e spots embutidos"
          icon={Lightbulb}
          tag="Acabamento fino"
          title="Luminárias e lustres"
          text="Fixação segura e ligação de lustres, pendentes, plafons, spots embutidos no gesso e interruptores paralelos/intermediários sem danificar o teto."
          service="Iluminação e Lustres"
        />
        <Card
          className="lg:col-span-7"
          testId="service-card-tomadas"
          img="/img/tomada.jpg"
          alt="Tomada dupla padrão brasileiro bem acabada"
          icon={PlugZap}
          tag="110V e 220V"
          title="Tomadas e pontos dedicados 110V / 220V"
          text="Troca de tomadas antigas para o padrão 3 pinos (NBR 14136), novos pontos de força para forno elétrico, cooktop, chuveiro e eletrodomésticos."
          service="Tomadas e Pontos 110V/220V"
          delay={0.08}
        />
      </div>
    </div>
  </section>
);
