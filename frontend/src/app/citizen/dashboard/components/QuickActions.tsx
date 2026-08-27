'use client';

import { useState } from 'react';
import { AlertTriangle, MapPin, Siren, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { fetchFromApi } from '@/lib/api';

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
          console.log('🚨 Broadcasting Emergency SOS with coordinates:', [longitude, latitude]);

          const response = await fetchFromApi('/incidents/sos', {
            method: 'POST',
            body: JSON.stringify({
              coordinates: [longitude, latitude],
              type: 'other',
            }),
          });

          console.log('📥 SOS Response:', response);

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
          console.error('❌ SOS error:', err);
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
        <h3 className="text-lg font-bold">Quick Actions</h3>
        <p className="text-sm text-slate-500">
          Get immediate access to important emergency actions.
        </p>
      </div>

      {sosStatus && (
        <div
          className={`mb-4 flex items-center gap-2.5 rounded-2xl border p-4 text-xs font-medium ${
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
          <div className="flex-1">{sosStatus.message}</div>
          <button
            type="button"
            onClick={() => setSosStatus(null)}
            className="text-xs font-bold underline opacity-70 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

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

          <h4 className="font-bold text-slate-900">Report an Incident</h4>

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
          disabled={isSendingSOS}
          onClick={handleSendSOS}
          className="group rounded-2xl border border-orange-200 bg-orange-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg disabled:opacity-60"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            {isSendingSOS ? (
              <Loader2 className="h-6 w-6 animate-spin text-orange-600" />
            ) : (
              <Siren className="h-6 w-6" />
            )}
          </div>

          <h4 className="font-bold text-slate-900">
            {isSendingSOS ? 'Broadcasting SOS...' : 'Emergency SOS'}
          </h4>

          <p className="mt-2 text-sm leading-5 text-slate-600">
            Send an emergency alert with your current location in a single tap.
          </p>

          <span className="mt-4 inline-block text-sm font-semibold text-orange-600">
            {isSendingSOS ? 'Locating & Dispatching...' : 'Send SOS →'}
          </span>
        </button>

        {/* Relief camps */}
        <button
          type="button"
          onClick={() => {
            if (onToggleReliefCamps) {
              onToggleReliefCamps();
            }
            setTimeout(() => {
              document
                .getElementById('relief-camps')
                ?.scrollIntoView({ behavior: 'smooth' });
            }, 50);
          }}
          className="group rounded-2xl border border-blue-200 bg-blue-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <MapPin className="h-6 w-6" />
          </div>

          <h4 className="font-bold text-slate-900">Find Relief Camps</h4>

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