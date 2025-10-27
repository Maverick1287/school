import { useState, useCallback } from 'react';

interface OptimisticUpdate<T> {
  id: string;
  data: T;
  type: 'create' | 'update' | 'delete';
  status: 'pending' | 'success' | 'error';
  error?: string;
}

export const useOptimisticUpdates = <T extends { id: number }>() => {
  const [optimisticUpdates, setOptimisticUpdates] = useState<OptimisticUpdate<T>[]>([]);

  const addOptimisticUpdate = useCallback((
    id: string,
    data: T,
    type: 'create' | 'update' | 'delete'
  ) => {
    const update: OptimisticUpdate<T> = {
      id,
      data,
      type,
      status: 'pending',
    };
    
    setOptimisticUpdates(prev => [...prev, update]);
    return update;
  }, []);

  const resolveOptimisticUpdate = useCallback((id: string, success: boolean, error?: string) => {
    setOptimisticUpdates(prev => 
      prev.map(update => 
        update.id === id 
          ? { ...update, status: success ? 'success' : 'error', error }
          : update
      )
    );

    // Remove successful updates after a delay
    if (success) {
      setTimeout(() => {
        setOptimisticUpdates(prev => prev.filter(update => update.id !== id));
      }, 2000);
    }
  }, []);

  const clearOptimisticUpdate = useCallback((id: string) => {
    setOptimisticUpdates(prev => prev.filter(update => update.id !== id));
  }, []);

  const applyOptimisticUpdates = useCallback((items: T[]): T[] => {
    let result = [...items];

    optimisticUpdates.forEach(update => {
      if (update.status === 'pending' || update.status === 'success') {
        switch (update.type) {
          case 'create':
            result.push(update.data);
            break;
          case 'update':
            result = result.map(item => 
              item.id === update.data.id ? update.data : item
            );
            break;
          case 'delete':
            result = result.filter(item => item.id !== update.data.id);
            break;
        }
      }
    });

    return result;
  }, [optimisticUpdates]);

  const getOptimisticItem = useCallback((id: number): T | null => {
    const update = optimisticUpdates.find(update => update.data.id === id);
    return update ? update.data : null;
  }, [optimisticUpdates]);

  const isOptimistic = useCallback((id: number): boolean => {
    return optimisticUpdates.some(update => update.data.id === id);
  }, [optimisticUpdates]);

  const getOptimisticStatus = useCallback((id: number): 'pending' | 'success' | 'error' | null => {
    const update = optimisticUpdates.find(update => update.data.id === id);
    return update ? update.status : null;
  }, [optimisticUpdates]);

  return {
    optimisticUpdates,
    addOptimisticUpdate,
    resolveOptimisticUpdate,
    clearOptimisticUpdate,
    applyOptimisticUpdates,
    getOptimisticItem,
    isOptimistic,
    getOptimisticStatus,
  };
};


