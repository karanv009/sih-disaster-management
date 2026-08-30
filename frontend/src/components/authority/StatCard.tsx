'use client';

import { ReactNode } from 'react';
import { LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import CountUpNumber from '@/components/ui/CountUpNumber';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  color?: 'blue' | 'red' | 'emerald' | 'amber' | 'orange' | 'indigo' | 'purple' | 'slate';
  children?: ReactNode;
}

const colorMap = {
  blue: {
    icon: 'bg-blue-50/90 text-blue-600 border-blue-200/70 group-hover:bg-blue-100/80',
    value: 'text-slate-900',
    border: 'hover:border-blue-300/80',
  },
  red: {
    icon: 'bg-red-50/90 text-red-600 border-red-200/70 group-hover:bg-red-100/80',
    value: 'text-red-700',
    border: 'hover:border-red-300/80',
  },
  emerald: {
    icon: 'bg-emerald-50/90 text-emerald-600 border-emerald-200/70 group-hover:bg-emerald-100/80',
    value: 'text-emerald-700',
    border: 'hover:border-emerald-300/80',
  },
  amber: {
    icon: 'bg-amber-50/90 text-amber-600 border-amber-200/70 group-hover:bg-amber-100/80',
    value: 'text-amber-700',
    border: 'hover:border-amber-300/80',
  },
  orange: {
    icon: 'bg-orange-50/90 text-orange-600 border-orange-200/70 group-hover:bg-orange-100/80',
    value: 'text-orange-700',
    border: 'hover:border-orange-300/80',
  },
  indigo: {
    icon: 'bg-indigo-50/90 text-indigo-600 border-indigo-200/70 group-hover:bg-indigo-100/80',
    value: 'text-indigo-700',
    border: 'hover:border-indigo-300/80',
  },
  purple: {
    icon: 'bg-purple-50/90 text-purple-600 border-purple-200/70 group-hover:bg-purple-100/80',
    value: 'text-purple-700',
    border: 'hover:border-purple-300/80',
  },
  slate: {
    icon: 'bg-slate-50 text-slate-600 border-slate-200 group-hover:bg-slate-100',
    value: 'text-slate-900',
    border: 'hover:border-slate-300',
  },
};

export default function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  trendDirection,
  color = 'blue',
  children,
}: StatCardProps) {
  const colors = colorMap[color] || colorMap.blue;

  return (
    <div
      className={`group bg-white rounded-xl border border-slate-200 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${colors.border}`}
    >
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl border transition-colors duration-200 ${colors.icon}`}>
          <Icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-105" />
        </div>
        {trend && (
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full transition-transform duration-200 ${
              trendDirection === 'up'
                ? 'text-emerald-700 bg-emerald-50 border border-emerald-200/70'
                : trendDirection === 'down'
                ? 'text-red-700 bg-red-50 border border-red-200/70'
                : 'text-slate-600 bg-slate-50 border border-slate-200'
            }`}
          >
            {trendDirection === 'up' && <ArrowUpRight className="w-3 h-3" />}
            {trendDirection === 'down' && <ArrowDownRight className="w-3 h-3" />}
            {trend}
          </span>
        )}
      </div>

      <div className="mt-3">
        <p className={`text-2xl font-bold tracking-tight ${colors.value}`}>
          <CountUpNumber value={value} />
        </p>
        <p className="text-xs font-medium text-slate-500 mt-0.5">{label}</p>
      </div>

      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}

