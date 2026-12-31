import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Copy, Check, MessageCircle, Clock, MapPin, ChevronDown } from "lucide-react";
import { Reveal, SectionTag } from "./Reveal";
import { CITIES, SERVICES, buildMessage, waLink, HOURS, PHONE_DISPLAY } from "@/lib/site";

const Field = ({ label, htmlFor, children }) => (
  <label htmlFor={htmlFor} className="block">
    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-2">{label}</span>
    {children}
  </label>
);

const Select = ({ id, value, onChange, options, testId }) => (
  <span className="relative block">
    <select id={id} data-testid={testId} value={value} onChange={(e) => onChange(e.target.value)} className="field appearance-none pr-10">
      {options.map((o) => <option key={o} value={o} className="bg-[#111113]">{o}</option>)}
    </select>
    <ChevronDown className="w-4 h-4 text-volt absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
  </span>
);

export const Quote = () => {
  const [form, setForm] = useState({ city: CITIES[0], service: SERVICES[0], bairro: "", details: "" });
  const [copied, setCopied] = useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const msg = useMemo(() => buildMessage(form), [form]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      toast.success("Mensagem copiada");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Não foi possível copiar");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <section id="orcamento" data-testid="quote-form-section" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="spot absolute -bottom-60 right-[-200px] w-[700px] h-[700px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionTag n="04">Orçamento</SectionTag>
          <h2 className="font-display uppercase font-900 text-5xl sm:text-6xl lg:text-7xl leading-[0.9] text-white mt-6">
            Peça seu orçamento <span className="text-volt">pelo WhatsApp</span>
          </h2>
          <p className="text-base md:text-lg text-zinc-300 mt-6 leading-relaxed max-w-md">
            Escolha a cidade e o serviço e conte o que precisa. Eu respondo para entender o trabalho e combinar os próximos passos.
          </p>
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed max-w-md">
            Orçamento inicial pelo WhatsApp. Se for preciso visita técnica, o valor é combinado antes e descontado caso você feche o serviço.
          </p>
          <div className="mt-10 space-y-4" data-testid="trust-section">
            <p data-testid="badge-hours" className="flex items-center gap-3 text-sm text-zinc-300"><Clock className="w-4 h-4 text-volt" /> {HOURS}</p>
            <p data-testid="badge-coverage" className="flex items-center gap-3 text-sm text-zinc-300"><MapPin className="w-4 h-4 text-volt" /> Mogi das Cruzes, Suzano e Poá (SP)</p>
            <p className="flex items-center gap-3 text-sm text-zinc-300"><MessageCircle className="w-4 h-4 text-volt" /> {PHONE_DISPLAY}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={submit} data-testid="quote-form" className="rounded-[24px] hairline bg-[#111113]/80 backdrop-blur-xl p-6 sm:p-10 space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Sua cidade" htmlFor="city"><Select id="city" testId="select-city" value={form.city} onChange={set("city")} options={CITIES} /></Field>
              <Field label="Serviço desejado" htmlFor="service"><Select id="service" testId="select-service" value={form.service} onChange={set("service")} options={SERVICES} /></Field>
              <Field label="Bairro ou condomínio (opcional)" htmlFor="bairro">
                <input id="bairro" data-testid="input-bairro" value={form.bairro} onChange={(e) => set("bairro")(e.target.value)} placeholder="Ex.: Vila Oliveira, Centro..." className="field" />
              </Field>
              <Field label="Detalhe rápido (opcional)" htmlFor="details">
                <input id="details" data-testid="textarea-detalhes" value={form.details} onChange={(e) => set("details")(e.target.value)} placeholder="Ex.: Montar um quadro e instalar 2 tomadas" className="field" />
              </Field>
            </div>

            <div data-testid="quote-preview-box" className="rounded-2xl border border-white/[0.07] bg-[#0A0A0B] p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Prévia da mensagem
                </span>
                <button type="button" data-testid="button-copy-quote" onClick={copy} className="font-mono text-xs text-zinc-300 hover:text-white inline-flex items-center gap-1.5 transition-colors">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copiado" : "Copiar"}
                </button>
              </div>
              <motion.pre key={msg} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="font-mono text-[13px] text-zinc-200 leading-relaxed whitespace-pre-wrap">
                {msg}
              </motion.pre>
            </div>

            <motion.button whileTap={{ scale: 0.98 }} type="submit" data-testid="button-submit-whatsapp" className="btn-wa w-full h-14 rounded-full font-semibold text-base inline-flex items-center justify-center gap-2.5">
              <MessageCircle className="w-5 h-5" /> Enviar orçamento pelo WhatsApp
            </motion.button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
