'use client';

import React, { useEffect, useState } from 'react';
import { MacroResult } from '@/types';
import { apiClient } from '@/lib/api';

interface MacroDisplayProps {
  currentWeight: number;
  targetWeight: number;
  height: number;
  age?: number;
  gender?: string;
  activityLevel?: string;
}

export default function MacroDisplay({
  currentWeight,
  targetWeight,
  height,
  age,
  gender,
  activityLevel,
}: MacroDisplayProps) {
  const [macros, setMacros] = useState<MacroResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMacros = async () => {
      if (!currentWeight || !targetWeight || !height || currentWeight <= 0 || targetWeight <= 0 || height <= 0) {
        setMacros(null);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await apiClient.get<{ macros: MacroResult }>('/api/profile/macros');
        setMacros(response.macros);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Eroare la calcularea macronutrienților');
        setMacros(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMacros();
  }, [currentWeight, targetWeight, height, age, gender, activityLevel]);

  if (isLoading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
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
        </div>
      </div>
    );
  }

  if (!macros) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg
              className="h-5 w-5 text-yellow-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">Date incomplete</h3>
            <p className="mt-1 text-sm text-yellow-700">
              Introdu înălțimea, greutatea actuală și greutatea dorită pentru a calcula macronutrienții zilnici.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const goalType = currentWeight > targetWeight ? 'pierdere' : currentWeight < targetWeight ? 'creștere' : 'menținere';

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Macronutrienți Zilnici Recomandați</h3>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Obiectiv:</span>
          <span className="text-sm font-medium text-gray-900 capitalize">
            {goalType} în greutate ({currentWeight} kg → {targetWeight} kg)
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Calorii zilnice</p>
              <p className="text-2xl font-bold text-blue-600">{Math.round(macros.calories)}</p>
            </div>
            <div className="text-blue-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-red-50 rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">Proteine</p>
            <p className="text-lg font-bold text-red-600">{Math.round(macros.protein)}g</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">Carbohidrați</p>
            <p className="text-lg font-bold text-green-600">{Math.round(macros.carbs)}g</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">Grăsimi</p>
            <p className="text-lg font-bold text-yellow-600">{Math.round(macros.fats)}g</p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Calculele sunt bazate pe formula Mifflin-St Jeor și nivelul tău de activitate.
          {!age && ' Adaugă vârsta pentru calcule mai precise.'}
        </p>
      </div>
    </div>
  );
}
