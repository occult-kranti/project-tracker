import { useNavigate } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { StatCard } from '../components/StatCard';
import { ProjectCard } from '../components/ProjectCard';
import { 
  Folder, 
  TrendingUp,
  AlertTriangle,
  Zap
} from 'lucide-react';

export function Dashboard() {
  const { projects, loading } = useProjects();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  const activeProjects = projects.filter(p => p.status === 'active').length;
  const avgProgress = projects.length > 0 
    ? Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)
    : 0;
  const totalFlaws = projects.reduce((sum, p) => 
    sum + p.logicalFlaws.filter(f => f.status === 'fail').length, 0
  );
  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 4);

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">Overview of all your projects</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard 
          title="Total Projects" 
          value={projects.length} 
          icon={Folder}
          iconColor="text-gold"
          subtitle={`${activeProjects} active`}
        />
        <StatCard 
          title="Average Progress" 
          value={`${avgProgress}%`} 
          icon={TrendingUp}
          iconColor="text-success"
          trend="up"
          trendValue="+5%"
        />
        <StatCard 
          title="Active Projects" 
          value={activeProjects} 
          icon={Zap}
          iconColor="text-info"
        />
        <StatCard 
          title="Issues Found" 
          value={totalFlaws} 
          icon={AlertTriangle}
          iconColor="text-warning"
          subtitle="Logical flaws"
        />
      </div>

      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Recent Activity</h2>
          <button 
            onClick={() => navigate('/projects')}
            className="text-sm text-gold hover:text-gold-hover transition-colors"
          >
            View all →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {recentProjects.map(project => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={() => navigate(`/project/${project.id}`)} 
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-text-primary mb-4">Quick Stats</h2>
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Planning', count: projects.filter(p => p.status === 'planning').length, color: 'text-info' },
              { label: 'Active', count: activeProjects, color: 'text-success' },
              { label: 'Paused', count: projects.filter(p => p.status === 'paused').length, color: 'text-warning' },
              { label: 'Complete', count: projects.filter(p => p.status === 'complete').length, color: 'text-gold' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.count}</div>
                <div className="text-xs text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
