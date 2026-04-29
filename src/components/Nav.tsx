import React, { useState, useEffect } from 'react';
import { FullLogo } from './Shared';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, PieChart, Palette, LayoutGrid, Zap, Accessibility as A11yIcon } from 'lucide-react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 150);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className="relative w-full px-6 md:px-12 py-4 flex justify-between items-center z-50 max-w-[1440px] mx-auto">
        <FullLogo className="h-8 md:h-10" darkTheme={true} />
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300 items-center">
          <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-xs tracking-widest uppercase text-white shadow-sm">
            DESIGN SYSTEM V.20
          </span>
        </div>
      </nav>

      <AnimatePresence>
        {scrolled && (
          <motion.div
            id="floating-nav"
            initial={{ y: 100, opacity: 0, x: '-50%' }}
            animate={{ y: 0, opacity: 1, x: '-50%' }}
            exit={{ y: 100, opacity: 0, x: '-50%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-8 left-1/2 z-[100] hidden md:flex items-center p-2 bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-2xl gap-1"
          >
            <NavItem href="#strategy" icon={<PieChart size={18} />} text="Strategy" />
            <NavItem href="#logo" icon={<Palette size={18} />} text="Brand" />
            <NavItem href="#ui-components" icon={<LayoutGrid size={18} />} text="UI Kit" />
            <NavItem href="#motion" icon={<Zap size={18} />} text="Experience" />
            <NavItem href="#accessibility" icon={<A11yIcon size={18} />} text="Standards" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavItem({ href, text, icon }: { href: string, text: string, icon: React.ReactNode }) {
  return (
    <a 
      href={href}
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-bold text-sm transition-all group"
    >
      <span className="text-slate-400 group-hover:text-[#008A3C] transition-colors">{icon}</span>
      {text}
    </a>
  );
}

