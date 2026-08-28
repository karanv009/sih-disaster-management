'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AuthorityHeader from '@/components/authority/AuthorityHeader';
import StatCard from '@/components/authority/StatCard';
import { IncidentStatusBadge, SeverityBadge, PriorityBadge, SOSIndicator } from '@/components/authority/Badges';
import { LoadingState, ErrorState, EmptyState } from '@/components/authority/LoadingStates';
import { fetchFromApi, API_ENDPOINTS } from '@/lib/api';
import { getStateNames, getDistrictsForState } from '@/data/indiaStatesDistricts';
import CommandMap from '@/components/authority/CommandMap';
import type { Incident, ResponseTeam } from '@/types/authority';
import {
  Building2,
  MapPin,
  AlertTriangle,
  Users,
  Send,
  Eye,
  CheckCircle2,
  Phone,
  Shield,
  ArrowRight,
} from 'lucide-react';

function DistrictOperationsContent() {
  const searchParams = useSearchParams();
  const stateParam = searchParams.get('state');
  const districtParam = searchParams.get('district');

  const allStates = useMemo(() => getStateNames(), []);
  const [selectedState, setSelectedState] = useState<string>(stateParam || '');
  const [selectedDistrict, setSelectedDistrict] = useState<string>(districtParam || '');

  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [teams, setTeams] = useState<ResponseTeam[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Available districts for the chosen state
  const availableDistricts = useMemo(() => {
    if (!selectedState) return [];
    return getDistrictsForState(selectedState);
  }, [selectedState]);

  const [isJurisdictionLocked, setIsJurisdictionLocked] = useState(false);

  // Initialize state & district from user data or fallback
  useEffect(() => {
    try {
      const stored = localStorage.getItem('resqtech_user_data');
      if (stored) {
        const parsed = JSON.parse(stored);
        const userState = parsed.jurisdictionState || parsed.state;
        const userDistrict = parsed.jurisdictionDistrict || parsed.district;
        const level = parsed.authorityLevel;

        if (level === 'district_admin' && userState && userDistrict) {
          setSelectedState(userState);
          setSelectedDistrict(userDistrict);
          setIsJurisdictionLocked(true);
          return;
        }

        if (userState && allStates.includes(userState)) {
          setSelectedState(userState);
          if (userDistrict) {
            setSelectedDistrict(userDistrict);
          }
          return;
        }
      }
    } catch {
      // ignore
    }
    if (allStates.length > 0 && !selectedState) {
      setSelectedState(allStates[0]);
    }
  }, [allStates, selectedState]);

  // Adjust selected district when state changes
  useEffect(() => {
    if (availableDistricts.length > 0) {
      if (!selectedDistrict || !availableDistricts.includes(selectedDistrict)) {
        setSelectedDistrict(availableDistricts[0]);
      }
    }
  }, [availableDistricts, selectedDistrict]);

  const loadDistrictData = async () => {
    if (!selectedState || !selectedDistrict) return;
    setLoading(true);
    setError(null);
    try {
      const [incidentsRes, teamsRes] = await Promise.all([
        fetchFromApi<Incident[]>(
          `${API_ENDPOINTS.INCIDENTS}?state=${encodeURIComponent(selectedState)}&district=${encodeURIComponent(
            selectedDistrict
          )}&limit=50`
        ),
        fetchFromApi<ResponseTeam[]>(
          `${API_ENDPOINTS.TEAMS}?state=${encodeURIComponent(selectedState)}&district=${encodeURIComponent(
            selectedDistrict
          )}`
        ),
      ]);

      if (incidentsRes.success && incidentsRes.data) {
        const list = Array.isArray(incidentsRes.data)
          ? incidentsRes.data
          : (incidentsRes.data as any).incidents || [];
        setIncidents(list);
      }

      if (teamsRes.success && teamsRes.data) {
        const teamList = Array.isArray(teamsRes.data)
          ? teamsRes.data
          : (teamsRes.data as any).teams || [];
        setTeams(teamList);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load district operational data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedState && selectedDistrict) {
      loadDistrictData();
    }
  }, [selectedState, selectedDistrict]);

  const activeIncidents = incidents.filter((i) => i.status !== 'resolved' && i.status !== 'closed');
  const criticalIncidents = activeIncidents.filter((i) => i.severity === 'critical');
  const activeTeams = teams.filter((t) => t.status === 'available' || t.status === 'busy');

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <AuthorityHeader
        title="District Operations Command"
        subtitle="Localized incident triage, response squad deployment, and sector management"
      />

      <main className="flex-1 p-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* State & District Selector Header */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">State</label>
                {isJurisdictionLocked ? (
                  <span className="text-sm font-bold text-slate-900 block">{selectedState}</span>
                ) : (
                  <select
                    value={selectedState}
                    onChange={(e) => {
                      setSelectedState(e.target.value);
                      const newDistricts = getDistrictsForState(e.target.value);
                      if (newDistricts.length > 0) setSelectedDistrict(newDistricts[0]);
                    }}
                    className="text-sm font-bold text-slate-900 bg-transparent border-none outline-none cursor-pointer pr-4"
                  >
                    {allStates.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            <div className="h-8 w-px bg-slate-200 hidden md:block" />

            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">District</label>
                {isJurisdictionLocked ? (
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-slate-900">{selectedDistrict}</span>
                    <span className="text-[9px] font-bold bg-purple-100 text-purple-700 px-1.5 py-0.2 rounded uppercase">
                      Assigned
                    </span>
                  </div>
                ) : (
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="text-sm font-bold text-slate-900 bg-transparent border-none outline-none cursor-pointer pr-4"
                  >
                    {availableDistricts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>

          {!isJurisdictionLocked && (
            <div className="flex items-center gap-2">
              <Link
                href={`/authority/state`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                Back to State View
              </Link>
            </div>
          )}
        </div>

        {/* Operational Telemetry Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={AlertTriangle}
            label="Active Sector Incidents"
            value={activeIncidents.length}
            color={activeIncidents.length > 0 ? 'orange' : 'blue'}
          />
          <StatCard
            icon={Shield}
            label="Critical Threats"
            value={criticalIncidents.length}
            color={criticalIncidents.length > 0 ? 'red' : 'emerald'}
          />
          <StatCard
            icon={Users}
            label="Stationed Response Teams"
            value={teams.length}
            color="purple"
          />
          <StatCard
            icon={CheckCircle2}
            label="Units Deployed"
            value={activeTeams.length}
            color="emerald"
          />
        </div>

        {/* Interactive District Operational Map */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-600" />
                Sector Operational Map &mdash; {selectedDistrict}, {selectedState}
              </h2>
              <p className="text-xs text-slate-500">
                Real-time tactical positioning of active hazards, relief centers, and deployed units
              </p>
            </div>
          </div>
          <CommandMap
            scope="district"
            state={selectedState}
            district={selectedDistrict}
            incidents={incidents}
            teams={teams}
            height="420px"
          />
        </div>

        {/* Content Tabs / Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Incidents Queue in this District */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">District Incident Feed</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Live emergencies reported in {selectedDistrict}, {selectedState}
                  </p>
                </div>
                <Link
                  href="/authority/incidents"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  All Incidents <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {loading ? (
                <div className="p-12">
                  <LoadingState message="Fetching local sector reports..." />
                </div>
              ) : error ? (
                <div className="p-6">
                  <ErrorState message={error} onRetry={loadDistrictData} />
                </div>
              ) : incidents.length === 0 ? (
                <div className="p-12 flex-1 flex flex-col items-center justify-center">
                  <EmptyState
                    icon={CheckCircle2}
                    title="Sector Clear"
                    description={`No recorded incidents currently in ${selectedDistrict}.`}
                  />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-3.5">Priority</th>
                        <th className="px-6 py-3.5">Title & Type</th>
                        <th className="px-6 py-3.5">Status</th>
                        <th className="px-6 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                      {incidents.map((incident) => (
                        <tr key={incident._id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-6 py-4">
                            <PriorityBadge score={incident.priorityScore} />
                          </td>
                          <td className="px-6 py-4 min-w-[200px]">
                            <div className="font-semibold text-slate-900 flex items-center gap-2">
                              <span>{incident.title}</span>
                              {incident.isSOS && <SOSIndicator />}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <SeverityBadge severity={incident.severity} />
                              <span className="text-[11px] text-slate-400 capitalize">{incident.type}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <IncidentStatusBadge status={incident.status} />
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <Link
                              href={`/authority/incidents/${incident._id}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" /> Details
                            </Link>
                            <Link
                              href={`/authority/dispatches?incident=${incident._id}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors"
                            >
                              <Send className="w-3.5 h-3.5" /> Dispatch
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Teams Operating in this District */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col flex-1">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">District Units</h3>
                  <p className="text-[11px] text-slate-400">Response teams in {selectedDistrict}</p>
                </div>
                <Link
                  href="/authority/teams"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  Manage
                </Link>
              </div>

              {loading ? (
                <div className="py-8">
                  <LoadingState message="Loading squad units..." />
                </div>
              ) : teams.length === 0 ? (
                <div className="py-8 flex flex-col items-center justify-center">
                  <EmptyState
                    icon={Users}
                    title="No units registered"
                    description={`No designated response teams stationed in ${selectedDistrict} yet.`}
                  />
                </div>
              ) : (
                <div className="space-y-3 overflow-y-auto max-h-[480px]">
                  {teams.map((team) => (
                    <div
                      key={team._id}
                      className="p-3 rounded-lg border border-slate-100 bg-slate-50/60 hover:bg-slate-100/60 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{team.name}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                            team.status === 'available'
                              ? 'bg-emerald-100 text-emerald-700'
                              : team.status === 'busy'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {team.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 capitalize">Specialty: {team.type}</p>
                      {typeof team.leader === 'object' && (team.leader as any)?.phone && (
                        <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                          <Phone className="w-3 h-3 text-slate-400" /> {(team.leader as any).phone}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function DistrictOperationsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <LoadingState message="Loading district operations..." />
        </div>
      }
    >
      <DistrictOperationsContent />
    </Suspense>
  );
}
