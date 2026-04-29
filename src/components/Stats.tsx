import React from 'react';

export default function Stats() {
  return (
    <div className="w-full bg-white/5 border-y border-white/10 py-12 backdrop-blur-md relative z-10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="text-center">
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[#FFCC44]">ARB</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Brand Mark</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#008A3C] to-[#009EDB]">8px</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Base Grid</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[#FFCC44]">48px</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Min Tap Target</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#008A3C] to-[#009EDB]">4.5:1</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">WCAG Contrast</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[#FFCC44]">5</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Color Separations</div>
        </div>
      </div>
    </div>
  );
}
