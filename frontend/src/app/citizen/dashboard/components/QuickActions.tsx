'use client';

import { useState } from 'react';
import { AlertTriangle, MapPin, Siren, Loader2, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { fetchFromApi } from '@/lib/api';
import PulsingDot from '@/components/ui/PulsingDot';

interface QuickActionsProps {
  onToggleReliefCamps?: () => void;
  onSOSSuccess?: () => void;
}

export default function QuickActions({ onToggleReliefCamps, onSOSSuccess }: QuickActionsProps) {
  const [isSendingSOS, setIsSendingSOS] = useState(false);
  const [sosStatus, setSosStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleSendSOS = () => {
    if (!navigator.geolocation) {
      setSosStatus({
        type: 'error',
        message: 'Geolocation is not supported by your browser.',
      });
      return;
    }

    setIsSendingSOS(true);
    setSosStatus(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { longitude, latitude } = position.coords;

        try {
          const response = await fetchFromApi('/incidents/sos', {
            method: 'POST',
            body: JSON.stringify({
              coordinates: [longitude, latitude],
              type: 'other',
            }),
          });

          if (response.success) {
            setSosStatus({
              type: 'success',
              message: 'Emergency SOS alert dispatched successfully! First responders notified.',
            });
            if (onSOSSuccess) {
              onSOSSuccess();
            }
          } else {
            setSosStatus({
              type: 'error',
              message: response.message || response.error || 'Failed to dispatch SOS alert.',
            });
          }
        } catch (err) {
          console.error('SOS error:', err);
          setSosStatus({
            type: 'error',
            message: err instanceof Error ? err.message : 'Error sending SOS signal.',
          });
        } finally {
          setIsSendingSOS(false);
        }
      },
      (error) => {
        setIsSendingSOS(false);
        console.error('Geolocation error:', error);
        setSosStatus({
          type: 'error',
          message:
            error.code === error.PERMISSION_DENIED
              ? 'Location permission denied. Please allow location access to dispatch SOS.'
              : `Unable to detect coordinates: ${error.message}`,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <section>
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-900">Quick Actions</h3>
        <p className="text-sm text-slate-500">
          Immediate access to essential emergency and disaster services.
        </p>
      </div>

      {sosStatus && (
        <div
          className={`mb-4 flex items-center gap-2.5 rounded-2xl border p-4 text-xs font-medium animate-fade-in ${
            sosStatus.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {sosStatus.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
          )}
          <div className="flex-1 font-medium">{sosStatus.message}</div>
          <button
            type="button"
            onClick={() => setSosStatus(null)}
            className="text-xs font-bold underline opacity-70 hover:opacity-100 transition-opacity"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {/* Report Incident */}
        <button
          type="button"
          onClick={() => {
            document.getElementById('report-incident')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group rounded-2xl border border-red-200/90 bg-red-50/40 p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-red-300/90 hover:bg-red-50/70 active:scale-[0.99] shadow-xs"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-100/90 text-red-600 border border-red-200/70 transition-transform duration-200 group-hover:scale-105 shadow-2xs">
            <AlertTriangle className="h-6 w-6" />
          </div>

          <h4 className="font-bold text-base text-slate-900">Report an Incident</h4>

          <p className="mt-2 text-xs leading-5 text-slate-600">
            Submit critical disaster alerts with GPS coordinates, photos, and severity classification.
          </p>

          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-red-600 transition-transform duration-200 group-hover:translate-x-0.5">
            Report now <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>

        {/* SOS Alert (Strongest Visual Emphasis) */}
        <button
          type="button"
          disabled={isSendingSOS}
          onClick={handleSendSOS}
          className="group relative rounded-2xl border-2 border-red-400/80 bg-gradient-to-br from-red-50 via-orange-50/40 to-red-50/60 p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-red-500 active:scale-[0.99] disabled:opacity-60 overflow-hidden shadow-xs"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-white transition-transform duration-200 group-hover:scale-105 shadow-sm shadow-red-500/30">
              {isSendingSOS ? (
                <Loader2 className="h-6 w-6 animate-spin text-white" />
              ) : (
                <Siren className="h-6 w-6" />
              )}
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-red-100 text-red-700 border border-red-300 shadow-2xs">
              <PulsingDot variant="critical" size="sm" />
              Critical SOS
            </span>
          </div>

          <h4 className="font-bold text-base text-slate-900">
            {isSendingSOS ? 'Broadcasting SOS...' : 'Emergency SOS'}
          </h4>

          <p className="mt-2 text-xs leading-5 text-slate-700">
            Instantly broadcast an SOS alert with your real-time coordinates to first responders.
          </p>

          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-red-700 transition-transform duration-200 group-hover:translate-x-0.5">
            {isSendingSOS ? 'Locating & Dispatching...' : 'Dispatch SOS Now'} <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>

        {/* Relief Camps */}
        <button
          type="button"
          onClick={() => {
            if (onToggleReliefCamps) {
              onToggleReliefCamps();
            }
            setTimeout(() => {
              document.getElementById('relief-camps')?.scrollIntoView({ behavior: 'smooth' });
            }, 50);
          }}
          className="group rounded-2xl border border-blue-200/90 bg-blue-50/40 p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-blue-300/90 hover:bg-blue-50/70 active:scale-[0.99] shadow-xs"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100/90 text-blue-600 border border-blue-200/70 transition-transform duration-200 group-hover:scale-105 shadow-2xs">
            <MapPin className="h-6 w-6" />
          </div>

          <h4 className="font-bold text-base text-slate-900">Find Relief Camps</h4>

          <p className="mt-2 text-xs leading-5 text-slate-600">
            Locate nearby designated safe havens, medical shelters, and relief distribution zones.
          </p>

          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 transition-transform duration-200 group-hover:translate-x-0.5">
            Find nearby <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
}