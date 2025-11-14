'use client';

import { CalorieDataPoint } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface CalorieChartProps {
  data: CalorieDataPoint[];
}

export default function CalorieChart({ data }: CalorieChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Aport Caloric Zilnic</h3>
        <div className="text-center py-8 text-gray-500">
          <p>Nu există date suficiente pentru a afișa graficul.</p>
          <p className="text-sm mt-2">Adaugă mese pentru a urmări aportul caloric.</p>
        </div>
      </div>
    );
  }

  // Format data for Recharts
  const chartData = data.map(point => ({
    date: new Date(point.date).toLocaleDateString('ro-RO', { 
      month: 'short', 
      day: 'numeric' 
    }),
    calories: Number(point.calories.toFixed(0)),
    protein: Number(point.protein.toFixed(1)),
    carbs: Number(point.carbs.toFixed(1)),
    fats: Number(point.fats.toFixed(1))
  }));

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Aport Caloric Zilnic</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            label={{ value: 'Calorii', angle: -90, position: 'insideLeft' }}
            tick={{ fontSize: 12 }}
          />
          <Tooltip 
            formatter={(value: number, name: string) => {
              const labels: Record<string, string> = {
                calories: 'Calorii',
                protein: 'Proteine (g)',
                carbs: 'Carbohidrați (g)',
                fats: 'Grăsimi (g)'
              };
              return [value, labels[name] || name];
            }}
          />
          <Legend 
            formatter={(value: string) => {
              const labels: Record<string, string> = {
                calories: 'Calorii',
                protein: 'Proteine',
                carbs: 'Carbohidrați',
                fats: 'Grăsimi'
              };
              return labels[value] || value;
            }}
          />
          <Bar dataKey="calories" fill="#3b82f6" name="calories" />
        </BarChart>
      </ResponsiveContainer>
      
      {/* Macronutrient breakdown */}
      <div className="mt-4">
        <h4 className="text-sm font-semibold mb-2">Macronutrienți</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              label={{ value: 'Grame', angle: -90, position: 'insideLeft' }}
              tick={{ fontSize: 12 }}
            />
            <Tooltip />
            <Legend 
              formatter={(value: string) => {
                const labels: Record<string, string> = {
                  protein: 'Proteine',
                  carbs: 'Carbohidrați',
                  fats: 'Grăsimi'
                };
                return labels[value] || value;
              }}
            />
            <Bar dataKey="protein" fill="#10b981" name="protein" />
            <Bar dataKey="carbs" fill="#f59e0b" name="carbs" />
            <Bar dataKey="fats" fill="#ef4444" name="fats" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
