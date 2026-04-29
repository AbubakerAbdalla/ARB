import React from 'react';
import { motion } from 'motion/react';
import { GlassCard, SectionTag, SectionWrapper } from './Shared';
import { MousePointerClick, Smartphone, Layers, ShieldCheck, BarChart2, Filter, Activity, CheckCircle2, LayoutTemplate, Eye, Zap } from 'lucide-react';

export default function Usability() {
  return (
    <SectionWrapper id="usability" theme="light">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">16 // UX Best Practices</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900">Usability Guidelines</h2>
        <p className="text-slate-600 max-w-2xl text-lg">Designing friction-less financial and BI journeys. Our interface principles respect the user’s time, attention, and cognitive load.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="col-span-1 lg:col-span-2 space-y-8"
        >
          <GlassCard theme="light" className="group">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#008A3C] to-[#009EDB] p-3 flex items-center justify-center shrink-0 shadow-lg shadow-[#008A3C]/20 group-hover:scale-110 transition-transform">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Touch Targets & Mobile First</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Financial apps are primarily used on mobile. All interactive elements (buttons, links, form inputs) must have a minimum touch target size of 48x48px to prevent accidental taps. Margin between interactive elements should be at least 8px.
                </p>
                <div className="flex gap-4">
                  <div className="border-2 border-green-500/30 bg-green-500/10 rounded-xl px-4 py-3 flex items-center justify-center min-w-[48px] min-h-[48px]">
                    <span className="text-xs text-green-600 font-bold uppercase tracking-widest">Pass (48px)</span>
                  </div>
                  <div className="border-2 border-red-500/30 bg-red-500/10 rounded-xl px-2 py-1 flex items-center justify-center">
                    <span className="text-[10px] text-red-600 font-bold uppercase">Fail (&lt;48px)</span>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard theme="light" className="group">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF8C00] to-[#FFCC44] p-3 flex items-center justify-center shrink-0 shadow-lg shadow-[#FF8C00]/20 group-hover:scale-110 transition-transform">
                <Layers className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Information Architecture</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Group related elements using the Gestalt principle of Proximity. Use our Glassmorphism cards to create strict boundaries for different types of data (e.g., separating Account Balance from Recent Transactions).
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard theme="light" className="group">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#009EDB] to-[#005F8A] p-3 flex items-center justify-center shrink-0 shadow-lg shadow-[#009EDB]/20 group-hover:scale-110 transition-transform">
                <BarChart2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Data Visualization Context</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Charts and graphs should always provide tooltips on hover or tap. Avoid using color alone to convey meaning (use patterns or labels for accessibility) and keep legends visible without excessive scrolling. Use consistent date and currency formatting across all reports.
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard theme="light" className="group">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E11D48] to-[#FF4C6A] p-3 flex items-center justify-center shrink-0 shadow-lg shadow-[#E11D48]/20 group-hover:scale-110 transition-transform">
                <Filter className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Dynamic Filtering & Search</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Provide clear global and local filters for complex datasets. Always display the active filters prominently at the top of a table or chart, and allow users to clear all filters with a single click to prevent "zero-results" frustration.
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="col-span-1 space-y-8"
        >
          <GlassCard theme="light" className="h-full bg-slate-50 border-slate-200">
            <SectionTag text="Cognitive Principles" theme="light" />
            <ul className="space-y-6 mt-6">
              <li className="flex gap-4 items-start">
                <div className="text-[#009EDB] bg-[#009EDB]/10 p-2 rounded-lg mt-1 border border-[#009EDB]/20"><ShieldCheck className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm mb-1">Error Prevention</h4>
                  <p className="text-xs text-slate-600">Validate forms inline, before submission. Pre-fill data when possible.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="text-[#FF8C00] bg-[#FF8C00]/10 p-2 rounded-lg mt-1 border border-[#FF8C00]/20"><MousePointerClick className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm mb-1">Progressive Disclosure</h4>
                  <p className="text-xs text-slate-600">Show only the most critical information first. Expand for deeper details.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="text-[#008A3C] bg-[#008A3C]/10 p-2 rounded-lg mt-1 border border-[#008A3C]/20"><Activity className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm mb-1">System State Visibility</h4>
                  <p className="text-xs text-slate-600">Use clear loading indicators and skeleton screens for large data queries. Keep users informed of processing times.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="text-[#E11D48] bg-[#E11D48]/10 p-2 rounded-lg mt-1 border border-[#E11D48]/20"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm mb-1">Feedback & Confirmation</h4>
                  <p className="text-xs text-slate-600">Provide immediate, non-intrusive feedback (toast notifications) for successful exports, saves, or applied filters.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="text-[#8B5CF6] bg-[#8B5CF6]/10 p-2 rounded-lg mt-1 border border-[#8B5CF6]/20"><LayoutTemplate className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm mb-1">Consistency & Standards</h4>
                  <p className="text-xs text-slate-600">Ensure terminology, visual language, and interactive patterns mean the same thing across all views.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="text-[#0D9488] bg-[#0D9488]/10 p-2 rounded-lg mt-1 border border-[#0D9488]/20"><Eye className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm mb-1">Recognition vs. Recall</h4>
                  <p className="text-xs text-slate-600">Minimize the user's memory load by making objects, actions, and options visible and easily retrievable.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="text-[#F59E0B] bg-[#F59E0B]/10 p-2 rounded-lg mt-1 border border-[#F59E0B]/20"><Zap className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm mb-1">Flexibility & Efficiency</h4>
                  <p className="text-xs text-slate-600">Provide accelerators or keyboard shortcuts for expert users while keeping the interface intuitive for novices.</p>
                </div>
              </li>
            </ul>
          </GlassCard>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
