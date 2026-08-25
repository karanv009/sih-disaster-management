export default function AuthorityDashboard() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Administrative Dashboard
          </h1>

          <p className="mt-2 text-slate-600">
            Monitor incidents, alerts, and emergency response operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-slate-500">
              Active Incidents
            </p>
            <h2 className="text-3xl font-bold mt-2">
              24
            </h2>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-slate-500">
              Critical Alerts
            </p>
            <h2 className="text-3xl font-bold mt-2 text-red-600">
              7
            </h2>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-slate-500">
              Pending Reports
            </p>
            <h2 className="text-3xl font-bold mt-2">
              12
            </h2>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-slate-500">
              Responders Available
            </p>
            <h2 className="text-3xl font-bold mt-2 text-green-600">
              36
            </h2>
          </div>

        </div>

      </div>
    </main>
  );
}