import React from "react";
import { SectionWrapper, SectionTag, GlassCard } from "./Shared";
import {
  ShieldCheck,
  Search,
  Gauge,
  Share2,
  Landmark,
  CheckCircle,
  Zap,
  Lock,
  Globe,
  Activity,
  ThumbsUp,
  Cpu,
  BarChart,
  Smartphone,
  Server
} from "lucide-react";

export default function BestPractices() {
  return (
    <SectionWrapper id="best-practices" theme="light-alt">
      <div className="mb-12">
        <span className="text-sm text-[#FF8C00] font-bold tracking-widest uppercase mb-4 block">
          14 // Architecture & Strategy
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 tracking-tight">
          Best Practices & Guidelines
        </h2>
        <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
          Comprehensive standards for banking sector digital presence. Focusing
          on SEO, security, speed analytics, social integration, and holistic
          bank-specific strategies.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* SEO Section */}
        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col hover:shadow-lg transition-shadow">
          <div className="w-14 h-14 bg-[#009EDB]/10 rounded-2xl flex items-center justify-center text-[#009EDB] mb-6">
            <Search size={28} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">SEO Architecture</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-1">
            Ensure maximum visibility for financial products using structured data,
            semantic HTML, and localized search optimization for branch locations.
          </p>
          <ul className="space-y-3">
            {[
              "Impeccable semantic HTML structure",
              "Schema.org markup for financial institutions",
              "Localized SEO mapping for branch discoverability",
              "Dynamic meta-tags for individual services"
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                <CheckCircle size={16} className="text-[#009EDB] shrink-0 mt-0.5" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Security Section */}
        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col hover:shadow-lg transition-shadow">
          <div className="w-14 h-14 bg-[#008A3C]/10 rounded-2xl flex items-center justify-center text-[#008A3C] mb-6">
            <ShieldCheck size={28} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Security & Trust</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-1">
            Bank-grade security protocols applied at the frontend layer to ensure
            data integrity, prevent XSS attacks, and inspire instant customer trust.
          </p>
          <ul className="space-y-3">
            {[
              "Strict Content Security Policy (CSP)",
              "Zero reliance on unverified third-party scripts",
              "Obfuscated DOM structure for sensitive credentials",
              "Continuous automated vulnerability audits"
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                <Lock size={16} className="text-[#008A3C] shrink-0 mt-0.5" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Speed Analytics Section */}
        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col hover:shadow-lg transition-shadow">
          <div className="w-14 h-14 bg-[#FF8C00]/10 rounded-2xl flex items-center justify-center text-[#FF8C00] mb-6">
            <Gauge size={28} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Speed Analytics</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-1">
            High-performance infrastructure measured through Core Web Vitals to guarantee
            instant load times even in low-bandwidth areas.
          </p>
          <ul className="space-y-3">
            {[
              "LCP < 1.2s for optimal bounce rate reduction",
              "Aggressive static asset caching & CDN delivery",
              "Deferred loading of telemetry and analytics",
              "Optimized payload sizes for rural banking branches"
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                <Zap size={16} className="text-[#FF8C00] shrink-0 mt-0.5" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media Integrations */}
        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col hover:shadow-lg transition-shadow">
          <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6">
            <Share2 size={28} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Social Integrations</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-1">
            Strategic placement of social proof and sharing capabilities, carefully
            balancing regulatory compliance with organic virality.
          </p>
          <ul className="space-y-3">
            {[
              "Rich Open Graph tags for shareable links",
              "Isolated environments for external social widgets",
              "Unified analytics across all social touchpoints",
              "Compliant one-click sharing for marketing campaigns"
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                <Globe size={16} className="text-purple-600 shrink-0 mt-0.5" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* WordPress Server Optimization */}
        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col hover:shadow-lg transition-shadow lg:col-span-2">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
            <Server size={28} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">WordPress Server Optimization</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-1">
            Enterprise-grade server configuration designed specifically for high-traffic financial platforms running on WordPress, ensuring maximum uptime, security, and TTFB.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ul className="space-y-3">
              {[
                "Nginx with FastCGI Microcaching",
                "Redis Object Cache integration for database queries",
                "Dedicated PHP-FPM pools for optimal process management",
                "Memcached for scalable in-memory caching"
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                  <Activity size={16} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {[
                "Web Application Firewall (WAF) rule sets for WP",
                "Database optimization (InnoDB, optimized indexes)",
                "Strict file permission management for uploading/media",
                "Cloudflare APO for edge-level HTML caching"
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                  <Activity size={16} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bank Guidelines */}
      <div className="bg-[#0C1810] rounded-[2rem] p-8 md:p-12 text-white overflow-hidden relative mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#008A3C]/10 to-[#009EDB]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#008A3C]/20 border border-[#008A3C]/30 rounded-full text-[#008A3C] text-xs font-bold uppercase tracking-wider mb-6">
            <Landmark size={14} /> Core Methodology
          </div>
          <h3 className="text-3xl font-extrabold mb-4 leading-tight">
            Banking Frontend<br />Guidelines
          </h3>
          <p className="text-slate-400 mb-8 max-w-md leading-relaxed">
            Financial institutions require a distinct approach to web architecture.
            We prioritize zero-latency transaction interfaces, stringent accessibility,
            and uncompromising data compliance.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white">
                <Activity size={20} />
              </div>
              <h4 className="font-bold text-sm">Resiliency</h4>
              <p className="text-xs text-slate-400">Offline-capable core flows via service workers.</p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white">
                <Smartphone size={20} />
              </div>
              <h4 className="font-bold text-sm">Mobile First</h4>
              <p className="text-xs text-slate-400">Tap targets &gt;48px, native-feeling transitions.</p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white">
                <Server size={20} />
              </div>
              <h4 className="font-bold text-sm">Edge Delivery</h4>
              <p className="text-xs text-slate-400">Computing at edge for lowest possible latency.</p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white">
                <ThumbsUp size={20} />
              </div>
              <h4 className="font-bold text-sm">Accessibility</h4>
              <p className="text-xs text-slate-400">WCAG 2.1 AA compliance across all components.</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 h-full min-h-[300px] flex items-center justify-center lg:justify-end">
             {/* Abstract Dashboard/Guidelines Graph */}
             <div className="w-full max-w-[400px] aspect-square rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-md p-6 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                   <div className="flex space-x-2">
                     <div className="w-3 h-3 rounded-full bg-red-400"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                     <div className="w-3 h-3 rounded-full bg-green-400"></div>
                   </div>
                   <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">System Status</span>
                </div>

                <div className="flex-1 border border-white/5 rounded-xl bg-black/20 p-4 space-y-4">
                  <div className="flex justify-between items-end h-24 mb-4 border-b border-white/10 pb-2">
                    {[40, 70, 45, 90, 60, 85, 100].map((h, i) => (
                      <div key={i} className="w-8 shrink-0 bg-gradient-to-t from-[#008A3C]/20 to-[#008A3C] rounded-t-sm" style={{ height: `${h}%` }}></div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                       <span className="flex items-center gap-2 text-xs font-medium text-slate-300"><Cpu size={14} className="text-[#009EDB]"/> Lighthouse Score</span>
                       <span className="text-xs font-mono text-green-400">99/100</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-green-400 w-[99%]"></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                       <span className="flex items-center gap-2 text-xs font-medium text-slate-300"><BarChart size={14} className="text-[#009EDB]"/> Security Rating</span>
                       <span className="text-xs font-mono text-green-400">A+</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-[#008A3C] w-full"></div>
                    </div>
                  </div>
                </div>
             </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
