import { formatDistanceToNow, format, parseISO } from 'date-fns';

export function timeAgo(dateString: string): string {
  try {
    return formatDistanceToNow(parseISO(dateString), { addSuffix: true });
  } catch {
    return dateString;
  }
}

export function formatDate(dateString: string, pattern = 'MMM d, yyyy'): string {
  try {
    return format(parseISO(dateString), pattern);
  } catch {
    return dateString;
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'active': return 'text-success bg-success/10 border-success/30';
    case 'paused': return 'text-warning bg-warning/10 border-warning/30';
    case 'planning': return 'text-info bg-info/10 border-info/30';
    case 'archived': return 'text-text-muted bg-text-muted/10 border-text-muted/30';
    case 'complete': return 'text-success bg-success/10 border-success/30';
    default: return 'text-text-secondary bg-text-secondary/10 border-text-secondary/30';
  }
}

export function getStatusDot(status: string): string {
  switch (status) {
    case 'active': return 'bg-success';
    case 'paused': return 'bg-warning';
    case 'planning': return 'bg-info';
    case 'archived': return 'bg-text-muted';
    case 'complete': return 'bg-success';
    default: return 'bg-text-secondary';
  }
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'high': return 'text-error bg-error/10 border-error/30';
    case 'medium': return 'text-warning bg-warning/10 border-warning/30';
    case 'low': return 'text-info bg-info/10 border-info/30';
    default: return 'text-text-secondary bg-text-secondary/10 border-text-secondary/30';
  }
}

export function getFlawStatusIcon(status: string): string {
  switch (status) {
    case 'pass': return 'text-success';
    case 'fail': return 'text-error';
    case 'warning': return 'text-warning';
    case 'in_progress': return 'text-info';
    case 'not_applicable': return 'text-text-muted';
    default: return 'text-text-secondary';
  }
}

export function calculateHealthScore(flaws: { status: string }[]): number {
  const total = flaws.length;
  if (total === 0) return 100;
  
  const passed = flaws.filter(f => f.status === 'pass').length;
  const inProgress = flaws.filter(f => f.status === 'in_progress').length;
  const notApplicable = flaws.filter(f => f.status === 'not_applicable').length;
  
  const applicableTotal = total - notApplicable;
  if (applicableTotal === 0) return 100;
  
  return Math.round(((passed + inProgress * 0.5) / applicableTotal) * 100);
}

export function getHealthColor(score: number): string {
  if (score >= 80) return 'text-success';
  if (score >= 50) return 'text-warning';
  return 'text-error';
}
