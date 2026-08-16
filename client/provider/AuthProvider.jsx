'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { refresh } from '../services/auth.services';

export default function AuthProvider({ children }) {
  const { setUser, clearUser } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await refresh();

        setUser(response.user);
      } catch {
        clearUser();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [setUser, clearUser]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return children;
}
