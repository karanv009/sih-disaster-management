'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, RegisterFormData } from '@/lib/validations/auth';
import { API_ENDPOINTS, fetchFromApi } from '@/lib/api';
import {
  UserPlus,
  ShieldCheck,
  User,
  Mail,
  Lock,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Loader2,
  Building2
} from 'lucide-react';

interface RegisterFormProps {
  role: 'citizen' | 'authority';
}

export default function RegisterForm({ role }: RegisterFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const isCitizen = role === 'citizen';
  const roleTitle = isCitizen ? 'Citizen Registration' : 'Authority Officer Registration';
  const roleSubtitle = isCitizen
    ? 'Create a citizen account to report emergencies and receive live community alerts.'
    : 'Register as an authorized officer for disaster response and emergency command.';
  const loginLink = isCitizen ? '/citizen/login' : '/authority/login';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      departmentId: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsSubmitting(true);
    setSubmissionFeedback(null);

    try {
      console.log('🚀 Sending registration request for role:', role);

      const response = await fetchFromApi(API_ENDPOINTS.REGISTER, {
        method: 'POST',
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
          role,
          departmentId: data.departmentId || undefined,
        }),
      });

      console.log('📥 Registration backend response:', response);

      if (response.success) {
        setSubmissionFeedback({
          type: 'success',
          message: `Account created successfully! You can now log in as ${role.toUpperCase()}.`,
        });
      } else {
        setSubmissionFeedback({
          type: 'error',
          message: response.error || response.message || 'Registration failed. Please try again.',
        });
      }
    } catch (err) {
      console.error('❌ Registration request error:', err);
      setSubmissionFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to communicate with backend',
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

      {/* Register Card Container */}
      <div
        className={`rounded-2xl bg-white border ${isCitizen ? 'border-emerald-200' : 'border-blue-200'
          } p-8 shadow-xl relative overflow-hidden`}
      >
        {/* Top Accent Line */}
        <div
          className={`absolute top-0 left-0 right-0 h-1.5 ${isCitizen ? 'bg-emerald-500' : 'bg-blue-600'
            }`}
        />

        {/* Header Icon & Branding */}
        <div className="text-center space-y-2 mb-6">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto border shadow-inner ${isCitizen
                ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                : 'bg-blue-50 border-blue-200 text-blue-600'
              }`}
          >
            {isCitizen ? <UserPlus className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
          </div>
          <span
            className={`inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${isCitizen
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}
          >
            {isCitizen ? 'Public Account Sign Up' : 'Official Credentials Request'}
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {roleTitle}
          </h1>
          <p className="text-xs text-slate-600">{roleSubtitle}</p>
        </div>

        {/* Feedback Alert Banner */}
        {submissionFeedback && (
          <div
            className={`mb-6 p-4 rounded-xl text-xs border ${submissionFeedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-800'
              }`}
          >
            <div className="flex items-start space-x-2">
              {submissionFeedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-semibold">{submissionFeedback.message}</p>
                {submissionFeedback.type === 'success' && (
                  <Link
                    href={loginLink}
                    className="inline-block mt-2 font-mono font-bold text-emerald-700 underline hover:text-emerald-900"
                  >
                    Go to Login &rrArr;
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit(
            onSubmit,
            (errors) => {
              console.log("❌ ZOD VALIDATION ERRORS:", errors);
            }
          )}
          className="space-y-4"
        >
          {/* Full Name Field */}
          <div>
            <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
              FULL NAME <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="John Doe"
                {...register('name')}
                className={`w-full pl-9 pr-3 py-2.5 bg-slate-50 border ${errors.name ? 'border-red-500 text-red-700' : 'border-slate-200 focus:border-slate-400'
                  } rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition`}
              />
            </div>
            {errors.name && (
              <p className="text-[11px] text-red-500 mt-1 flex items-center space-x-1 font-mono">
                <AlertCircle className="w-3 h-3 inline shrink-0" />
                <span>{errors.name.message}</span>
              </p>
            )}
          </div>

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
            <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
              PASSWORD <span className="text-red-500">*</span>
            </label>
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

          {/* Confirm Password Field */}
          <div>
            <label className="block text-xs font-mono font-semibold text-slate-700 mb-1.5">
              CONFIRM PASSWORD <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                placeholder="••••••••"
                {...register('confirmPassword')}
                className={`w-full pl-9 pr-3 py-2.5 bg-slate-50 border ${errors.confirmPassword ? 'border-red-500 text-red-700' : 'border-slate-200 focus:border-slate-400'
                  } rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition`}
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-[11px] text-red-500 mt-1 flex items-center space-x-1 font-mono">
                <AlertCircle className="w-3 h-3 inline shrink-0" />
                <span>{errors.confirmPassword.message}</span>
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
                <span>Creating account...</span>
              </>
            ) : (
              <span>Create {roleTitle} Account</span>
            )}
          </button>
        </form>

        {/* Switch to Login Link */}
        <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-600 text-center">
          <span>Already registered? </span>
          <Link
            href={loginLink}
            className={`font-semibold ${isCitizen ? 'text-emerald-600 hover:underline' : 'text-blue-600 hover:underline'
              }`}
          >
            Log in here &rarr;
          </Link>
        </div>

        {/* REST API Information Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500 text-center space-y-1">
          <p>REST API Endpoint:</p>
          <code className="text-blue-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-200 inline-block">
            POST {API_ENDPOINTS.REGISTER}
          </code>
        </div>
      </div>
    </div>
  );
}
