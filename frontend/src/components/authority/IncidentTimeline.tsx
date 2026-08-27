'use client';

import { CheckCircle2, Clock, ArrowRight, AlertTriangle, MapPin, Truck, Wrench, Shield } from 'lucide-react';
import type { StatusHistoryEntry } from '@/types/authority';

const statusConfig: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; label: string }> = {
  reported: { icon: AlertTriangle, color: 'bg-yellow-500', label: 'Reported' },
  verified: { icon: Shield, color: 'bg-blue-500', label: 'Verified' },
  assigned: { icon: ArrowRight, color: 'bg-indigo-500', label: 'Assigned' },
  accepted: { icon: CheckCircle2, color: 'bg-blue-600', label: 'Accepted' },
  en_route: { icon: Truck, color: 'bg-indigo-600', label: 'En Route' },
  on_site: { icon: MapPin, color: 'bg-purple-500', label: 'On Site' },
  in_progress: { icon: Wrench, color: 'bg-orange-500', label: 'In Progress' },
  resolved: { icon: CheckCircle2, color: 'bg-emerald-500', label: 'Resolved' },
  closed: { icon: CheckCircle2, color: 'bg-slate-500', label: 'Closed' },
  pending: { icon: Clock, color: 'bg-yellow-500', label: 'Pending' },
  completed: { icon: CheckCircle2, color: 'bg-emerald-500', label: 'Completed' },
  cancelled: { icon: AlertTriangle, color: 'bg-red-500', label: 'Cancelled' },
};

interface IncidentTimelineProps {
  history: StatusHistoryEntry[];
  currentStatus: string;
}

export default function IncidentTimeline({ history, currentStatus }: IncidentTimelineProps) {
  const sortedHistory = [...history].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );

  return (
    <div className="relative">
      {sortedHistory.map((entry, index) => {
        const config = statusConfig[entry.status] || statusConfig.reported;
        const Icon = config.icon;
        const isLast = index === sortedHistory.length - 1;
        const isCurrent = entry.status === currentStatus;
        const updatedByName =
          typeof entry.updatedBy === 'object' && entry.updatedBy
            ? entry.updatedBy.name
            : null;

        return (
          <div key={index} className="flex gap-3 mb-0">
            {/* Line + dot */}
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  isCurrent
                    ? `${config.color} text-white shadow-sm`
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              {!isLast && <div className="w-0.5 h-8 bg-slate-200 my-1" />}
            </div>

            {/* Content */}
            <div className="pt-1 pb-3 min-w-0">
              <p className={`text-sm font-semibold ${isCurrent ? 'text-slate-900' : 'text-slate-500'}`}>
                {config.label}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {new Date(entry.timestamp).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
              {updatedByName && (
                <p className="text-xs text-slate-400 mt-0.5">by {updatedByName}</p>
              )}
              {entry.note && (
                <p className="text-xs text-slate-500 mt-1 bg-slate-50 px-2 py-1 rounded">{entry.note}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
