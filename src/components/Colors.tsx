import React from 'react';
import { SectionWrapper } from './Shared';
import { motion } from 'motion/react';

export default function Colors() {
  const orangeStops = ['#FEEAD2', '#FDCFA7', '#FBB175', '#F99547', '#FF8C00', '#DF7000', '#BE5700', '#9E4100', '#6B2500'];
  const greenStops = ['#E2F5EA', '#BCE8D0', '#8FDBB3', '#5CC994', '#008A3C', '#007533', '#005E28', '#00471D', '#0C1810'];
  const blueStops = ['#D9F3FA', '#A9E3F4', '#71D0EC', '#3EBEE4', '#009EDB', '#0082B8', '#006692', '#004C6E', '#002C42'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <SectionWrapper id="colors" theme="light" className="!bg-[#FAF9F5]">
      <div className="mb-10">
        <span className="text-[11px] text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">04 // Visual Foundation</span>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-slate-900 font-sans">Color & Gradients</h2>
        <p className="text-slate-500 max-w-2xl text-sm md:text-base leading-relaxed">
          A calibrated palette sourced from the original CMYK logo separations — optimized for high-density screens and WCAG 2.1 AA accessibility.
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4"
      >
        <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} className="bg-[#FF8C00] text-white p-6 rounded-2xl min-h-[160px] flex flex-col justify-end shadow-sm cursor-crosshair">
          <div className="font-extrabold text-lg mb-1 tracking-tight">Sun Orange</div>
          <div className="text-xs font-bold opacity-90 mb-2">#FF8C00</div>
          <div className="text-[9px] opacity-70 mb-0.5 tracking-wider">C:0 M:50 Y:100 K:0</div>
          <div className="text-[10px] opacity-80 mt-1">Vitality · CTAs · Heritage · Action</div>
        </motion.div>
        
        <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} className="bg-[#008A3C] text-white p-6 rounded-2xl min-h-[160px] flex flex-col justify-end shadow-sm cursor-crosshair">
          <div className="font-extrabold text-lg mb-1 tracking-tight">Growth Green</div>
          <div className="text-xs font-bold opacity-90 mb-2">#008A3C</div>
          <div className="text-[9px] opacity-70 mb-0.5 tracking-wider">C:100 M:0 Y:100 K:10</div>
          <div className="text-[10px] opacity-80 mt-1">Animal Resources · Success · Trust</div>
        </motion.div>
        
        <motion.div variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} className="bg-[#009EDB] text-white p-6 rounded-2xl min-h-[160px] flex flex-col justify-end shadow-sm cursor-crosshair">
          <div className="font-extrabold text-lg mb-1 tracking-tight">Water Blue</div>
          <div className="text-xs font-bold opacity-90 mb-2">#009EDB</div>
          <div className="text-[9px] opacity-70 mb-0.5 tracking-wider">C:100 M:0 Y:0 K:0</div>
          <div className="text-[10px] opacity-80 mt-1">Digital · Flow · Technology</div>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16"
      >
        <motion.div variants={itemVariants} className="bg-[#0C1510] text-white p-6 rounded-2xl min-h-[120px] md:min-h-[140px] flex flex-col justify-end shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="font-extrabold text-sm mb-1">Forest Deep</div>
          <div className="text-xs font-bold opacity-70 mb-1">#0C1810</div>
          <div className="text-[9px] opacity-50 mb-0.5 tracking-wider">C:0 M:0 Y:0 K:100</div>
          <div className="text-[9px] opacity-60 mt-1">Dark BG · Cards · Footers</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="bg-[#F5B731] text-[#5A3F00] p-6 rounded-2xl min-h-[120px] md:min-h-[140px] flex flex-col justify-end shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="font-extrabold text-sm mb-1">Desert Gold</div>
          <div className="text-xs font-bold opacity-80 mb-1">#F5B731</div>
          <div className="text-[9px] opacity-60 mt-2">Card chip · Premium accent</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="bg-[#F2EFE9] text-slate-700 border border-[#E5E2DB] p-6 rounded-2xl min-h-[120px] md:min-h-[140px] flex flex-col justify-end shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="font-extrabold text-sm mb-1">Warm Cream</div>
          <div className="text-xs font-bold opacity-70 mb-1">#F2EFE9</div>
          <div className="text-[9px] opacity-50 mb-0.5 tracking-wider">C:0 M:0 Y:0 K:0 (warm)</div>
          <div className="text-[9px] opacity-60 mt-1">Page BG · Light surfaces</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="bg-[#FFFFFF] text-slate-700 border border-slate-200 p-6 rounded-2xl min-h-[120px] md:min-h-[140px] flex flex-col justify-end shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-slate-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="font-extrabold text-sm mb-1">Pure White</div>
          <div className="text-xs font-bold opacity-70 mb-1">#FFFFFF</div>
          <div className="text-[9px] opacity-50 mb-0.5 tracking-wider">C:0 M:0 Y:0 K:0</div>
          <div className="text-[9px] opacity-60 mt-1">Cards · Modals · UI components</div>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 bg-white border border-slate-200 p-8 rounded-3xl shadow-sm"
      >
        <h3 className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-8">Color Scales — 9 Stops Each</h3>
        
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 group">
             <div className="w-24 text-[9px] font-bold text-slate-400 uppercase tracking-widest flex-shrink-0 group-hover:text-[#FF8C00] transition-colors">Sun Orange</div>
             <div className="flex-1 h-10 md:h-8 flex rounded-xl overflow-hidden shrink border border-slate-900/5 hover:scale-[1.01] transition-transform duration-300">
                {orangeStops.map((color, idx) => (
                  <div key={`orange-${idx}`} className="flex-1 h-full" style={{ backgroundColor: color }}></div>
                ))}
             </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 group">
             <div className="w-24 text-[9px] font-bold text-slate-400 uppercase tracking-widest flex-shrink-0 group-hover:text-[#008A3C] transition-colors">Growth Green</div>
             <div className="flex-1 h-10 md:h-8 flex rounded-xl overflow-hidden shrink border border-slate-900/5 hover:scale-[1.01] transition-transform duration-300">
                {greenStops.map((color, idx) => (
                  <div key={`green-${idx}`} className="flex-1 h-full" style={{ backgroundColor: color }}></div>
                ))}
             </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 group">
             <div className="w-24 text-[9px] font-bold text-slate-400 uppercase tracking-widest flex-shrink-0 group-hover:text-[#009EDB] transition-colors">Water Blue</div>
             <div className="flex-1 h-10 md:h-8 flex rounded-xl overflow-hidden shrink border border-slate-900/5 hover:scale-[1.01] transition-transform duration-300">
                {blueStops.map((color, idx) => (
                  <div key={`blue-${idx}`} className="flex-1 h-full" style={{ backgroundColor: color }}></div>
                ))}
             </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8"
      >
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-[#008A3C] to-[#009EDB] text-white p-6 rounded-2xl flex flex-col justify-end min-h-[120px] shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="font-extrabold text-sm mb-1 relative z-10">Agri-Tech Fluidity</div>
          <div className="text-[10px] opacity-80 relative z-10">Headers & Navigation</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-[#FFC107] to-[#FF8C00] text-[#4A2C00] p-6 rounded-2xl flex flex-col justify-end min-h-[120px] shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="font-extrabold text-sm mb-1 relative z-10">Vitality Surge</div>
          <div className="text-[10px] opacity-80 relative z-10">Loans & Rewards</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-[#12221A] to-[#0C1510] text-white p-6 rounded-2xl flex flex-col justify-end min-h-[120px] border border-white/5 shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="font-extrabold text-sm mb-1 relative z-10">Deep Resource</div>
          <div className="text-[10px] opacity-60 relative z-10">Dark Mode & Premium</div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-[#FF8C00] to-[#FF4B4B] text-white p-6 rounded-2xl flex flex-col justify-end min-h-[120px] shadow-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="font-extrabold text-sm mb-1 relative z-10">Action Highlight</div>
          <div className="text-[10px] opacity-90 relative z-10">Urgent Notifications</div>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}


