'use client';

import React from 'react';
import { BMIResult } from '@/types';

interface BMIDisplayProps {
  height: number;
  weight: number;
}

export default function BMIDisplay({ height, weight }: BMIDisplayProps) {
  const calculateBMI = (): BMIResult | null => {
    if (!height || !weight || height <= 0 || weight <= 0) {
      return null;
    }

    const heightInMeters = height / 100;
    const bmiValue = weight / (heightInMeters * heightInMeters);

    let category: BMIResult['category'];
    if (bmiValue < 18.5) {
      category = 'underweight';
    } else if (bmiValue < 25) {
      category = 'normal';
    } else if (bmiValue < 30) {
      category = 'overweight';
    } else {
      category = 'obese';
    }

    return {
      value: bmiValue,
      category,
    };
  };

  const bmi = calculateBMI();

  const getCategoryColor = (category: BMIResult['category']) => {
    switch (category) {
      case 'underweight':
        return 'text-yellow-600 bg-yellow-50';
      case 'normal':
        return 'text-green-600 bg-green-50';
      case 'overweight':
        return 'text-orange-600 bg-orange-50';
      case 'obese':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getCategoryLabel = (category: BMIResult['category']) => {
    switch (category) {
      case 'underweight':
        return 'Subponderal';
      case 'normal':
        return 'Normal';
      case 'overweight':
        return 'Supraponderal';
      case 'obese':
        return 'Obez';
      default:
        return '';
    }
  };

  if (!bmi) {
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
              Introdu înălțimea și greutatea actuală pentru a calcula BMI-ul.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Indicele de Masă Corporală (BMI)</h3>
      
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-3xl font-bold text-gray-900">{bmi.value.toFixed(1)}</p>
          <p className="text-sm text-gray-500 mt-1">BMI</p>
        </div>
        <div className={`px-4 py-2 rounded-full ${getCategoryColor(bmi.category)}`}>
          <span className="text-sm font-medium">{getCategoryLabel(bmi.category)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Înălțime:</span>
          <span className="font-medium text-gray-900">{height} cm</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Greutate actuală:</span>
          <span className="font-medium text-gray-900">{weight} kg</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          <strong>Categorii BMI:</strong> Subponderal (&lt;18.5), Normal (18.5-24.9), 
          Supraponderal (25-29.9), Obez (≥30)
        </p>
      </div>
    </div>
  );
}
