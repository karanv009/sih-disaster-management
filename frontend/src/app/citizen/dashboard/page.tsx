'use client';

import QuickActions from './components/QuickActions';
import ReportIncident from './components/ReportIncident';

export default function CitizenDashboard() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold">Citizen Dashboard</h1>
            <p className="text-sm text-slate-500">
              Smart disaster response portal
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
              C
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-6 py-8">

        {/* Welcome */}
        <section>
          <p className="text-sm font-medium text-emerald-600">
            CITIZEN PORTAL
          </p>

          <h2 className="mt-1 text-3xl font-black tracking-tight">
            Welcome back
          </h2>

          <p className="mt-2 max-w-2xl text-slate-600">
            Report emergencies, track your incidents, find nearby relief
            facilities, and receive important alerts.
          </p>
        </section>

        {/* Quick Actions */}
        <QuickActions />

        {/* Report Incident */}
        <ReportIncident />

      </div>
    </main>
  );
}