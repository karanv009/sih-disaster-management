'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Shield,
  LayoutDashboard,
  AlertTriangle,
  Users,
  Send,
  Bell,
  Home,
  Package,
  UserCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Radio,
  Building2,
} from 'lucide-react';
import { getCurrentUser, logout } from '@/lib/auth';
import { fetchFromApi, API_ENDPOINTS } from '@/lib/api';
import type { DashboardStats, Alert } from '@/types/authority';
import PulsingDot from '@/components/ui/PulsingDot';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  badgeVariant?: 'critical' | 'info' | 'warning';
}

export default function AuthoritySidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [userName, setUserName] = useState('Officer');
  const [authorityLevel, setAuthorityLevel] = useState<string>('central');
  const [jurisdiction, setJurisdiction] = useState('');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activeAlertsCount, setActiveAlertsCount] = useState<number>(0);

  useEffect(() => {
    try {
      const user = getCurrentUser();
      if (user) {
        if (user.name) setUserName(user.name);
        const level = user.role === 'admin' ? 'central' : user.authorityLevel || 'central';
        setAuthorityLevel(level);

        if (level === 'district_admin') {
          const dist = user.jurisdictionDistrict || user.district || '';
          const st = user.jurisdictionState || user.state || '';
          setJurisdiction(dist && st ? `${dist}, ${st}` : dist || st || 'Assigned District');
        } else if (level === 'state_admin') {
          const st = user.jurisdictionState || user.state || '';
          setJurisdiction(st ? `${st} State Command` : 'State Command');
        } else {
          setJurisdiction('National Command');
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Fetch optional stats/counts for notification badges
  useEffect(() => {
    let isMounted = true;
    const fetchCounts = async () => {
      try {
        const [statsRes, alertsRes] = await Promise.all([
          fetchFromApi<DashboardStats>(API_ENDPOINTS.DASHBOARD_STATS),
          fetchFromApi<Alert[]>(API_ENDPOINTS.ALERTS),
        ]);

        if (isMounted) {
          if (statsRes?.success && statsRes?.data) {
            setStats(statsRes.data);
          }
          if (alertsRes?.success && alertsRes?.data) {
            const alertsList = Array.isArray(alertsRes.data)
              ? alertsRes.data
              : ((alertsRes.data as unknown as { alerts?: Alert[] }).alerts || []);
            const activeCount = alertsList.filter((a: Alert) => a.isActive !== false).length;
            setActiveAlertsCount(activeCount);
          }
        }
      } catch {
        // Silently continue without badges if backend stats not available
      }
    };

    fetchCounts();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = () => {
    logout('authority');
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  // Build tailored navigation items based on authority level
  const { operationsNavItems, jurisdictionNavItems } = useMemo(() => {
    const isDistrictAdmin = authorityLevel === 'district_admin';
    const isStateAdmin = authorityLevel === 'state_admin';

    // 1. Operations Items
    const ops: NavItem[] = [];

    if (isDistrictAdmin) {
      ops.push({ label: 'District Operations', href: '/authority/district', icon: Building2 });
    } else if (isStateAdmin) {
      ops.push({ label: 'State Dashboard', href: '/authority/state', icon: MapPin });
    } else {
      ops.push({ label: 'Command Center', href: '/authority/dashboard', icon: LayoutDashboard });
    }

    const incidentsCount = stats ? (stats.activeIncidents ?? stats.totalIncidents ?? 0) : undefined;
    const dispatchesCount = stats ? (stats.dispatchedIncidents ?? 0) : undefined;
    const alertsCount = activeAlertsCount > 0 ? activeAlertsCount : undefined;

    ops.push(
      {
        label: 'Incidents',
        href: '/authority/incidents',
        icon: AlertTriangle,
        badge: incidentsCount && incidentsCount > 0 ? incidentsCount : undefined,
        badgeVariant: 'critical',
      },
      { label: 'Response Teams', href: '/authority/teams', icon: Users },
      {
        label: 'Dispatches',
        href: '/authority/dispatches',
        icon: Send,
        badge: dispatchesCount && dispatchesCount > 0 ? dispatchesCount : undefined,
        badgeVariant: 'info',
      },
      {
        label: 'Alerts',
        href: '/authority/alerts',
        icon: Bell,
        badge: alertsCount && alertsCount > 0 ? alertsCount : undefined,
        badgeVariant: 'warning',
      },
      { label: 'Shelters & Relief', href: '/authority/shelters', icon: Home },
      { label: 'Supply Inventory', href: '/authority/supplies', icon: Package }
    );

    // 2. Jurisdiction Items (only for central/admin)
    const jur: NavItem[] = [];
    if (!isDistrictAdmin && !isStateAdmin) {
      jur.push(
        { label: 'State Overview', href: '/authority/state', icon: MapPin },
        { label: 'District Triage', href: '/authority/district', icon: Building2 }
      );
    }

    return { operationsNavItems: ops, jurisdictionNavItems: jur };
  }, [authorityLevel, stats, activeAlertsCount]);

  const levelLabel = useMemo(() => {
    switch (authorityLevel) {
      case 'district_admin':
        return 'District Administrator';
      case 'state_admin':
        return 'State Administrator';
      case 'field_responder':
        return 'Field Responder';
      case 'department':
        return 'Department Head';
      case 'central':
      default:
        return 'National Command Officer';
    }
  }, [authorityLevel]);

  const getBadgeStyle = (variant?: 'critical' | 'info' | 'warning') => {
    switch (variant) {
      case 'critical':
        return 'bg-red-50 text-red-700 border border-red-200/80';
      case 'warning':
        return 'bg-amber-50 text-amber-700 border border-amber-200/80';
      case 'info':
      default:
        return 'bg-blue-50 text-blue-700 border border-blue-200/80';
    }
  };

  const renderNavItem = (item: NavItem) => {
    const active = isActive(item.href);
    const Icon = item.icon;
    const hasBadge = item.badge !== undefined && item.badge > 0;

    return (
      <Link
        key={item.href}
        href={item.href}
        title={collapsed ? item.label : undefined}
        className={`group relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out motion-reduce:transition-none mb-0.5 ${
          collapsed ? 'justify-center px-0 h-10 w-10 mx-auto' : ''
        } ${
          active
            ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200/70 shadow-[0_1px_2px_rgba(37,99,235,0.06)]'
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
        }`}
      >
        {/* 3px Left Active Indicator */}
        {active && (
          <span
            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-blue-600 rounded-r-full"
            aria-hidden="true"
          />
        )}

        <Icon
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ease-in-out motion-reduce:transform-none ${
            active
              ? 'text-blue-600'
              : 'text-slate-400 group-hover:text-slate-700 group-hover:translate-x-[2px]'
          }`}
        />

        {!collapsed && <span className="truncate flex-1 text-left">{item.label}</span>}

        {!collapsed && hasBadge && (
          <span
            className={`ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none shadow-xs ${getBadgeStyle(
              item.badgeVariant
            )}`}
          >
            {item.badge}
          </span>
        )}

        {/* Collapsed state tooltip */}
        {collapsed && (
          <div className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded-md shadow-md whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
            <div className="flex items-center gap-1.5">
              <span>{item.label}</span>
              {hasBadge && (
                <span className="text-[10px] text-amber-300 font-semibold">
                  ({item.badge})
                </span>
              )}
            </div>
          </div>
        )}
      </Link>
    );
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-slate-50 border-r border-slate-200 flex flex-col z-50 transition-[width] duration-300 ease-in-out select-none ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo Section */}
      <div className={`flex items-center border-b border-slate-200/80 bg-slate-50 ${collapsed ? 'justify-center py-4 px-2' : 'gap-2.5 px-4 py-4'}`}>
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="p-1.5 rounded-lg bg-blue-600 text-white shrink-0 transition-transform duration-200 group-hover:scale-105 shadow-xs shadow-blue-500/20">
            <Shield className="w-4 h-4" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <span className="font-extrabold text-sm tracking-tight text-slate-900 font-mono block">
                ResQ<span className="text-blue-600">tech</span>
              </span>
              <span className="text-[10px] text-slate-400 block font-medium">Command Portal</span>
            </div>
          )}
        </Link>
      </div>

      {/* Live Network Indicator */}
      {!collapsed ? (
        <div className="px-4 py-2.5 border-b border-slate-200/80 bg-slate-100/60">
          <div className="flex items-center gap-2">
            <PulsingDot variant="live" size="sm" />
            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
              Command Network Live
            </span>
          </div>
        </div>
      ) : (
        <div className="py-2.5 flex justify-center border-b border-slate-200/80 bg-slate-100/60 group relative">
          <PulsingDot variant="live" size="sm" />
          <div className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded-md shadow-md whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
            Command Network Live
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {/* Operations Section */}
        <div className={`${collapsed ? 'space-y-1' : 'px-1'} mb-3`}>
          {!collapsed && (
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 px-2 mb-1.5">
              Operations
            </p>
          )}
          {operationsNavItems.map(renderNavItem)}
        </div>

        {/* Jurisdiction Section */}
        {jurisdictionNavItems.length > 0 && (
          <div className={`${collapsed ? 'space-y-1' : 'px-1'} pt-2.5 border-t border-slate-200/80`}>
            {!collapsed && (
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 px-2 mb-1.5">
                Jurisdiction
              </p>
            )}
            {jurisdictionNavItems.map(renderNavItem)}
          </div>
        )}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-slate-200/80 py-2.5 px-2 bg-slate-50">
        {/* Profile & Settings Link */}
        <Link
          href="/authority/profile"
          title={collapsed ? 'Profile & Settings' : undefined}
          className={`group relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out motion-reduce:transition-none ${
            collapsed ? 'justify-center px-0 h-10 w-10 mx-auto' : ''
          } ${
            isActive('/authority/profile')
              ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200/70 shadow-[0_1px_2px_rgba(37,99,235,0.06)]'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
          }`}
        >
          {isActive('/authority/profile') && (
            <span
              className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-blue-600 rounded-r-full"
              aria-hidden="true"
            />
          )}
          <UserCircle
            className={`w-4 h-4 shrink-0 transition-transform duration-200 ease-in-out motion-reduce:transform-none ${
              isActive('/authority/profile')
                ? 'text-blue-600'
                : 'text-slate-400 group-hover:text-slate-700 group-hover:translate-x-[2px]'
            }`}
          />
          {!collapsed && <span className="truncate">Profile & Settings</span>}
          {collapsed && (
            <div className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded-md shadow-md whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
              Profile & Settings
            </div>
          )}
        </Link>

        {/* User Info Card with Online Status */}
        {!collapsed ? (
          <div className="mx-1 mt-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 hover:bg-slate-50/50 transition-all duration-200">
            <div className="flex items-center gap-2.5">
              <div className="relative shrink-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold shadow-xs">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"
                  title="Online"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-800 truncate">{userName}</p>
                <p className="text-[10px] text-slate-500 truncate font-medium">{levelLabel}</p>
              </div>
            </div>
            {jurisdiction && (
              <div className="text-[10px] text-slate-500 mt-2 pt-1.5 border-t border-slate-100 truncate flex items-center gap-1.5 font-medium">
                <Radio className="w-3 h-3 text-blue-500 shrink-0" />
                <span className="truncate">{jurisdiction}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="my-2 flex justify-center">
            <div
              className="relative cursor-pointer group"
              title={`${userName} (${levelLabel}) - ${jurisdiction || 'Online'}`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold shadow-xs">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
              <div className="pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-md shadow-md whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
                <div className="font-semibold">{userName}</div>
                <div className="text-[10px] text-slate-400">{levelLabel}</div>
              </div>
            </div>
          </div>
        )}

        {/* Log Out */}
        <button
          onClick={handleLogout}
          title={collapsed ? 'Log out' : undefined}
          className={`group relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-500 hover:text-red-600 hover:bg-red-50/80 border border-transparent hover:border-red-100/80 transition-colors duration-150 w-full mt-1.5 ${
            collapsed ? 'justify-center px-0 h-10 w-10 mx-auto' : ''
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[2px]" />
          {!collapsed && <span className="truncate">Log Out</span>}
          {collapsed && (
            <div className="pointer-events-none absolute left-full ml-3 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded-md shadow-md whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
              Log Out
            </div>
          )}
        </button>
      </div>

      {/* Collapse Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="absolute -right-3.5 top-20 p-1 bg-white border border-slate-200 rounded-full shadow-xs hover:bg-slate-50 hover:border-slate-300 hover:text-blue-600 transition-all duration-200 z-50 text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      >
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5" />
        )}
      </button>
    </aside>
  );
}

