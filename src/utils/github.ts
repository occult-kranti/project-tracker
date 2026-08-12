import type { GitHubData } from '../types';

const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN || '';

export async function fetchGitHubRepoData(repo: string): Promise<GitHubData | null> {
  const [owner, repoName] = repo.split('/');
  if (!owner || !repoName) return null;

  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github.v3+json',
  };
  if (GITHUB_TOKEN) {
    headers['Authorization'] = `token ${GITHUB_TOKEN}`;
  }

  try {
    const [repoRes, commitsRes, languagesRes, contentsRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${owner}/${repoName}`, { headers }),
      fetch(`https://api.github.com/repos/${owner}/${repoName}/commits?per_page=1`, { headers }),
      fetch(`https://api.github.com/repos/${owner}/${repoName}/languages`, { headers }),
      fetch(`https://api.github.com/repos/${owner}/${repoName}/contents`, { headers }),
    ]);

    if (!repoRes.ok) return null;

    const repoData = await repoRes.json();
    const commitsData = commitsRes.ok ? await commitsRes.json() : [];
    const languagesData = languagesRes.ok ? await languagesRes.json() : {};
    const contentsData = contentsRes.ok ? await contentsRes.json() : [];

    const files = Array.isArray(contentsData) ? contentsData.map((f: any) => f.name?.toLowerCase() || '') : [];
    
    // Check for CI/CD files
    const hasCI = files.some((f: string) => 
      f.includes('.github') || 
      f.includes('.yml') || 
      f.includes('.yaml') ||
      f === 'dockerfile' ||
      f === 'docker-compose.yml'
    );

    const hasTests = files.some((f: string) => 
      f.includes('test') || 
      f.includes('spec') ||
      f === 'jest.config.js' ||
      f === 'vitest.config.ts' ||
      f === 'playwright.config.ts'
    );

    const lastCommit = commitsData[0];

    return {
      stars: repoData.stargazers_count || 0,
      forks: repoData.forks_count || 0,
      openIssues: repoData.open_issues_count || 0,
      lastCommit: lastCommit?.commit?.committer?.date || repoData.updated_at,
      lastCommitMessage: lastCommit?.commit?.message?.substring(0, 80) || '',
      totalCommits: repoData.size || 0,
      languages: languagesData,
      readme: files.includes('readme.md'),
      hasTests,
      hasCI,
    };
  } catch (error) {
    console.error(`Failed to fetch GitHub data for ${repo}:`, error);
    return null;
  }
}

export async function fetchAllGitHubData(repos: string[]): Promise<Record<string, GitHubData>> {
  const results: Record<string, GitHubData> = {};
  
  // Fetch sequentially to avoid rate limiting
  for (const repo of repos) {
    const data = await fetchGitHubRepoData(repo);
    if (data) {
      results[repo] = data;
    }
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  
  return results;
}
