import { useEffect } from 'react';
import { initializeDatabase } from '../../database/migrations';

export function useDatabaseInit() {
  useEffect(() => {
    initializeDatabase().catch(console.error);
  }, []);
}