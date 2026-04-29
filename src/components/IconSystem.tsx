import React from 'react';
import { SectionWrapper, SectionTag, GlassCard } from './Shared';
import { Sprout, Droplet, CircleDollarSign, ShieldCheck, Users, BarChart3, ArrowRightLeft, Landmark, MapPin, Bell, Wheat, Smartphone, Cpu, Fingerprint, CreditCard, Briefcase } from 'lucide-react';
import { Logo } from './Shared';
import { CowHead } from './CowIcon';

export default function IconSystem() {
const iconCards = [
    { eng: "Livestock", ar: "ثروة حيوانية", icon: <CowHead className="text-[#008A3C]" size={30} strokeWidth={1.5} />, color: "#008A3C" },
    { eng: "Agriculture", ar: "الزراعة", icon: <Wheat className="text-[#008A3C]" size={30} strokeWidth={1.5} />, color: "#008A3C" },
    { eng: "Water", ar: "الثروة المائية", icon: <Droplet className="text-[#009EDB]" size={30} strokeWidth={1.5} />, color: "#009EDB" },
    { eng: "Finance", ar: "التمويل", icon: <CircleDollarSign className="text-[#FF8C00]" size={30} strokeWidth={1.5} />, color: "#FF8C00" },
    { eng: "Trust", ar: "الثقة والأمان", icon: <ShieldCheck className="text-[#008A3C]" size={30} strokeWidth={1.5} />, color: "#008A3C" },
    { eng: "Community", ar: "المجتمع", icon: <Users className="text-[#009EDB]" size={30} strokeWidth={1.5} />, color: "#009EDB" },
    { eng: "Progress", ar: "التقدم والأداء", icon: <BarChart3 className="text-[#009EDB]" size={30} strokeWidth={1.5} />, color: "#009EDB" },
    { eng: "Transfer", ar: "التحويل", icon: <ArrowRightLeft className="text-[#009EDB]" size={30} strokeWidth={1.5} />, color: "#009EDB" },
    { eng: "App", ar: "التطبيق الرقمي", icon: <Smartphone className="text-[#FF8C00]" size={30} strokeWidth={1.5} />, color: "#FF8C00" },
    { eng: "FinTech", ar: "التكنولوجيا", icon: <Cpu className="text-[#009EDB]" size={30} strokeWidth={1.5} />, color: "#009EDB" },
    { eng: "Identity", ar: "الهوية الرقمية", icon: <Fingerprint className="text-[#008A3C]" size={30} strokeWidth={1.5} />, color: "#008A3C" },
    { eng: "Cards", ar: "البطاقات الذكية", icon: <CreditCard className="text-[#FF8C00]" size={30} strokeWidth={1.5} />, color: "#FF8C00" },
    { eng: "Corporate", ar: "الشركات", icon: <Briefcase className="text-[#009EDB]" size={30} strokeWidth={1.5} />, color: "#009EDB" },
    { eng: "Brand Mark", ar: "شعار الهلال", icon: <Logo className="w-8 h-8" />, color: "#008A3C", noTint: true },
    { eng: "Savings", ar: "المدخرات", icon: <Landmark className="text-[#FF8C00]" size={30} strokeWidth={1.5} />, color: "#FF8C00" },
    { eng: "Branch", ar: "الفروع", icon: <MapPin className="text-[#009EDB]" size={30} strokeWidth={1.5} />, color: "#009EDB" },
    { eng: "Notifications", ar: "الإشعارات", icon: <Bell className="text-[#FF8C00]" size={30} strokeWidth={1.5} />, color: "#FF8C00" },
    { eng: "Agri-Growth", ar: "النمو الزراعي", icon: <Sprout className="text-[#008A3C]" size={30} strokeWidth={1.5} />, color: "#008A3C" },
  ];

  return (
    <SectionWrapper id="icons" theme="light">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">09 // ICON SYSTEM</span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900">Brand Icons</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        {iconCards.map((item, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
              style={{ backgroundColor: item.noTint ? '#f8fafc' : `${item.color}15` }}
            >
              {item.icon}
            </div>
            <div className="font-bold text-slate-900 text-sm mb-1">{item.eng}</div>
            <div className="text-slate-500 text-[11px] font-['Cairo',_sans-serif]">{item.ar}</div>
          </div>
        ))}
      </div>

      <GlassCard theme="light" className="mb-8 p-8 md:p-10">
        <div className="flex items-center gap-2 mb-10">
          <span className="text-xs font-bold tracking-widest uppercase text-slate-600">ICON SIZES</span>
          <span className="text-slate-400">—</span>
          <span className="text-xs font-bold text-slate-600 font-['Cairo',_sans-serif]">مقاسات الأيقونات</span>
        </div>
        
        <div className="flex flex-wrap items-end gap-12 md:gap-20">
          {[16, 24, 32, 48, 64].map((size) => (
            <div key={size} className="flex flex-col items-center gap-4">
              <MapPin color="#008A3C" size={size} strokeWidth={1.5} />
              <div className="text-slate-400 text-xs font-medium">{size}px</div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Animal Resources */}
        <div className="bg-[#008A3C] rounded-2xl p-6 flex items-center gap-4 text-white hover:bg-[#007A35] transition-colors cursor-pointer">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <CowHead size={24} color="white" strokeWidth={2} />
          </div>
          <div>
            <div className="font-bold text-lg leading-tight">Animal Resources</div>
            <div className="text-white/80 text-sm">Loans & Finance</div>
          </div>
        </div>

        {/* Digital Savings */}
        <div className="bg-[#FF8C00] rounded-2xl p-6 flex items-center gap-4 text-white hover:bg-[#E67E00] transition-colors cursor-pointer">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <CircleDollarSign size={24} color="white" strokeWidth={2} />
          </div>
          <div>
            <div className="font-bold text-lg leading-tight">Digital Savings</div>
            <div className="text-white/80 text-sm">Smart Returns</div>
          </div>
        </div>

        {/* Water Resources */}
        <div className="bg-[#009EDB] rounded-2xl p-6 flex items-center gap-4 text-white hover:bg-[#008DBD] transition-colors cursor-pointer">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Droplet size={24} color="white" strokeWidth={2} fill="currentColor" fillOpacity={0.2} />
          </div>
          <div>
            <div className="font-bold text-lg leading-tight">Water Resources</div>
            <div className="text-white/80 text-sm">Sustainable Banking</div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
