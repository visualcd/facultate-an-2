'use client';

import { useState, useEffect } from 'react';
import { MealSuggestion, MacroResult } from '@/types';
import { useErrorHandler } from '@/hooks/useErrorHandler';

interface MealSuggestionsProps {
  targetMacros?: MacroResult;
  onSelect: (suggestion: MealSuggestion) => void;
}

export default function MealSuggestions({ targetMacros, onSelect }: MealSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<MealSuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { error, handleError, clearError } = useErrorHandler();

  useEffect(() => {
    fetchSuggestions();
  }, [targetMacros]);

  const fetchSuggestions = async () => {
    try {
      setLoading(true);
      clearError();

      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Nu ești autentificat');
      }

      let url = `${process.env.NEXT_PUBLIC_API_URL}/api/meals/suggestions`;
      
      // Add target macros as query params if available
      if (targetMacros) {
        const params = new URLSearchParams({
          calories: targetMacros.calories.toString(),
          protein: targetMacros.protein.toString(),
          carbs: targetMacros.carbs.toString(),
          fats: targetMacros.fats.toString(),
        });
        url += `?${params.toString()}`;
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Eroare la încărcarea sugestiilor');
      }

      const data = await response.json();
      setSuggestions(data.suggestions);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSuggestions = selectedCategory === 'all'
    ? suggestions
    : suggestions.filter(s => s.mealType === selectedCategory);

  const categories = [
    { value: 'all', label: 'Toate' },
    { value: 'breakfast', label: 'Mic dejun' },
    { value: 'lunch', label: 'Prânz' },
    { value: 'dinner', label: 'Cină' },
    { value: 'snack', label: 'Gustare' },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Sugestii de Mese
        </h3>
        
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {filteredSuggestions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          Nu există sugestii disponibile pentru această categorie.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSuggestions.map((suggestion, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-gray-900">{suggestion.name}</h4>
                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
                  {suggestion.mealType === 'breakfast' && 'Mic dejun'}
                  {suggestion.mealType === 'lunch' && 'Prânz'}
                  {suggestion.mealType === 'dinner' && 'Cină'}
                  {suggestion.mealType === 'snack' && 'Gustare'}
                </span>
              </div>

              <div className="mb-3">
                <p className="text-sm text-gray-600 font-medium mb-1">Ingrediente:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  {suggestion.ingredients.map((ingredient, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {suggestion.instructions && (
                <div className="mb-3">
                  <p className="text-sm text-gray-600 font-medium mb-1">Instrucțiuni:</p>
                  <p className="text-sm text-gray-700">{suggestion.instructions}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="bg-gray-50 p-2 rounded">
                  <span className="text-gray-600">Calorii:</span>
                  <span className="ml-1 font-semibold">{suggestion.calories}</span>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <span className="text-gray-600">Proteine:</span>
                  <span className="ml-1 font-semibold">{suggestion.protein}g</span>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <span className="text-gray-600">Carbohidrați:</span>
                  <span className="ml-1 font-semibold">{suggestion.carbs}g</span>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <span className="text-gray-600">Grăsimi:</span>
                  <span className="ml-1 font-semibold">{suggestion.fats}g</span>
                </div>
              </div>

              <button
                onClick={() => onSelect(suggestion)}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Adaugă la jurnal
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
