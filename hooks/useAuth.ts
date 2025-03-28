import { useState, useEffect } from 'react';
import { api } from '@/lib/api/client';
import type { User } from '@/lib/api/types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function login(email: string, password: string) {
    try {
      setError(null);
      const response = await api.login({ email, password });
      setUser(response.data.user);
      // Store token in secure storage
      return response;
    } catch (err) {
      setError('Ошибка при входе в систему');
      throw err;
    }
  }

  async function register(name: string, email: string, password: string, phone: string) {
    try {
      setError(null);
      const response = await api.register({ name, email, password, phone });
      return response;
    } catch (err) {
      setError('Ошибка при регистрации');
      throw err;
    }
  }

  async function logout() {
    try {
      await api.logout();
      setUser(null);
    } catch (err) {
      setError('Ошибка при выходе из системы');
      throw err;
    }
  }

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
  };
}