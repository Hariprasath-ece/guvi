'use client';

import { useState, useEffect, useMemo } from 'react';
import { doc, onSnapshot, type Firestore, DocumentReference } from 'firebase/firestore';
import { useFirestore } from '@/firebase/provider';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

export function useDoc<T>(path: string) {
    const firestore = useFirestore();
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
  
    const docRef = useMemo(() => {
        if (!firestore) return null;
        return doc(firestore, path);
    }, [firestore, path]);
  
    useEffect(() => {
      if (!docRef) {
        setLoading(false);
        return;
      };
  
      const unsubscribe = onSnapshot(
        docRef,
        (docSnap) => {
          if (docSnap.exists()) {
            setData({ id: docSnap.id, ...docSnap.data() } as T);
          } else {
            setData(null);
          }
          setLoading(false);
        },
        (err) => {
          console.error(err);
          const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'get',
          });
          errorEmitter.emit('permission-error', permissionError);
          setLoading(false);
        }
      );
  
      return () => unsubscribe();
    }, [docRef]);
  
    return { data, loading };
  }
