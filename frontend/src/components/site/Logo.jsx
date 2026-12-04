export const LogoMark = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="12" fill="#141416" />
    <rect x="4.5" y="4.5" width="55" height="55" rx="9" fill="none" stroke="#FFB703" strokeOpacity=".35" />
    <path d="M36 10 18 36h12l-4 18 20-28H34z" fill="#FFB703" />
    <path d="M12 44h8M44 20h8" stroke="#FFB703" strokeWidth="2" strokeLinecap="round" opacity=".6" />
  </svg>
);

export const Logo = () => (
  <a href="#topo" data-testid="nav-logo" className="flex items-center gap-3 group">
    <LogoMark className="w-9 h-9 transition-transform duration-500 group-hover:rotate-[8deg]" />
    <span className="leading-none">
      <span className="font-display text-2xl font-800 tracking-wide uppercase text-white">
        Fase<span className="text-volt">220</span>
      </span>
      <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-400 mt-1 uppercase">
        Mogi · Suzano · Poá
      </span>
    </span>
  </a>
);
