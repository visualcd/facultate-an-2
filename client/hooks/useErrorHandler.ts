'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

interface ErrorDetails {
  message: string;
  type: 'network' | 'validation' | 'authentication' | 'server' | 'unknown';
  fields?: Record<string, string>;
}

export const useErrorHandler = () => {
  const [error, setError] = useState<ErrorDetails | null>(null);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Monitor online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Set initial state
    setIsOnline(navigator.onLine);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleError = (err: unknown) => {
    // Check if offline
    if (!navigator.onLine) {
      setError({
        message: 'Nu există conexiune la internet. Verificați conexiunea și încercați din nou.',
        type: 'network',
      });
      return;
    }

    // Handle Axios errors
    if (axios.isAxiosError(err)) {
      const status = err.response?.status;
      const data = err.response?.data;

      // Network error
      if (!err.response) {
        setError({
          message: 'Nu s-a putut conecta la server. Verificați conexiunea la internet.',
          type: 'network',
        });
        return;
      }

      // Authentication errors
      if (status === 401) {
        setError({
          message: data?.message || 'Sesiunea a expirat. Vă rugăm autentificați-vă din nou.',
          type: 'authentication',
        });
        return;
      }

      // Validation errors
      if (status === 400) {
        setError({
          message: data?.message || 'Datele introduse sunt invalide',
          type: 'validation',
          fields: data?.details?.fields,
        });
        return;
      }

      // Authorization errors
      if (status === 403) {
        setError({
          message: data?.message || 'Nu aveți permisiunea de a efectua această acțiune',
          type: 'authentication',
        });
        return;
      }

      // Not found errors
      if (status === 404) {
        setError({
          message: data?.message || 'Resursa solicitată nu a fost găsită',
          type: 'server',
        });
        return;
      }

      // Conflict errors
      if (status === 409) {
        setError({
          message: data?.message || 'Există deja o înregistrare cu aceste date',
          type: 'validation',
        });
        return;
      }

      // Rate limit errors
      if (status === 429) {
        setError({
          message: data?.message || 'Prea multe cereri. Vă rugăm așteptați și încercați din nou.',
          type: 'server',
        });
        return;
      }

      // Server errors
      if (status && status >= 500) {
        setError({
          message: data?.message || 'A apărut o eroare pe server. Vă rugăm încercați din nou.',
          type: 'server',
        });
        return;
      }

      // Generic error with message from server
      setError({
        message: data?.message || err.message || 'A apărut o eroare',
        type: 'unknown',
      });
      return;
    }

    // Handle standard Error objects
    if (err instanceof Error) {
      setError({
        message: err.message,
        type: 'unknown',
      });
      return;
    }

    // Handle unknown errors
    setError({
      message: 'A apărut o eroare neașteptată',
      type: 'unknown',
    });
  };

  const clearError = () => setError(null);

  return { 
    error: error?.message || null, 
    errorDetails: error,
    isOnline,
    handleError, 
    clearError 
  };
};
