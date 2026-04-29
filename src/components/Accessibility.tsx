import React from 'react';
import { motion } from 'motion/react';
import { GlassCard, SectionTag, SectionWrapper } from './Shared';
import { Eye, Monitor, Type, Volume2, Plus, Scan } from 'lucide-react';

export default function Accessibility() {
  const features = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: "WCAG 2.1 AA Compliance",
      desc: "All brand colors meet or exceed the 4.5:1 contrast ratio required for digital readability.",
      color: "#FF8C00"
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Adaptive Contrast",
      desc: "Dynamic dark & light mode systems ensure legibility in extreme sun or total darkness.",
      color: "#008A3C"
    },
    {
      icon: <Type className="w-6 h-6" />,
      title: "Scalable Typography",
      desc: "Saira & Alyamama fonts scale seamlessly across devices without losing letterform integrity.",
      color: "#009EDB"
    },
    {
      icon: <Scan className="w-6 h-6" />,
      title: "Clear Focus States",
      desc: "Keyboard navigation is supported with high-visibility 3px focus rings on all interactive elements.",
      color: "#F5B731"
    }
  ];

  return (
    <SectionWrapper id="accessibility" theme="light-alt">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">13 // Inclusive Design</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-800">Accessibility Guidelines</h2>
        <p className="text-slate-600 max-w-2xl text-lg">Banking is for everyone. The ARB brand identity prioritizes clear perception and effortless operation for all users, regardless of ability.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {features.map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <GlassCard theme="light" className="h-full flex flex-col items-start gap-4 border-slate-200 hover:border-slate-300 group">
              <div 
                className="p-3 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}20`, color: feature.color, border: `1px solid ${feature.color}40` }}
              >
                {feature.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2 text-lg">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
      >
          <div className="bg-gradient-to-r from-white to-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF8C00]/10 rounded-full blur-[80px]"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
              <div>
                <SectionTag text="Contrast Check & Text Legibility" theme="light" />
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between p-4 bg-slate-100 border border-slate-200 rounded-2xl">
                    <span className="text-[#D97700] font-bold">Orange on Light</span>
                    <span className="text-xs bg-emerald-500/20 text-emerald-600 px-3 py-1 rounded-full font-mono font-bold">Pass AA</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-100 border border-slate-200 rounded-2xl">
                    <span className="text-[#008A3C] font-bold">Green on Light</span>
                    <span className="text-xs bg-emerald-500/20 text-emerald-600 px-3 py-1 rounded-full font-mono font-bold">Pass AAA</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-100 border border-slate-200 rounded-2xl opacity-60">
                    <span className="text-slate-400 font-bold">Gray on Gray</span>
                    <span className="text-xs bg-red-500/20 text-red-600 px-3 py-1 rounded-full font-mono font-bold">Fail</span>
                  </div>
                </div>
              </div>
              
              <div>
                <SectionTag text="Focus States" theme="light" />
                <p className="text-sm text-slate-600 mb-6">Never remove focus outlines unless replacing them with a custom indicator. The ARB system uses a vibrant orange aura.</p>
                
                <div className="flex gap-4 items-center">
                  <button className="px-6 py-3 bg-slate-100 text-slate-800 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FF8C00]/50 transition-all font-medium border border-slate-200">
                    Try Keyboard Tab
                  </button>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-[#FF8C00] focus:ring-[#FF8C00]" defaultChecked />
                    <span className="text-sm text-slate-600">Remember me</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
      </motion.div>
    </SectionWrapper>
  );
}
