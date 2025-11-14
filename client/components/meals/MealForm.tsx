'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Meal } from '@/types';

const mealSchema = z.object({
  date: z.string().min(1, 'Data este obligatorie'),
  name: z.string().min(1, 'Numele mesei este obligatoriu'),
  mealType: z.enum(['breakfast', 'lunch', 'dinner', 'snack']),
  calories: z.number().min(0, 'Caloriile trebuie să fie un număr pozitiv'),
  protein: z.number().min(0, 'Proteinele trebuie să fie un număr pozitiv'),
  carbs: z.number().min(0, 'Carbohidrații trebuie să fie un număr pozitiv'),
  fats: z.number().min(0, 'Grăsimile trebuie să fie un număr pozitiv'),
  notes: z.string().optional(),
});

type MealFormData = z.infer<typeof mealSchema>;

interface MealFormProps {
  initialData?: Meal;
  onSave: (data: MealFormData) => Promise<void>;
  onCancel?: () => void;
}

const mealTypeLabels: Record<string, string> = {
  breakfast: 'Mic dejun',
  lunch: 'Prânz',
  dinner: 'Cină',
  snack: 'Gustare',
};

export default function MealForm({ initialData, onSave, onCancel }: MealFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MealFormData>({
    resolver: zodResolver(mealSchema),
    defaultValues: initialData
      ? {
          date: new Date(initialData.date).toISOString().split('T')[0],
          name: initialData.name,
          mealType: initialData.mealType,
          calories: initialData.calories,
          protein: initialData.protein,
          carbs: initialData.carbs,
          fats: initialData.fats,
          notes: initialData.notes,
        }
      : {
          date: new Date().toISOString().split('T')[0],
          mealType: 'lunch',
          calories: 0,
          protein: 0,
          carbs: 0,
          fats: 0,
        },
  });

  const onSubmit = async (data: MealFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      await onSave(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'A apărut o eroare');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="space-y-4"
      aria-label={initialData ? 'Formular editare masă' : 'Formular adăugare masă'}
      noValidate
    >
      {error && (
        <div 
          className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded" 
          role="alert"
          aria-live="polite"
        >
          {error}
        </div>
      )}

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          Data <span aria-label="obligatoriu">*</span>
        </label>
        <input
          type="date"
          id="date"
          required
          aria-required="true"
          aria-invalid={errors.date ? 'true' : 'false'}
          aria-describedby={errors.date ? 'date-error' : undefined}
          {...register('date')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.date && (
          <p id="date-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.date.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Nume masă <span aria-label="obligatoriu">*</span>
        </label>
        <input
          type="text"
          id="name"
          required
          aria-required="true"
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register('name')}
          placeholder="ex: Omletă cu legume, Salată Caesar"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="mealType" className="block text-sm font-medium text-gray-700 mb-1">
          Tip masă <span aria-label="obligatoriu">*</span>
        </label>
        <select
          id="mealType"
          required
          aria-required="true"
          aria-invalid={errors.mealType ? 'true' : 'false'}
          aria-describedby={errors.mealType ? 'mealType-error' : undefined}
          {...register('mealType')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.entries(mealTypeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.mealType && (
          <p id="mealType-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.mealType.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-1">
          Calorii <span aria-label="obligatoriu">*</span>
        </label>
        <input
          type="number"
          id="calories"
          required
          aria-required="true"
          aria-invalid={errors.calories ? 'true' : 'false'}
          aria-describedby={errors.calories ? 'calories-error' : undefined}
          {...register('calories', { valueAsNumber: true })}
          min="0"
          step="1"
          placeholder="ex: 450"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.calories && (
          <p id="calories-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.calories.message}
          </p>
        )}
      </div>

      <fieldset className="grid grid-cols-3 gap-4">
        <legend className="sr-only">Macronutrienți</legend>
        <div>
          <label htmlFor="protein" className="block text-sm font-medium text-gray-700 mb-1">
            Proteine (g) <span aria-label="obligatoriu">*</span>
          </label>
          <input
            type="number"
            id="protein"
            required
            aria-required="true"
            aria-invalid={errors.protein ? 'true' : 'false'}
            aria-describedby={errors.protein ? 'protein-error' : undefined}
            {...register('protein', { valueAsNumber: true })}
            min="0"
            step="0.1"
            placeholder="ex: 25"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.protein && (
            <p id="protein-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.protein.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="carbs" className="block text-sm font-medium text-gray-700 mb-1">
            Carbohidrați (g) <span aria-label="obligatoriu">*</span>
          </label>
          <input
            type="number"
            id="carbs"
            required
            aria-required="true"
            aria-invalid={errors.carbs ? 'true' : 'false'}
            aria-describedby={errors.carbs ? 'carbs-error' : undefined}
            {...register('carbs', { valueAsNumber: true })}
            min="0"
            step="0.1"
            placeholder="ex: 50"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.carbs && (
            <p id="carbs-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.carbs.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="fats" className="block text-sm font-medium text-gray-700 mb-1">
            Grăsimi (g) <span aria-label="obligatoriu">*</span>
          </label>
          <input
            type="number"
            id="fats"
            required
            aria-required="true"
            aria-invalid={errors.fats ? 'true' : 'false'}
            aria-describedby={errors.fats ? 'fats-error' : undefined}
            {...register('fats', { valueAsNumber: true })}
            min="0"
            step="0.1"
            placeholder="ex: 15"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.fats && (
            <p id="fats-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.fats.message}
            </p>
          )}
        </div>
      </fieldset>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Notițe
        </label>
        <textarea
          id="notes"
          aria-invalid={errors.notes ? 'true' : 'false'}
          aria-describedby={errors.notes ? 'notes-error' : undefined}
          {...register('notes')}
          rows={3}
          placeholder="Adaugă notițe despre masă..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.notes && (
          <p id="notes-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.notes.message}
          </p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Se salvează...' : initialData ? 'Actualizează' : 'Adaugă masă'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Anulează editarea"
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Anulează
          </button>
        )}
      </div>
    </form>
  );
}
