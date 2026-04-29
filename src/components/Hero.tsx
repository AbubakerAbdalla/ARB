import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { FullLogo } from './Shared';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // 3D Hover Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <header ref={containerRef} className="relative z-10 w-full px-6 md:px-12 py-4 md:py-8 lg:py-12 overflow-hidden max-w-[1440px] mx-auto min-h-[70vh] flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
        
        {/* Left Content */}
        <div className="col-span-1 lg:col-span-6 z-10 flex flex-col items-start perspective-1000">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#FF8C00]/30 bg-[#FF8C00]/10 mb-8 backdrop-blur-md"
          >
            <div className="w-1 h-1 rounded-full bg-[#FF8C00]"></div>
            <span className="text-[9px] font-bold text-[#FF8C00] uppercase tracking-widest leading-none">Master Brand Identity · Digital Powerhouse V.20</span>
          </motion.div>
          
          <motion.div
            style={{ y: y1, opacity }}
          >
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                  }
                }
              }}
              className="text-4xl md:text-5xl lg:text-[4.5rem] xl:text-[5rem] font-black tracking-[-0.03em] leading-[0.85] mb-8 flex flex-col uppercase perspective-1000"
            >
              <div className="flex mb-2 overflow-hidden">
                {"Animal".split('').map((char, index) => (
                  <motion.span
                    key={`animal-${index}`}
                    variants={{
                      hidden: { opacity: 0, y: 50, rotateX: -90 },
                      visible: { opacity: 1, y: 0, rotateX: 0 }
                    }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                    className="text-white inline-block drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] transform-style-preserve-3d origin-bottom"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              <div className="flex z-10 mb-2 overflow-hidden">
                {"Resources".split('').map((char, index) => (
                  <motion.span
                    key={`resources-${index}`}
                    variants={{
                      hidden: { opacity: 0, y: 50, rotateX: -90 },
                      visible: { opacity: 1, y: 0, rotateX: 0 }
                    }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                    className="text-transparent bg-clip-text bg-gradient-to-br from-[#FF8C00] to-[#FFCC44] inline-block drop-shadow-[0_4px_4px_rgba(255,140,0,0.3)] transform-style-preserve-3d origin-bottom"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              <div className="flex overflow-hidden">
                {"Bank".split('').map((char, index) => (
                  <motion.span
                    key={`bank-${index}`}
                    variants={{
                      hidden: { opacity: 0, y: 50, rotateX: -90 },
                      visible: { opacity: 1, y: 0, rotateX: 0 }
                    }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                    className="text-[#008A3C] inline-block drop-shadow-[0_4px_4px_rgba(0,138,60,0.4)] transform-style-preserve-3d origin-bottom"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.h1>
            
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[2px] bg-[#FF8C00] mb-6"
            ></motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base md:text-lg text-slate-300 leading-[1.6] max-w-lg mb-4 font-light"
            >
              Sudan's animal resources backbone, now Sudan's digital banking powerhouse. Heritage, technology, and trust in one unified brand system.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-base md:text-lg text-slate-400 mb-8 font-serif w-full max-w-lg leading-relaxed" dir="rtl"
            >
              ربط ثروات السودان الحيوانية بإمكانيات التمويل الرقمي
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-2"
            >
              <span className="px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wide border border-[#008A3C]/30 bg-[#008A3C]/10 text-[#008A3C] backdrop-blur-sm">Digital-First Banking</span>
              <span className="px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wide border border-[#FF8C00]/30 bg-[#FF8C00]/10 text-[#FF8C00] backdrop-blur-sm">Animal Resources</span>
              <span className="px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wide border border-[#009EDB]/30 bg-[#009EDB]/10 text-[#009EDB] backdrop-blur-sm">WCAG 2.1 AA</span>
              <span className="px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wide border border-[#FFB347]/30 bg-[#FFB347]/10 text-[#FFB347] backdrop-blur-sm">8px Grid</span>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Right Content / 3D Layout */}
        <div 
          className="col-span-1 lg:col-span-6 relative perspective-[2000px] mt-8 lg:mt-0 cursor-crosshair h-full flex items-center"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.5, type: 'spring', bounce: 0.3 }}
            style={{ 
              y: y2, 
              rotateX, 
              rotateY, 
              transformStyle: 'preserve-3d' 
            }}
            className="w-full"
          >
            <motion.div
              animate={{
                y: [-10, 10, -10],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-full flex justify-end flex-col gap-3"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Main Logo Card */}
              <motion.div 
                style={{ transformStyle: 'preserve-3d', transform: 'translateZ(50px)' }}
                className="bg-white/5 border border-white/10 backdrop-blur-3xl rounded-[2rem] w-full min-h-[300px] md:min-h-[350px] flex items-center justify-center p-8 md:p-12 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden group"
              >
                {/* Subtle rings */}
                <motion.div 
                  style={{ transformStyle: 'preserve-3d', transform: 'translateZ(-50px)' }}
                  className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none"
                >
                   <div className="w-56 h-56 border border-white/40 rounded-full absolute"></div>
                   <div className="w-72 h-72 border border-white/40 rounded-full absolute"></div>
                   <div className="w-80 h-80 border border-white/40 rounded-full absolute"></div>
                   <div className="w-[350px] h-[350px] border border-white/40 rounded-full absolute"></div>
                </motion.div>

                <motion.div 
                  style={{ transform: 'translateZ(80px)' }}
                  className="relative z-10 w-full max-w-[280px] sm:max-w-[320px]"
                >
                  <FullLogo className="w-full h-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.3)]" darkTheme={true} />
                </motion.div>
              </motion.div>

              {/* Color Details Cards */}
              <div className="grid grid-cols-3 gap-3" style={{ transformStyle: 'preserve-3d', transform: 'translateZ(30px)' }}>
                <motion.div 
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-xl rounded-xl p-3 md:p-4 border border-white/10 border-l-[3px] border-l-[#FF8C00] flex flex-col justify-between h-24 max-w-full shadow-lg"
                >
                  <span className="text-[9px] font-bold text-[#FF8C00] uppercase tracking-widest">Orange</span>
                  <div>
                    <div className="text-[9px] text-slate-400 font-medium mb-1">C0 M50 Y100 K0</div>
                    <div className="text-xs font-black text-white">#FF8C00</div>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-xl rounded-xl p-3 md:p-4 border border-white/10 border-l-[3px] border-l-[#008A3C] flex flex-col justify-between h-24 max-w-full shadow-lg"
                >
                  <span className="text-[9px] font-bold text-[#008A3C] uppercase tracking-widest">Green</span>
                  <div>
                    <div className="text-[9px] text-slate-400 font-medium mb-1">C100 M0 Y100 K10</div>
                    <div className="text-xs font-black text-white">#008A3C</div>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-xl rounded-xl p-3 md:p-4 border border-white/10 border-l-[3px] border-l-[#009EDB] flex flex-col justify-between h-24 max-w-full shadow-lg"
                >
                  <span className="text-[9px] font-bold text-[#009EDB] uppercase tracking-widest">Blue</span>
                  <div>
                    <div className="text-[9px] text-slate-400 font-medium mb-1">C100 M0 Y0 K0</div>
                    <div className="text-xs font-black text-white">#009EDB</div>
                  </div>
                </motion.div>
              </div>

            </motion.div>
          </motion.div>
        </div>
        
      </div>
    </header>
  );
}
