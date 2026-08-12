import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { ProjectCard } from '../components/ProjectCard';
import type { FilterStatus, ViewMode, SortField } from '../types';
import { Search, Grid3X3, List as ListIcon, LayoutGrid, ArrowUpDown } from 'lucide-react';

export function Projects() {
  const { projects, loading } = useProjects();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortField>('updatedAt');
  const [searchQuery, setSearchQuery] = useState('');

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  const filtered = projects
    .filter(p => {
      if (filter !== 'all' && p.status !== filter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(q) || 
               p.description.toLowerCase().includes(q) ||
               p.techStack.some(t => t.toLowerCase().includes(q));
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name);
        case 'status': return a.status.localeCompare(b.status);
        case 'progress': return b.progress - a.progress;
        case 'updatedAt': return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case 'priority': {
          const prio = { high: 3, medium: 2, low: 1 };
          return (prio[b.priority || 'low'] || 0) - (prio[a.priority || 'low'] || 0);
        }
        default: return 0;
      }
    });

  const filters: { value: FilterStatus; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'planning', label: 'Planning' },
    { value: 'paused', label: 'Paused' },
    { value: 'complete', label: 'Complete' },
    { value: 'archived', label: 'Archived' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Projects</h1>
          <p className="text-sm text-text-secondary mt-1">{filtered.length} of {projects.length} projects</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="pl-9 pr-4 py-2 bg-bg-surface border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-gold/50 w-48 lg:w-64"
            />
          </div>
          <div className="flex bg-bg-surface border border-border-subtle rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-bg-elevated text-gold' : 'text-text-muted'}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-bg-elevated text-gold' : 'text-text-muted'}`}
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`
              px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
              ${filter === f.value 
                ? 'bg-gold/10 border-gold/30 text-gold' 
                : 'bg-bg-surface border-border-subtle text-text-secondary hover:border-border-default'
              }
            `}
          >
            {f.label}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-1 text-xs text-text-muted">
          <ArrowUpDown className="w-3 h-3" />
          <select 
            value={sortBy}
            onChange={e => setSortBy(e.target.value as SortField)}
            className="bg-transparent outline-none cursor-pointer"
          >
            <option value="updatedAt">Last Updated</option>
            <option value="name">Name</option>
            <option value="progress">Progress</option>
            <option value="priority">Priority</option>
            <option value="status">Status</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-text-muted">
          <LayoutGrid className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No projects found</p>
        </div>
      ) : (
        <div className={`
          ${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-3'}
        `}>
          {filtered.map(project => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={() => navigate(`/project/${project.id}`)} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
