import { useState, useEffect, useRef } from 'react';
import { Search, LayoutDashboard, FolderKanban, Route, Settings, ArrowRight } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

const commands = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: LayoutDashboard, shortcut: 'G D' },
  { id: 'projects', label: 'Projects', path: '/projects', icon: FolderKanban, shortcut: 'G P' },
  { id: 'roadmap', label: 'Roadmap', path: '/roadmap', icon: Route, shortcut: 'G R' },
  { id: 'settings', label: 'Settings', path: '/settings', icon: Settings, shortcut: 'G S' },
];

export function CommandPalette({ isOpen, onClose, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = commands.filter(c => 
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          onNavigate(filtered[selectedIndex].path);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onNavigate]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]" onClick={onClose}>
      <div 
        className="w-full max-w-lg bg-bg-surface border border-border-default rounded-xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center px-4 py-3 border-b border-border-subtle">
          <Search className="w-4 h-4 text-text-muted mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => { setQuery(e.target.value); setSelectedIndex(0); }}
            placeholder="Search commands..."
            className="flex-1 bg-transparent outline-none text-sm text-text-primary placeholder:text-text-muted"
          />
          <kbd className="px-2 py-1 rounded text-xs bg-bg-elevated border border-border-subtle text-text-muted">ESC</kbd>
        </div>
        <div className="py-2 max-h-72 overflow-auto">
          {filtered.length === 0 && (
            <div className="px-4 py-6 text-center text-sm text-text-muted">No results found</div>
          )}
          {filtered.map((cmd, index) => {
            const Icon = cmd.icon;
            const isSelected = index === selectedIndex;
            return (
              <button
                key={cmd.id}
                onClick={() => onNavigate(cmd.path)}
                className={`
                  w-full flex items-center px-4 py-2.5 text-sm transition-all
                  ${isSelected ? 'bg-gold/10 text-gold' : 'text-text-secondary hover:bg-bg-elevated'}
                `}
              >
                <Icon className={`w-4 h-4 mr-3 ${isSelected ? 'text-gold' : ''}`} />
                <span className="flex-1 text-left">{cmd.label}</span>
                {isSelected && <ArrowRight className="w-4 h-4" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
