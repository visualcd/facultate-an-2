'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/api';
import { Workout } from '@/types';
import WorkoutForm from '@/components/workouts/WorkoutForm';
import WorkoutList from '@/components/workouts/WorkoutList';

export default function WorkoutsPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetchWorkouts();
    }
  }, [user]);

  const fetchWorkouts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get<{ workouts: Workout[] }>('/api/workouts');
      // Sort workouts in reverse chronological order
      const sortedWorkouts = response.workouts.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setWorkouts(sortedWorkouts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Eroare la încărcarea antrenamentelor');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data: any) => {
    try {
      if (editingWorkout) {
        // Update existing workout
        await apiClient.put(`/api/workouts/${editingWorkout.id}`, data);
      } else {
        // Create new workout
        await apiClient.post('/api/workouts', data);
      }
      
      // Refresh the list
      await fetchWorkouts();
      
      // Close form
      setShowForm(false);
      setEditingWorkout(null);
    } catch (err) {
      throw err; // Let the form handle the error
    }
  };

  const handleEdit = (id: string) => {
    const workout = workouts.find((w) => w.id === id);
    if (workout) {
      setEditingWorkout(workout);
      setShowForm(true);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiClient.delete(`/api/workouts/${id}`);
      await fetchWorkouts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Eroare la ștergerea antrenamentului');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingWorkout(null);
  };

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
          <h1 className="text-3xl font-bold text-gray-900">Antrenamentele mele</h1>
          <p className="mt-2 text-gray-600">
            Urmărește-ți progresul și înregistrează antrenamentele tale
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {showForm ? (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {editingWorkout ? 'Editează antrenament' : 'Adaugă antrenament nou'}
            </h2>
            <WorkoutForm
              initialData={editingWorkout || undefined}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          </div>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            data-testid="add-workout"
            className="mb-6 w-full sm:w-auto bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2"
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
            Adaugă antrenament
          </button>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <WorkoutList
            workouts={workouts}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
