import type { Project } from '../types';
import { timeAgo, getStatusColor, getPriorityColor } from '../utils/helpers';
import { GitCommit, ExternalLink, Star, GitFork } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <div 
      onClick={onClick}
      className="group bg-bg-surface border border-border-subtle rounded-xl p-5 cursor-pointer
        hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-text-primary group-hover:text-gold transition-colors">{project.name}</h3>
          <p className="text-xs text-text-muted mt-0.5">{project.category}</p>
        </div>
        <div className="flex gap-2">
          {project.priority && (
            <span className={`px-2 py-0.5 rounded-full text-xs border ${getPriorityColor(project.priority)}`}>
              {project.priority}
            </span>
          )}
          <span className={`px-2 py-0.5 rounded-full text-xs border ${getStatusColor(project.status)}`}>
            {project.status}
          </span>
        </div>
      </div>

      <p className="text-sm text-text-secondary mb-4 line-clamp-2">{project.description}</p>

      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-text-muted">Progress</span>
          <span className="text-gold font-medium">{project.progress}%</span>
        </div>
        <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-gold/60 to-gold rounded-full transition-all duration-500"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.techStack.slice(0, 4).map(tech => (
          <span key={tech} className="px-2 py-0.5 rounded-md bg-bg-elevated border border-border-subtle text-xs text-text-secondary">
            {tech}
          </span>
        ))}
        {project.techStack.length > 4 && (
          <span className="px-2 py-0.5 rounded-md bg-bg-elevated border border-border-subtle text-xs text-text-muted">
            +{project.techStack.length - 4}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
        <div className="flex items-center gap-3 text-xs text-text-muted">
          {project.githubData && (
            <>
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                {project.githubData.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="w-3 h-3" />
                {project.githubData.forks}
              </span>
            </>
          )}
          <span className="flex items-center gap-1">
            <GitCommit className="w-3 h-3" />
            {timeAgo(project.updatedAt)}
          </span>
        </div>
        {project.deployedUrl && (
          <ExternalLink className="w-3.5 h-3.5 text-text-muted group-hover:text-gold transition-colors" />
        )}
      </div>
    </div>
  );
}
