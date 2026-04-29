import React from 'react';

export const Logo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <img src="/logo-mark.png" alt="ARB Logo Mark" className={`object-contain ${className}`} />
);

export const FullLogo = ({ className = "h-10", darkTheme = false }: { className?: string, darkTheme?: boolean }) => {
  if (darkTheme) {
    return <img src="/logo-white.png" alt="ARB Full Logo" className={`object-contain ${className}`} />;
  }
  return <img src="/logo-full.png" alt="ARB Full Logo" className={`object-contain ${className}`} />;
};

export const GlassCard = ({ children, className = "", theme = "dark" }: { children: React.ReactNode, className?: string, theme?: "dark" | "light" }) => {
  const themeClasses = theme === "dark" 
    ? "bg-white/5 border-white/10 hover:bg-white/[0.08]" 
    : "bg-white/80 border-slate-200 hover:bg-white/90 shadow-sm";
    
  return (
    <div className={`backdrop-blur-xl border rounded-3xl p-6 md:p-8 transition-colors duration-500 ${themeClasses} ${className}`}>
      {children}
    </div>
  );
};

export const SectionTag = ({ text, theme = "dark" }: { text: string, theme?: "dark" | "light" }) => {
  const themeClasses = theme === "dark" ? "text-slate-500" : "text-slate-400";
  return (
    <h3 className={`text-xs font-bold uppercase tracking-widest mb-6 ${themeClasses}`}>{text}</h3>
  );
};

export const SectionWrapper = ({
  id,
  theme = "dark",
  className = "",
  children
}: {
  id: string;
  theme?: "dark" | "light" | "light-alt";
  className?: string;
  children: React.ReactNode;
}) => {
  let themeStyles = "";
  if (theme === "dark") {
    themeStyles = "bg-[#020410] text-white";
  } else if (theme === "light") {
    themeStyles = "bg-slate-50 text-slate-900";
  } else if (theme === "light-alt") {
    themeStyles = "bg-white text-slate-900";
  }

  return (
    <section id={id} className={`relative z-10 w-full ${themeStyles} ${className}`}>
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-20">
        {children}
      </div>
    </section>
  );
};
