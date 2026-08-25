'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormData } from '@/lib/validations/auth';
import { API_ENDPOINTS, fetchFromApi } from '@/lib/api';
import {
  UserCheck,
  ShieldAlert,
  Mail,
  Lock,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Loader2,
  Building2
} from 'lucide-react';

interface LoginFormProps {
  role: 'citizen' | 'authority';
}

type SubmissionPayload = {
  email: string;
  role: 'citizen' | 'authority';
  timestamp: string;
};

export default function LoginForm({ role }: LoginFormProps) {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submissionFeedback, setSubmissionFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
    payload?: SubmissionPayload;
  } | null>(null);
  
  const isCitizen = role === 'citizen';
  const roleTitle = isCitizen ? 'Citizen Login' : 'Authority Login';
  const roleSubtitle = isCitizen
    ? 'Access citizen emergency reporting & personal alert notifications.'
    : 'Authorized disaster management officers and emergency command dispatch.';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      departmentId: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    setSubmissionFeedback(null);

    const endpoint = isCitizen
      ? API_ENDPOINTS.CITIZEN_LOGIN
      : API_ENDPOINTS.AUTHORITY_LOGIN;

    try {
      console.log("🚀 Sending login request");
      console.log("Endpoint:", endpoint);
      console.log("Role:", role);

      const response = await fetchFromApi(endpoint, {
        method: "POST",
        body: JSON.stringify({
          ...data,
          role,
        }),
      });

      console.log("📥 Backend response:", response);

      if (response.success) {
        console.log("✅ Access token received");

        if (role === "citizen") {
          router.push("/citizen/dashboard");
        } else {
          router.push("/authority/dashboard");
        }

        return;
      }

      setSubmissionFeedback({
        type: "error",
        message: response.error || response.message || "Login failed",
      });

    } catch (err) {
      console.error("❌ Login request failed:", err);

      setSubmissionFeedback({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Failed to communicate with backend",
      });

    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="w-full max-w-md mx-auto">
      {/* Back to Home Link */}
      <Link
        href="/"
        className="inline-flex items-center space-x-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Platform Home</span>
      </Link>

      {/* Login Card Container */}
      <div className={`rounded-2xl bg-white border ${isCitizen ? 'border-emerald-200' : 'border-blue-200'
        } p-8 shadow-xl relative overflow-hidden`}>

        {/* Top Accent Line */}
        <div className={`absolute top-0 left-0 right-0 h-1.5 ${isCitizen ? 'bg-emerald-500' : 'bg-blue-600'
          }`} />

        {/* Header Icon & Branding */}
        <div className="text-center space-y-2 mb-6">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto border shadow-inner ${isCitizen
            ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
            : 'bg-blue-50 border-blue-200 text-blue-600'
            }`}>
            {isCitizen ? <UserCheck className="w-6 h-6" /> : <ShieldAlert className="w-6 h-6" />}
          </div>
          <span className={`inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${isCitizen
            ? 'bg-emerald-50 text-emerald-700 border-emerald-250'
            : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}>
            {isCitizen ? 'Public Portal' : 'Restricted Command Portal'}
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {roleTitle}
          </h1>
          <p className="text-xs text-slate-600">
            {roleSubtitle}
          </p>
        </div>

        {/* Feedback Alert Banner if submitted */}
        {submissionFeedback && (
          <div className={`mb-6 p-4 rounded-xl text-xs border ${submissionFeedback.type === 'success'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
            : submissionFeedback.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}>
            <div className="flex items-start space-x-2">
              {submissionFeedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <p className="font-semibold">{submissionFeedback.message}</p>
                {submissionFeedback.payload && (
                  <div className="mt-2 p-2 rounded bg-slate-50 border border-slate-200 font-mono text-[10px] text-slate-700">
                    <p className="text-slate-500">REST API Payload Ready:</p>
                    <pre>{JSON.stringify(submissionFeedback.payload, null, 2)}</pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Email Field */}
          <div>
            <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
              EMAIL ADDRESS <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                placeholder={isCitizen ? 'citizen@example.com' : 'officer@disaster-dept.gov'}
                {...register('email')}
                className={`w-full pl-9 pr-3 py-2.5 bg-slate-50 border ${errors.email ? 'border-red-500 text-red-700' : 'border-slate-200 focus:border-slate-400'
                  } rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition`}
              />
            </div>
            {errors.email && (
              <p className="text-[11px] text-red-500 mt-1 flex items-center space-x-1 font-mono">
                <AlertCircle className="w-3 h-3 inline shrink-0" />
                <span>{errors.email.message}</span>
              </p>
            )}
          </div>

          {/* Department ID (Optional for Authority) */}
          {!isCitizen && (
            <div>
              <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
                OFFICER / DEPT ID <span className="text-slate-500 font-normal">(OPTIONAL)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Building2 className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="e.g. NDRF-DEPT-88"
                  {...register('departmentId')}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition"
                />
              </div>
            </div>
          )}

          {/* Password Field */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-mono font-semibold text-slate-700">
                PASSWORD <span className="text-red-500">*</span>
              </label>
              <a
                href="#forgot-password"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Forgot password functionality will connect to Express Mailer in Phase 2.');
                }}
                className="text-[11px] text-blue-600 hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                placeholder="••••••••"
                {...register('password')}
                className={`w-full pl-9 pr-3 py-2.5 bg-slate-50 border ${errors.password ? 'border-red-500 text-red-700' : 'border-slate-200 focus:border-slate-400'
                  } rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition`}
              />
            </div>
            {errors.password && (
              <p className="text-[11px] text-red-500 mt-1 flex items-center space-x-1 font-mono">
                <AlertCircle className="w-3 h-3 inline shrink-0" />
                <span>{errors.password.message}</span>
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full mt-2 py-3 rounded-lg font-bold text-xs text-white shadow-lg transition-all flex items-center justify-center space-x-2 ${isCitizen
              ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/10'
              : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/10'
              } disabled:opacity-50`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Validating credentials...</span>
              </>
            ) : (
              <span>Sign In to {roleTitle}</span>
            )}
          </button>
        </form>

        {/* Switch to Register Link */}
        <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-600 text-center">
          <span>Don&apos;t have an account? </span>
          <Link
            href={isCitizen ? '/citizen/register' : '/authority/register'}
            className={`font-semibold ${isCitizen ? 'text-emerald-600 hover:underline' : 'text-blue-600 hover:underline'
              }`}
          >
            Register here &rarr;
          </Link>
        </div>

        {/* REST API Information Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500 text-center space-y-1">
          <p>REST API Target:</p>
          <code className="text-blue-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-200 inline-block">
            POST {isCitizen ? API_ENDPOINTS.CITIZEN_LOGIN : API_ENDPOINTS.AUTHORITY_LOGIN}
          </code>
        </div>

      </div>
    </div>
  );
}
