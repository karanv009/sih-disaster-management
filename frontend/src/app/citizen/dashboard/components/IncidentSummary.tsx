'use client';

import { useState, useEffect } from 'react';
import { fetchFromApi } from '@/lib/api';
import { FileText, Clock, UserCheck, ShieldCheck } from 'lucide-react';
import { IncidentItem } from './MyIncidents';

interface IncidentSummaryProps {
  incidents?: IncidentItem[];
  refreshKey?: number;
}

export default function IncidentSummary({ incidents: propIncidents, refreshKey = 0 }: IncidentSummaryProps) {
  const [fetchedIncidents, setFetchedIncidents] = useState<IncidentItem[]>([]);

  useEffect(() => {
    if (propIncidents !== undefined) return;

    let isMounted = true;
    async function loadData() {
      try {
        const res = await fetchFromApi<IncidentItem[]>('/incidents/my-reports');
        if (isMounted && res.success && Array.isArray(res.data)) {
          setFetchedIncidents(res.data);
        }
      } catch (err) {
        console.error('Failed to load summary counts:', err);
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [propIncidents, refreshKey]);

  const incidents = propIncidents !== undefined ? propIncidents : fetchedIncidents;
  const total = incidents.length;
  const reportedCount = incidents.filter((i) => !i.status || i.status === 'reported').length;
  const verifiedCount = incidents.filter((i) => i.status === 'verified').length;
  const assignedCount = incidents.filter((i) => i.status === 'assigned').length;

  return (
    <section>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {/* Total Filed */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">My Submissions</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <FileText className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{total}</span>
            <span className="text-[11px] text-slate-500">Total reports</span>
          </div>
        </div>

        {/* Pending Triage */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-sm">
          <div className="flex items-center justify-between text-amber-700">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Triage</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-amber-900">{reportedCount}</span>
            <span className="text-[11px] text-amber-700">Under review</span>
          </div>
        </div>

        {/* Verified */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-sm">
          <div className="flex items-center justify-between text-emerald-700">
            <span className="text-xs font-semibold uppercase tracking-wider">Verified</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
              <UserCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-900">{verifiedCount}</span>
            <span className="text-[11px] text-emerald-700">Officer verified</span>
          </div>
        </div>

        {/* Assigned */}
        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 shadow-sm">
          <div className="flex items-center justify-between text-blue-700">
            <span className="text-xs font-semibold uppercase tracking-wider">Dispatched</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-blue-900">{assignedCount}</span>
            <span className="text-[11px] text-blue-700">Teams assigned</span>
          </div>
        </div>
      </div>
    </section>
  );
}
