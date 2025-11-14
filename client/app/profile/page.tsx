'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/api';
import { UserProfile } from '@/types';
import ProfileForm from '@/components/profile/ProfileForm';
import BMIDisplay from '@/components/profile/BMIDisplay';
import MacroDisplay from '@/components/profile/MacroDisplay';
import { useErrorHandler } from '@/hooks/useErrorHandler';

export default function ProfilePage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const { error, handleError, clearError } = useErrorHandler();
  
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentFormData, setCurrentFormData] = useState<Partial<UserProfile>>({});

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!isAuthenticated) return;

      try {
        const response = await apiClient.get<{ profile: UserProfile }>('/api/profile');
        setProfile(response.profile);
        setCurrentFormData(response.profile);
      } catch (err) {
        // Profile might not exist yet, which is fine
        if (err instanceof Error && !err.message.includes('404')) {
          handleError(err);
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchProfile();
    }
  }, [isAuthenticated, handleError]);

  const handleSaveProfile = async (data: Partial<UserProfile>) => {
    clearError();
    try {
      const response = await apiClient.put<{ profile: UserProfile }>('/api/profile', data);
      setProfile(response.profile);
      setCurrentFormData(response.profile);
    } catch (err) {
      handleError(err);
      throw err;
    }
  };

  const handleFormDataChange = (data: Partial<UserProfile>) => {
    setCurrentFormData(data);
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Profilul Meu</h1>
          <p className="mt-2 text-sm text-gray-600">
            Completează datele tale personale pentru a primi calcule și recomandări personalizate.
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Eroare</h3>
                <p className="mt-1 text-sm text-red-700">{error}</p>
              </div>
              <div className="ml-auto pl-3">
                <button
                  onClick={clearError}
                  className="inline-flex text-red-400 hover:text-red-500"
                >
                  <span className="sr-only">Închide</span>
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Date Personale</h2>
              <ProfileForm
                initialData={profile || undefined}
                onSave={handleSaveProfile}
                onDataChange={handleFormDataChange}
              />
            </div>
          </div>

          <div className="space-y-6">
            <BMIDisplay
              height={currentFormData.height || 0}
              weight={currentFormData.currentWeight || 0}
            />
            <MacroDisplay
              currentWeight={currentFormData.currentWeight || 0}
              targetWeight={currentFormData.targetWeight || 0}
              height={currentFormData.height || 0}
              age={currentFormData.age}
              gender={currentFormData.gender}
              activityLevel={currentFormData.activityLevel}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
