'use client';

import { useState } from 'react';
import { Camera, MapPin } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import dynamic from 'next/dynamic';
import { fetchFromApi } from '@/lib/api';

import {
  incidentSchema,
  IncidentFormData,
} from '@/lib/validations/incident';

const LocationMap = dynamic(
  () => import('./LocationMap'),
  {
    ssr: false,
    loading: () => (
      <div className="mt-4 flex h-[320px] items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-sm text-slate-500">
        Loading map...
      </div>
    ),
  }
);

interface ReportIncidentProps {
  onIncidentReported?: () => void;
}

export default function ReportIncident({ onIncidentReported }: ReportIncidentProps) {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IncidentFormData>({
    resolver: zodResolver(incidentSchema),
    defaultValues: {
      title: '',
      description: '',
      type: 'flood',
      severity: 'low',
      state: '',
      district: '',
    },
  });

  const getAccuracyStatus = (accuracy: number) => {
    if (accuracy <= 30) {
      return {
        label: 'High accuracy',
        className: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      };
    }

    if (accuracy <= 100) {
      return {
        label: 'Moderate accuracy',
        className: 'text-amber-600 bg-amber-50 border-amber-200',
      };
    }

    return {
      label: 'Low accuracy',
      className: 'text-red-600 bg-red-50 border-red-200',
    };
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        setLocation({
          longitude,
          latitude,
          accuracy,
        });
      },
      (error) => {
        console.error(error);
        alert('Could not detect location: ' + error.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const onSubmit = async (data: IncidentFormData) => {
    if (!location) {
      alert('Please detect your location before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('type', data.type);
      formData.append('severity', data.severity || 'medium');
      // Must be a JSON-stringified array string: [longitude, latitude]
      formData.append('coordinates', JSON.stringify([location.longitude, location.latitude]));
      formData.append('state', data.state);
      formData.append('district', data.district);

      if (photo) {
        formData.append('photo', photo);
      }

      console.log('🚀 Submitting incident form data...');

      const response = await fetchFromApi(
        '/incidents/report',
        {
          method: 'POST',
          body: formData,
        }
      );

      console.log('📥 Backend response:', response);

      if (!response.success) {
        alert(
          response.message ||
          response.error ||
          'Failed to report incident'
        );
        return;
      }

      alert('Incident reported successfully!');
      reset();
      setPhoto(null);
      setPhotoPreview(null);
      if (onIncidentReported) {
        onIncidentReported();
      }
    } catch (err) {
      console.error('❌ Error reporting incident:', err);
      alert(err instanceof Error ? err.message : 'Failed to submit report');
    } finally {
      setIsSubmitting(false);
    }
  };

return (
  <section
    id="report-incident"
    className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-xl backdrop-blur-xl md:p-8"
  >
    {/* Header */}
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-red-500">
        Emergency Reporting
      </p>

      <h3 className="mt-1 text-2xl font-black text-slate-900">
        Report an Incident
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Provide the details below so authorities can verify and respond.
      </p>
    </div>

    {/* Form */}
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {/* Title */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-800">
          Incident Title
        </label>

        <input
          type="text"
          placeholder="e.g. Flooding near Civil Lines"
          {...register('title')}
          className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${errors.title
            ? 'border-red-400 bg-red-50'
            : 'border-slate-200 bg-white focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100'
            }`}
        />

        {errors.title && (
          <p className="mt-1 text-xs text-red-500">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-800">
          Description
        </label>

        <textarea
          rows={4}
          placeholder="Describe what is happening..."
          {...register('description')}
          className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition ${errors.description
            ? 'border-red-400 bg-red-50'
            : 'border-slate-200 bg-white focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100'
            }`}
        />

        {errors.description && (
          <p className="mt-1 text-xs text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Type + Severity */}
      <div className="grid gap-5 md:grid-cols-2">

        {/* State + District */}
        <div className="grid gap-5 md:grid-cols-2">

          {/* State */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              State
            </label>

            <input
              type="text"
              placeholder="e.g. Uttar Pradesh"
              {...register('state')}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${errors.state
                ? 'border-red-400 bg-red-50'
                : 'border-slate-200 bg-white focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100'
                }`}
            />

            {errors.state && (
              <p className="mt-1 text-xs text-red-500">
                {errors.state.message}
              </p>
            )}
          </div>

          {/* District */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              District
            </label>

            <input
              type="text"
              placeholder="e.g. Prayagraj"
              {...register('district')}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${errors.district
                ? 'border-red-400 bg-red-50'
                : 'border-slate-200 bg-white focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100'
                }`}
            />

            {errors.district && (
              <p className="mt-1 text-xs text-red-500">
                {errors.district.message}
              </p>
            )}
          </div>

        </div>
        {/* Disaster Type */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-800">
            Disaster Type
          </label>

          <select
            {...register('type')}
            className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${errors.type
              ? 'border-red-400 bg-red-50'
              : 'border-slate-200 bg-white focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100'
              }`}
          >
            <option value="flood">Flood</option>
            <option value="earthquake">Earthquake</option>
            <option value="fire">Fire</option>
            <option value="cyclone">Cyclone</option>
            <option value="landslide">Landslide</option>
            <option value="storm">Storm</option>
            <option value="other">Other</option>
          </select>

          {errors.type && (
            <p className="mt-1 text-xs text-red-500">
              {errors.type.message}
            </p>
          )}
        </div>

        {/* Severity */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-800">
            Severity
          </label>

          <select
            {...register('severity')}
            className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${errors.severity
              ? 'border-red-400 bg-red-50'
              : 'border-slate-200 bg-white focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100'
              }`}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          {errors.severity && (
            <p className="mt-1 text-xs text-red-500">
              {errors.severity.message}
            </p>
          )}
        </div>

      </div>

      {/* Photo */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-800">
          Photo Evidence
        </label>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-5 transition hover:border-emerald-400 hover:bg-emerald-50">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm">
            <Camera className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-700">
              {photo ? photo.name : 'Upload a photo'}
            </p>

            <p className="text-xs text-slate-500">
              JPG, PNG or WEBP
            </p>
          </div>

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (!file) return;

              setPhoto(file);
              setPhotoPreview(URL.createObjectURL(file));
            }}
          />
        </label>

        {photoPreview && (
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoPreview}
              alt="Selected incident"
              className="h-48 w-full object-cover"
            />
          </div>
        )}
      </div>
      {/* Location */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-semibold text-slate-800">
            Location
          </label>

          <button
            type="button"
            onClick={detectLocation}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 transition hover:text-emerald-800"
          >
            <MapPin className="h-3.5 w-3.5" />
            Detect my location
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        {location ? (
          <div className="space-y-2">
            <p>
              <span className="font-semibold">Latitude:</span>{' '}
              {location.latitude.toFixed(6)}
            </p>

            <p>
              <span className="font-semibold">Longitude:</span>{' '}
              {location.longitude.toFixed(6)}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span>
                <span className="font-semibold">Accuracy:</span>{' '}
                ±{Math.round(location.accuracy)} meters
              </span>

              {(() => {
                const status = getAccuracyStatus(location.accuracy);

                return (
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${status.className}`}
                  >
                    {status.label}
                  </span>
                );
              })()}
            </div>
          </div>
        ) : (
          'Location not detected yet'
        )}
      </div>

      {location && (
        <LocationMap
          latitude={location.latitude}
          longitude={location.longitude}
          accuracy={location.accuracy}
        />
      )}
      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-gradient-to-r from-red-500 to-red-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-red-500/30 disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Submitting Incident Report...
          </>
        ) : (
          'Submit Incident Report'
        )}
      </button>
    </form>
  </section>
);
}