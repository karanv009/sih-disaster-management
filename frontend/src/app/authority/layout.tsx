'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import AuthoritySidebar from '@/components/authority/AuthoritySidebar';

const PUBLIC_PATHS = ['/authority/login', '/authority/register'];

export default function AuthorityLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const isPublicPath = PUBLIC_PATHS.includes(pathname);

  useEffect(() => {
    if (isPublicPath) {
      setIsLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('resqtech_access_token');
      const userData = localStorage.getItem('resqtech_user_data');

      if (!token || !userData) {
        router.push('/authority/login');
        return;
      }

      const parsed = JSON.parse(userData);
      if (parsed.role !== 'authority' && parsed.role !== 'admin') {
        router.push('/authority/login');
        return;
      }

      setIsAuthorized(true);
    } catch {
      router.push('/authority/login');
    } finally {
      setIsLoading(false);
    }
  }, [router, pathname, isPublicPath]);

  // For public auth routes (login, register), render directly without sidebar
  if (isPublicPath) {
    return <>{children}</>;
  }

  if (isLoading || !isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-400">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium">Authorizing...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <AuthoritySidebar />
      <main className="ml-64 min-h-screen transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
