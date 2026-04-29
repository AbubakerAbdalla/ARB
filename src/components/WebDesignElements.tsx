import React from "react";
import { SectionWrapper, SectionTag } from "./Shared";
import { ArrowRight, ChevronRight, Calendar, Clock, MapPin, Star, Quote, Plus, Minus, Users, TrendingUp } from "lucide-react";

export default function WebDesignElements() {
  return (
    <SectionWrapper id="web-design-elements" theme="light-alt">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">
          07 // DIGITAL ECOSYSTEM
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 tracking-tight">
          Website Design Blocks
        </h2>
        <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
          Structural and editorial UI patterns used across the marketing website.
          Designed for optimal readability, visual hierarchy, and brand consistency.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        
        {/* Editorial / News Cards */}
        <div className="lg:col-span-8 space-y-6">
          <SectionTag text="EDITORIAL CARDS · BLOG & NEWS" theme="light" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {/* Standard News Card */}
            <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-200 group cursor-pointer hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="h-48 bg-slate-200 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=800" 
                  alt="Animal Resources" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-wide text-[#008A3C] uppercase">
                  Press Release
                </div>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-4 text-xs font-bold text-slate-400 mb-4">
                  <span className="flex items-center gap-1.5"><Calendar size={14} /> Oct 24, 2023</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} /> 3 min read</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3 group-hover:text-[#008A3C] transition-colors leading-tight">
                  Enhancing Livestock Trade and Animal Resources
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">
                  Discover new financing programs tailored for livestock breeders and animal resource development across Sudan.
                </p>
                <div className="flex items-center text-[#008A3C] font-bold text-sm">
                  Read Article <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Featured Event Card */}
            <div className="bg-[#0C1810] rounded-[2rem] overflow-hidden border border-slate-800 group cursor-pointer hover:shadow-xl transition-all duration-500 hover:-translate-y-1 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#009EDB]/20 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/3 z-0"></div>
              
              <div className="p-8 relative z-10 flex flex-col h-full">
                <div className="bg-[#009EDB]/20 text-[#009EDB] w-max px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase mb-6 border border-[#009EDB]/30">
                  Upcoming Event
                </div>
                
                <h3 className="text-2xl font-extrabold text-white mb-4 leading-tight">
                  Annual Tech Fin Summit 2024
                </h3>
                
                <div className="space-y-3 mb-8 flex-1">
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Calendar size={16} className="text-[#009EDB]" />
                    <span>November 12-14, 2024</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <MapPin size={16} className="text-[#009EDB]" />
                    <span>Grand Hotel, Khartoum</span>
                  </div>
                </div>
                
                <button className="w-full h-12 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors">
                  Register Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation & Structural */}
        <div className="lg:col-span-4 space-y-8 mt-8 lg:mt-0">
          
          {/* Breadcrumbs */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <SectionTag text="BREADCRUMBS" theme="light" />
            <div className="mt-6 flex items-center flex-wrap gap-2 text-sm font-bold">
              <span className="text-slate-400 hover:text-[#008A3C] cursor-pointer transition-colors">Home</span>
              <ChevronRight size={14} className="text-slate-300" />
              <span className="text-slate-400 hover:text-[#008A3C] cursor-pointer transition-colors">Personal</span>
              <ChevronRight size={14} className="text-slate-300" />
              <span className="text-slate-900">Savings Account</span>
            </div>
          </div>

          {/* Pagination */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200">
            <SectionTag text="PAGINATION" theme="light" />
            <div className="mt-6 flex items-center justify-center gap-2">
              <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-[#008A3C] hover:text-[#008A3C] transition-colors">
                <ChevronRight size={18} className="rotate-180" />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#008A3C] text-white font-bold flex items-center justify-center shadow-lg shadow-[#008A3C]/20">1</button>
              <button className="w-10 h-10 rounded-full border transform hover:scale-105 border-slate-200 text-slate-600 font-bold flex items-center justify-center hover:border-slate-300 transition-all">2</button>
              <span className="w-10 h-10 flex items-center justify-center text-slate-400 font-bold">...</span>
              <button className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 font-bold flex items-center justify-center hover:border-slate-300 transition-all">8</button>
              <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#008A3C] hover:text-[#008A3C] transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Informational Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-3xl p-8 border border-blue-100 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-blue-600 tracking-widest uppercase mb-2">NEW FEATURE</div>
            <h4 className="text-lg font-bold text-slate-900 mb-1">Mobile Banking App Updated</h4>
            <p className="text-sm text-slate-500">Experience faster transfers and enhanced security.</p>
          </div>
          <button className="h-10 px-6 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition-colors shrink-0 shadow-md shadow-blue-600/20">
            Download
          </button>
        </div>

        {/* Testimonial Block */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 relative">
          <SectionTag text="TESTIMONIAL BLOCK" theme="light" />
          <div className="absolute top-8 right-8 text-slate-100">
            <Quote size={48} />
          </div>
          <div className="mt-6 relative z-10">
            <div className="flex text-amber-400 mb-4">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-slate-700 font-medium leading-relaxed mb-6">
              "The new corporate banking portal has completely streamlined our payroll process. Transactions that used to take hours now happen instantly."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200">
                <img src="https://ui-avatars.com/api/?name=Sara+Ali&background=008A3C&color=fff" alt="User" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Sara Ali</div>
                <div className="text-xs font-bold text-slate-400">Financial Director, TechCorp</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Stats Block */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200">
          <SectionTag text="STATISTICS BLOCK" theme="light" />
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#008A3C]/10 rounded-2xl flex items-center justify-center text-[#008A3C]">
                <Users size={24} />
              </div>
              <div>
                <div className="text-3xl font-extrabold text-slate-900">2.4M+</div>
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Active Users</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#009EDB]/10 rounded-2xl flex items-center justify-center text-[#009EDB]">
                <TrendingUp size={24} />
              </div>
              <div>
                <div className="text-3xl font-extrabold text-slate-900">$12B</div>
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Assets Managed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Process / Steps */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 relative overflow-hidden">
           <SectionTag text="PROCESS TIMELINE" theme="light" />
           <div className="mt-8 relative">
              <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-100"></div>
              
              <div className="relative pl-10 mb-6 group cursor-pointer">
                <div className="absolute left-2.5 top-1 w-3.5 h-3.5 bg-[#FF8C00] rounded-full ring-4 ring-white shadow-sm transition-transform group-hover:scale-125"></div>
                <h4 className="text-sm font-extrabold text-slate-900 mb-1">Apply Online</h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">Fill out our 2-minute secure application form.</p>
              </div>
              
              <div className="relative pl-10 mb-6 group cursor-pointer">
                <div className="absolute left-2.5 top-1 w-3.5 h-3.5 bg-slate-200 rounded-full ring-4 ring-white transition-colors group-hover:bg-[#008A3C]"></div>
                <h4 className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors mb-1">Upload Documents</h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">Verify your identity instantly via portal.</p>
              </div>

              <div className="relative pl-10 group cursor-pointer">
                <div className="absolute left-2.5 top-1 w-3.5 h-3.5 bg-slate-200 rounded-full ring-4 ring-white transition-colors group-hover:bg-[#009EDB]"></div>
                <h4 className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors mb-1">Account Active</h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">Get your virtual card and start banking.</p>
              </div>
           </div>
        </div>

        {/* Accordion / FAQ */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-col">
          <SectionTag text="FAQ ACCORDION" theme="light" />
          <div className="mt-6 flex-1 space-y-3">
            <div className="border border-[#008A3C] bg-[#008A3C]/5 rounded-xl p-4 cursor-pointer transition-colors">
              <div className="flex justify-between items-center text-[#008A3C]">
                <span className="text-sm font-bold">What is the minimum balance?</span>
                <Minus size={18} />
              </div>
              <p className="mt-3 text-xs text-slate-600 font-medium leading-relaxed">
                Zero minimum balance required for new accounts during the first 6 months. Standard terms apply afterwards.
              </p>
            </div>
            
            <div className="border border-slate-200 rounded-xl p-4 flex justify-between items-center text-slate-600 hover:border-slate-300 cursor-pointer transition-colors">
              <span className="text-sm font-bold">How do I order a new card?</span>
              <Plus size={18} />
            </div>
            
            <div className="border border-slate-200 rounded-xl p-4 flex justify-between items-center text-slate-600 hover:border-slate-300 cursor-pointer transition-colors">
              <span className="text-sm font-bold">International transfer fees?</span>
              <Plus size={18} />
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
