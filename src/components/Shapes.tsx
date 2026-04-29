import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GlassCard, SectionWrapper } from './Shared';

export default function Shapes() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <SectionWrapper id="shapes" theme="dark" className="overflow-hidden">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">11 // Brand Shapes</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">Background Shapes</h2>
        <p className="text-slate-400 max-w-2xl text-lg mb-4">Fluid geometry inspired by animal resources, the crescent emblem, and flowing water. Designed for depth and interaction.</p>
        <p className="text-slate-400 max-w-2xl text-lg font-serif" dir="rtl">شيبات وخلفيات جاهزة للموقع والتصاميم — مستوحاة من شكل الهلال والطبيعة السودانية.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-gradient-to-br from-[#0C1810] to-black border border-white/5 rounded-[2.5rem] p-12 relative overflow-hidden min-h-[400px] shadow-2xl group flex flex-col justify-end">
          
          <motion.div 
            style={{ y: y1 }}
            className="absolute w-[400px] h-[400px] border-[1px] border-[#008A3C]/30 rounded-full -top-32 -right-32 group-hover:border-[#008A3C]/60 transition-colors duration-700"
          ></motion.div>
          <motion.div 
            style={{ y: y1, rotate }}
            className="absolute w-[300px] h-[300px] border-[2px] border-[#FF8C00]/20 rounded-full top-10 right-20 border-dashed"
          ></motion.div>
          <motion.div 
            animate={{ 
              borderRadius: ["50% 30% 50% 30%", "30% 50% 30% 50%", "50% 30% 50% 30%"]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[200px] h-[200px] bg-gradient-to-tr from-[#009EDB]/20 to-transparent bottom-20 left-10 blur-xl"
          ></motion.div>
          
          <div className="relative z-10">
            <p className="text-[11px] tracking-widest uppercase text-white/40 mb-4">Scroll Parallax</p>
            <h3 className="text-3xl font-extrabold text-white leading-tight">Geometric Rings<br/><span className="text-[#FF8C00]">Precision & Focus</span></h3>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1A0F00] to-black border border-[#FF8C00]/10 rounded-[2.5rem] p-12 relative overflow-hidden min-h-[400px] shadow-2xl flex flex-col justify-end">
          
          <motion.div 
            animate={{ 
              x: [-20, 20, -20],
              y: [-10, 30, -10],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[300px] h-[300px] bg-[#FF8C00]/20 rounded-[40%_60%_70%_30%] -top-20 -left-20 blur-3xl mix-blend-screen"
          ></motion.div>
          <motion.div 
             animate={{ 
              x: [20, -20, 20],
              y: [20, -40, 20],
              scale: [1.1, 1, 1.1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[250px] h-[250px] bg-[#008A3C]/20 rounded-[60%_40%_30%_70%] bottom-10 -right-10 blur-3xl mix-blend-screen"
          ></motion.div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjwvcmVjdD4KPC9zdmc+')] opacity-20"></div>

          <div className="relative z-10">
            <p className="text-[11px] tracking-widest uppercase text-white/40 mb-4">Abstract Organic</p>
            <h3 className="text-3xl font-extrabold text-white leading-tight">Fluid Auras<br/><span className="text-[#008A3C]">Growth & Agility</span></h3>
          </div>
        </div>

        {/* New Card: Nile Flow */}
        <div className="bg-gradient-to-b from-[#001018] to-black border border-[#009EDB]/20 rounded-[2.5rem] p-12 relative overflow-hidden min-h-[400px] shadow-2xl group flex flex-col justify-end">
          
          <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity duration-1000">
            <motion.svg 
              viewBox="0 0 400 400" 
              className="absolute w-[150%] h-[150%]"
              animate={{ x: ["-10%", "10%", "-10%"] }}
              transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            >
              <path d="M0 200 Q 100 100 200 200 T 400 200" fill="none" stroke="#009EDB" strokeWidth="2" strokeOpacity="0.3" strokeDasharray="10 10"/>
              <path d="M0 250 Q 100 150 200 250 T 400 250" fill="none" stroke="#009EDB" strokeWidth="4" strokeOpacity="0.5" />
              <path d="M0 300 Q 100 200 200 300 T 400 300" fill="none" stroke="#4DC8F0" strokeWidth="1" strokeOpacity="0.2" />
            </motion.svg>
          </div>
          <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-[#009EDB] blur-[60px] rounded-full opacity-30"></div>

          <div className="relative z-10">
            <p className="text-[11px] tracking-widest uppercase text-[#009EDB]/80 mb-4">Water Element</p>
            <h3 className="text-3xl font-extrabold text-white leading-tight">Nile Currents<br/><span className="text-[#009EDB]">Continuity & Flow</span></h3>
          </div>
        </div>

        {/* New Card: Smooth Gradient Fading */}
        <div className="bg-[#020617] border border-white/5 rounded-[2.5rem] p-12 relative overflow-hidden min-h-[400px] shadow-2xl group flex flex-col justify-end transition-colors duration-500 hover:bg-[#03081A]">
          
          <div className="absolute inset-x-0 top-0 bottom-24 flex justify-center items-center">
            <div className="relative w-48 h-48 flex items-center justify-center">
               
               {/* Orange Blob */}
               <motion.div
                 animate={{ 
                   scale: [1, 1.2, 1],
                   opacity: [0.4, 0.7, 0.4],
                   rotate: [0, 90, 0]
                 }}
                 transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute w-32 h-32 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-[#FF8C00] blur-[30px] mix-blend-screen opacity-50 -top-8 -right-4"
               />
               
               {/* Green Blob */}
               <motion.div
                 animate={{ 
                   scale: [1, 1.3, 1],
                   opacity: [0.5, 0.8, 0.5],
                   rotate: [0, -90, 0]
                 }}
                 transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                 className="absolute w-32 h-32 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-[#008A3C] blur-[30px] mix-blend-screen opacity-40 top-8 -left-8"
               />
               
               {/* Blue Blob */}
               <motion.div
                 animate={{ 
                   scale: [1.1, 0.9, 1.1],
                   opacity: [0.4, 0.9, 0.4],
                   rotate: [0, 180, 0]
                 }}
                 transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                 className="absolute w-32 h-32 rounded-[50%_50%_20%_80%/25%_80%_20%_75%] bg-[#009EDB] blur-[30px] mix-blend-screen opacity-50 top-4 right-8"
               />

               <div className="absolute w-full h-full border border-white/5 rounded-full" />
               <div className="absolute w-1.5 h-1.5 bg-white/50 rounded-full" />
            </div>
          </div>

          <div className="relative z-10 pt-6">
            <p className="text-[11px] tracking-[0.3em] font-bold uppercase text-[#FF8C00]/80 mb-3 group-hover:text-[#FF8C00] transition-colors duration-500">Fluid Identity</p>
            <h3 className="text-3xl font-extrabold text-white leading-tight">Modern Aurora</h3>
          </div>
        </div>
      </div>
      
      <GlassCard className="overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1810] via-black to-[#0C1810]"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 text-center">
          <div className="p-6 border-r border-white/5">
            <div className="w-16 h-16 mx-auto mb-4 border border-[#FF8C00] rounded-full flex items-center justify-center text-[#FF8C00] bg-[#FF8C00]/10">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <h4 className="text-white font-bold mb-2">Finance Patterns</h4>
            <p className="text-xs text-slate-400">Lines and grids resembling charts and structured data.</p>
          </div>
          <div className="p-6 border-r border-white/5">
             <div className="w-16 h-16 mx-auto mb-4 border border-[#008A3C] rounded-full flex items-center justify-center text-[#008A3C] bg-[#008A3C]/10">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
            <h4 className="text-white font-bold mb-2">Global Connections</h4>
            <p className="text-xs text-slate-400">Interlocking crescents and spheres for global reach.</p>
          </div>
          <div className="p-6">
             <div className="w-16 h-16 mx-auto mb-4 border border-[#009EDB] rounded-lg rotate-45 flex items-center justify-center text-[#009EDB] bg-[#009EDB]/10 group-hover:rotate-90 transition-transform duration-700">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="-rotate-45 group-hover:-rotate-90 transition-transform duration-700"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
            </div>
            <h4 className="text-white font-bold mb-2">Digital Solid</h4>
            <p className="text-xs text-slate-400">Hard edges and frosted glass for technological stability.</p>
          </div>
        </div>
      </GlassCard>
    </SectionWrapper>
  );
}
