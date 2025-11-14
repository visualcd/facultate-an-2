'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/api';
import { Meal, MealSuggestion, MacroResult } from '@/types';
import MealForm from '@/components/meals/MealForm';
import MealList from '@/components/meals/MealList';
import DailySummary from '@/components/meals/DailySummary';
import MealSuggestions from '@/components/meals/MealSuggestions';

export default function MealsPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingMeal, setEditingMeal] = useState<Meal | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [targetMacros, setTargetMacros] = useState<MacroResult | undefined>();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetchMeals();
      fetchMacros();
    }
  }, [user]);

  const fetchMacros = async () => {
    try {
      const response = await apiClient.get<{ macros: MacroResult }>('/api/profile/macros');
      setTargetMacros(response.macros);
    } catch (err) {
      // Macros are optional, so we don't show an error
      console.log('Could not fetch macros:', err);
    }
  };

  const fetchMeals = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get<{ meals: Meal[] }>('/api/meals');
      // Sort meals in reverse chronological order
      const sortedMeals = response.meals.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setMeals(sortedMeals);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Eroare la încărcarea meselor');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data: any) => {
    try {
      if (editingMeal) {
        // Update existing meal
        await apiClient.put(`/api/meals/${editingMeal.id}`, data);
      } else {
        // Create new meal
        await apiClient.post('/api/meals', data);
      }
      
      // Refresh the list
      await fetchMeals();
      
      // Close form
      setShowForm(false);
      setEditingMeal(null);
    } catch (err) {
      throw err; // Let the form handle the error
    }
  };

  const handleEdit = (id: string) => {
    const meal = meals.find((m) => m.id === id);
    if (meal) {
      setEditingMeal(meal);
      setShowForm(true);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiClient.delete(`/api/meals/${id}`);
      await fetchMeals();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Eroare la ștergerea mesei');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMeal(null);
  };

  const handleSelectSuggestion = (suggestion: MealSuggestion) => {
    // Pre-fill the form with suggestion data
    const mealData = {
      id: '', // New meal
      userId: user!.id,
      date: new Date(),
      name: suggestion.name,
      mealType: suggestion.mealType as 'breakfast' | 'lunch' | 'dinner' | 'snack',
      calories: suggestion.calories,
      protein: suggestion.protein,
      carbs: suggestion.carbs,
      fats: suggestion.fats,
      notes: suggestion.instructions || `Ingrediente: ${suggestion.ingredients.join(', ')}`,
    };
    
    setEditingMeal(mealData as Meal);
    setShowForm(true);
    setShowSuggestions(false);
  };

  // Filter meals for the selected date
  const mealsForSelectedDate = meals.filter((meal) => {
    const mealDate = new Date(meal.date).toISOString().split('T')[0];
    return mealDate === selectedDate;
  });

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mesele mele</h1>
          <p className="mt-2 text-gray-600">
            Urmărește-ți aportul nutrițional și înregistrează mesele tale
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Date selector for daily summary */}
        <div className="mb-6 bg-white rounded-lg shadow-sm p-4">
          <label htmlFor="date-selector" className="block text-sm font-medium text-gray-700 mb-2">
            Selectează data pentru sumar zilnic:
          </label>
          <input
            type="date"
            id="date-selector"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Daily Summary */}
        {!loading && (
          <DailySummary
            date={new Date(selectedDate)}
            meals={mealsForSelectedDate}
          />
        )}

        {showForm ? (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {editingMeal && editingMeal.id ? 'Editează masă' : 'Adaugă masă nouă'}
            </h2>
            <MealForm
              initialData={editingMeal || undefined}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          </div>
        ) : (
          <div className="mb-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setShowForm(true)}
              data-testid="add-meal"
              className="w-full sm:w-auto bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Adaugă masă
            </button>
            <button
              onClick={() => setShowSuggestions(!showSuggestions)}
              className="w-full sm:w-auto bg-green-600 text-white py-3 px-6 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 flex items-center justify-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              {showSuggestions ? 'Ascunde sugestii' : 'Vezi sugestii'}
            </button>
          </div>
        )}

        {/* Meal Suggestions */}
        {showSuggestions && !showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <MealSuggestions
              targetMacros={targetMacros}
              onSelect={handleSelectSuggestion}
            />
          </div>
        )}

        <div className="mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Toate mesele</h2>
          <p className="text-sm text-gray-600 mt-1">
            Sortate cronologic (cele mai recente primele)
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <MealList
            meals={meals}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
