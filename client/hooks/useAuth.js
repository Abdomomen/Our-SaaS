'use client';

import { useState } from 'react';
import {
  loginUser,
  registerUser,
  refresh,
  logout,
} from '@/services/auth.services';
import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const { user, setUser, clearUser } = useAuthStore();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (data) => {
    try {
      setLoading(true);
      setError(null);

      const response = await loginUser(data);

      setUser(response.user);

      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (data) => {
    try {
      setLoading(true);
      setError(null);

      const response = await registerUser(data);

      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      const response = await refresh();

      clearUser();

      return response;
    } catch (err) {
      setUser(null);
      throw err;
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      clearUser();
    }
  };

  return {
    user,
    error,
    loading,
    login: handleLogin,
    register: handleRegister,
    refresh: handleRefresh,
    logout: handleLogout,
  };
};
