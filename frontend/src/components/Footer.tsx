import Link from 'next/link';
import { Shield, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-600 pt-16 pb-12 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-200">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white font-mono">
                ResQ<span className="text-blue-500">tech</span>
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Smart Disaster Management System — A modern emergency mitigation and response coordination platform connecting citizens and authorities.
            </p>
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono text-blue-700 bg-white px-3 py-1.5 rounded border border-slate-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>System Motto: Detect. Respond. Protect.</span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider">
              Platform Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="#features" className="hover:text-blue-600 transition-colors">
                  Platform Features
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="hover:text-blue-600 transition-colors">
                  Operational Workflow
                </Link>
              </li>
              <li>
                <Link href="#disaster-types" className="hover:text-blue-600 transition-colors">
                  Hazard Categories
                </Link>
              </li>
            </ul>
          </div>

          {/* Stakeholder Access Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider">
              Portals & Access
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/citizen/login"
                  className="inline-flex items-center space-x-1.5 text-emerald-600 hover:text-emerald-700 transition-colors font-medium"
                >
                  <span>Citizen Reporting Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/authority/login"
                  className="inline-flex items-center space-x-1.5 text-blue-600 hover:text-blue-700 transition-colors font-medium"
                >
                  <span>Authority Command Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-slate-500">
                <span className="text-slate-700 font-semibold">Backend Integration Architecture:</span> Next.js App Router Frontend → Express REST API (`NEXT_PUBLIC_API_URL`) → MongoDB.
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 border-t border-slate-200/60 mt-8">
          <p>© {new Date().getFullYear()} ResQtech Smart Disaster Management Platform. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Engineered for Emergency Readiness</span>
            <span>•</span>
            <span className="font-mono text-blue-600">Phase 1 Next.js Frontend</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
