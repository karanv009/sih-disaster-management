'use client';

import { IncidentStatus, IncidentSeverity, DispatchStatus, TeamStatus, PriorityLevel, getStatusColor, getSeverityColor, getDispatchStatusColor, getTeamStatusColor, getPriorityColor, getPriorityLabel } from '@/types/authority';

// ─── Status Badge ───

export function IncidentStatusBadge({ status }: { status: IncidentStatus }) {
  const colorClass = getStatusColor(status);
  const label = status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass}`}>
      {label}
    </span>
  );
}

// ─── Severity Badge ───

export function SeverityBadge({ severity }: { severity: IncidentSeverity }) {
  const colorClass = getSeverityColor(severity);
  const label = severity.charAt(0).toUpperCase() + severity.slice(1);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass}`}>
      {label}
    </span>
  );
}

// ─── Priority Badge ───

export function PriorityBadge({ score, level }: { score?: number; level?: PriorityLevel }) {
  const resolvedLevel = level || (score !== undefined ? (score >= 40 ? 'P0' : score >= 30 ? 'P1' : score >= 20 ? 'P2' : 'P3') as PriorityLevel : 'P3' as PriorityLevel);
  const colorClass = getPriorityColor(resolvedLevel);
  const label = getPriorityLabel(resolvedLevel);

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${colorClass}`}>
      <span className="font-mono">{resolvedLevel}</span>
      <span className="hidden sm:inline">·</span>
      <span className="hidden sm:inline">{label}</span>
    </span>
  );
}

// ─── Dispatch Status Badge ───

export function DispatchStatusBadge({ status }: { status: DispatchStatus }) {
  const colorClass = getDispatchStatusColor(status);
  const label = status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass}`}>
      {label}
    </span>
  );
}

// ─── Team Status Badge ───

export function TeamStatusBadge({ status }: { status: TeamStatus }) {
  const colorClass = getTeamStatusColor(status);
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        status === 'available' ? 'bg-emerald-500' :
        status === 'busy' ? 'bg-orange-500' : 'bg-slate-400'
      }`} />
      {label}
    </span>
  );
}

// ─── Jurisdiction Badge ───

export function JurisdictionBadge({ level, state, district }: { level: string | null; state?: string | null; district?: string | null }) {
  const levelLabel = level?.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Authority';

  return (
    <div className="inline-flex items-center gap-2 text-xs">
      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
        {levelLabel}
      </span>
      {state && (
        <span className="text-slate-500">
          {district ? `${district}, ${state}` : state}
        </span>
      )}
    </div>
  );
}

// ─── SOS Indicator ───

export function SOSIndicator() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700 border border-red-200 animate-pulse">
      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
      SOS
    </span>
  );
}
