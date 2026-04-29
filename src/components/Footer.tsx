import React from 'react';
import { FullLogo } from './Shared';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#0C1810] border-t border-white/5 py-16 px-6 md:px-12 mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiPjwvcmVjdD4KPC9zdmc+')] opacity-20"></div>
      
      <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#FF8C00]/20 rounded-[50%] blur-[80px] pointer-events-none"></div>

      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="mb-6 opacity-70 hover:opacity-100 transition-all duration-500 inline-block">
             <FullLogo className="h-6" darkTheme={true} />
          </div>
          <div className="text-xs text-white/30 font-medium tracking-wide">ARB Master Brand Identity · V.20 Digital Powerhouse</div>
          <div className="text-xs text-white/20 mt-1 font-serif" dir="rtl">بنك الثروة الحيوانية · الهوية البصرية الرقمية الشاملة</div>
        </div>
        
        <div className="flex gap-8 text-xs text-white/30 font-medium">
          <a href="#strategy" className="hover:text-white transition-colors">Strategy</a>
          <a href="#ui" className="hover:text-white transition-colors">UI Kit</a>
          <a href="#accessibility" className="hover:text-white transition-colors">Accessibility</a>
        </div>
        
        <div className="text-xs text-white/20 text-center md:text-right border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
          <div className="font-bold text-white/40 mb-1">Confidential</div>
          <div>Internal Use Only</div>
          <div className="mt-2 text-white/40 font-medium">Developed by MS Rockets Team</div>
        </div>
      </div>
    </footer>
  );
}
