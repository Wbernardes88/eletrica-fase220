import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, MapPin, ShieldCheck, Clock, Sparkles } from "lucide-react";
import { openWhatsapp, HOURS } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1];
const lines = [
  ["Elétrica"],
  ["residencial"],
  ["sem ", { v: "gambiarra." }],
];

const Line = ({ parts, i }) => (
  <span className="block overflow-hidden pt-[0.14em] -mt-[0.14em] pb-[0.06em]">
    <motion.span
      className="block"
      initial={{ y: "105%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}
    >
      {parts.map((p, k) =>
        typeof p === "string" ? <span key={k}>{p}</span> : <span key={k} className="text-volt">{p.v}</span>
      )}
    </motion.span>
  </span>
);

const Telemetry = ({ className, label, value, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.8, ease }}
    className={`absolute glass rounded-xl px-3.5 py-2.5 ${className}`}
  >
    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">{label}</p>
    <p className="font-mono text-sm text-white flex items-center gap-2 mt-0.5">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
      {value}
    </p>
  </motion.div>
);

const HeroImage = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div ref={ref} className="relative [perspective:1400px]" onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <motion.div
        data-testid="hero-image-electrician"
        style={{ rotateX: rx, rotateY: ry }}
        initial={{ clipPath: "inset(100% 0% 0% 0% round 20px)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
        transition={{ duration: 1.4, delay: 0.35, ease }}
        className="relative aspect-[4/5] lg:aspect-[3/4] rounded-[20px] overflow-hidden hairline"
      >
        <motion.img
          src="/img/hero.jpg"
          alt="Eletricista de costas trabalhando em quadro de disjuntores residencial"
          style={{ y: imgY, scale: 1.18 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3">
          <p className="text-sm font-medium text-white max-w-[60%]">Atendimento direto com o profissional</p>
          <p className="font-mono text-[11px] text-volt text-right">{HOURS}</p>
        </div>
      </motion.div>
      <Telemetry className="top-6 -left-3 sm:-left-8" label="Tensão" value="220V estável" delay={1.4} />
      <Telemetry className="top-1/2 -right-3 sm:-right-6" label="Proteção" value="DR + DPS ativos" delay={1.6} />
    </div>
  );
};

export const Hero = () => (
  <section id="topo" data-testid="hero-section" className="relative pt-[112px] pb-16 sm:pb-24 overflow-hidden">
    <div className="absolute inset-0 grid-overlay opacity-[0.25] pointer-events-none" />
    <div className="spot absolute -top-40 -left-40 w-[620px] h-[620px] pointer-events-none" />
    <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
      <div className="lg:col-span-7">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="inline-flex items-center gap-2 hairline rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300"
        >
          <MapPin className="w-3.5 h-3.5 text-volt" />
          Mogi das Cruzes · Suzano · Poá
        </motion.div>

        <h1 data-testid="hero-title" className="font-display uppercase font-900 leading-[0.88] tracking-[-0.01em] text-white mt-7 text-[15vw] sm:text-7xl lg:text-[7.4rem]">
          {lines.map((parts, i) => <Line key={i} parts={parts} i={i} />)}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9, ease }}
          className="mt-8 text-base md:text-lg text-zinc-300 leading-relaxed max-w-xl"
        >
          Revisão e troca de quadro de disjuntores, iluminação moderna, tomadas 110V/220V e instalação de carregador veicular em pontos já preparados. Acabamento limpo e segurança de verdade.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.9, ease }}
          className="mt-9 flex flex-col sm:flex-row gap-3"
        >
          <button type="button" data-testid="hero-cta-quote" onClick={() => openWhatsapp()} className="btn-volt h-14 px-7 rounded-full font-semibold text-base inline-flex items-center justify-center gap-2.5">
            Pedir orçamento no WhatsApp
          </button>
          <a href="#servicos" data-testid="hero-cta-services" className="btn-ghost h-14 px-7 rounded-full font-semibold text-base inline-flex items-center justify-center gap-2">
            Ver serviços <ArrowDown className="w-4 h-4" />
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 1 }}
          className="mt-10 flex flex-wrap gap-x-7 gap-y-3 font-mono text-xs uppercase tracking-[0.14em] text-zinc-300"
        >
          <li data-testid="hero-badge-nbr" className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-volt" /> NBR 5410</li>
          <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-volt" /> Horário agendado</li>
          <li className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-volt" /> Limpeza após o serviço</li>
        </motion.ul>
      </div>

      <div className="lg:col-span-5 px-3 sm:px-6 lg:px-0">
        <HeroImage />
      </div>
    </div>
  </section>
);
