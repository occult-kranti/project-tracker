import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { CommandPalette } from './CommandPalette';
import { useState, useEffect } from 'react';

export function Layout() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (path: string) => {
    navigate(path);
    setCmdOpen(false);
  };

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary overflow-hidden">
      <Sidebar currentPath={location.pathname} />
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
      {cmdOpen && (
        <CommandPalette 
          isOpen={cmdOpen} 
          onClose={() => setCmdOpen(false)} 
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}
