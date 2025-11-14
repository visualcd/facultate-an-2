'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { WeightDataPoint, CalorieDataPoint, WorkoutAnalytics } from '@/types';
import WeightChart from '@/components/analytics/WeightChart';
import CalorieChart from '@/components/analytics/CalorieChart';
import WorkoutStats from '@/components/analytics/WorkoutStats';
import DateRangeSelector from '@/components/analytics/DateRangeSelector';
import { useErrorHandler } from '@/hooks/useErrorHandler';
import { apiClient } from '@/lib/api';

export default function AnalyticsPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { error, handleError, clearError } = useErrorHandler();
  
  const [weightData, setWeightData] = useState<WeightDataPoint[]>([]);
  const [calorieData, setCalorieData] = useState<CalorieDataPoint[]>([]);
  const [workoutAnalytics, setWorkoutAnalytics] = useState<WorkoutAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<{ startDate: string; endDate: string } | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      // Set default date range to last 30 days
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 30);
      setDateRange({
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString()
      });
    }
  }, [user]);

  useEffect(() => {
    if (user && dateRange) {
      fetchAnalyticsData();
    }
  }, [user, dateRange]);

  const fetchAnalyticsData = async () => {
    if (!dateRange) return;

    try {
      setLoading(true);
      clearError();

      const params = new URLSearchParams({
        startDate: dateRange.startDate,
        endDate: dateRange.endDate
      });

      // Fetch all analytics data in parallel
      const [weightResponse, calorieResponse, workoutResponse] = await Promise.all([
        apiClient.get<{ data: WeightDataPoint[] }>(`/api/analytics/weight?${params}`),
        apiClient.get<{ data: CalorieDataPoint[] }>(`/api/analytics/calories?${params}`),
        apiClient.get<{ analytics: WorkoutAnalytics }>(`/api/analytics/workouts?${params}`)
      ]);

      setWeightData(weightResponse.data || []);
      setCalorieData(calorieResponse.data || []);
      setWorkoutAnalytics(workoutResponse.analytics || null);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDateRangeChange = (startDate: string, endDate: string) => {
    setDateRange({ startDate, endDate });
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Se încarcă...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Analytics și Progres</h1>
          <p className="mt-2 text-gray-600">
            Vizualizează-ți progresul și statisticile pentru a-ți urmări evoluția
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            <p>{error}</p>
          </div>
        )}

        <DateRangeSelector onRangeChange={handleDateRangeChange} />

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Se încarcă datele...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Weight Chart */}
            <WeightChart data={weightData} />

            {/* Calorie Chart */}
            <CalorieChart data={calorieData} />

            {/* Workout Stats */}
            <WorkoutStats analytics={workoutAnalytics || {
              totalWorkouts: 0,
              totalDuration: 0,
              averageDuration: 0,
              exerciseBreakdown: {},
              weeklyFrequency: 0,
              mostFrequentExercise: null
            }} />

            {/* Overall Summary */}
            {(weightData.length > 0 || calorieData.length > 0 || (workoutAnalytics && workoutAnalytics.totalWorkouts > 0)) && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Rezumat General</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Zile cu date înregistrate</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {Math.max(weightData.length, calorieData.length)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total mese înregistrate</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {calorieData.reduce((sum, day) => sum + 1, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total antrenamente</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {workoutAnalytics?.totalWorkouts || 0}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
