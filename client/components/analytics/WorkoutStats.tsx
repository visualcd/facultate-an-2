'use client';

import { WorkoutAnalytics } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

interface WorkoutStatsProps {
  analytics: WorkoutAnalytics;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

export default function WorkoutStats({ analytics }: WorkoutStatsProps) {
  if (!analytics || analytics.totalWorkouts === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Statistici Antrenamente</h3>
        <div className="text-center py-8 text-gray-500">
          <p>Nu există date suficiente pentru a afișa statisticile.</p>
          <p className="text-sm mt-2">Adaugă antrenamente pentru a urmări progresul.</p>
        </div>
      </div>
    );
  }

  // Format exercise breakdown for chart
  const exerciseData = Object.entries(analytics.exerciseBreakdown)
    .map(([exercise, count]) => ({
      exercise,
      count
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8); // Show top 8 exercises

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Statistici Antrenamente</h3>
      
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Total Antrenamente</p>
          <p className="text-2xl font-bold text-blue-600">{analytics.totalWorkouts}</p>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Durată Totală</p>
          <p className="text-2xl font-bold text-green-600">{analytics.totalDuration} min</p>
        </div>
        
        <div className="bg-orange-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Durată Medie</p>
          <p className="text-2xl font-bold text-orange-600">{analytics.averageDuration} min</p>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Frecvență Săptămânală</p>
          <p className="text-2xl font-bold text-purple-600">{analytics.weeklyFrequency}</p>
        </div>
      </div>

      {/* Most Frequent Exercise */}
      {analytics.mostFrequentExercise && (
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <p className="text-sm text-gray-600">Exercițiu Preferat</p>
          <p className="text-xl font-bold text-gray-800">{analytics.mostFrequentExercise}</p>
          <p className="text-sm text-gray-500">
            {analytics.exerciseBreakdown[analytics.mostFrequentExercise]} antrenamente
          </p>
        </div>
      )}

      {/* Exercise Breakdown Chart */}
      {exerciseData.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold mb-2">Distribuție Exerciții</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={exerciseData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis 
                dataKey="exercise" 
                type="category" 
                width={120}
                tick={{ fontSize: 12 }}
              />
              <Tooltip 
                formatter={(value: number) => [`${value} antrenamente`, 'Număr']}
              />
              <Bar dataKey="count" name="Antrenamente">
                {exerciseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
