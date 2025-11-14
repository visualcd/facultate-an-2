'use client';

import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Se încarcă...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Bine ai venit, {user?.email?.split('@')[0]}!
        </h1>
        <p className="text-gray-600">
          Monitorizează-ți progresul în fitness și nutriție cu ajutorul instrumentelor noastre.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/profile"
          className="block p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
        >
          <div className="flex items-center mb-3">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Profil</h3>
          <p className="text-sm text-blue-700">
            Gestionează datele personale și vezi calculele BMI și macronutrienți
          </p>
        </Link>

        <Link
          href="/workouts"
          className="block p-6 bg-green-50 rounded-lg hover:bg-green-100 transition-colors border border-green-200"
        >
          <div className="flex items-center mb-3">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-2">Antrenamente</h3>
          <p className="text-sm text-green-700">
            Înregistrează și urmărește antrenamentele tale zilnice
          </p>
        </Link>

        <Link
          href="/meals"
          className="block p-6 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors border border-orange-200"
        >
          <div className="flex items-center mb-3">
            <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-orange-900 mb-2">Mese</h3>
          <p className="text-sm text-orange-700">
            Monitorizează aportul nutrițional și caloriile zilnice
          </p>
        </Link>

        <Link
          href="/analytics"
          className="block p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors border border-purple-200"
        >
          <div className="flex items-center mb-3">
            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-purple-900 mb-2">Progres</h3>
          <p className="text-sm text-purple-700">
            Vizualizează statistici și grafice despre evoluția ta
          </p>
        </Link>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-blue-900 mb-3">Începe acum</h2>
        <div className="space-y-2 text-sm text-blue-800">
          <p>✓ Completează-ți profilul cu înălțimea și greutatea</p>
          <p>✓ Adaugă primul tău antrenament</p>
          <p>✓ Înregistrează mesele zilnice</p>
          <p>✓ Urmărește progresul în secțiunea Analytics</p>
        </div>
      </div>
    </div>
  );
}
