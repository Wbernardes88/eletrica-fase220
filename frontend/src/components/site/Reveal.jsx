import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "", as = "div", ...rest }) => {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0.001, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </M>
  );
};

export const SectionTag = ({ n, children }) => (
  <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400 flex items-center gap-3">
    <span className="text-volt">{n}</span>
    <span className="h-px w-10 bg-white/15" />
    {children}
  </p>
);
