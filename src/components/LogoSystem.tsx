import React from 'react';
import { GlassCard, SectionTag, SectionWrapper, Logo, FullLogo } from './Shared';

export default function LogoSystem() {
  return (
    <SectionWrapper id="logo" theme="light" className="bg-[#fcfdfd]">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">03 // The Mark</span>
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4 text-slate-900 tracking-tight">Logo System</h2>
        <p className="text-slate-500 max-w-2xl text-lg font-light leading-relaxed">
          The logo is the anchor of our heritage and the symbol of our technological future.
          Four approved variants — each for a specific environment.
        </p>
      </div>

      {/* Meaning Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[#F6F5ED] border-l-[3px] border-l-[#FF8C00] rounded-r-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-[#FF8C00]"></div>
            <span className="text-xs font-bold text-[#FF8C00] uppercase tracking-widest">Orange — Inspiration</span>
          </div>
          <h3 className="font-bold text-slate-900 mb-2">Vitality · Rising Sun · Livestock</h3>
          <p className="text-xs text-slate-500 leading-relaxed">The orange arc symbolises the bovine head in a gestural form, channelling the energy of Sudan's sunrise and its livestock economy.</p>
        </div>

        <div className="bg-[#F6F5ED] border-l-[3px] border-l-[#008A3C] rounded-r-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-[#008A3C]"></div>
            <span className="text-xs font-bold text-[#008A3C] uppercase tracking-widest">Green — Foundation</span>
          </div>
          <h3 className="font-bold text-slate-900 mb-2">Animal Resources · Sustainable Growth</h3>
          <p className="text-xs text-slate-500 leading-relaxed">Green is a core element — representing the fertile pastures and lands supporting Sudan's immense animal resources and livestock economy.</p>
        </div>

        <div className="bg-[#F6F5ED] border-l-[3px] border-l-[#009EDB] rounded-r-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-[#009EDB]"></div>
            <span className="text-xs font-bold text-[#009EDB] uppercase tracking-widest">Blue — Flow</span>
          </div>
          <h3 className="font-bold text-slate-900 mb-2">Digital Resource Flow · Water</h3>
          <p className="text-xs text-slate-500 leading-relaxed">Water as life — considered a core element in animal life, and as digital flow representing ARB's transformation.</p>
        </div>
      </div>

      {/* Variants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <div>
          <div className="bg-white border border-slate-200 rounded-xl h-40 flex items-center justify-center p-6 mb-4 shadow-sm">
            <FullLogo className="h-10 w-auto" />
          </div>
          <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1">Full Color · White</div>
          <p className="text-xs text-slate-500 leading-relaxed">Primary — on white or very light backgrounds. Use <code className="bg-slate-100 text-[#008A3C] px-1 rounded">mix-blend-mode: multiply</code></p>
        </div>
        
        <div>
          <div className="bg-[#F6F5ED] border border-[#E5E3D8] rounded-xl h-40 flex items-center justify-center p-6 mb-4 shadow-sm">
            <FullLogo className="h-10 w-auto" />
          </div>
          <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1">Full Color · Cream</div>
          <p className="text-xs text-slate-500 leading-relaxed">On warm cream page backgrounds, tinted surfaces, and light brand panels.</p>
        </div>

        <div>
          <div className="bg-[#0C1510] border border-slate-800 rounded-xl h-40 flex items-center justify-center p-6 mb-4 shadow-sm">
             <FullLogo className="h-10 w-auto" darkTheme={true} />
          </div>
          <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1">Inverted · Dark</div>
          <p className="text-xs text-slate-500 leading-relaxed">Exclusively on dark forest, charcoal, or black backgrounds.</p>
        </div>

        <div>
          <div className="bg-white border border-slate-200 rounded-xl h-40 flex items-center justify-center p-6 mb-4 shadow-sm">
            <FullLogo className="h-10 w-auto grayscale contrast-125 opacity-80" />
          </div>
          <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1">Grayscale · Monochrome</div>
          <p className="text-xs text-slate-500 leading-relaxed">Print, fax, emboss, engraving, and all single colour applications.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Clear Space Rule */}
        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm relative">
          <SectionTag text="Clear Space Rule" theme="light" />
          
          <div className="flex flex-col items-center justify-center py-12">
            <div className="relative inline-flex items-center justify-center p-10 border border-dashed border-[#009EDB] bg-[#009EDB]/5">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] text-[#009EDB] font-bold tracking-widest bg-white px-2">x = cap-height of "A"</span>
              <span className="absolute left-[-15px] top-1/2 -translate-y-1/2 text-[10px] text-[#009EDB] font-bold tracking-widest">x</span>
              <FullLogo className="h-12 w-auto" />
            </div>
          </div>
          <p className="text-xs text-slate-500 text-center max-w-sm mx-auto mt-4">
            Maintain a safety zone equal to the cap-height of the letter "A" on all sides. No other elements may enter this space.
          </p>
        </div>

        {/* Size Variants */}
        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
          <SectionTag text="Size Variants" theme="light" />
          
          <div className="flex flex-col gap-8 mt-8">
            <div className="flex items-center gap-8 border-b border-slate-100 pb-8">
              <div className="w-40 flex justify-end">
                <FullLogo className="h-14 w-auto" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Large - ≥56px</h4>
                <p className="text-xs text-slate-500 mt-1">Hero sections, print, signage</p>
              </div>
            </div>

            <div className="flex items-center gap-8 border-b border-slate-100 pb-8">
              <div className="w-40 flex justify-end">
                <FullLogo className="h-9 w-auto" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Medium - 36px</h4>
                <p className="text-xs text-slate-500 mt-1">Navigation, email headers</p>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="w-40 flex justify-end">
                <FullLogo className="h-[22px] w-auto" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Small - 22px</h4>
                <p className="text-xs text-slate-500 mt-1">Footers, watermarks</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Do's and Don'ts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#F6F9F6] border border-[#E0EFE5] rounded-xl p-6 shadow-sm">
          <div className="text-[10px] font-bold text-[#008A3C] tracking-widest uppercase mb-4 flex items-center gap-2">
            <span>✓</span> DO — Full color on white
          </div>
          <div className="bg-white rounded-lg h-24 flex items-center justify-center border border-[#E0EFE5]">
             <FullLogo className="h-8 w-auto" />
          </div>
        </div>

        <div className="bg-[#F6F9F6] border border-[#E0EFE5] rounded-xl p-6 shadow-sm">
          <div className="text-[10px] font-bold text-[#008A3C] tracking-widest uppercase mb-4 flex items-center gap-2">
            <span>✓</span> DO — Use white version on dark
          </div>
          <div className="bg-[#0C1510] rounded-lg h-24 flex items-center justify-center">
             <FullLogo className="h-6 w-auto" darkTheme={true} />
          </div>
        </div>

        <div className="bg-[#FFF6F6] border border-[#FBE5E5] rounded-xl p-6 shadow-sm">
          <div className="text-[10px] font-bold text-red-500 tracking-widest uppercase mb-4 flex items-center gap-2">
            <span>✗</span> DON'T — Stretch, recolor, or tilt
          </div>
          <div className="bg-[#F6F5ED] rounded-lg h-24 flex items-center justify-center border border-[#FBE5E5] overflow-hidden">
             <FullLogo className="h-8 w-auto scale-y-150 rotate-[-10deg] opacity-50 grayscale contrast-200" />
          </div>
        </div>
      </div>

    </SectionWrapper>
  );
}

