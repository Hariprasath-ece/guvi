'use client';
import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handleError = (error: Error) => {
        if (error instanceof FirestorePermissionError) {
            console.error(error.message);
            toast({
                title: 'Permission Denied',
                description: 'You do not have permission to perform this action. Check Firestore rules.',
                variant: 'destructive',
            });
        } else {
            console.error('An unexpected error occurred:', error);
            toast({
                title: 'Error',
                description: 'An unexpected error occurred. Please try again.',
                variant: 'destructive',
            });
        }
    };

    const unsubscribe = errorEmitter.on('permission-error', handleError);

    return () => {
      unsubscribe();
    };
  }, [toast]);

  return null;
}
