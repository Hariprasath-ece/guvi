'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  onSnapshot,
  query,
  collection,
  where,
  type Firestore,
  type CollectionReference,
  type Query,
} from 'firebase/firestore';
import { useFirestore } from '@/firebase/provider';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';


export function useCollection<T>(path: string, uid?: string) {
    const firestore = useFirestore();
    const [data, setData] = useState<T[] | null>(null);
    const [loading, setLoading] = useState(true);
  
    const collectionRef = useMemo(() => {
        if (!firestore) return null;
        let ref: Query = collection(firestore, path);
        if (uid) {
          ref = query(ref, where('uid', '==', uid));
        }
        return ref;
    }, [firestore, path, uid]);
  
    useEffect(() => {
      if (!collectionRef) {
        setLoading(false);
        return;
      };
  
      const unsubscribe = onSnapshot(
        collectionRef,
        (snapshot) => {
          const result: T[] = [];
          snapshot.forEach((doc) => {
            result.push({ id: doc.id, ...doc.data() } as unknown as T);
          });
          setData(result);
          setLoading(false);
        },
        (err) => {
          console.error(err);
          const permissionError = new FirestorePermissionError({
            path: (collectionRef as CollectionReference).path,
            operation: 'list',
          });
          errorEmitter.emit('permission-error', permissionError);
          setLoading(false);
        }
      );
  
      return () => unsubscribe();
    }, [collectionRef]);
  
    return { data, loading };
}
