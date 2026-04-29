import React from 'react';
import { GlassCard, SectionWrapper } from './Shared';

export default function Typography() {
  return (
    <SectionWrapper id="type" theme="light-alt">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">05 // Typography</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-800">Saira & Alyamama</h2>
        <p className="text-slate-600 max-w-2xl text-lg">Technical precision meets calligraphic authority — bridging English and Arabic with equal weight and equal care.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <GlassCard theme="light">
          <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-6">English · Saira · Geometric Condensed</div>
          <div className="text-6xl font-black text-slate-900 leading-none mb-6">ABCDEF<br />0123456</div>
          <hr className="border-t border-slate-200 my-6" />
          <p className="text-lg font-light text-slate-700 mb-4">Technical. Bold. Precision Finance.</p>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">Used for all headlines, UI buttons, labels, data readouts, and dense banking tables. Geometric structure maximises clarity in complex dashboards.</p>
          <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-200 text-slate-800">
            <div><div className="font-light text-xl">Light</div><div className="text-[10px] text-slate-500">300</div></div>
            <div><div className="font-normal text-xl">Regular</div><div className="text-[10px] text-slate-500">400</div></div>
            <div><div className="font-bold text-xl">Bold</div><div className="text-[10px] text-slate-500">700</div></div>
            <div><div className="font-black text-xl">Black</div><div className="text-[10px] text-slate-500">900</div></div>
          </div>
        </GlassCard>

        <GlassCard theme="light">
          <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-6">Arabic · Alyamama · Calligraphic</div>
          <div className="text-6xl font-bold text-slate-900 leading-[1.2] mb-6 font-serif" dir="rtl">بنك الثروة<br />الحيوانية</div>
          <hr className="border-t border-slate-200 my-6" />
          <p className="text-lg font-normal text-slate-700 mb-4 font-serif" dir="rtl">قوة. رقمي. دقة مالية.</p>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">Used for all Arabic interface labels, bilingual headlines, and the institutional promise. Bridges calligraphic tradition with digital-ready legibility.</p>
          <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-200 text-slate-800 justify-end" dir="rtl">
            <div className="text-center"><div className="font-normal text-xl font-serif">عادي</div><div className="text-[10px] text-slate-500">400</div></div>
            <div className="text-center"><div className="font-bold text-xl font-serif">عريض</div><div className="text-[10px] text-slate-500">700</div></div>
          </div>
        </GlassCard>
      </div>
    </SectionWrapper>
  );
}
