import React, { useState } from "react";
import { SectionWrapper, SectionTag } from "./Shared";
import { 
  ArrowRight, ArrowLeftRight, Info, Navigation, 
  Building2, Landmark, CreditCard, TrendingUp, 
  Globe, Smartphone, Shield, Percent, MapPin
} from "lucide-react";

export default function BankSpecificElements() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [loanMonths, setLoanMonths] = useState(24);
  const [sendAmount, setSendAmount] = useState(1000);
  const exRate = 601.50;

  // Simple amortized loan formula for demonstration
  const interestRate = 0.15; // 15%
  const monthlyRate = interestRate / 12;
  const monthlyPayment = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanMonths)) / 
    (Math.pow(1 + monthlyRate, loanMonths) - 1)
  ) || 0;

  return (
    <SectionWrapper id="bank-specific-elements" theme="light" className="bg-[#F8FAFC]">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">
          08 // DIGITAL ECOSYSTEM
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 tracking-tight">
          Banking Conversions & Utilities
        </h2>
        <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
          Application-specific components bridging the gap between marketing and transactional flows. Need-based utilities driving customer conversion.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* News Ticker */}
        <div className="col-span-1 lg:col-span-12">
          <SectionTag text="LIVE MARKET TICKER" theme="light" />
          <div className="mt-4 w-full bg-[#0C1810] rounded-2xl p-3 flex items-center overflow-hidden border border-slate-800 relative z-10 shadow-lg">
            <div className="bg-[#FF8C00] text-white text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-widest shrink-0 z-20 shadow-[8px_0_15px_#0C1810] flex items-center gap-2">
              <Globe size={14} className="animate-pulse" /> Live Rates
            </div>
            {/* Scroll Container */}
            <div className="flex px-6 gap-12 text-sm font-mono text-slate-300 w-full overflow-hidden relative overflow-x-auto no-scrollbar whitespace-nowrap mask-edges">
              <span className="shrink-0 flex items-center gap-2 font-bold">USD/SDG <span className="text-green-400">601.50 ▲</span></span>
              <span className="shrink-0 flex items-center gap-2 font-bold">EUR/SDG <span className="text-red-400">652.20 ▼</span></span>
              <span className="shrink-0 flex items-center gap-2 font-bold">GBP/SDG <span className="text-green-400">764.10 ▲</span></span>
              <span className="shrink-0 flex items-center gap-2 font-bold">AED/SDG <span className="text-slate-400">163.40 ▬</span></span>
              <span className="shrink-0 flex items-center gap-2 font-bold">SAR/SDG <span className="text-green-400">160.20 ▲</span></span>
              <span className="shrink-0 flex items-center gap-2 font-bold">KWD/SDG <span className="text-slate-400">1960.50 ▬</span></span>
            </div>
          </div>
        </div>

        {/* Currency Exchanger */}
        <div className="col-span-1 lg:col-span-5 bg-white rounded-3xl p-8 border border-slate-200 hover:shadow-xl transition-shadow duration-300">
          <SectionTag text="CURRENCY EXCHANGER" theme="light" />
          <div className="mt-8 space-y-4">
            
            {/* You Send */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 focus-within:border-[#009EDB] focus-within:ring-1 focus-within:ring-[#009EDB] transition-all">
               <div className="text-xs font-bold text-slate-500 mb-2">You Send</div>
               <div className="flex justify-between items-center">
                 <input 
                   type="number" 
                   value={sendAmount} 
                   onChange={(e) => setSendAmount(Number(e.target.value))}
                   className="bg-transparent text-2xl font-extrabold text-slate-900 outline-none w-1/2" 
                 />
                 <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2 font-bold text-slate-700 shadow-sm cursor-pointer hover:border-slate-300 transition-colors">
                   <img src="https://flagicons.lipis.dev/flags/4x3/us.svg" className="w-5 object-cover rounded-sm" alt="US" /> USD
                 </div>
               </div>
            </div>
            
            {/* Switch icon */}
            <div className="flex justify-center -my-3 relative z-10">
              <button className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-[#009EDB] shadow-md hover:scale-110 hover:text-white hover:bg-[#009EDB] transition-all hover:border-[#009EDB]">
                <ArrowLeftRight size={16} className="rotate-90 md:rotate-0" />
              </button>
            </div>
            
            {/* Recipient Gets */}
            <div className="bg-[#009EDB]/5 border border-[#009EDB]/20 rounded-2xl p-4">
               <div className="text-xs font-bold text-[#009EDB] mb-2">Recipient Gets</div>
               <div className="flex justify-between items-center">
                 <div className="text-2xl font-extrabold text-[#009EDB]">
                   {(sendAmount * exRate).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                 </div>
                 <div className="bg-white border border-[#009EDB]/20 rounded-xl px-3 py-2 flex items-center gap-2 font-bold text-[#009EDB] shadow-sm cursor-pointer">
                   <img src="https://flagicons.lipis.dev/flags/4x3/sd.svg" className="w-5 object-cover rounded-sm border border-slate-100" alt="SD" /> SDG
                 </div>
               </div>
            </div>

            <div className="flex justify-between items-center py-2 px-1 text-sm bg-slate-50/50 rounded-lg">
              <span className="text-slate-500 font-medium flex items-center gap-1"><TrendingUp size={14}/> Mid-market Rate</span>
              <span className="font-bold text-slate-900">1 USD = {exRate.toFixed(2)} SDG</span>
            </div>

            <button className="w-full h-14 bg-[#009EDB] text-white font-bold rounded-xl hover:bg-[#008AC0] transition-colors shadow-lg shadow-[#009EDB]/20 mt-4 text-sm tracking-wide">
              Initiate Transfer
            </button>
          </div>
        </div>

        {/* Loan Calculator */}
        <div className="col-span-1 lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 flex flex-col hover:shadow-xl transition-shadow duration-300">
          <SectionTag text="LOAN CALCULATOR" theme="light" />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 flex-1">
            
            {/* Sliders Side */}
            <div className="space-y-8 flex flex-col justify-center">
              <div>
                 <div className="flex justify-between items-end mb-4">
                   <label className="text-sm font-bold text-slate-700">Loan Amount</label>
                   <span className="text-xl font-extrabold text-[#008A3C]">{loanAmount.toLocaleString()} SDG</span>
                 </div>
                 <input 
                   type="range" min="50000" max="5000000" step="10000" 
                   value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} 
                   className="w-full accent-[#008A3C] h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer drop-shadow-sm" 
                 />
                 <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2">
                   <span>50k</span>
                   <span>5M</span>
                 </div>
              </div>

              <div>
                 <div className="flex justify-between items-end mb-4">
                   <label className="text-sm font-bold text-slate-700">Duration (Months)</label>
                   <span className="text-xl font-extrabold text-slate-900">{loanMonths} Months</span>
                 </div>
                 <input 
                   type="range" min="6" max="72" step="6" 
                   value={loanMonths} onChange={(e) => setLoanMonths(Number(e.target.value))} 
                   className="w-full accent-slate-900 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer drop-shadow-sm" 
                 />
                 <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2">
                   <span>6m</span>
                   <span>72m</span>
                 </div>
              </div>
              
              <div className="bg-[#008A3C]/5 border border-[#008A3C]/20 rounded-xl p-4 flex items-center gap-4">
                 <div className="bg-white p-2 rounded-lg border border-[#008A3C]/10 shadow-sm text-[#008A3C]">
                   <Percent size={20} />
                 </div>
                 <div>
                   <div className="text-[10px] font-bold text-[#008A3C] uppercase tracking-wider">Fixed Interest Rate</div>
                   <div className="text-sm font-extrabold text-[#007030]">15.0% p.a.</div>
                 </div>
              </div>
            </div>
            
            {/* Result Side */}
            <div className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-200 flex flex-col justify-center items-center text-center relative overflow-hidden">
               {/* Background decors */}
               <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#008A3C]/5 rounded-full blur-2xl"></div>
               <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#FF8C00]/5 rounded-full blur-2xl"></div>

               <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 z-10 relative">Estimated Monthly EMI</span>
               
               <div className="text-4xl lg:text-5xl font-black text-slate-900 mb-2 z-10 relative tabular-nums tracking-tighter">
                 {monthlyPayment.toLocaleString()}
               </div>
               <div className="text-sm font-bold text-[#FF8C00] mb-8 z-10 relative bg-[#FF8C00]/10 px-3 py-1 rounded-full">
                 SDG / Month
               </div>
               
               <button className="w-full h-14 bg-[#008A3C] text-white font-bold rounded-xl hover:bg-[#007030] transition-colors shadow-lg shadow-[#008A3C]/20 z-10 relative">
                 Apply for Loan
               </button>
               <div className="mt-5 text-[10px] text-slate-500 font-medium flex items-center gap-1.5 justify-center z-10 relative bg-white px-3 py-1.5 rounded-full border border-slate-200">
                 <Shield size={12} className="text-[#008A3C]" /> Pre-approval won't affect your credit score
               </div>
            </div>

          </div>
        </div>

        {/* Branch / ATM Locator */}
        <div className="col-span-1 lg:col-span-6 bg-white rounded-3xl overflow-hidden border border-slate-200 flex flex-col group relative transition-shadow hover:shadow-xl">
          <div className="absolute top-6 left-6 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-slate-200">
            <SectionTag text="BRANCH & ATM LOCATOR" theme="light" />
          </div>
          
          {/* Interactive Google Map centered on Sudan */}
          <div className="h-72 w-full relative overflow-hidden group/map">
            <iframe 
              title="Sudan Map"
              width="100%" 
              height="100%" 
              frameBorder="0" 
              scrolling="no" 
              marginHeight={0} 
              marginWidth={0} 
              src="https://maps.google.com/maps?q=Khartoum,+Sudan&t=&z=12&ie=UTF8&iwloc=&output=embed"
              style={{ border: 0 }}
              allowFullScreen
            ></iframe>
            
            {/* Overlay map pins (Static position mockup) */}
            <div className="absolute inset-0 pointer-events-none">
              
              {/* Khartoum Main Branch Pin */}
              <div className="absolute top-[45%] left-[45%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="bg-white px-2 py-1 rounded-md shadow-md mb-1 text-[10px] font-bold text-slate-800 flex items-center gap-1 transition-opacity">
                   <Building2 size={10} className="text-[#008A3C]" />
                   Main Branch
                </div>
                <div className="w-12 h-12 rounded-full bg-[#008A3C]/20 flex items-center justify-center animate-pulse">
                   <div className="w-8 h-8 bg-[#008A3C] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#008A3C]/50 pointer-events-auto cursor-pointer hover:scale-110 transition-transform border-2 border-white">
                     <MapPin size={16} />
                   </div>
                </div>
              </div>

              {/* Afra Mall Express Pin */}
              <div className="absolute top-[60%] left-[65%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="bg-white px-2 py-1 rounded-md shadow-md mb-1 text-[10px] font-bold text-slate-800 flex items-center gap-1 transition-opacity">
                   <Landmark size={10} className="text-[#FF8C00]" />
                   Afra Mall
                </div>
                <div className="w-12 h-12 rounded-full bg-[#FF8C00]/20 flex items-center justify-center animate-pulse" style={{ animationDelay: '1s' }}>
                   <div className="w-8 h-8 bg-[#FF8C00] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#FF8C00]/50 pointer-events-auto cursor-pointer hover:scale-110 transition-transform border-2 border-white">
                     <MapPin size={16} />
                   </div>
                </div>
              </div>

            </div>
          </div>

          <div className="p-6 relative z-10 bg-white -mt-6 rounded-t-3xl flex-1 flex flex-col border-t border-slate-100 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
             <div className="relative mb-6">
               <input 
                 type="text" 
                 placeholder="Search city, neighborhood, or zip code" 
                 className="w-full h-12 pl-12 pr-12 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#008A3C] focus:ring-2 focus:ring-[#008A3C]/10 outline-none transition-all font-medium text-sm text-slate-700" 
               />
               <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
               <div className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#008A3C]/10 rounded flex items-center justify-center text-[#008A3C] cursor-pointer">
                 <Navigation size={12} />
               </div>
             </div>
             
             <div className="space-y-4 flex-1 h-48 overflow-y-auto pr-2 custom-scrollbar">
                {/* Branch Item 1 */}
                <div className="p-4 border border-slate-200 rounded-2xl hover:border-[#008A3C] hover:shadow-md transition-all cursor-pointer group/item bg-white relative overflow-hidden">
                  <div className="absolute left-0 top-0 w-1 h-full bg-[#008A3C] opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-900 group-hover/item:text-[#008A3C] transition-colors text-sm">Khartoum Main Branch</h4>
                    <span className="text-[10px] font-bold text-[#008A3C] bg-[#008A3C]/10 px-2 py-0.5 rounded-full whitespace-nowrap">0.8 km</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-3 flex items-start gap-1"><MapPin size={14} className="shrink-0 mt-0.5 text-slate-400" /> 15 Al-Qasr Ave, Downtown Khartoum</p>
                  <div className="flex gap-2">
                     <span className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-md"><Building2 size={12} className="text-slate-400" /> Branch</span>
                     <span className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-md"><Landmark size={12} className="text-slate-400" /> 24/7 ATM</span>
                  </div>
                </div>

                {/* ATM Item 2 */}
                <div className="p-4 border border-slate-200 rounded-2xl hover:border-[#FF8C00] hover:shadow-md transition-all cursor-pointer group/item bg-white relative overflow-hidden">
                  <div className="absolute left-0 top-0 w-1 h-full bg-[#FF8C00] opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-900 group-hover/item:text-[#FF8C00] transition-colors text-sm">Afra Mall Express</h4>
                    <span className="text-[10px] font-bold text-[#FF8C00] bg-[#FF8C00]/10 px-2 py-0.5 rounded-full whitespace-nowrap">3.2 km</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-3 flex items-start gap-1"><MapPin size={14} className="shrink-0 mt-0.5 text-slate-400" /> Ground Floor, Near Main Entrance</p>
                  <div className="flex gap-2">
                     <span className="text-[10px] text-slate-600 font-bold flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-md"><Landmark size={12} className="text-slate-400" /> Depository ATM</span>
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Ad Promos */}
        <div className="col-span-1 lg:col-span-6 bg-[#0C1810] rounded-3xl p-1 border border-slate-800 relative overflow-hidden flex flex-col justify-between group">
           
           <div className="bg-gradient-to-br from-[#1E293B] to-[#050B14] rounded-[1.4rem] p-8 md:p-10 h-full w-full relative overflow-hidden z-10 flex flex-col justify-between">
              
              {/* Blur orb */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF8C00]/20 rounded-full blur-[60px] -translate-y-1/3 translate-x-1/3 transition-transform duration-700 group-hover:scale-110"></div>
              
              <div className="relative z-10">
                 <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 w-fit mb-12">
                   <SectionTag text="PROMOTIONAL BANNER" theme="dark" />
                 </div>
                 
                 <div className="w-16 h-16 bg-gradient-to-tr from-[#FF8C00] to-yellow-400 rounded-2xl flex justify-center items-center text-white mb-6 shadow-[0_10px_30px_rgba(255,140,0,0.3)] border border-white/20 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
                   <CreditCard size={32} />
                 </div>
                 <h3 className="text-3xl font-extrabold text-white mb-4 leading-tight">Premium Travel <br/> Credit Card</h3>
                 <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8 max-w-sm">
                   Earn 5x miles on all international transactions and enjoy unlimited complimentary airport lounge access worldwide. No annual fee for the first year.
                 </p>
              </div>

              <div className="relative z-10">
                 <button className="bg-white text-slate-900 px-6 py-3.5 rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-xl flex items-center gap-3 w-max group/btn">
                   Apply Now <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                 </button>
              </div>
           </div>
        </div>

        {/* Global Call to Action Center */}
        <div className="col-span-1 lg:col-span-12 bg-[#008A3C] rounded-[2.5rem] p-10 md:p-16 lg:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between text-white mt-8 shadow-2xl">
           <div className="absolute inset-0">
             {/* Abstract background shapes */}
             <div className="absolute -left-32 -top-32 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px]"></div>
             <div className="absolute right-0 bottom-0 w-3/4 h-full bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.1)_0%,transparent_60%)]"></div>
             {/* Decorative Grid */}
             <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,1)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,1)_2px,transparent_2px)] [background-size:60px_60px]"></div>
           </div>
           
           <div className="relative z-10 max-w-3xl mb-10 md:mb-0 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-extrabold uppercase tracking-widest mb-8">
                <Smartphone size={16} /> Open Your Account in 5 Mins
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-[1.1] tracking-tight">
                Ready to take control of<br className="hidden md:block"/> your financial growth?
              </h2>
              <p className="text-emerald-50 text-lg md:text-xl font-medium max-w-xl mx-auto md:mx-0 leading-relaxed opacity-90">
                Join thousands of businesses and individuals experiencing the next generation of digital banking. Zero paperwork required.
              </p>
           </div>
           
           <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
              <button className="h-14 px-8 bg-white text-[#008A3C] font-extrabold rounded-xl hover:-translate-y-1 transition-all shadow-[0_15px_30px_rgba(0,0,0,0.15)] flex items-center justify-center gap-2 text-lg">
                Get Started
              </button>
              <button className="h-14 px-8 bg-[#008A3C] border-2 border-emerald-400/50 text-white font-extrabold rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center text-lg">
                Talk to an Expert
              </button>
           </div>
        </div>

      </div>
    </SectionWrapper>
  );
}
