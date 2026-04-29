import React, { useState } from "react";
import { SectionWrapper, SectionTag } from "./Shared";
import { ChevronDown, Check, CreditCard, Wallet, Landmark, AlertCircle, ArrowRight, User, Bell, Search, Settings } from "lucide-react";
import { motion } from "motion/react";

export default function UiComponentSystem() {
  const [activeToggle, setActiveToggle] = useState(true);

  return (
    <SectionWrapper id="ui-components" theme="light" className="bg-[#FDFCFB]">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">
          06 // DIGITAL ECOSYSTEM
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 tracking-tight">
          UI Component System
        </h2>
        <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
          8px base grid · 48px tap targets · Glassmorphism overlays at 10% white opacity · WCAG 2.1 AA
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Buttons */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
          <SectionTag text="BUTTON SYSTEM · 48PX HEIGHT" theme="light" />
          
          <div className="mt-8 space-y-8 flex-1">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Primary Actions</span>
              <div className="flex flex-wrap gap-4">
                <button className="h-12 px-8 bg-[#FF8C00] text-white font-bold rounded-xl shadow-lg shadow-[#FF8C00]/20 hover:-translate-y-0.5 transition-transform">
                  Open Account
                </button>
                <button className="h-12 px-6 bg-[#FF8C00] text-white font-bold rounded-xl shadow-md shadow-[#FF8C00]/20 hover:-translate-y-0.5 transition-transform">
                  Transfer
                </button>
                <button className="h-12 px-6 bg-[#FF8C00] text-white font-bold rounded-xl shadow-md shadow-[#FF8C00]/20 hover:-translate-y-0.5 transition-transform">
                  Send
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Secondary & Outline</span>
              <div className="flex flex-wrap gap-4">
                <button className="h-12 px-6 bg-[#008A3C] text-white font-bold rounded-xl shadow-md shadow-[#008A3C]/20 hover:-translate-y-0.5 transition-transform border border-transparent">
                  Agri Loan
                </button>
                <button className="h-12 px-6 bg-white text-[#FF8C00] font-bold rounded-xl border-2 border-[#FF8C00]/20 hover:border-[#FF8C00] transition-colors">
                  Details
                </button>
                <button className="h-12 px-6 bg-slate-50 text-slate-600 font-bold rounded-xl border border-slate-200 hover:bg-slate-100 hidden sm:inline-flex items-center justify-center">
                  Cancel
                </button>
              </div>
            </div>
            
             <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Icon Contextual</span>
              <div className="flex flex-wrap gap-4">
                <button className="h-12 px-5 bg-[#009EDB]/10 text-[#009EDB] font-bold rounded-xl flex items-center gap-2 hover:bg-[#009EDB]/20 transition-colors">
                  <CreditCard size={18} /> Pay Bill
                </button>
                <button className="h-12 px-5 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 shadow-lg hover:-translate-y-0.5 transition-transform">
                  Settings <Settings size={18} />
                </button>
                <button className="h-12 w-12 bg-white border border-slate-200 text-slate-500 rounded-xl flex items-center justify-center hover:text-[#FF8C00] hover:border-[#FF8C00]/30 transition-colors">
                  <Bell size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
          <SectionTag text="INPUT FIELDS · 8PX RADIUS · 48PX HEIGHT" theme="light" />
          
          <div className="mt-8 space-y-6 flex-1">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Account Number</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Beneficiary Account: 1004..." 
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white focus:border-[#008A3C] focus:ring-2 focus:ring-[#008A3C]/10 outline-none transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Transfer Amount (SDG)</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="0.00" 
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white focus:border-[#008A3C] focus:ring-2 focus:ring-[#008A3C]/10 outline-none transition-all placeholder:text-slate-400 font-medium text-lg"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">SDG</div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Branch / State</label>
              <div className="relative">
                <select className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white focus:border-[#008A3C] focus:ring-2 focus:ring-[#008A3C]/10 outline-none transition-all appearance-none font-medium text-slate-700 cursor-pointer">
                  <option>Khartoum — Head Office</option>
                  <option>Omdurman Branch</option>
                  <option>Bahri Branch</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <ChevronDown size={20} />
                </div>
              </div>
            </div>
            
            <div className="space-y-2 pt-2">
               <label className="text-xs font-bold text-slate-700">Quick Search</label>
               <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Search size={18} />
                </div>
                <input 
                  type="text" 
                  placeholder="Search transactions..." 
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#009EDB] focus:ring-2 focus:ring-[#009EDB]/10 outline-none transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Badges & Widgets */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
          
          <div className="space-y-4 mb-10">
            <SectionTag text="STATUS BADGES" theme="light" />
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1 bg-[#008A3C]/10 text-[#008A3C] border border-[#008A3C]/20 rounded-full text-xs font-bold">Active</span>
              <span className="px-3 py-1 bg-[#FF8C00]/10 text-[#FF8C00] border border-[#FF8C00]/20 rounded-full text-xs font-bold">Processing</span>
              <span className="px-3 py-1 bg-[#009EDB]/10 text-[#009EDB] border border-[#009EDB]/20 rounded-full text-xs font-bold">Pending</span>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">Premium</span>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full text-xs font-bold">Approved</span>
              <span className="px-3 py-1 bg-orange-50 text-orange-600 border border-orange-200 rounded-full text-xs font-bold">Agri Loan</span>
              <span className="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-200 rounded-full text-xs font-bold">Digital Banking</span>
              <span className="px-3 py-1 bg-slate-900 text-white rounded-full text-xs font-bold">Completed</span>
            </div>
          </div>

          <div className="w-full h-px bg-slate-100 mb-8"></div>

          <div className="space-y-6">
            <SectionTag text="DASHBOARD WIDGETS" theme="light" />
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              {/* Balance */}
              <div className="bg-white border-2 border-[#FF8C00]/20 rounded-2xl p-4 relative overflow-hidden flex flex-col justify-between h-28">
                <div className="absolute left-0 top-0 w-1 h-full bg-[#FF8C00]"></div>
                <span className="text-[9px] font-extrabold text-[#FF8C00] uppercase tracking-wider">BALANCE</span>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 leading-none">248,500</div>
                  <div className="text-xs text-[#008A3C] font-bold mt-1 flex items-center gap-1">↑ +12.4%</div>
                </div>
              </div>

              {/* Loans */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between h-28 hover:bg-slate-100 transition-colors cursor-pointer">
                <span className="text-[9px] font-extrabold text-[#009EDB] uppercase tracking-wider">LOANS</span>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 leading-none">3 Active</div>
                  <div className="text-xs text-slate-400 font-medium mt-1">Due Apr 20</div>
                </div>
              </div>

              {/* Wallet */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between h-28 hover:bg-slate-100 transition-colors cursor-pointer">
                <span className="text-[9px] font-extrabold text-[#008A3C] uppercase tracking-wider">WALLET</span>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 leading-none">12,300</div>
                  <div className="text-xs text-[#FF8C00] font-bold mt-1 flex items-center gap-1">→ Quick Pay</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* WCAG & Extra Controls */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
          <SectionTag text="WCAG 2.1 AA COMPLIANCE" theme="light" />
            
          <div className="mt-8 space-y-4">
              {[
                {text: "Text contrast ratio ≥ 4.5:1 for all copy", status: "Pass", color: "text-[#008A3C] bg-[#008A3C]/10"},
                {text: "48px minimum tap targets on all interactions", status: "Pass", color: "text-[#008A3C] bg-[#008A3C]/10"},
                {text: "Full keyboard navigation across all menus", status: "Pass", color: "text-[#008A3C] bg-[#008A3C]/10"},
                {text: "Semantic HTML + bilingual screen reader", status: "Pass", color: "text-[#008A3C] bg-[#008A3C]/10"},
                {text: "8px grid — 8·16·24·32·40·48·56·64px", status: "System", color: "text-[#009EDB] bg-[#009EDB]/10"}
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-500 flex items-center justify-center">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-sm font-bold text-slate-700">{item.text}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${item.color}`}>
                    {item.status}
                  </span>
                </div>
              ))}
          </div>
          
          <div className="w-full h-px bg-slate-100 my-6"></div>
          
          <SectionTag text="SWITCHES & TOGGLES" theme="light" />
          <div className="mt-4 flex items-center gap-8">
            <div className="flex items-center gap-3">
               <button 
                  onClick={() => setActiveToggle(!activeToggle)}
                  className={`w-12 h-6 rounded-full relative transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#008A3C] ${activeToggle ? 'bg-[#008A3C]' : 'bg-slate-300'}`}
               >
                  <motion.div 
                    layout
                    className="w-4 h-4 rounded-full bg-white absolute top-1 shadow-sm"
                    initial={false}
                    animate={{ left: activeToggle ? '1.5rem' : '0.25rem' }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
               </button>
               <span className="text-sm font-bold text-slate-700">Biometrics</span>
            </div>
            
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative flex items-center justify-center w-5 h-5">
                <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded-md checked:bg-[#009EDB] checked:border-[#009EDB] transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-[#009EDB] outline-none" defaultChecked />
                <Check size={14} className="absolute text-white pointer-events-none opacity-0 peer-checked:opacity-100" strokeWidth={3}/>
              </div>
              <span className="text-sm font-bold text-slate-700">SMS Alerts</span>
            </label>
          </div>
        </div>
      </div>

      {/* Glassmorphism Section */}
      <div className="w-full bg-[#050B14] rounded-[2rem] p-8 md:p-12 relative overflow-hidden flex flex-col justify-center">
         <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-8 z-10 relative">GLASSMORPHISM — 10% WHITE OPACITY · 20PX BACKDROP-BLUR</span>
         
         {/* Background Gradients to visualize glass */}
         <div className="absolute inset-0 z-0">
           {/* Abstract colorful background shapes */}
           <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-r from-[#008A3C] via-[#009EDB] to-[#FF8C00] opacity-80"></div>
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,138,60,0.4)_0%,transparent_50%)]"></div>
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,158,219,0.5)_0%,transparent_50%)]"></div>
           
           {/* Geometric Pattern overlay */}
           <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:40px_40px]"></div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {/* Card 1 */}
            <div className="bg-white/10 backdrop-blur-[20px] rounded-2xl p-6 border border-white/20 shadow-xl relative overflow-hidden group hover:bg-white/15 transition-colors">
               <div className="absolute top-0 left-0 w-1 h-full bg-[#FF8C00]"></div>
               <span className="text-[9px] font-bold text-white/60 tracking-widest uppercase block mb-3">CONFIRM TRANSFER</span>
               <div className="text-white font-extrabold text-xl mb-6 leading-tight">SDG 5,000 → Ahmed Hassan</div>
               <div className="flex gap-3">
                 <button className="bg-[#FF8C00] text-white px-5 py-2 rounded-lg font-bold text-sm shadow-lg hover:bg-[#e67e00] transition-colors">Confirm</button>
                 <button className="bg-white/10 text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-white/20 transition-colors">Cancel</button>
               </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white/10 backdrop-blur-[20px] rounded-2xl p-6 border border-white/20 shadow-xl flex flex-col justify-center hover:bg-white/15 transition-colors">
               <span className="text-[9px] font-bold text-white/60 tracking-widest uppercase block mb-2">PAYMENT ALERT</span>
               <div className="text-white font-bold text-lg mb-1 flex items-center gap-2">
                 <AlertCircle size={18} className="text-[#FF8C00]"/> Bill Due in 3 Days
               </div>
               <div className="text-white/70 text-sm font-medium">Electricity - SDG 680 · Apr 30</div>
            </div>

            {/* Card 3 */}
            <div className="bg-white/10 backdrop-blur-[20px] rounded-2xl p-6 border border-white/20 shadow-xl hover:bg-white/15 transition-colors flex flex-col justify-center">
               <span className="text-[9px] font-bold text-white/60 tracking-widest uppercase block mb-4">STATUSES</span>
               <div className="flex flex-wrap gap-2">
                 <span className="px-3 py-1.5 bg-white/20 text-white border border-white/30 rounded-full text-xs font-bold backdrop-blur-sm">Active</span>
                 <span className="px-3 py-1.5 bg-white/20 text-white border border-white/30 rounded-full text-xs font-bold backdrop-blur-sm">Approved</span>
                 <span className="px-3 py-1.5 bg-white/20 text-white border border-white/30 rounded-full text-xs font-bold backdrop-blur-sm">Premium</span>
               </div>
            </div>
         </div>
      </div>
    </SectionWrapper>
  );
}
