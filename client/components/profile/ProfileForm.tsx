'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { UserProfile } from '@/types';

const profileSchema = z.object({
  height: z.number().positive('Înălțimea trebuie să fie un număr pozitiv'),
  currentWeight: z.number().positive('Greutatea actuală trebuie să fie un număr pozitiv'),
  targetWeight: z.number().positive('Greutatea dorită trebuie să fie un număr pozitiv'),
  age: z.number().positive('Vârsta trebuie să fie un număr pozitiv').optional().or(z.literal(0)),
  gender: z.string().optional(),
  activityLevel: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

interface ProfileFormProps {
  initialData?: UserProfile;
  onSave: (data: Partial<UserProfile>) => Promise<void>;
  onDataChange?: (data: Partial<UserProfile>) => void;
}

export default function ProfileForm({ initialData, onSave, onDataChange }: ProfileFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      height: initialData?.height || 0,
      currentWeight: initialData?.currentWeight || 0,
      targetWeight: initialData?.targetWeight || 0,
      age: initialData?.age || 0,
      gender: (initialData?.gender as string) || '',
      activityLevel: (initialData?.activityLevel as string) || '',
    },
  });

  // Watch form values for automatic recalculation
  const formValues = watch();

  useEffect(() => {
    if (onDataChange && formValues.height > 0 && formValues.currentWeight > 0) {
      onDataChange(formValues as Partial<UserProfile>);
    }
  }, [formValues, onDataChange]);

  const onSubmit = async (data: ProfileFormData) => {
    setIsSubmitting(true);
    setSuccessMessage('');
    try {
      await onSave(data);
      setSuccessMessage('Profilul a fost salvat cu succes!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      // Error handling is done in the parent component
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="space-y-6"
      aria-label="Formular profil utilizator"
      noValidate
    >
      <div>
        <label htmlFor="height" className="block text-sm font-medium text-gray-700">
          Înălțime (cm) <span aria-label="obligatoriu">*</span>
        </label>
        <input
          id="height"
          type="number"
          step="0.1"
          required
          aria-required="true"
          aria-invalid={errors.height ? 'true' : 'false'}
          aria-describedby={errors.height ? 'height-error' : undefined}
          {...register('height', { valueAsNumber: true })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
        />
        {errors.height && (
          <p id="height-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.height.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="currentWeight" className="block text-sm font-medium text-gray-700">
          Greutate actuală (kg) <span aria-label="obligatoriu">*</span>
        </label>
        <input
          id="currentWeight"
          type="number"
          step="0.1"
          required
          aria-required="true"
          aria-invalid={errors.currentWeight ? 'true' : 'false'}
          aria-describedby={errors.currentWeight ? 'currentWeight-error' : undefined}
          {...register('currentWeight', { valueAsNumber: true })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
        />
        {errors.currentWeight && (
          <p id="currentWeight-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.currentWeight.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="targetWeight" className="block text-sm font-medium text-gray-700">
          Greutate dorită (kg) <span aria-label="obligatoriu">*</span>
        </label>
        <input
          id="targetWeight"
          type="number"
          step="0.1"
          required
          aria-required="true"
          aria-invalid={errors.targetWeight ? 'true' : 'false'}
          aria-describedby={errors.targetWeight ? 'targetWeight-error' : undefined}
          {...register('targetWeight', { valueAsNumber: true })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
        />
        {errors.targetWeight && (
          <p id="targetWeight-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.targetWeight.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="age" className="block text-sm font-medium text-gray-700">
          Vârstă (opțional)
        </label>
        <input
          id="age"
          type="number"
          aria-invalid={errors.age ? 'true' : 'false'}
          aria-describedby={errors.age ? 'age-error' : undefined}
          {...register('age', { valueAsNumber: true })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
        />
        {errors.age && (
          <p id="age-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.age.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
          Gen (opțional)
        </label>
        <select
          id="gender"
          {...register('gender')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
        >
          <option value="">Selectează</option>
          <option value="male">Masculin</option>
          <option value="female">Feminin</option>
          <option value="other">Altul</option>
        </select>
      </div>

      <div>
        <label htmlFor="activityLevel" className="block text-sm font-medium text-gray-700">
          Nivel de activitate (opțional)
        </label>
        <select
          id="activityLevel"
          {...register('activityLevel')}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
        >
          <option value="">Selectează</option>
          <option value="sedentary">Sedentar (puțină sau deloc exerciții)</option>
          <option value="light">Ușor activ (exerciții ușoare 1-3 zile/săptămână)</option>
          <option value="moderate">Moderat activ (exerciții moderate 3-5 zile/săptămână)</option>
          <option value="active">Activ (exerciții intense 6-7 zile/săptămână)</option>
          <option value="very_active">Foarte activ (exerciții foarte intense zilnic)</option>
        </select>
      </div>

      {successMessage && (
        <div 
          className="rounded-md bg-green-50 p-4 border border-green-200" 
          role="status"
          aria-live="polite"
        >
          <p className="text-sm text-green-800">{successMessage}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Se salvează...' : 'Salvează profilul'}
      </button>
    </form>
  );
}
