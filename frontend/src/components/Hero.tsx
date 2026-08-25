import Link from 'next/link';
import { AlertCircle, ShieldAlert, Radio, MapPin, Activity, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200">
      {/* Background Abstract Grid & Geo Accent */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Mission Tagline Badge */}
            <div className="animate-fade-in-up inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-blue-600 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="font-mono uppercase tracking-wider text-[11px] text-slate-600">
                Detect. Respond. Protect.
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-emerald-600 font-mono text-[11px] font-bold">System Ready</span>
            </div>

            {/* Main Heading */}
            <h1 className="animate-fade-in-up animation-delay-100 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Smart Disaster Management <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-600 to-indigo-600">
                for Safer Communities
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="animate-fade-in-up animation-delay-200 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              A unified platform connecting citizens and authorities for faster disaster reporting, 
              real-time awareness, coordinated response, and safer communities.
            </p>

            {/* Call to Action Buttons */}
            <div className="animate-fade-in-up animation-delay-300 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/citizen/login"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-4 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-xl shadow-red-600/25 border border-red-500/50 transition-all duration-200 hover:scale-[1.03] hover:shadow-2xl hover:shadow-red-600/30 active:scale-[0.99]"
              >
                <AlertCircle className="w-4 h-4 text-red-100" />
                <span>Report a Disaster</span>
              </Link>
              <Link
                href="/authority/login"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-4 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 hover:border-slate-300 transition-all duration-200 hover:scale-[1.02] hover:shadow-md active:scale-[0.99] shadow-sm"
              >
                <ShieldAlert className="w-4 h-4 text-blue-600" />
                <span>Authority Login</span>
              </Link>
            </div>

            {/* Trust Badges / Protocol Highlights */}
            <div className="animate-fade-in-up animation-delay-400 pt-4 border-t border-slate-200 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="text-xs text-slate-500 font-mono">INCIDENT TRIAGE</p>
                <p className="text-sm font-semibold text-slate-800 flex items-center justify-center lg:justify-start space-x-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Sub-second Priority</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-mono">GEO-MONITORING</p>
                <p className="text-sm font-semibold text-slate-800 flex items-center justify-center lg:justify-start space-x-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>GPS Coordinate Grid</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-mono">FIRST RESPONDERS</p>
                <p className="text-sm font-semibold text-slate-800 flex items-center justify-center lg:justify-start space-x-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Multi-agency Dispatch</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Tactical Geo-Awareness Card / Mock Situational Map */}
          <div className="lg:col-span-5 relative animate-fade-in animation-delay-300">
            <div className="relative rounded-2xl bg-white border border-slate-200 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 p-5 overflow-hidden">
              {/* Header of Visual Widget */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-xs font-bold text-slate-800 tracking-wide uppercase">
                    Tactical Situational View
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                  LIVE GRID #409
                </span>
              </div>

              {/* Tactical Geographic Map Visualization Mock */}
              <div className="my-4 relative h-64 w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center">
                {/* SVG Tactical Grid Lines */}
                <svg className="absolute inset-0 w-full h-full stroke-slate-200" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-pattern-svg" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(15, 23, 42, 0.05)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-pattern-svg)" />
                  <circle cx="50%" cy="50%" r="90" fill="none" stroke="rgba(37, 99, 235, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="50%" cy="50%" r="50" fill="none" stroke="rgba(37, 99, 235, 0.25)" strokeWidth="1" />
                </svg>

                {/* Satellite/Radar Overlay graphic */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-blue-500/20 animate-spin" style={{ animationDuration: '20s' }}>
                  <div className="w-full h-1/2 border-b border-blue-500/40 bg-gradient-to-t from-blue-500/10 to-transparent" />
                </div>

                {/* Interactive Map Nodes (Mock Markers) */}
                <div className="absolute top-12 left-16 flex items-center space-x-1 bg-red-50 border border-red-200 rounded-full px-2 py-1 shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-red-600" />
                  <span className="text-[10px] font-mono text-red-800 font-bold">CRITICAL: FLOOD #88</span>
                </div>

                <div className="absolute bottom-10 right-12 flex items-center space-x-1 bg-amber-50 border border-amber-200 rounded-full px-2 py-1 shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span className="text-[10px] font-mono text-amber-800 font-bold">WILDFIRE RISK</span>
                </div>

                <div className="absolute top-24 right-16 flex items-center space-x-1 bg-blue-50 border border-blue-200 rounded-full px-2 py-1 shadow-sm">
                  <Radio className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                  <span className="text-[10px] font-mono text-blue-800 font-bold">RESCUE UNIT ALPHA</span>
                </div>

                {/* Center Crosshair */}
                <div className="relative z-10 text-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-blue-600/10 border border-blue-400/30 flex items-center justify-center mx-auto">
                    <Activity className="w-6 h-6 text-blue-600 animate-pulse" />
                  </div>
                  <p className="text-[11px] font-mono text-slate-800 font-semibold">Active Sector Surveillance</p>
                  <p className="text-[9px] font-mono text-slate-500">LAT 28.6139° N | LONG 77.2090° E</p>
                </div>
              </div>

              {/* Bottom Telemetry Bar */}
              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span className="flex items-center space-x-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                  <span>Telemetry Feed: OK</span>
                </span>
                <span className="text-blue-600">REST API Ready (Next.js &amp; Express)</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

