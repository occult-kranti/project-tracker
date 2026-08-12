import { useParams, useNavigate } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { 
  ArrowLeft, GitBranch, ExternalLink, Star, GitFork, AlertCircle,
  CheckCircle2, XCircle, AlertTriangle, MinusCircle, ChevronRight,
  Calendar, Target, Layers, Zap
} from 'lucide-react';
import { timeAgo, formatDate, getStatusColor, getFlawStatusIcon, calculateHealthScore, getHealthColor } from '../utils/helpers';

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { projects, loading } = useProjects();
  
  const project = projects.find(p => p.id === id);
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  
  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-text-muted">
        <AlertCircle className="w-12 h-12 mb-4" />
        <p className="text-lg">Project not found</p>
        <button onClick={() => navigate('/projects')} className="mt-4 text-gold hover:underline">
          Back to Projects
        </button>
      </div>
    );
  }

  const healthScore = calculateHealthScore(project.logicalFlaws);
  const completedRoadmap = project.roadmap.filter(r => r.status === 'complete').length;
  const totalRoadmap = project.roadmap.length;

  const getFlawIcon = (status: string) => {
    switch (status) {
      case 'pass': return <CheckCircle2 className="w-4 h-4 text-success" />;
      case 'fail': return <XCircle className="w-4 h-4 text-error" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'in_progress': return <Zap className="w-4 h-4 text-info" />;
      default: return <MinusCircle className="w-4 h-4 text-text-muted" />;
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <button 
        onClick={() => navigate('/projects')}
        className="flex items-center gap-2 text-text-secondary hover:text-gold transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back to Projects</span>
      </button>

      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-text-primary">{project.name}</h1>
            <span className={`px-2.5 py-1 rounded-full text-xs border ${getStatusColor(project.status)}`}>
              {project.status}
            </span>
          </div>
          <p className="text-text-secondary max-w-2xl">{project.longDescription || project.description}</p>
        </div>
        <div className="flex items-center gap-3">
          {project.githubRepo && (
            <a 
              href={`https://github.com/${project.githubRepo}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-elevated border border-border-subtle text-sm hover:border-gold/30 hover:text-gold transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              <span>Repo</span>
            </a>
          )}
          {project.deployedUrl && (
            <a 
              href={project.deployedUrl}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gold/10 border border-gold/30 text-sm text-gold hover:bg-gold/20 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4">
          <div className="text-text-muted text-xs mb-1">Progress</div>
          <div className="text-2xl font-bold text-gold">{project.progress}%</div>
          <div className="mt-2 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-gold/60 to-gold rounded-full" style={{ width: `${project.progress}%` }} />
          </div>
        </div>
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4">
          <div className="text-text-muted text-xs mb-1">Health Score</div>
          <div className={`text-2xl font-bold ${getHealthColor(healthScore)}`}>{healthScore}/100</div>
          <div className="mt-2 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${healthScore >= 80 ? 'bg-success' : healthScore >= 50 ? 'bg-warning' : 'bg-error'}`} style={{ width: `${healthScore}%` }} />
          </div>
        </div>
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4">
          <div className="text-text-muted text-xs mb-1">Roadmap</div>
          <div className="text-2xl font-bold text-text-primary">{completedRoadmap}/{totalRoadmap}</div>
          <div className="text-xs text-text-muted mt-1">phases complete</div>
        </div>
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-4">
          <div className="text-text-muted text-xs mb-1">Last Updated</div>
          <div className="text-lg font-bold text-text-primary">{timeAgo(project.updatedAt)}</div>
          <div className="text-xs text-text-muted mt-1">{formatDate(project.updatedAt)}</div>
        </div>
      </div>

      {/* GitHub Data */}
      {project.githubData && (
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-5 mb-8">
          <h2 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-gold" />
            GitHub Activity
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <Star className="w-4 h-4 text-gold" />
              <div>
                <div className="text-lg font-semibold">{project.githubData.stars}</div>
                <div className="text-xs text-text-muted">Stars</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <GitFork className="w-4 h-4 text-info" />
              <div>
                <div className="text-lg font-semibold">{project.githubData.forks}</div>
                <div className="text-xs text-text-muted">Forks</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <AlertCircle className="w-4 h-4 text-warning" />
              <div>
                <div className="text-lg font-semibold">{project.githubData.openIssues}</div>
                <div className="text-xs text-text-muted">Open Issues</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-success" />
              <div>
                <div className="text-sm font-semibold">{timeAgo(project.githubData.lastCommit)}</div>
                <div className="text-xs text-text-muted">Last Commit</div>
              </div>
            </div>
          </div>
          {project.githubData.lastCommitMessage && (
            <div className="mt-4 pt-4 border-t border-border-subtle">
              <div className="text-xs text-text-muted mb-1">Latest commit</div>
              <div className="text-sm text-text-secondary font-mono">{project.githubData.lastCommitMessage}</div>
            </div>
          )}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Roadmap */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-5">
          <h2 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Target className="w-4 h-4 text-gold" />
            Roadmap
          </h2>
          <div className="space-y-3">
            {project.roadmap.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                  item.status === 'complete' ? 'bg-success' :
                  item.status === 'in_progress' ? 'bg-gold animate-pulse' :
                  item.status === 'delayed' ? 'bg-error' :
                  'bg-text-muted'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${
                      item.status === 'complete' ? 'text-text-muted line-through' : 'text-text-primary'
                    }`}>
                      {item.phase}
                    </span>
                    <span className="text-xs text-text-muted">{formatDate(item.date, 'MMM yyyy')}</span>
                  </div>
                  {item.description && (
                    <p className="text-xs text-text-muted mt-0.5">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Logical Flaws */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-5">
          <h2 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-gold" />
            Logical Flaw Checker
          </h2>
          <div className="space-y-2">
            {project.logicalFlaws.map((flaw, index) => (
              <div key={index} className="flex items-center justify-between py-2 px-3 rounded-lg bg-bg-elevated/50">
                <div className="flex items-center gap-2">
                  {getFlawIcon(flaw.status)}
                  <span className="text-sm text-text-secondary">{flaw.check}</span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${getFlawStatusIcon(flaw.status)} bg-opacity-10`}>
                  {flaw.status === 'not_applicable' ? 'N/A' : flaw.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-5">
          <h2 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-gold" />
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map(tech => (
              <span key={tech} className="px-3 py-1.5 rounded-lg bg-bg-elevated border border-border-subtle text-sm text-text-secondary">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        {project.nextSteps && project.nextSteps.length > 0 && (
          <div className="bg-bg-surface border border-border-subtle rounded-xl p-5">
            <h2 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-gold" />
              Next Steps
            </h2>
            <div className="space-y-2">
              {project.nextSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-3 py-2 px-3 rounded-lg bg-bg-elevated/50">
                  <span className="text-xs text-gold font-mono shrink-0 mt-0.5">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-sm text-text-secondary">{step}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
