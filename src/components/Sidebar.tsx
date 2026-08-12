import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Route as RouteIcon, 
  Settings,
  Command
} from 'lucide-react';

interface SidebarProps {
  currentPath: string;
}

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/projects', label: 'Projects', icon: FolderKanban },
  { path: '/roadmap', label: 'Roadmap', icon: RouteIcon },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ currentPath }: SidebarProps) {
  const navigate = useNavigate();

  return (
    <aside className="w-16 lg:w-56 bg-bg-surface border-r border-border-subtle flex flex-col shrink-0">
      <div className="h-14 flex items-center px-4 border-b border-border-subtle">
        <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center">
          <Command className="w-4 h-4 text-gold" />
        </div>
        <span className="ml-3 font-semibold text-sm hidden lg:block">Project Tracker</span>
      </div>
      
      <nav className="flex-1 py-3 px-2 space-y-1">
        {navItems.map(item => {
          const isActive = currentPath === item.path || currentPath.startsWith(item.path + '/');
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`
                w-full flex items-center px-3 py-2.5 rounded-lg text-sm transition-all duration-200
                ${isActive 
                  ? 'bg-gold/10 text-gold border border-gold/20' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                }
              `}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-gold' : ''}`} />
              <span className="ml-3 hidden lg:block">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border-subtle">
        <div className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-elevated border border-border-subtle text-xs text-text-muted">
          <Command className="w-3 h-3" />
          <span>Cmd+K</span>
        </div>
      </div>
    </aside>
  );
}
