'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, LogOut, Radio, HeartHandshake, MapPin, FileText } from 'lucide-react';
import { clearStoredTokens } from '@/lib/api';
import PulsingDot from '@/components/ui/PulsingDot';

export default function DashboardHeader() {
  const router = useRouter();
  const [userName, setUserName] = useState<string>('Citizen');

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem('resqtech_user_data');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.name) setUserName(parsed.name);
        }
      } catch {
        // ignore JSON parse error
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    clearStoredTokens();
    router.push('/citizen/login');
  };

  return (
    <header className="border-b border-slate-200/90 bg-white/95 backdrop-blur-md sticky top-0 z-40 shadow-2xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="p-1.5 rounded-lg bg-blue-600 text-white shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-200">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 font-mono">
                ResQ<span className="text-blue-600">tech</span>
              </span>
            </div>
          </Link>

          <span className="text-slate-200 hidden sm:inline">|</span>

          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold text-slate-900">Citizen Response Portal</h1>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80">
                <PulsingDot variant="live" size="sm" />
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Live Network</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">Civic disaster assistance & emergency aid network</p>
          </div>
        </div>

        {/* Quick Jump Navigation */}
        <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-600">
          <a href="#emergency-alerts" className="hover:text-red-600 transition-colors flex items-center gap-1.5 py-1">
            <Radio className="w-3.5 h-3.5 text-red-500" />
            Alerts
          </a>
          <a href="#my-incidents" className="hover:text-blue-600 transition-colors flex items-center gap-1.5 py-1">
            <FileText className="w-3.5 h-3.5 text-blue-500" />
            My Reports
          </a>
          <a href="#relief-camps" className="hover:text-blue-600 transition-colors flex items-center gap-1.5 py-1">
            <MapPin className="w-3.5 h-3.5 text-blue-500" />
            Shelters
          </a>
          <a href="#community-help" className="hover:text-emerald-600 transition-colors flex items-center gap-1.5 py-1">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-500" />
            Community Aid
          </a>
        </nav>

        {/* User Identity & Logout */}
        <div className="flex items-center gap-3">
          <a
            href="#profile-card"
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3 hover:bg-slate-100 hover:border-slate-300 transition-all duration-150 shadow-2xs group"
          >
            <div className="relative">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 font-bold text-xs text-white shadow-2xs">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 border border-white" />
            </div>
            <span className="text-xs font-bold text-slate-800 hidden sm:inline max-w-[120px] truncate">
              {userName}
            </span>
          </a>

          <button
            type="button"
            onClick={handleLogout}
            title="Log out of citizen portal"
            className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 hover:border-red-100 border border-transparent transition-all duration-150 active:scale-95"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

