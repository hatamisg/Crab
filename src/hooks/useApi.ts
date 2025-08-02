'use client';

import { useState, useEffect } from 'react';
import { Project, Skill, BlogPost, ContactForm } from '@/types';

// Generic API hook
export function useApi<T>(endpoint: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api${endpoint}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${response.statusText}`);
      }
      const result = await response.json();
      setData(result.data || result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  const create = async (item: Omit<T, 'id'>) => {
    try {
      const response = await fetch(`/api${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(item),
      });
      if (!response.ok) {
        throw new Error(`Failed to create item: ${response.statusText}`);
      }
      const result = await response.json();
      const newItem = result.data || result;
      setData(prev => [...prev, newItem]);
      return newItem;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create item');
      throw err;
    }
  };

  const update = async (id: string, item: Partial<T>) => {
    try {
      const response = await fetch(`/api${endpoint}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(item),
      });
      if (!response.ok) {
        throw new Error(`Failed to update item: ${response.statusText}`);
      }
      const result = await response.json();
      const updatedItem = result.data || result;
      setData(prev => prev.map(d => (d as any).id === id ? updatedItem : d));
      return updatedItem;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update item');
      throw err;
    }
  };

  const remove = async (id: string) => {
    try {
      const response = await fetch(`/api${endpoint}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Failed to delete item: ${response.statusText}`);
      }
      setData(prev => prev.filter(d => (d as any).id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete item');
      throw err;
    }
  };

  return {
    data,
    loading,
    error,
    create,
    update,
    remove,
    refetch: fetchData,
  };
}

// Specific hooks for each data type
export const useProjects = () => useApi<Project>('/projects');
export const useSkills = () => useApi<Skill>('/skills');
export const useBlogPosts = () => useApi<BlogPost>('/blog');
export const useContacts = () => useApi<ContactForm>('/contacts');