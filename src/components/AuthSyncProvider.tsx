'use client';

import { useAuth } from '@/lib/hooks/useAuth';

interface AuthSyncProviderProps {
  children: React.ReactNode;
}

export function AuthSyncProvider({ children }: AuthSyncProviderProps) {
  useAuth(); // This will automatically sync user when authenticated
  
  return <>{children}</>;
}