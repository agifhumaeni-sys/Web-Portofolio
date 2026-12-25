export const uiStyles = {
  // Typography
  Display:
    "text-3xl font-bold leading-tight tracking-widest sm:text-5xl md:text-7xl ",

  titlePrimary:
    "text-3xl md:text-5xl font-bold text-blue-950 leading-normal",
  subtitlePrimary:
    "font-semibold text-blue-950 text-2xl md:text-4xl leading-tight",
  eyebrow: "text-xs font-bold uppercase tracking-[0.2em] text-[#E87532]",
  paragraphPrimary: "text-gray-600 text-base md:text-lg leading-relaxed",
  subtitleSecondary:
    "text-blue-950 font-semibold text-lg md:text-xl leading-tight",

  // Surfaces & Cards
  cardIndustrial:
    "rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-[#E87532]",
  panelDark: "bg-[#172638] text-white border border-[#263B55]",

  // Buttons
  btnAccent:
    "inline-flex items-center justify-center rounded-lg bg-[#E87532] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition cursor-pointer",
} as const;
