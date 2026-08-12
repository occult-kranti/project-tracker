import { useProjects } from '../hooks/useProjects';
import { Calendar, AlertCircle, Target } from 'lucide-react';
import { formatDate } from '../utils/helpers';
import { useNavigate } from 'react-router-dom';

export function Roadmap() {
  const { projects, loading } = useProjects();
  const navigate = useNavigate();

  // Flatten all roadmap items with project context
  const allMilestones = projects.flatMap(project =>
    project.roadmap.map(item => ({
      ...item,
      projectId: project.id,
      projectName: project.name,
      projectStatus: project.status,
    }))
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const now = new Date();
  const upcoming = allMilestones.filter(m => new Date(m.date) >= now);
  const past = allMilestones.filter(m => new Date(m.date) < now);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'complete': return 'bg-success';
      case 'in_progress': return 'bg-gold animate-pulse';
      case 'delayed': return 'bg-error';
      default: return 'bg-text-muted';
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Roadmap</h1>
        <p className="text-text-secondary">Timeline across all projects</p>
      </div>

      {/* Timeline Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-gold">{allMilestones.length}</div>
          <div className="text-xs text-text-muted mt-1">Total Milestones</div>
        </div>
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-success">
            {allMilestones.filter(m => m.status === 'complete').length}
          </div>
          <div className="text-xs text-text-muted mt-1">Completed</div>
        </div>
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-info">{upcoming.length}</div>
          <div className="text-xs text-text-muted mt-1">Upcoming</div>
        </div>
      </div>

      {/* Upcoming Milestones */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Target className="w-4 h-4 text-gold" />
          Upcoming Milestones
        </h2>
        {upcoming.length === 0 ? (
          <div className="bg-bg-surface border border-border-subtle rounded-xl p-8 text-center text-text-muted">
            <AlertCircle className="w-8 h-8 mx-auto mb-2" />
            <p>No upcoming milestones</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.map((milestone, index) => (
              <div 
                key={index}
                onClick={() => navigate(`/project/${milestone.projectId}`)}
                className="flex items-center gap-4 bg-bg-surface border border-border-subtle rounded-xl p-4 cursor-pointer hover:border-gold/30 transition-colors"
              >
                <div className={`w-3 h-3 rounded-full shrink-0 ${getStatusDot(milestone.status)}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-text-primary">{milestone.phase}</span>
                    <span className="text-xs text-gold">{milestone.projectName}</span>
                  </div>
                  {milestone.description && (
                    <p className="text-xs text-text-muted truncate">{milestone.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-text-muted" />
                  <span className="text-xs text-text-muted">{formatDate(milestone.date)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Milestones */}
      <div>
        <h2 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gold" />
          Past Milestones
        </h2>
        <div className="space-y-3">
          {past.map((milestone, index) => (
            <div 
              key={index}
              onClick={() => navigate(`/project/${milestone.projectId}`)}
              className="flex items-center gap-4 bg-bg-surface/50 border border-border-subtle rounded-xl p-4 cursor-pointer hover:border-gold/30 transition-colors"
            >
              <div className={`w-3 h-3 rounded-full shrink-0 ${getStatusDot(milestone.status)}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-medium ${milestone.status === 'complete' ? 'text-text-muted line-through' : 'text-text-primary'}`}>
                    {milestone.phase}
                  </span>
                  <span className="text-xs text-text-muted">{milestone.projectName}</span>
                </div>
                {milestone.description && (
                  <p className="text-xs text-text-muted truncate">{milestone.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Calendar className="w-3.5 h-3.5 text-text-muted" />
                <span className="text-xs text-text-muted">{formatDate(milestone.date)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
