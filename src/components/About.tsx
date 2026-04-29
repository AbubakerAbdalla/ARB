import React from 'react';
import { GlassCard, SectionTag, SectionWrapper } from './Shared';

export default function About() {
  return (
    <SectionWrapper id="about" theme="light">
      <div className="mb-12">
        <span className="text-sm text-[#008A3C] font-bold tracking-widest uppercase mb-4 block">02 // About ARB</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-800">Bank Heritage & Vision</h2>
        <p className="text-slate-600 max-w-3xl text-lg">
          The legacy of the Animal Resources Bank dates back to its establishment in 1992 as a public joint-stock company. Since its inception, ARB has served as a vital economic pillar, aimed at developing national resources and providing exceptional banking services to all segments of society in Sudan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="col-span-1 lg:col-span-2">
           <GlassCard theme="light" className="h-full border-l-4 border-l-[#008A3C] p-8 md:p-10">
             <SectionTag text="Our Mission" theme="light" />
             <p className="text-xl md:text-2xl font-light leading-relaxed text-slate-800 mb-6">
               "Providing comprehensive and integrated banking services to all segments of society using the latest scientific programs, advanced technology, qualified cadres, and specialized companies."
             </p>
             <p className="text-lg text-slate-500 font-serif mb-6" dir="rtl">
               "تقديم خدمات مصرفية شاملة ومتكاملة لكافة شرائح المجتمع، باستخدام أحدث التقنيات والبرامج العلمية المتطورة، وعبر كوادر مؤهلة وشركات متخصصة."
             </p>
           </GlassCard>
        </div>
        
        <div className="col-span-1">
           <GlassCard theme="light" className="h-full border-t-4 border-t-[#009EDB] p-8">
             <SectionTag text="Our Vision" theme="light" />
             <h3 className="text-3xl font-extrabold text-slate-800 mb-4 leading-tight">
               Leadership and <span className="text-[#009EDB]">inclusivity</span> in providing distinguished banking services.
             </h3>
             <p className="text-xl text-slate-500 font-serif" dir="rtl">الريادة والشمول في تقديم خدمات مصرفية متميزة.</p>
           </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <GlassCard theme="light" className="p-6 border-t-2 border-t-[#FF8C00] hover:-translate-y-1 transition-transform">
           <div className="w-12 h-12 bg-[#FF8C00]/10 rounded-full flex items-center justify-center mb-6 border border-[#FF8C00]/20">
              <span className="text-xl font-bold text-[#FF8C00]">01</span>
           </div>
           <h3 className="text-xl font-bold text-slate-800 mb-2">Inclusivity</h3>
           <p className="text-sm text-slate-600 mb-4">Providing distinguished services across all sectors and communities.</p>
           <p className="text-[13px] text-slate-500 font-serif" dir="rtl">الشمولية: تقديم خدمات متميزة لكافة القطاعات والمجتمعات.</p>
        </GlassCard>

        <GlassCard theme="light" className="p-6 border-t-2 border-t-[#009EDB] hover:-translate-y-1 transition-transform">
           <div className="w-12 h-12 bg-[#009EDB]/10 rounded-full flex items-center justify-center mb-6 border border-[#009EDB]/20">
              <span className="text-xl font-bold text-[#009EDB]">02</span>
           </div>
           <h3 className="text-xl font-bold text-slate-800 mb-2">Technical Innovation</h3>
           <p className="text-sm text-slate-600 mb-4">Keeping pace with digital evolution and transformation in all activities.</p>
           <p className="text-[13px] text-slate-500 font-serif" dir="rtl">الابتكار التقني: مواكبة التطور الرقمي والتحول في كافة الأنشطة المصرفية.</p>
        </GlassCard>

        <GlassCard theme="light" className="p-6 border-t-2 border-t-[#008A3C] hover:-translate-y-1 transition-transform">
           <div className="w-12 h-12 bg-[#008A3C]/10 rounded-full flex items-center justify-center mb-6 border border-[#008A3C]/20">
              <span className="text-xl font-bold text-[#008A3C]">03</span>
           </div>
           <h3 className="text-xl font-bold text-slate-800 mb-2">Professional Excellence</h3>
           <p className="text-sm text-slate-600 mb-4">Relying on highly efficient banking and technical expertise.</p>
           <p className="text-[13px] text-slate-500 font-serif" dir="rtl">التميز المهني: الاعتماد على خبرات مصرفية وتقنية عالية الكفاءة.</p>
        </GlassCard>

        <GlassCard theme="light" className="p-6 border-t-2 border-t-[#F5B731] hover:-translate-y-1 transition-transform">
           <div className="w-12 h-12 bg-[#F5B731]/10 rounded-full flex items-center justify-center mb-6 border border-[#F5B731]/20">
              <span className="text-xl font-bold text-[#F5B731]">04</span>
           </div>
           <h3 className="text-xl font-bold text-slate-800 mb-2">Developmental Duty</h3>
           <p className="text-sm text-slate-600 mb-4">Supporting the national economy and developing productive sectors.</p>
           <p className="text-[13px] text-slate-500 font-serif" dir="rtl">المسؤولية التنموية: دعم الاقتصاد الوطني وتنمية القطاعات الإنتاجية.</p>
        </GlassCard>
      </div>

      <GlassCard theme="light" className="p-8 md:p-10 mb-8 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-slate-200/50 to-transparent rounded-bl-full pointer-events-none"></div>
         
         <div className="flex flex-col md:flex-row gap-12 relative z-10">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-[#008A3C] mb-4">Personal Banking</h3>
              <p className="text-slate-600 mb-6 max-w-md">Our Current Account is designed for individuals and businesses who require frequent transactions and easy access. We offer Neon Mobile App, Internet Banking, and robust financing solutions (Auto, Real Estate, Education).</p>
              
              <ul className="space-y-3">
                 <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#008A3C]"></div>
                   <span>Accounts & Term Deposits</span>
                 </li>
                 <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#008A3C]"></div>
                   <span>Debit & Prepaid Cards</span>
                 </li>
                 <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#008A3C]"></div>
                   <span>Neon Next-Gen Mobile App</span>
                 </li>
              </ul>
            </div>
            
            <div className="w-px bg-slate-200 hidden md:block"></div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-[#009EDB] mb-4">Corporate & Institutions</h3>
              <p className="text-slate-600 mb-6 max-w-md">Our Corporate Current Accounts provide your business with a reliable and flexible way to manage daily transactions, along with SME Solutions and Trade Finance (LCs, LGs).</p>
              
              <ul className="space-y-3">
                 <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#009EDB]"></div>
                   <span>Trade Finance & Forex</span>
                 </li>
                 <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#009EDB]"></div>
                   <span>Microfinance & SME Support</span>
                 </li>
                 <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#009EDB]"></div>
                   <span>Corporate Digital Banking</span>
                 </li>
              </ul>
            </div>
         </div>
      </GlassCard>

    </SectionWrapper>
  );
}
