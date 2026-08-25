'use client';

import { AlertTriangle, MapPin, Siren } from 'lucide-react';

export default function QuickActions() {
  return (
    <section>
      <div className="mb-4">
        <h3 className="text-lg font-bold">Quick Actions</h3>
        <p className="text-sm text-slate-500">
          Get immediate access to important emergency actions.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">

        {/* Report */}
        <button
          type="button"
          onClick={() => {
            document
              .getElementById('report-incident')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group rounded-2xl border border-red-200 bg-red-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <AlertTriangle className="h-6 w-6" />
          </div>

          <h4 className="font-bold text-slate-900">
            Report an Incident
          </h4>

          <p className="mt-2 text-sm leading-5 text-slate-600">
            Report a disaster or emergency with location and severity details.
          </p>

          <span className="mt-4 inline-block text-sm font-semibold text-red-600">
            Report now →
          </span>
        </button>

        {/* SOS */}
        <button
          type="button"
          className="group rounded-2xl border border-orange-200 bg-orange-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <Siren className="h-6 w-6" />
          </div>

          <h4 className="font-bold text-slate-900">
            Emergency SOS
          </h4>

          <p className="mt-2 text-sm leading-5 text-slate-600">
            Send an emergency alert with your current location.
          </p>

          <span className="mt-4 inline-block text-sm font-semibold text-orange-600">
            Send SOS →
          </span>
        </button>

        {/* Relief camps */}
        <button
          type="button"
          className="group rounded-2xl border border-blue-200 bg-blue-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <MapPin className="h-6 w-6" />
          </div>

          <h4 className="font-bold text-slate-900">
            Find Relief Camps
          </h4>

          <p className="mt-2 text-sm leading-5 text-slate-600">
            Find nearby shelters and relief camps based on your location.
          </p>

          <span className="mt-4 inline-block text-sm font-semibold text-blue-600">
            Find nearby →
          </span>
        </button>

      </div>
    </section>
  );
}