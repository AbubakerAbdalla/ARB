import React from 'react';
import { GlassCard, SectionWrapper } from './Shared';

export default function Touchpoints() {
  return (
    <SectionWrapper id="touchpoints" theme="light-alt">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">12 // Physical Touchpoints</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900">Brand in the World</h2>
        <p className="text-slate-600 max-w-2xl text-lg">From premium NFC cards to field agent kits — the ARB brand identity extends seamlessly into every physical surface.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 mb-12">
        <div className="aspect-[1.58] w-full max-w-[320px] mx-auto bg-gradient-to-br from-[#0C1810] via-[#1A2E42] to-[#0C2A1A] rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
          <div className="w-10 h-8 bg-[#F5B731] rounded flex items-center justify-center mb-6 relative">
             <div className="absolute inset-1 bg-black/10 rounded-sm"></div>
          </div>
          <div className="text-xl tracking-widest font-mono text-white/90 mb-6 drop-shadow-md">4872  ••••  ••••  8821</div>
          <div className="flex justify-between items-end">
             <div>
               <div className="text-[8px] uppercase tracking-widest text-white/50">Valid Thru</div>
               <div className="text-sm font-bold">09/29</div>
             </div>
             <div className="text-right">
               <div className="text-[8px] uppercase tracking-widest text-white/50">Card Holder</div>
               <div className="text-sm font-bold">Ahmed Al-Rashid</div>
             </div>
          </div>
          {/* Card rings */}
          <div className="absolute w-[160px] h-[160px] rounded-full border-[28px] border-[#009EDB]/10 -right-8 -bottom-10"></div>
        </div>

        <div className="aspect-[1.58] w-full max-w-[320px] mx-auto bg-gradient-to-br from-[#FF8C00] to-[#E07800] rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
          <div className="w-10 h-8 bg-[#F5B731] rounded flex items-center justify-center mb-6 relative z-10">
             <div className="absolute inset-1 bg-black/10 rounded-sm"></div>
          </div>
          <div className="text-xl tracking-widest font-mono text-white/90 mb-6 drop-shadow-md relative z-10">6688  ••••  ••••  1122</div>
          <div className="flex justify-between items-end relative z-10">
             <div>
               <div className="text-[8px] uppercase tracking-widest text-white/50">Valid Thru</div>
               <div className="text-sm font-bold">06/30</div>
             </div>
             <div className="text-right">
               <div className="text-[8px] uppercase tracking-widest text-white/50">Card Holder</div>
               <div className="text-sm font-bold">Mohamed Ali</div>
             </div>
          </div>
          {/* Card rings */}
          <div className="absolute w-[140px] h-[140px] rounded-full border-[24px] border-black/5 -right-6 -bottom-8"></div>
        </div>

        <div className="aspect-[1.58] w-full max-w-[320px] mx-auto bg-gradient-to-br from-[#009EDB] to-[#0074A6] rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
          <div className="w-10 h-8 bg-[#F5B731] rounded flex items-center justify-center mb-6 relative z-10">
             <div className="absolute inset-1 bg-black/10 rounded-sm"></div>
          </div>
          <div className="text-xl tracking-widest font-mono text-white/90 mb-6 drop-shadow-md relative z-10">5420  ••••  ••••  9014</div>
          <div className="flex justify-between items-end relative z-10">
             <div>
               <div className="text-[8px] uppercase tracking-widest text-white/50">Valid Thru</div>
               <div className="text-sm font-bold">12/28</div>
             </div>
             <div className="text-right">
               <div className="text-[8px] uppercase tracking-widest text-white/50">Card Holder</div>
               <div className="text-sm font-bold">Sara Ibrahim</div>
             </div>
          </div>
          {/* Card rings */}
          <div className="absolute w-[140px] h-[140px] rounded-full border-[24px] border-black/10 -right-6 -bottom-8"></div>
        </div>

        <div className="aspect-[1.58] w-full max-w-[320px] mx-auto bg-gradient-to-br from-[#008A3C] to-[#006029] rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
          <div className="w-10 h-8 bg-[#F5B731] rounded flex items-center justify-center mb-6 relative z-10">
             <div className="absolute inset-1 bg-black/10 rounded-sm"></div>
          </div>
          <div className="text-xl tracking-widest font-mono text-white/90 mb-6 drop-shadow-md relative z-10">4213  ••••  ••••  3390</div>
          <div className="flex justify-between items-end relative z-10">
             <div>
               <div className="text-[8px] uppercase tracking-widest text-white/50">Valid Thru</div>
               <div className="text-sm font-bold">03/31</div>
             </div>
             <div className="text-right">
               <div className="text-[8px] uppercase tracking-widest text-white/50">Card Holder</div>
               <div className="text-sm font-bold">Oman Hassan</div>
             </div>
          </div>
          {/* Card rings */}
          <div className="absolute w-[140px] h-[140px] rounded-full border-[24px] border-white/5 -right-6 -bottom-8"></div>
        </div>
      </div>

      <GlassCard theme="light" className="mb-0">
        <h3 className="text-slate-900 font-bold mb-2">Golden Hour Warmth</h3>
        <p className="text-sm text-slate-600">Natural oak wood textures paired with backlit Slate Gradient glass portals. Warm lighting inspired by Sudan's Golden Hour — the sunrise palette brought indoors.</p>
        <div className="flex gap-2 mt-4 flex-wrap">
          <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold border border-slate-200">Oak Wood Texture</span>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold border border-slate-200">Golden Hour Lighting</span>
        </div>
      </GlassCard>
    </SectionWrapper>
  );
}
