import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';

export function useAuth() {
  const { user: clerkUser, isLoaded, isSignedIn } = useUser();
  const [isUserSynced, setIsUserSynced] = useState(false);

  useEffect(() => {
    const syncUser = async () => {
      if (!isLoaded || !isSignedIn || !clerkUser || isUserSynced) {
        return;
      }

      try {
        const response = await fetch('/api/auth/sync-user', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          setIsUserSynced(true);
        }
      } catch (error) {
        console.error('Failed to sync user:', error);
      }
    };

    syncUser();
  }, [isLoaded, isSignedIn, clerkUser, isUserSynced]);

  return {
    isLoaded,
    isSignedIn,
    clerkUser,
    isUserSynced,
  };
}