'use client';

import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  color?: 'blue' | 'red' | 'emerald' | 'orange' | 'purple' | 'slate';
  children?: ReactNode;
}

const colorMap = {
  blue: {
    icon: 'bg-blue-50 text-blue-600 border-blue-100',
    value: 'text-slate-900',
  },
  red: {
    icon: 'bg-red-50 text-red-600 border-red-100',
    value: 'text-red-700',
  },
  emerald: {
    icon: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    value: 'text-emerald-700',
  },
  orange: {
    icon: 'bg-orange-50 text-orange-600 border-orange-100',
    value: 'text-orange-700',
  },
  purple: {
    icon: 'bg-purple-50 text-purple-600 border-purple-100',
    value: 'text-purple-700',
  },
  slate: {
    icon: 'bg-slate-50 text-slate-600 border-slate-200',
    value: 'text-slate-900',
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
  const colors = colorMap[color];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-xl border ${colors.icon}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              trendDirection === 'up'
                ? 'text-emerald-700 bg-emerald-50'
                : trendDirection === 'down'
                ? 'text-red-700 bg-red-50'
                : 'text-slate-500 bg-slate-50'
            }`}
          >
            {trend}
          </span>
        )}
      </div>

      <div className="mt-3">
        <p className={`text-2xl font-bold ${colors.value}`}>{value}</p>
        <p className="text-xs font-medium text-slate-500 mt-0.5">{label}</p>
      </div>

      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}
