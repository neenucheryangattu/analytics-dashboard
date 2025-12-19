import { useState, useEffect } from 'react';
import { fetchPopularRepositories } from '../api/githubClient';
import { normalizeRepositories } from '../utils/transformers';
import type { GitHubRepository } from '../types';

type LoadingState = 'idle' | 'loading' | 'success' | 'error';

interface UseRepositoriesReturn {
  repositories: GitHubRepository[];
  loading: LoadingState;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useRepositories(): UseRepositoriesReturn {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState<LoadingState>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading('loading');
      setError(null);
      
      try {
        const apiData = await fetchPopularRepositories();
        console.log('📦 Raw API Data (Repositories):', apiData);
        console.log('📊 Number of repositories:', apiData.length);
        
        const cleanData = normalizeRepositories(apiData);
        console.log('✨ Normalized Repositories:', cleanData);
        console.log('📈 Sample repository:', cleanData[0] || null);
        
        setRepositories(cleanData);
        setLoading('success');
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Failed to load data');
        }
        setLoading('error');
      }
    }
    
    loadData();
  }, []);

  async function refetch() {
    setLoading('loading');
    setError(null);
    
    try {
      const apiData = await fetchPopularRepositories();
      const cleanData = normalizeRepositories(apiData);
      setRepositories(cleanData);
      setLoading('success');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to load data');
      }
      setLoading('error');
    }
  }

  return {
    repositories,
    loading,
    error,
    refetch,
  };
}

