'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import AuthorityHeader from '@/components/authority/AuthorityHeader';
import StatCard from '@/components/authority/StatCard';
import { LoadingState, ErrorState, EmptyState } from '@/components/authority/LoadingStates';
import { fetchFromApi, API_ENDPOINTS } from '@/lib/api';
import { getStateNames, INDIA_STATES } from '@/data/indiaStatesDistricts';
import CommandMap from '@/components/authority/CommandMap';
import {
  MapPin,
  AlertTriangle,
  Users,
  Shield,
  Search,
  ArrowRight,
  Filter,
  Activity,
  CheckCircle2,
  Building2,
  Send,
  Zap,
} from 'lucide-react';

interface DistrictOverviewItem {
  state: string;
  district: string;
  activeIncidents: number;
  criticalIncidents: number;
  respondersAvailable: number;
  totalTeams: number;
}

export default function StateOverviewPage() {
  const allStates = useMemo(() => getStateNames(), []);
  const [selectedState, setSelectedState] = useState<string>('');
  const [districtData, setDistrictData] = useState<DistrictOverviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'active'>('all');

  const [isStateLocked, setIsStateLocked] = useState(false);

  // Load user's default state from localStorage session
  useEffect(() => {
    try {
      const stored = localStorage.getItem('resqtech_user_data');
      if (stored) {
        const parsed = JSON.parse(stored);
        const userState = parsed.jurisdictionState || parsed.state;
        const level = parsed.authorityLevel;

        if (level === 'state_admin' && userState) {
          setSelectedState(userState);
          setIsStateLocked(true);
          return;
        }

        if (userState && allStates.includes(userState)) {
          setSelectedState(userState);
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

  const loadDistrictOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchFromApi<DistrictOverviewItem[]>(API_ENDPOINTS.DASHBOARD_DISTRICTS);
      if (res.success && res.data) {
        setDistrictData(Array.isArray(res.data) ? res.data : []);
      } else {
        setError(res.message || 'Failed to load district overview data.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDistrictOverview();
  }, []);

  // Compute all districts for the currently selected state
  const stateDistricts = useMemo(() => {
    if (!selectedState) return [];
    const stateObj = INDIA_STATES.find((s) => s.name === selectedState);
    const districtNames = stateObj ? stateObj.districts : [];

    // Merge backend metrics with the district list
    return districtNames.map((dName) => {
      const metrics = districtData.find(
        (item) =>
          item.state.toLowerCase() === selectedState.toLowerCase() &&
          item.district.toLowerCase() === dName.toLowerCase()
      );
      return {
        district: dName,
        state: selectedState,
        activeIncidents: metrics ? metrics.activeIncidents : 0,
        criticalIncidents: metrics ? metrics.criticalIncidents : 0,
        totalTeams: metrics ? metrics.totalTeams : 0,
        respondersAvailable: metrics ? metrics.respondersAvailable : 0,
      };
    });
  }, [selectedState, districtData]);

  // Summary statistics for the chosen state
  const stateStats = useMemo(() => {
    return stateDistricts.reduce(
      (acc, curr) => {
        acc.totalActive += curr.activeIncidents;
        acc.totalCritical += curr.criticalIncidents;
        acc.totalTeams += curr.totalTeams;
        acc.totalResponders += curr.respondersAvailable;
        if (curr.activeIncidents > 0) acc.affectedDistricts += 1;
        return acc;
      },
      { totalActive: 0, totalCritical: 0, totalTeams: 0, totalResponders: 0, affectedDistricts: 0 }
    );
  }, [stateDistricts]);

  // Filtered districts based on search & severity
  const filteredDistricts = useMemo(() => {
    return stateDistricts.filter((d) => {
      const matchesSearch = d.district.toLowerCase().includes(searchFilter.toLowerCase());
      if (!matchesSearch) return false;
      if (severityFilter === 'critical') return d.criticalIncidents > 0;
      if (severityFilter === 'active') return d.activeIncidents > 0;
      return true;
    });
  }, [stateDistricts, searchFilter, severityFilter]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <AuthorityHeader
        title="State Operations Overview"
        subtitle="Jurisdiction monitoring, district readiness, and emergency telemetry"
      />

      <main className="flex-1 p-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* State Selection Bar */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <label htmlFor="state-select" className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                {isStateLocked ? 'Assigned State Jurisdiction' : 'Select Active State'}
              </label>
              {isStateLocked ? (
                <div className="mt-0.5 text-base font-bold text-slate-900 flex items-center gap-2">
                  <span>{selectedState}</span>
                  <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Assigned
                  </span>
                </div>
              ) : (
                <select
                  id="state-select"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="mt-0.5 text-base font-bold text-slate-900 bg-transparent border-none outline-none cursor-pointer focus:ring-0 pr-8"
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

          <div className="flex items-center gap-2">
            <Link
              href={`/authority/district?state=${encodeURIComponent(selectedState)}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm"
            >
              <Building2 className="w-4 h-4" />
              Open District Triage
            </Link>
          </div>
        </div>

        {/* State Overview KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={AlertTriangle}
            label="Active Incidents"
            value={stateStats.totalActive}
            color={stateStats.totalActive > 0 ? 'orange' : 'blue'}
          />
          <StatCard
            icon={Activity}
            label="Critical Incidents"
            value={stateStats.totalCritical}
            color={stateStats.totalCritical > 0 ? 'red' : 'emerald'}
          />
          <StatCard
            icon={Building2}
            label="Districts Affected"
            value={`${stateStats.affectedDistricts} / ${stateDistricts.length}`}
            color="purple"
          />
          <StatCard
            icon={Users}
            label="Response Units Active"
            value={stateStats.totalTeams}
            color="emerald"
          />
        </div>

        {/* Interactive State Operational Map */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                State Operational Map &mdash; {selectedState}
              </h2>
              <p className="text-xs text-slate-500">
                Geospatial operational telemetry across districts in {selectedState}
              </p>
            </div>
          </div>
          <CommandMap
            scope="state"
            state={selectedState}
            height="420px"
          />
        </div>

        {/* District Breakdown Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">District Operations Breakdown</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time situational awareness across all {stateDistricts.length} districts in {selectedState}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search district..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all w-44"
                />
              </div>

              {/* Status Filter */}
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
                <button
                  onClick={() => setSeverityFilter('all')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors ${
                    severityFilter === 'all'
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All ({stateDistricts.length})
                </button>
                <button
                  onClick={() => setSeverityFilter('active')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors ${
                    severityFilter === 'active'
                      ? 'bg-white text-orange-700 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Active ({stateDistricts.filter((d) => d.activeIncidents > 0).length})
                </button>
                <button
                  onClick={() => setSeverityFilter('critical')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors ${
                    severityFilter === 'critical'
                      ? 'bg-white text-red-700 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Critical ({stateDistricts.filter((d) => d.criticalIncidents > 0).length})
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="p-12">
              <LoadingState message="Aggregating state district telemetries..." />
            </div>
          ) : error ? (
            <div className="p-6">
              <ErrorState message={error} onRetry={loadDistrictOverview} />
            </div>
          ) : filteredDistricts.length === 0 ? (
            <div className="p-12">
              <EmptyState
                icon={CheckCircle2}
                title="No matching districts"
                description="No districts found matching your current filter criteria."
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3.5">District</th>
                    <th className="px-6 py-3.5">Active Incidents</th>
                    <th className="px-6 py-3.5">Critical Severity</th>
                    <th className="px-6 py-3.5">Response Teams</th>
                    <th className="px-6 py-3.5">Responders</th>
                    <th className="px-6 py-3.5 text-right">Operations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                  {filteredDistricts.map((item) => {
                    const isHighAlert = item.criticalIncidents > 0;
                    const isMediumAlert = item.activeIncidents > 0;

                    return (
                      <tr
                        key={item.district}
                        className={`hover:bg-slate-50/80 transition-colors ${
                          isHighAlert ? 'bg-red-50/20' : isMediumAlert ? 'bg-amber-50/20' : ''
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                            <span className="font-semibold text-slate-900 text-sm">{item.district}</span>
                            {isHighAlert && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700">
                                CRITICAL
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                              item.activeIncidents > 0
                                ? 'bg-orange-50 text-orange-700 border border-orange-200'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {item.activeIncidents} Active
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                              item.criticalIncidents > 0
                                ? 'bg-red-50 text-red-700 border border-red-200 animate-pulse'
                                : 'bg-slate-100 text-slate-400'
                            }`}
                          >
                            {item.criticalIncidents} Critical
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span className="text-slate-800 font-semibold">{item.totalTeams} Teams</span>
                        </td>

                        <td className="px-6 py-4">
                          <span className="text-slate-800 font-semibold">{item.respondersAvailable} Ready</span>
                        </td>

                        <td className="px-6 py-4 text-right">
                          <Link
                            href={`/authority/district?state=${encodeURIComponent(selectedState)}&district=${encodeURIComponent(
                              item.district
                            )}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 rounded-lg font-semibold transition-colors"
                          >
                            Inspect <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
