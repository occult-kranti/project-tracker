import { useState, useEffect } from 'react';
import type { Project, ProjectConfig } from '../types';
import { fetchAllGitHubData } from '../utils/github';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProjects() {
      try {
        const response = await fetch('/project-tracker/projects.json');
        if (!response.ok) throw new Error('Failed to load projects');
        
        const config: ProjectConfig = await response.json();
        let loadedProjects = config.projects;

        // Try to fetch GitHub data
        const repos = loadedProjects
          .map(p => p.githubRepo)
          .filter(Boolean);
        
        if (repos.length > 0) {
          try {
            const githubData = await fetchAllGitHubData(repos);
            loadedProjects = loadedProjects.map(p => ({
              ...p,
              githubData: githubData[p.githubRepo] || p.githubData,
            }));
          } catch (e) {
            console.log('GitHub fetch failed, using cached data');
          }
        }

        setProjects(loadedProjects);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  const refreshGitHubData = async () => {
    setLoading(true);
    try {
      const repos = projects.map(p => p.githubRepo).filter(Boolean);
      if (repos.length > 0) {
        const githubData = await fetchAllGitHubData(repos);
        setProjects(prev => prev.map(p => ({
          ...p,
          githubData: githubData[p.githubRepo] || p.githubData,
        })));
      }
    } catch (err) {
      console.error('Refresh failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return { projects, loading, error, refreshGitHubData };
}
