import React, { useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Strategy from './components/Strategy';
import About from './components/About';
import LogoSystem from './components/LogoSystem';
import Colors from './components/Colors';
import Typography from './components/Typography';
import UiComponentSystem from './components/UiComponentSystem';
import IconSystem from './components/IconSystem';
import Motion from './components/Motion';
import Shapes from './components/Shapes';
import Touchpoints from './components/Touchpoints';
import Accessibility from './components/Accessibility';
import WebDesignElements from './components/WebDesignElements';
import BankSpecificElements from './components/BankSpecificElements';
import BestPractices from './components/BestPractices';
import Usability from './components/Usability';
import Sitemap from './components/Sitemap';
import Footer from './components/Footer';

export default function App() {
  return (
    <div id="pdf-export-content" className="min-h-screen bg-slate-50 overflow-x-hidden relative font-sans selection:bg-[#FF8C00]/30 scroll-smooth">
      {/* 
        The top level background provides the dark theme for Nav, Hero. 
        Subsequent sections use their own SectionWrapper which dictates their background.
      */}
      <div className="relative z-10 w-full bg-[#0C1810] text-white">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        <Nav />
        <Hero />
      </div>

      <Stats />
      
      {/* Mixed theme sections */}
      <Strategy />
      <About />
      <LogoSystem />
      <Colors />
      <Typography />
      <UiComponentSystem />
      <WebDesignElements />
      <BankSpecificElements />
      <IconSystem />
      <Motion />
      <Shapes />
      <Touchpoints />
      <Accessibility />
      <BestPractices />
      <Sitemap />
      <Usability />
      
      <Footer />
    </div>
  );
}
