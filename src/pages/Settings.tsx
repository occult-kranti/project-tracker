import { useState, useEffect } from 'react';
import { Settings2, Key, RefreshCw, CheckCircle2 } from 'lucide-react';

export function Settings() {
  const [githubToken, setGithubToken] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('github_token');
    if (stored) setGithubToken(stored);
  }, []);

  const handleSaveToken = () => {
    if (githubToken.trim()) {
      localStorage.setItem('github_token', githubToken.trim());
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleClearToken = () => {
    localStorage.removeItem('github_token');
    setGithubToken('');
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="p-6 lg:p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Settings</h1>
        <p className="text-text-secondary">Configure your project tracker</p>
      </div>

      {/* GitHub Token */}
      <div className="bg-bg-surface border border-border-subtle rounded-xl p-5 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Key className="w-4 h-4 text-gold" />
          <h2 className="text-sm font-semibold text-text-primary">GitHub Token</h2>
        </div>
        <p className="text-sm text-text-secondary mb-4">
          Add a GitHub Personal Access Token to enable live repository data fetching.
          The token is stored locally in your browser.
        </p>
        <div className="flex gap-3">
          <input
            type="password"
            value={githubToken}
            onChange={e => setGithubToken(e.target.value)}
            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
            className="flex-1 px-4 py-2.5 rounded-lg bg-bg-elevated border border-border-subtle text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-gold/50"
          />
          <button
            onClick={handleSaveToken}
            className="px-4 py-2.5 rounded-lg bg-gold/10 border border-gold/30 text-sm text-gold hover:bg-gold/20 transition-colors"
          >
            {saved ? <CheckCircle2 className="w-4 h-4" /> : 'Save'}
          </button>
        </div>
        {githubToken && (
          <button
            onClick={handleClearToken}
            className="mt-3 text-xs text-text-muted hover:text-error transition-colors"
          >
            Clear stored token
          </button>
        )}
      </div>

      {/* Refresh Data */}
      <div className="bg-bg-surface border border-border-subtle rounded-xl p-5 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <RefreshCw className="w-4 h-4 text-gold" />
          <h2 className="text-sm font-semibold text-text-primary">Data Refresh</h2>
        </div>
        <p className="text-sm text-text-secondary mb-4">
          Reload the page to fetch the latest project data from GitHub and refresh all statistics.
        </p>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-bg-elevated border border-border-subtle text-sm text-text-secondary hover:border-gold/30 hover:text-gold transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh Now
        </button>
      </div>

      {/* About */}
      <div className="bg-bg-surface border border-border-subtle rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Settings2 className="w-4 h-4 text-gold" />
          <h2 className="text-sm font-semibold text-text-primary">About</h2>
        </div>
        <div className="space-y-2 text-sm text-text-secondary">
          <div className="flex justify-between py-2 border-b border-border-subtle">
            <span>Version</span>
            <span className="text-text-primary">1.0.0</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border-subtle">
            <span>Built with</span>
            <span className="text-text-primary">React + TypeScript + Vite + Tailwind</span>
          </div>
          <div className="flex justify-between py-2">
            <span>Author</span>
            <span className="text-text-primary">occult-kranti</span>
          </div>
        </div>
      </div>
    </div>
  );
}
