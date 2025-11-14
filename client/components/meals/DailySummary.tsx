'use client';

import { Meal } from '@/types';
import { useMemo } from 'react';

interface DailySummaryProps {
  date: Date;
  meals: Meal[];
}

export default function DailySummary({ date, meals }: DailySummaryProps) {
  const summary = useMemo(() => {
    const totals = meals.reduce(
      (acc, meal) => ({
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fats: acc.fats + meal.fats,
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );

    return totals;
  }, [meals]);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('ro-RO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (meals.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Sumar zilnic
        </h2>
        <span className="text-sm text-gray-600">{formatDate(date)}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Total Calorii</span>
          </div>
          <div className="text-2xl font-bold text-orange-600">
            {summary.calories.toFixed(0)}
          </div>
          <div className="text-xs text-gray-500 mt-1">kcal</div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Total Proteine</span>
          </div>
          <div className="text-2xl font-bold text-red-600">
            {summary.protein.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500 mt-1">grame</div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Total Carbohidrați</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {summary.carbs.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500 mt-1">grame</div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Total Grăsimi</span>
          </div>
          <div className="text-2xl font-bold text-yellow-600">
            {summary.fats.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500 mt-1">grame</div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-blue-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Număr mese înregistrate:</span>
          <span className="font-semibold text-gray-900">{meals.length}</span>
        </div>
      </div>
    </div>
  );
}
