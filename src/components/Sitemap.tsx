import React from 'react';
import { GlassCard, SectionTag, SectionWrapper } from './Shared';
import { motion } from 'motion/react';
import { FolderTree, ExternalLink, Globe, LayoutDashboard, LayoutTemplate, Briefcase, Calculator, Building, Cog, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Sitemap() {
  return (
    <SectionWrapper id="sitemap" theme="light">
      <div className="mb-12">
        <span className="text-sm text-[#009EDB] font-bold tracking-widest uppercase mb-4 block">15 // Architecture</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-slate-800">Website Sitemap</h2>
        <p className="text-slate-600 max-w-3xl text-lg leading-relaxed">
          The comprehensive structural blueprint of the new ARB website, designed for optimal user navigation, distinct audience funnels, and accessibility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        {/* 0.0 Global Elements */}
        <GlassCard theme="light" className="p-8 border-t-2 border-t-slate-400">
           <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
               <Globe size={20} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">0.0 Global Elements</h3>
           </div>
           
           <div className="space-y-4">
             <div className="pl-4 border-l-2 border-slate-200">
               <h4 className="text-sm font-bold text-slate-700 mb-2">0.1 Header</h4>
               <ul className="space-y-1.5 text-sm text-slate-600 pl-2">
                 <li>• Language Toggle (AR/EN)</li>
                 <li>• Live Currency Exchange Ticker</li>
                 <li>• Search Bar</li>
                 <li>• "Neon App" Download Button</li>
                 <li>• "Online Banking" Login Button</li>
               </ul>
             </div>
             <div className="pl-4 border-l-2 border-slate-200">
               <h4 className="text-sm font-bold text-slate-700 mb-2">0.2 Footer</h4>
               <ul className="space-y-1.5 text-sm text-slate-600 pl-2">
                 <li>• Quick Sitelinks</li>
                 <li>• Newsletter Signup</li>
                 <li>• Social Media Links</li>
                 <li>• Security & SSL Badges</li>
               </ul>
             </div>
           </div>
        </GlassCard>

        {/* 1.0 Home */}
        <GlassCard theme="light" className="p-8 border-t-2 border-t-[#008A3C]">
           <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-xl bg-[#008A3C]/10 flex items-center justify-center text-[#008A3C]">
               <LayoutDashboard size={20} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">1.0 Home</h3>
           </div>
           
           <div className="space-y-3">
             <ul className="space-y-2.5 text-sm text-slate-600">
               <li className="font-medium text-slate-700">1.1 Dynamic Hero Section</li>
               <li className="font-medium text-slate-700">1.2 Path Selector: Individual vs. Institutions</li>
               <li className="font-medium text-slate-700">1.3 Quick Tools</li>
               <li className="font-medium text-slate-700">1.4 Latest News & Updates</li>
               <li className="font-medium text-slate-700">1.5 App Showcase & Download</li>
             </ul>
           </div>
        </GlassCard>

        {/* 2.0 Personal Banking */}
        <GlassCard theme="light" className="p-8 border-t-2 border-t-[#009EDB]">
           <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-xl bg-[#009EDB]/10 flex items-center justify-center text-[#009EDB]">
               <LayoutTemplate size={20} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">2.0 Personal Banking</h3>
           </div>
           
           <div className="space-y-4">
             <div className="pl-4 border-l-2 border-[#009EDB]/30">
               <h4 className="text-sm font-bold text-slate-700 mb-1">2.1 Accounts</h4>
               <p className="text-[13px] text-slate-500">Current, Savings, Fixed Term</p>
             </div>
             <div className="pl-4 border-l-2 border-[#009EDB]/30">
               <h4 className="text-sm font-bold text-slate-700 mb-1">2.2 Cards</h4>
               <p className="text-[13px] text-slate-500">Debit, Prepaid, Rewards</p>
             </div>
             <div className="pl-4 border-l-2 border-[#009EDB]/30">
               <h4 className="text-sm font-bold text-slate-700 mb-1">2.3 Financing</h4>
               <p className="text-[13px] text-slate-500">Personal, Auto, Real Estate, Education</p>
             </div>
             <div className="pl-4 border-l-2 border-[#009EDB]/30">
               <h4 className="text-sm font-bold text-slate-700 mb-1">2.4 Digital Banking</h4>
               <p className="text-[13px] text-slate-500">Neon App, Internet Banking, Security Tips</p>
             </div>
           </div>
        </GlassCard>

        {/* 3.0 Corporate & Institutions */}
        <GlassCard theme="light" className="p-8 border-t-2 border-t-[#FF8C00]">
           <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-xl bg-[#FF8C00]/10 flex items-center justify-center text-[#FF8C00]">
               <Briefcase size={20} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">3.0 Corporate</h3>
           </div>
           
           <div className="space-y-4">
             <div className="pl-4 border-l-2 border-[#FF8C00]/30">
               <h4 className="text-sm font-bold text-slate-700 mb-1">3.1 Accounts & Cash Mgmt</h4>
               <p className="text-[13px] text-slate-500">Current Accounts, Payroll, POS</p>
             </div>
             <div className="pl-4 border-l-2 border-[#FF8C00]/30">
               <h4 className="text-sm font-bold text-slate-700 mb-1">3.2 Trade Finance</h4>
               <p className="text-[13px] text-slate-500">LCs, LGs, Import/Export</p>
             </div>
             <div className="pl-4 border-l-2 border-[#FF8C00]/30">
               <h4 className="text-sm font-bold text-slate-700 mb-1">3.3 SME Solutions</h4>
               <p className="text-[13px] text-slate-500">Business Accounts, Microfinance</p>
             </div>
             <div className="pl-4 border-l-2 border-[#FF8C00]/30">
               <h4 className="text-sm font-bold text-slate-700 mb-1">3.4 Corporate Digital Banking</h4>
               <p className="text-[13px] text-slate-500">Internet Banking, Mobile Banking</p>
             </div>
           </div>
        </GlassCard>

        {/* 4.0 Interactive Tools */}
        <GlassCard theme="light" className="p-8 border-t-2 border-t-purple-500">
           <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600">
               <Calculator size={20} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">4.0 Interactive Tools</h3>
           </div>
           
           <div className="space-y-4">
             <div className="pl-4 border-l-2 border-purple-200">
               <h4 className="text-sm font-bold text-slate-700 mb-2">4.1 Financial Calculators</h4>
               <ul className="space-y-1.5 text-sm text-slate-600 pl-2">
                 <li>• Currency Exchange (API)</li>
                 <li>• Personal Finance</li>
                 <li>• Mortgage / Real Estate</li>
                 <li>• Savings & Retirement</li>
               </ul>
             </div>
             <div className="pl-4 border-l-2 border-purple-200">
               <h4 className="text-sm font-bold text-slate-700 mb-1">4.2 Forms & Applications</h4>
               <p className="text-[13px] text-slate-500">Downloadable Resources Library</p>
             </div>
           </div>
        </GlassCard>

        {/* 5.0 About ARB */}
        <GlassCard theme="light" className="p-8 border-t-2 border-t-indigo-500">
           <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
               <Building size={20} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">5.0 About ARB</h3>
           </div>
           
           <div className="space-y-4">
             <div className="pl-4 border-l-2 border-indigo-200">
               <h4 className="text-sm font-bold text-slate-700 mb-1">5.1 Corporate Overview</h4>
               <p className="text-[13px] text-slate-500">Mission, Values, History</p>
             </div>
             <div className="pl-4 border-l-2 border-indigo-200">
               <h4 className="text-sm font-bold text-slate-700 mb-1">5.2 Leadership</h4>
               <p className="text-[13px] text-slate-500">Board of Directors, Executive Team</p>
             </div>
             <div className="pl-4 border-l-2 border-indigo-200">
               <h4 className="text-sm font-bold text-slate-700 mb-1">5.3 Reports Center</h4>
               <p className="text-[13px] text-slate-500">Financial Reports, ESG Sustainability</p>
             </div>
             <div className="pl-4 border-l-2 border-indigo-200">
               <h4 className="text-sm font-bold text-slate-700 mb-1">5.4/5 Media & Careers</h4>
               <p className="text-[13px] text-slate-500">Press, Gallery, Open Vacancies</p>
             </div>
           </div>
        </GlassCard>

        {/* 6.0 Customer Support */}
        <GlassCard theme="light" className="p-8 border-t-2 border-t-rose-500">
           <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600">
               <HelpCircle size={20} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">6.0 Support</h3>
           </div>
           
           <ul className="space-y-2.5 text-sm text-slate-600">
             <li className="font-medium text-slate-700">6.1 Contact Us (Direct Emails)</li>
             <li className="font-medium text-slate-700">6.2 Branch & ATM Locator Map</li>
             <li className="font-medium text-slate-700">6.3 AI Assistant / Chatbot</li>
             <li className="font-medium text-slate-700">6.4 FAQs (Personal, Corporate, Tech)</li>
             <li className="font-medium text-slate-700">6.5 Fraud Prevention Center</li>
             <li className="font-medium text-slate-700">6.6 Complaints & Feedback</li>
           </ul>
        </GlassCard>

        {/* 7.0 Legal & Compliance */}
        <GlassCard theme="light" className="p-8 border-t-2 border-t-slate-800">
           <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-xl bg-slate-800/10 flex items-center justify-center text-slate-800">
               <ShieldCheck size={20} />
             </div>
             <h3 className="text-xl font-bold text-slate-800">7.0 Legal</h3>
           </div>
           
           <ul className="space-y-3 text-sm text-slate-600">
             <li className="font-medium text-slate-700">7.1 Terms & Conditions</li>
             <li className="font-medium text-slate-700">7.2 Privacy Policy & Data Protection</li>
             <li className="font-medium text-slate-700">7.3 Central Bank Regulations & Disclosures</li>
             <li className="font-medium text-slate-700">7.4 Website Accessibility Statement</li>
           </ul>
        </GlassCard>

      </div>
    </SectionWrapper>
  );
}
