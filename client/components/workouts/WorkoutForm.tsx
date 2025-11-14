'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Workout } from '@/types';

const workoutSchema = z.object({
  date: z.string().min(1, 'Data este obligatorie'),
  exerciseName: z.string().min(1, 'Numele exercițiului este obligatoriu'),
  sets: z.number().min(1, 'Numărul de seturi trebuie să fie cel puțin 1'),
  reps: z.number().min(1, 'Numărul de repetiții trebuie să fie cel puțin 1'),
  weight: z.number().optional(),
  duration: z.number().optional(),
  notes: z.string().optional(),
});

type WorkoutFormData = z.infer<typeof workoutSchema>;

interface WorkoutFormProps {
  initialData?: Workout;
  onSave: (data: WorkoutFormData) => Promise<void>;
  onCancel?: () => void;
}

export default function WorkoutForm({ initialData, onSave, onCancel }: WorkoutFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<WorkoutFormData>({
    resolver: zodResolver(workoutSchema),
    defaultValues: initialData
      ? {
          date: new Date(initialData.date).toISOString().split('T')[0],
          exerciseName: initialData.exerciseName,
          sets: initialData.sets,
          reps: initialData.reps,
          weight: initialData.weight,
          duration: initialData.duration,
          notes: initialData.notes,
        }
      : {
          date: new Date().toISOString().split('T')[0],
          sets: 3,
          reps: 10,
        },
  });

  const onSubmit = async (data: WorkoutFormData) => {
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
      aria-label={initialData ? 'Formular editare antrenament' : 'Formular adăugare antrenament'}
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
        <label htmlFor="exerciseName" className="block text-sm font-medium text-gray-700 mb-1">
          Exercițiu <span aria-label="obligatoriu">*</span>
        </label>
        <input
          type="text"
          id="exerciseName"
          required
          aria-required="true"
          aria-invalid={errors.exerciseName ? 'true' : 'false'}
          aria-describedby={errors.exerciseName ? 'exerciseName-error' : undefined}
          {...register('exerciseName')}
          placeholder="ex: Flotări, Genuflexiuni, Alergare"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.exerciseName && (
          <p id="exerciseName-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.exerciseName.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="sets" className="block text-sm font-medium text-gray-700 mb-1">
            Seturi <span aria-label="obligatoriu">*</span>
          </label>
          <input
            type="number"
            id="sets"
            required
            aria-required="true"
            aria-invalid={errors.sets ? 'true' : 'false'}
            aria-describedby={errors.sets ? 'sets-error' : undefined}
            {...register('sets', { valueAsNumber: true })}
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.sets && (
            <p id="sets-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.sets.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="reps" className="block text-sm font-medium text-gray-700 mb-1">
            Repetiții <span aria-label="obligatoriu">*</span>
          </label>
          <input
            type="number"
            id="reps"
            required
            aria-required="true"
            aria-invalid={errors.reps ? 'true' : 'false'}
            aria-describedby={errors.reps ? 'reps-error' : undefined}
            {...register('reps', { valueAsNumber: true })}
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.reps && (
            <p id="reps-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.reps.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">
            Greutate (kg)
          </label>
          <input
            type="number"
            id="weight"
            aria-invalid={errors.weight ? 'true' : 'false'}
            aria-describedby={errors.weight ? 'weight-error' : undefined}
            {...register('weight', { valueAsNumber: true })}
            min="0"
            step="0.5"
            placeholder="Opțional"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.weight && (
            <p id="weight-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.weight.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
            Durată (minute)
          </label>
          <input
            type="number"
            id="duration"
            aria-invalid={errors.duration ? 'true' : 'false'}
            aria-describedby={errors.duration ? 'duration-error' : undefined}
            {...register('duration', { valueAsNumber: true })}
            min="0"
            placeholder="Opțional"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.duration && (
            <p id="duration-error" className="mt-1 text-sm text-red-600" role="alert">
              {errors.duration.message}
            </p>
          )}
        </div>
      </div>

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
          placeholder="Adaugă notițe despre antrenament..."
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
          {isSubmitting ? 'Se salvează...' : initialData ? 'Actualizează' : 'Adaugă antrenament'}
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
