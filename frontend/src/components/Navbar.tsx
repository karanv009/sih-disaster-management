'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, Menu, X, AlertTriangle, UserCheck, ShieldAlert, UserPlus } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all shadow-sm">
      {/* Top Emergency System Alert Banner */}
      <div className="bg-gradient-to-r from-blue-50/80 via-slate-50 to-red-50/80 border-b border-slate-200 text-xs py-1.5 px-4 text-slate-700">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-700 border border-amber-500/25">
              NATIONAL EMERGENCY NETWORK
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline font-medium text-slate-600">
              Detect. Respond. Protect.
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-red-400 font-semibold space-x-1">
              <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
              <span>Emergency Hotline: 112 / 108</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <Link
            href="/"
            className="flex items-center space-x-3 group"
            onClick={closeMobileMenu}
          >
            <div className="p-2 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 group-hover:bg-blue-600/30 transition">
              <Shield className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 font-mono">
                  ResQ<span className="text-blue-600">tech</span>
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded bg-slate-100 text-blue-600 border border-slate-200">
                  SIH PHASE-1
                </span>
              </div>
              <p className="text-[10px] text-slate-500 leading-none tracking-wide">
                Smart Disaster Management
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
            <Link href="/" className="relative py-1 hover:text-blue-600 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-200 hover:after:w-full">
              Home
            </Link>
            <Link href="#about" className="relative py-1 hover:text-blue-600 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-200 hover:after:w-full">
              About
            </Link>
            <Link href="#features" className="relative py-1 hover:text-blue-600 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-200 hover:after:w-full">
              Features
            </Link>
            <Link href="#how-it-works" className="relative py-1 hover:text-blue-600 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-200 hover:after:w-full">
              How It Works
            </Link>
            <Link href="#disaster-types" className="relative py-1 hover:text-blue-600 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-200 hover:after:w-full">
              Disaster Types
            </Link>
          </nav>

          {/* Login & Register Actions */}
          <div className="hidden md:flex items-center space-x-2.5">
            <Link
              href="/citizen/login"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 active:scale-95 shadow-sm"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Citizen Login</span>
            </Link>
            <Link
              href="/authority/login"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 transition-all duration-200 active:scale-95"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-blue-100" />
              <span>Authority Login</span>
            </Link>
            <Link
              href="/citizen/register"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 hover:border-emerald-300 hover:shadow-md transition-all duration-200 active:scale-95 shadow-sm"
            >
              <UserPlus className="w-3.5 h-3.5 text-emerald-600" />
              <span>Register</span>
            </Link>
          </div>


          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMobileMenu}
              type="button"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-4 shadow-lg">
          <div className="flex flex-col space-y-2 text-sm font-medium text-slate-600">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition"
            >
              Home
            </Link>
            <Link
              href="#about"
              onClick={closeMobileMenu}
              className="px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition"
            >
              About
            </Link>
            <Link
              href="#features"
              onClick={closeMobileMenu}
              className="px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition"
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              onClick={closeMobileMenu}
              className="px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition"
            >
              How It Works
            </Link>
            <Link
              href="#disaster-types"
              onClick={closeMobileMenu}
              className="px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition"
            >
              Disaster Types
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-200 grid grid-cols-1 gap-2">
            <Link
              href="/citizen/login"
              onClick={closeMobileMenu}
              className="flex items-center justify-center space-x-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-white text-emerald-600 border border-slate-200 shadow-sm"
            >
              <UserCheck className="w-4 h-4" />
              <span>Citizen Login</span>
            </Link>
            <Link
              href="/authority/login"
              onClick={closeMobileMenu}
              className="flex items-center justify-center space-x-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white shadow-md shadow-blue-600/10"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Authority Login</span>
            </Link>
            <Link
              href="/citizen/register"
              onClick={closeMobileMenu}
              className="flex items-center justify-center space-x-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm"
            >
              <UserPlus className="w-4 h-4 text-emerald-600" />
              <span>Create Account / Register</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
