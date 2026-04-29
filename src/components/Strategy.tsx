import React from 'react';
import { GlassCard, SectionTag, SectionWrapper } from './Shared';

export default function Strategy() {
  return (
    <SectionWrapper id="strategy" theme="light-alt">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">01 // Strategy</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-800">Brand Strategy</h2>
        <p className="text-slate-600 max-w-2xl text-lg">Transitioning from Sudan's historical animal resources backbone to a modern, digital-first financial powerhouse — without losing the trust built over decades.</p>
      </div>

      <GlassCard theme="light" className="border-l-4 border-l-[#FF8C00] mb-8">
        <SectionTag text="The Institutional Promise" theme="light" />
        <p className="text-2xl md:text-3xl font-light leading-relaxed text-slate-800 mb-4">"Connecting Sudan's rich animal resources heritage to the boundless possibilities of digital finance."</p>
        <p className="text-xl text-slate-500 font-serif" dir="rtl">"ربط ثروات السودان الحيوانية الغنية بإمكانيات التمويل الرقمي اللامحدودة"</p>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <GlassCard theme="light" className="border-t-4 border-t-[#FF8C00]">
          <SectionTag text="Confident" theme="light" />
          <h3 className="text-xl font-bold mb-3 text-slate-800">Stable as the earth, agile as a fintech.</h3>
          <p className="text-sm text-slate-600 mb-6">ARB projects security and authority — backed by decades of institutional trust in Sudan's most vital economic sector.</p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-[#FF8C00]/10 border border-[#FF8C00]/20 text-[#FF8C00] rounded-full text-xs font-bold">Authority</span>
            <span className="px-3 py-1 bg-[#FF8C00]/10 border border-[#FF8C00]/20 text-[#FF8C00] rounded-full text-xs font-bold">Security</span>
          </div>
        </GlassCard>
        <GlassCard theme="light" className="border-t-4 border-t-[#009EDB]">
          <SectionTag text="Empowering" theme="light" />
          <h3 className="text-xl font-bold mb-3 text-slate-800">A catalyst for every customer's growth.</h3>
          <p className="text-sm text-slate-600 mb-6">Translating complex finance into accessible digital tools — so that every Sudanese citizen has equal access.</p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-[#009EDB]/10 border border-[#009EDB]/20 text-[#009EDB] rounded-full text-xs font-bold">Digital</span>
            <span className="px-3 py-1 bg-[#009EDB]/10 border border-[#009EDB]/20 text-[#009EDB] rounded-full text-xs font-bold">Inclusive</span>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
        <GlassCard theme="light" className="p-6 border-t-2 border-t-[#FF8C00]">
          <h3 className="text-2xl font-black text-[#FF8C00] mb-2 tracking-tight">Rooted</h3>
          <p className="text-xs text-slate-600 mb-4">Speaks with authority earned over decades serving Sudan's land.</p>
          <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-600 italic">"Your harvest deserves a bank that understands the land."</div>
        </GlassCard>
        <GlassCard theme="light" className="p-6 border-t-2 border-t-[#009EDB]">
          <h3 className="text-2xl font-black text-[#009EDB] mb-2 tracking-tight">Forward</h3>
          <p className="text-xs text-slate-600 mb-4">Always looking ahead — digital, modern, built for tomorrow's Sudan.</p>
          <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-600 italic">"Bank from anywhere. Grow from everywhere."</div>
        </GlassCard>
        <GlassCard theme="light" className="p-6 border-t-2 border-t-[#008A3C]">
          <h3 className="text-2xl font-black text-[#008A3C] mb-2 tracking-tight">Human</h3>
          <p className="text-xs text-slate-600 mb-4">Direct, warm, no jargon. Banking for real people, in their language.</p>
          <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-600 italic">"Your goals are our mission. Simple as that."</div>
        </GlassCard>
        <GlassCard theme="light" className="p-6 border-t-2 border-t-[#F5B731]">
          <h3 className="text-2xl font-black text-[#F5B731] mb-2 tracking-tight">Bold</h3>
          <p className="text-xs text-slate-600 mb-4">Leading Sudan's financial transformation with conviction.</p>
          <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-600 italic">"Sudan's first. Digital, always."</div>
        </GlassCard>
      </div>
    </SectionWrapper>
  );
}
